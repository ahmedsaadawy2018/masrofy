/* Masrofy local recovery, no network or external dependencies. */
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory();
 else root.MasrofyRecovery=factory();
})(typeof window==='undefined'?null:window,function(){
 'use strict';
 var KEY='masrofy_recovery_v1', groups=['expenses','incomes','recurring','fills','services','readings'];
 function clone(x){return JSON.parse(JSON.stringify(x));}
 function getRecords(state){
   var car=state.car||{};
   var out={expenses:state.expenses||[],incomes:state.incomes||[],recurring:state.recurring||[],fills:car.fills||[],services:car.services||[],readings:car.readings||[]};
   return clone(out);
 }
 function getArrays(state){
   if(!state.car)state.car={};
   var result={};
   groups.forEach(function(g){
     var owner=groups.indexOf(g)<3?state:state.car;
     if(!Array.isArray(owner[g]))owner[g]=[];
     result[g]=owner[g];
   });
   return result;
 }
 function validRecords(r){
   return r&&groups.every(function(g){return Array.isArray(r[g])&&r[g].every(function(x){return x&&typeof x==='object'&&typeof x.id==='string'&&x.id.length>0;});});
 }
 function diff(a,b){
   var removed={};
   groups.forEach(function(g){var ids=new Set(b[g].map(function(x){return x.id;}));removed[g]=a[g].filter(function(x){return !ids.has(x.id);});});
   return removed;
 }
 function count(r){return groups.reduce(function(n,g){return n+r[g].length;},0);}
 function read(storage){
   var raw=storage.getItem(KEY);
   if(raw==null)return {version:1,trash:[],backup:null};
   var p=JSON.parse(raw);
   if(!p||p.version!==1||!Array.isArray(p.trash)||!p.trash.every(function(t){return t&&typeof t.id==='string'&&Number.isFinite(t.time)&&validRecords(t.records);})||
      (p.backup!==null&&(!p.backup||!Number.isFinite(p.backup.time)||!validRecords(p.backup.records))))throw new Error('invalid recovery');
   return p;
 }
 function write(storage,data){storage.setItem(KEY,JSON.stringify(data));}
 function actualDate(exp){return exp.sourceDate||exp.date;}
 function equalMoney(a,b){return Math.abs(Number(a)-Number(b))<.011;}
 // Add missing records only. Never use old values to replace edits or existing linked records.
 function merge(state,records){
   if(!validRecords(records))throw new Error('invalid records');
   var a=getArrays(state),added=0,skipped=0;
   function byId(g,id){return a[g].find(function(x){return x.id===id;});}
   function inputById(g,id){return records[g].find(function(x){return x.id===id;});}
   function add(g,x){if(!byId(g,x.id)){a[g].push(clone(x));added++;return true;}return false;}
   function filledByExpense(exp){
     return a.fills.find(function(f){return f.id===exp.carId||f.id===exp.id||f.expenseId===exp.id;});
   }
   function linkedExpense(carId){return a.expenses.find(function(e){return e.carId===carId;});}
   records.recurring.forEach(function(x){add('recurring',x);});
   records.incomes.forEach(function(x){add('incomes',x);});
   records.readings.forEach(function(x){add('readings',x);});
   records.expenses.forEach(function(e){
     if(byId('expenses',e.id))return;
     if(e.rec&&a.expenses.some(function(x){return x.rec===e.rec&&String(x.date).slice(0,7)===String(e.date).slice(0,7);})){skipped++;return;}
     if(e.carId&&linkedExpense(e.carId)){skipped++;return;}
     var existingService=e.carId&&byId('services',e.carId);
     if(existingService&&(!equalMoney(existingService.cost,e.amount)||existingService.date!==e.date)){skipped++;return;}
     if(e.cat==='benzine'){
       var fill=filledByExpense(e);
       if(fill&&((fill.expenseId&&fill.expenseId!==e.id)||!equalMoney(fill.total,e.amount)||fill.date!==actualDate(e))){skipped++;return;}
     }
     add('expenses',e);
   });
   records.services.forEach(function(s){
     if(byId('services',s.id))return;
     var live=linkedExpense(s.id),old=records.expenses.find(function(e){return e.carId===s.id;});
     if((old&&!live)|| (live&&(!equalMoney(live.amount,s.cost)||live.date!==s.date)) || (!live&&s.cost>0&&old)){skipped++;return;}
     add('services',s);
   });
   records.fills.forEach(function(f){
     if(byId('fills',f.id))return;
     var live=f.expenseId?byId('expenses',f.expenseId):linkedExpense(f.id)||byId('expenses',f.id);
     var old=f.expenseId?inputById('expenses',f.expenseId):records.expenses.find(function(e){return e.carId===f.id||e.id===f.id;});
     if((f.expenseId||old)&&(!live||live.cat!=='benzine'||!equalMoney(live.amount,f.total)||actualDate(live)!==f.date|| (live.carId&&live.carId!==f.id)||filledByExpense(live))){skipped++;return;}
     add('fills',f);
   });
   return {added:added,skipped:skipped};
 }
 function create(opts){
   var storage=opts.storage, now=opts.now||Date.now, get=opts.getState, set=opts.setState;
   var notify=opts.notify||function(){}, refresh=opts.refresh||function(){}, sync=opts.sync||function(){};
   function undo(before){set(before);}
   function redraw(){try{refresh();}catch(e){}}
   function persisted(){try{return opts.persist()===true;}catch(e){return false;}}
   function remove(mutate){
     var before=clone(get()), p, previous;
     try{
       p=read(storage);previous=clone(p);
       var all=getRecords(before);
       mutate();sync();
       var removed=diff(all,getRecords(get()));
       if(!count(removed)){undo(before);return false;}
       var time=now();
       p.trash.unshift({id:String(time)+'-'+Math.random().toString(36).slice(2),time:time,records:removed});
       p.backup={time:time,records:all};
       // Persist recovery *before* committing deletion. If full/corrupt, deletion is refused.
       write(storage,p);
     }catch(e){undo(before);notify('تعذر تأمين نسخة قبل الحذف. بياناتك لم تتغير.',true);return false;}
     if(!persisted()){
       undo(before);
       try{write(storage,previous);}catch(e){}
       notify('تعذر الحفظ. بياناتك لم تتغير.',true);
       return false;
     }
     redraw();
     return true;
   }
   function restore(id){
     var before=clone(get()),p,result;
     try{
       p=read(storage);
       var entry=id==='backup'?p.backup:p.trash.find(function(t){return t.id===id;});
       if(!entry){notify('مفيش نسخة للاسترجاع.',true);return null;}
       result=merge(get(),entry.records);
       if(!result.added){undo(before);notify(result.skipped?'السجلات الحالية مختلفة؛ لم يتم استبدال أي بيانات.':'السجلات موجودة بالفعل.');return result;}
       if(!persisted()){undo(before);notify('تعذر الحفظ. بياناتك لم تتغير.',true);return null;}
       // Keep copies until an explicit purge; repeated recovery is deduplicated by original ID.
       redraw();
       notify('تم استرجاع '+result.added+' سجل من غير استبدال الموجود.'+(result.skipped?' تم تخطي '+result.skipped+' سجل متعارض.':''));
       return result;
     }catch(e){undo(before);notify('تعذر الاسترجاع. بياناتك لم تتغير.',true);return null;}
   }
   function clear(){
     try{storage.removeItem(KEY);redraw();notify('تم مسح سلة المحذوفات والنسخة المحلية.');return true;}
     catch(e){notify('تعذر مسح النسخة المحلية.',true);return false;}
   }
   return {remove:remove,restore:restore,clear:clear,read:function(){return read(storage);}};
 }
 function mount(controller,doc,confirm){
   var panel=doc.getElementById('recoveryPanel');if(!panel)return function(){};
   var list=doc.getElementById('recoveryList'), backup=doc.getElementById('recoveryBackup'), info=doc.getElementById('recoveryInfo'), clear=doc.getElementById('recoveryClear');
   function date(t){return new Date(t).toLocaleString('ar-EG');}
   function item(tag,cls,text){var e=doc.createElement(tag);e.className=cls||'';if(text)e.textContent=text;return e;}
   var names={expenses:'مصروف',incomes:'دخل',recurring:'متكرر',fills:'تفويلة',services:'صيانة',readings:'قراءة عداد'};
   function draw(){
     list.textContent='';var p;
     try{p=controller.read();}catch(e){info.textContent='تعذر قراءة النسخة المحلية. لم يتم استبدالها.';backup.disabled=true;clear.disabled=false;return;}
     info.textContent=p.backup?'آخر نسخة قبل الحذف: '+date(p.backup.time):'لسه مفيش نسخة محلية. الحماية تبدأ مع أول حذف بعد التحديث.';
     backup.disabled=!p.backup;clear.disabled=!p.backup&&!p.trash.length;
     if(!p.trash.length){list.appendChild(item('p','empty','سلة المحذوفات فاضية.'));return;}
     p.trash.forEach(function(t){
       var row=item('div','recovery-row'),desc=item('div','recovery-desc'),label=[],details=[];
       groups.forEach(function(g){if(t.records[g].length)label.push(names[g]+' ('+t.records[g].length+')');});
       var sample=t.records.expenses[0]||t.records.incomes[0]||t.records.services[0]||t.records.fills[0]||t.records.readings[0]||t.records.recurring[0];
       if(sample){
         if(sample.note||sample.what)details.push(String(sample.note||sample.what));
         if(sample.date)details.push(sample.date);
         if(sample.amount>0||sample.cost>0||sample.total>0)details.push(String(sample.amount||sample.cost||sample.total)+' ج.م');
       }
       desc.appendChild(item('strong','',label.join(' + ')));
       if(details.length)desc.appendChild(item('small','',details.join(' · ')));
       desc.appendChild(item('small','', 'اتحذف: '+date(t.time)));
       var b=item('button','ghost recovery-restore','استرجاع');b.type='button';
       b.addEventListener('click',function(){if(confirm('تسترجع السجل؟ الموجود مش هيتغير.')){controller.restore(t.id);draw();}});
       row.appendChild(desc);row.appendChild(b);list.appendChild(row);
     });
   }
   backup.addEventListener('click',function(){if(confirm('تسترجع السجلات الناقصة من آخر نسخة محلية قبل الحذف؟ الموجود مش هيتغير.')){controller.restore('backup');draw();}});
   clear.addEventListener('click',function(){if(confirm('تمسح كل المحذوفات وآخر نسخة محلية نهائيًا من الجهاز؟ مش هتقدر تسترجعها من هنا بعد كده.')&&confirm('تأكيد نهائي للمسح؟')){controller.clear();draw();}});
   draw();return draw;
 }
 return {KEY:KEY,create:create,getRecords:getRecords,diff:diff,merge:merge,read:read,count:count,mount:mount};
});
