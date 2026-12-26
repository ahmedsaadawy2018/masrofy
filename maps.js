/* Masrofy Maps: local-only saved places, no network until an explicitly confirmed external map click. */
(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else factory(root);
})(typeof window === 'undefined' ? null : window, function(root) {
  'use strict';
  var KEY = 'masrofy_places_v1';
  function coord(value, max) {
    var text = String(value == null ? '' : value).trim()
      .replace(/[٠-٩]/g, function(c) { return String(c.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function(c) { return String(c.charCodeAt(0) - 1776); })
      .replace(/[٫،]/g, '.').replace(/−/g, '-');
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
    var num = Number(text);
    return Number.isFinite(num) && Math.abs(num) <= max ? Number(num.toFixed(6)) : null;
  }
  function parsePair(raw) {
    var value = String(raw || '').trim().replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-1632);})
      .replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776);}).replace(/٫/g,'.').replace(/،/g,',');
    if(!value||value.length>4096)return null;
    var candidate = value;
    if(/^https?:/i.test(value)){
      try {
        var url = new URL(value);
        if(!/^(?:www\.)?google\.[a-z.]+$/.test(url.hostname) && url.hostname !== 'maps.google.com')return null;
        candidate = url.searchParams.get('query') || url.searchParams.get('q') || '';
        var match = url.pathname.match(/@([+-]?[\d.]+),([+-]?[\d.]+)/);
        var pin = url.pathname.match(/!3d([+-]?[\d.]+)!4d([+-]?[\d.]+)/);
        if(pin)candidate=pin[1]+','+pin[2];
        else if(!candidate && match)candidate=match[1]+','+match[2];
      }catch(e){return null;}
    }
    var parts = candidate.split(',');
    if(parts.length!==2)return null;
    var lat=coord(parts[0],90),lng=coord(parts[1],180);
    return lat===null||lng===null?null:{lat:lat,lng:lng};
  }
  function validate(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var name = typeof raw.name === 'string' ? raw.name.trim() : '';
    var note = typeof raw.note === 'string' ? raw.note.trim() : '';
    var lat = coord(raw.lat, 90), lng = coord(raw.lng, 180);
    if (!name || name.length > 80 || note.length > 500 || lat === null || lng === null) return null;
    return {name:name, note:note, lat:lat, lng:lng};
  }
  function parsePlaces(raw) {
    var arr = JSON.parse(raw);
    if (!Array.isArray(arr) || !arr.every(function(p) { return validate(p) && typeof p.id === 'string' && p.id.length > 0; })) throw new Error('invalid stored places');
    if (new Set(arr.map(function(p){return p.id;})).size !== arr.length || arr.length > 5000) throw new Error('invalid place IDs');
    return arr.map(function(p) { return Object.assign({id:p.id}, validate(p)); });
  }
  function read(storage) {
    var raw = storage.getItem(KEY);
    return raw == null ? [] : parsePlaces(raw);
  }
  function write(storage, places) { storage.setItem(KEY, JSON.stringify(places)); }
  function mapURL(place) {
    var valid = validate(place);
    if (!valid) throw new Error('invalid place');
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(valid.lat + ',' + valid.lng);
  }
  var api = {validate:validate, coord:coord, parsePair:parsePair, read:read, write:write, mapURL:mapURL, parsePlaces:parsePlaces, KEY:KEY};
  if (!root || !root.document) return api;
  var doc = root.document, $ = function(id) {return doc.getElementById(id);};
  var form = $('mapsForm');
  if (!form) return api;
  var places = [], editing = null, locked = false, locationToken = 0;
  function status(message, error) { var el = $('mapsStatus'); el.textContent = message; el.setAttribute('data-error', error ? 'true' : 'false'); }
  function load() {
    try { places = read(root.localStorage); }
    catch(e) { locked = true; places = []; status('تعذر قراءة الأماكن المحفوظة. مش هنكتب فوق بياناتك الحالية.', true); }
  }
  function save(next) {
    if (locked) { status('الحفظ متوقف حفاظًا على البيانات. جرّب إعادة فتح التطبيق.', true); return false; }
    try { write(root.localStorage, next); places = next; return true; }
    catch(e) { status('فشل الحفظ على الجهاز. البيانات السابقة لم تتغير.', true); return false; }
  }
  function element(tag, className, text) {
    var el = doc.createElement(tag); if(className) el.className = className; if(text != null) el.textContent = text; return el;
  }
  function action(className, label, fn) { var b = element('button', 'ghost ' + className, label); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function render() {
    $('mapsCount').textContent = String(places.length);
    var list = $('mapsList'); list.replaceChildren();
    var query = $('mapsSearch').value.trim().toLocaleLowerCase();
    var filtered = places.filter(function(p) { return (p.name + ' ' + p.note).toLocaleLowerCase().includes(query); });
    if (!filtered.length) { list.appendChild(element('p','empty',places.length ? 'مفيش نتائج للبحث.' : 'لسه مفيش أماكن محفوظة. ضيف أول مكان!')); return; }
    filtered.forEach(function(p) {
      var card = element('article','maps-item');
      card.appendChild(element('h3','', '📍 ' + p.name));
      if (p.note) card.appendChild(element('p','',p.note));
      var coordinate = element('p','maps-coordinate',p.lat.toFixed(6) + ', ' + p.lng.toFixed(6));
      coordinate.dir = 'ltr'; card.appendChild(coordinate);
      var actions = element('div','maps-actions');
      actions.appendChild(action('','تعديل',function() {
        cancelLocation(); editing = p.id; $('mapsName').value = p.name; $('mapsLat').value = p.lat; $('mapsLng').value = p.lng; $('mapsNote').value = p.note;
        $('mapsFormTitle').textContent = 'تعديل المكان'; $('mapsSave').textContent = 'احفظ التعديل'; $('mapsCancel').hidden = false; status('',false);
        form.scrollIntoView({block:'start',behavior:'smooth'});
      }));
      actions.appendChild(action('maps-delete','حذف',function() {
        if (!root.confirm('تحذف المكان المحفوظ ده من الجهاز؟')) return;
        if (save(places.filter(function(item) { return item.id !== p.id; }))) { if(editing === p.id) reset(); render(); status('تم حذف المكان.',false); }
      }));
      actions.appendChild(action('maps-external','فتح Google Maps (مشاركة الإحداثيات ↗)',function() {
        if(root.confirm('هيتم إرسال إحداثيات المكان فقط إلى Google Maps. الاسم والملاحظة مش هيتبعتوا. تكمل؟')) root.open(mapURL(p),'_blank','noopener,noreferrer');
      }));
      card.appendChild(actions); list.appendChild(card);
    });
  }
  function cancelLocation() { locationToken++; $('mapsLocate').disabled = false; }
  function reset() {
    cancelLocation(); editing = null; form.reset(); $('mapsFormTitle').textContent = 'إضافة مكان'; $('mapsSave').textContent = 'احفظ المكان'; $('mapsCancel').hidden = true;
  }
  function id() {
    return root.crypto && root.crypto.randomUUID ? root.crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }
  form.addEventListener('submit',function(ev) {
    ev.preventDefault();
    var p = validate({name:$('mapsName').value,lat:$('mapsLat').value,lng:$('mapsLng').value,note:$('mapsNote').value});
    if(!p) { status('اكتب اسم المكان وإحداثيات صحيحة: العرض من -90 إلى 90 والطول من -180 إلى 180.',true); return; }
    if(editing && !places.some(function(item){return item.id === editing;})) { status('المكان مش موجود. الغي التعديل وجرب تاني.',true); return; }
    if(editing && !root.confirm('تحفظ التغييرات على المكان ده؟')) return;
    p.id = editing || id();
    var next = editing ? places.map(function(item){return item.id === editing ? p : item;}) : [p].concat(places);
    if(save(next)){ reset(); render(); status('تم حفظ المكان على الجهاز.',false); }
  });
  $('mapsParse').addEventListener('click',function() {
    var p = parsePair($('mapsPaste').value);
    if(!p){status('الصق إحداثيات بصيغة 30.123456, 31.123456 أو رابط خرائط Google كامل يحتوي على الإحداثيات. الروابط المختصرة مش بنفتحها حفاظًا على الخصوصية.',true);return;}
    cancelLocation(); $('mapsLat').value=p.lat.toFixed(6);$('mapsLng').value=p.lng.toFixed(6);
    status('تم قراءة الإحداثيات محليًا. تأكد منها واحفظ المكان.',false);
  });
  $('mapsLocate').addEventListener('click',function() {
    if(!root.navigator.geolocation) { status('الموقع مش متاح هنا. اكتب الإحداثيات يدويًا.',true); return; }
    var token = ++locationToken;
    $('mapsLocate').disabled = true; status('جاري تحديد الموقع مرة واحدة…',false);
    function done() { if(token !== locationToken) return false; $('mapsLocate').disabled = false; return true; }
    try {
      root.navigator.geolocation.getCurrentPosition(function(position) {
        if(!done()) return;
        var lat = coord(position.coords.latitude,90), lng = coord(position.coords.longitude,180);
        if(lat === null || lng === null) { status('تعذر تحديد إحداثيات صحيحة.',true); return; }
        $('mapsLat').value = lat.toFixed(6); $('mapsLng').value = lng.toFixed(6);
        status('تم تحديد الموقع. اضغط احفظ المكان علشان يتسجل.',false);
      },function() { if(done()) status('تعذر تحديد الموقع. اتأكد من إذن الموقع أو اكتب الإحداثيات.',true); },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
    } catch(e) { if(done()) status('الموقع غير متاح. اكتب الإحداثيات يدويًا.',true); }
  });
  $('mapsCancel').addEventListener('click',function(){reset();status('',false);});
  $('mapsSearch').addEventListener('input',render);
  $('mapsExport').addEventListener('click',function() {
    if (locked) {status('تعذر قراءة الأماكن المحفوظة.',true);return;}
    if(!root.confirm('الملف فيه كل إحداثياتك وملاحظات الأماكن. نزّل نسخة احتياطية خاصة؟')) return;
    try {
      var file = new root.Blob([JSON.stringify(places,null,2)], {type:'application/json'});
      var url = root.URL.createObjectURL(file), a = element('a');
      a.href = url; a.download = 'masrofy-places.json';
      doc.body.appendChild(a); a.click(); a.remove();
      root.setTimeout(function(){root.URL.revokeObjectURL(url);},1000);
      status('تم تجهيز النسخة الاحتياطية.',false);
    } catch(e){status('تعذر تجهيز النسخة الاحتياطية.',true);}
  });
  $('mapsImportBtn').addEventListener('click',function(){$('mapsImport').click();});
  $('mapsImport').addEventListener('change',function(){
    var input = $('mapsImport'), file = input.files[0];
    if(!file)return;
    if(file.size > 5000000){status('الملف أكبر من الحد المسموح.',true);input.value='';return;}
    file.text().then(function(raw){
      var imported = parsePlaces(raw);
      var additions = imported.filter(function(p){ return !places.some(function(existing){return existing.id === p.id;}); });
      if(places.length + additions.length > 5000) throw new Error('too many places');
      if(!root.confirm('إضافة '+additions.length+' مكان من النسخة؟ الأماكن الموجودة مش هتتغير.')) return;
      if(save(places.concat(additions))) {render();status('تم استرجاع الأماكن الجديدة على الجهاز.',false);}
    }).catch(function(){status('الملف مش صالح. الأماكن الموجودة لم تتغير.',true);}).finally(function(){input.value='';});
  });
  root.addEventListener('storage',function(ev){if(ev.key === KEY){locked=false;load();render();}});
  load(); render();
  return api;
});
