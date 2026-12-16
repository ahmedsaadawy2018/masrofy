(function () {
  'use strict';

  var KEY = 'masrofy_v1';
  var VERSION = '22';
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var CATS = [
    { id: 'benzine', name: 'بنزين', short: 'بنزين', em: '⛽' },
    { id: 'food',    name: 'أكل وخروجات', short: 'أكل', em: '🍔' },
    { id: 'smoke',   name: 'سجائر', short: 'سجائر', em: '🚬' },
    { id: 'phone',   name: 'موبايل وإنترنت', short: 'موبايل', em: '📱' },
    { id: 'home',    name: 'مصروف البيت', short: 'البيت', em: '🏠' },
    { id: 'valu',    name: 'قسط valU', short: 'valU', em: '🧾' },
    { id: 'visa',    name: 'فيزا الأهلي', short: 'الأهلي', em: '💳' },
    { id: 'gam3eya', name: 'جمعية', short: 'جمعية', em: '🤝' },
    { id: 'saving',  name: 'تحويلات/ادخار', short: 'ادخار', em: '💰' },
    { id: 'other',   name: 'أخرى', short: 'أخرى', em: '📦' }
  ];
  var PAYS = ['كاش', 'فيزا', 'محفظة'];
  var UNITS = ['كيلو', 'قطعة', 'لتر', 'علبة', 'كرتونة'];

  var el = {
    amount: document.getElementById('amount'),
    note: document.getElementById('note'),
    date: document.getElementById('date'),
    catChips: document.getElementById('catChips'),
    payChips: document.getElementById('payChips'),
    saveBtn: document.getElementById('saveBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    toast: document.getElementById('toast'),
    monthTotal: document.getElementById('monthTotal'),
    pillMonth: document.getElementById('pillMonth'),
    monthLabel: document.getElementById('monthLabel'),
    prevMonth: document.getElementById('prevMonth'),
    nextMonth: document.getElementById('nextMonth'),
    prevMonth2: document.getElementById('prevMonth2'),
    nextMonth2: document.getElementById('nextMonth2'),
    sumMonthLabel2: document.getElementById('sumMonthLabel2'),
    monthsCard: document.getElementById('monthsCard'),
    monthsList: document.getElementById('monthsList'),
    dateHint: document.getElementById('dateHint'),
    prodName: document.getElementById('prodName'),
    prodQty: document.getElementById('prodQty'),
    prodUnit: document.getElementById('prodUnit'),
    prodList: document.getElementById('prodList'),
    prevMonth3: document.getElementById('prevMonth3'),
    nextMonth3: document.getElementById('nextMonth3'),
    prodMonthLabel: document.getElementById('prodMonthLabel'),
    prodSpend: document.getElementById('prodSpend'),
    prodCount: document.getElementById('prodCount'),
    prodTop: document.getElementById('prodTop'),
    prodBox: document.getElementById('prodBox'),
    prodEmpty: document.getElementById('prodEmpty'),
    reportBox: document.getElementById('reportBox'),
    msTotal: document.getElementById('msTotal'),
    msCount: document.getElementById('msCount'),
    sumMonthLabel: document.getElementById('sumMonthLabel'),
    sumTotal2: document.getElementById('sumTotal2'),
    recList: document.getElementById('recList'),
    recAddBtn: document.getElementById('recAddBtn'),
    recSheet: document.getElementById('recSheet'),
    recAmount: document.getElementById('recAmount'),
    recCats: document.getElementById('recCats'),
    recDay: document.getElementById('recDay'),
    recNote: document.getElementById('recNote'),
    recSave: document.getElementById('recSave'),
    recCancel: document.getElementById('recCancel'),
    savingSlot: document.getElementById('savingSlot'),
    goalSheet: document.getElementById('goalSheet'),
    goalAmount: document.getElementById('goalAmount'),
    goalSave: document.getElementById('goalSave'),
    goalClear: document.getElementById('goalClear'),
    goalCancel: document.getElementById('goalCancel'),
    sumCount2: document.getElementById('sumCount2'),
    goldAge: document.getElementById('goldAge'),
    goldNote: document.getElementById('goldNote'),
    fxAge: document.getElementById('fxAge'),
    fxNote: document.getElementById('fxNote'),
    statTotal: document.getElementById('statTotal'),
    statCount: document.getElementById('statCount'),
    statTop: document.getElementById('statTop'),
    breakdown: document.getElementById('catBreakdown'),
    list: document.getElementById('list'),
    listCount: document.getElementById('listCount'),
    empty: document.getElementById('emptyState'),
    sheet: document.getElementById('confirmSheet'),
    confirmText: document.getElementById('confirmText'),
    confirmYes: document.getElementById('confirmYes'),
    confirmNo: document.getElementById('confirmNo'),
    exportJson: document.getElementById('exportJson'),
    exportCsv: document.getElementById('exportCsv'),
    importBtn: document.getElementById('importBtn'),
    importFile: document.getElementById('importFile'),
    installBtn: document.getElementById('installBtn'),
    pricesAge: document.getElementById('pricesAge'),
    goldRows: document.getElementById('goldRows'),
    fxRows: document.getElementById('fxRows'),
    fxAlert: document.getElementById('fxAlert'),
    goldSrc: document.getElementById('goldSrc'),
    fxSrc: document.getElementById('fxSrc'),
    pricesNote: document.getElementById('pricesNote'),
    appVersion: document.getElementById('appVersion'),
    dbgView: document.getElementById('dbgView'),
    updateBar: document.getElementById('updateBar'),
    hardUpdate: document.getElementById('hardUpdate')
  };

  var state = load();
  var viewMonth = todayISO().slice(0, 7);
  var editingId = null;
  var selectedCat = CATS[0].id;
  var selectedPay = PAYS[0];
  var toastTimer = null;
  var installPrompt = null;

  /* ---------- helpers ---------- */

  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO() { return ymd(new Date()); }
  function isISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function catById(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return CATS[CATS.length - 1];
  }

  function fmt(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    var neg = v < 0 ? '-' : '';
    var abs = Math.abs(v);
    var whole = Math.floor(abs);
    var cents = Math.round((abs - whole) * 100);
    var ws = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return neg + ws + (cents ? '.' + pad(cents) : '');
  }

  function parseAmount(raw) {
    var s = String(raw == null ? '' : raw).trim();
    s = s.replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    s = s.replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); });
    s = s.replace(/[,\u066C\s]/g, '').replace(/\u066B/g, '.');
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }

  function labelDate(iso) {
    if (!isISO(iso)) return '';
    if (iso === todayISO()) return 'النهاردة';
    var y = new Date(); y.setDate(y.getDate() - 1);
    if (iso === ymd(y)) return 'امبارح';
    var p = iso.split('-');
    return p[2] + '/' + p[1];
  }

  function monthName(key) {
    var p = key.split('-');
    return MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function monthOf(e) { return e.date.slice(0, 7); }

  function fmtQty(n) {
    var v = Math.round(n * 100) / 100;
    return String(v).replace(/\.0+$/, '');
  }

  function thisMonth() { return todayISO().slice(0, 7); }

  function shiftMonth(key, delta) {
    var p = key.split('-');
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1 + delta, 1);
    var m = d.getMonth() + 1;
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m;
  }

  function setMonth(key) {
    viewMonth = key;
    renderAll();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }


  function hardUpdate() {
    var done = false;
    function go() {
      if (done) return;
      done = true;
      location.replace(location.pathname + '?updated=' + Date.now());
    }
    var jobs = [];
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister(); }));
        }));
      }
    } catch (e) {}
    try {
      if (window.caches && window.caches.keys) {
        jobs.push(caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }));
      }
    } catch (e) {}
    if (jobs.length && window.Promise) {
      Promise.all(jobs).then(go).catch(go);
      setTimeout(go, 1200);
    } else {
      go();
    }
  }

  function checkBuild() {
    if (!window.fetch) return;
    fetch('version.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (v && v.version && String(v.version) !== VERSION && el.updateBar) {
          el.updateBar.hidden = false;
        }
      })
      .catch(function () {});
  }

  function autoGrow() {
    var t = el.note;
    if (!t || !t.style) return;
    t.style.height = 'auto';
    t.style.height = Math.max(92, Math.min(260, t.scrollHeight)) + 'px';
  }

  function toast(msg, isErr) {
    el.toast.textContent = msg;
    el.toast.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.className = 'toast'; }, 2600);
  }

  /* ---------- storage ---------- */

  function normalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    var cat = raw.cat && catById(raw.cat).id === raw.cat ? raw.cat : 'other';
    var date = isISO(raw.date) ? raw.date : todayISO();
    var product = typeof raw.product === 'string' ? raw.product.trim().slice(0, 40) : '';
    var qty = parseFloat(raw.qty);
    if (!isFinite(qty) || qty <= 0) qty = null;
    var unit = UNITS.indexOf(raw.unit) >= 0 ? raw.unit : 'كيلو';
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      cat: cat,
      note: typeof raw.note === 'string' ? raw.note.slice(0, 200) : '',
      date: date,
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      rec: typeof raw.rec === 'string' && raw.rec ? raw.rec : '',
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { expenses: [], recurring: [], goal: null };
      var data = JSON.parse(raw);
      var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var n = normalize(arr[i]);
        if (n) out.push(n);
      }
      var recs = [];
      var rawRecs = data && Array.isArray(data.recurring) ? data.recurring : [];
      for (var j = 0; j < rawRecs.length; j++) {
        var r = normalizeRec(rawRecs[j]);
        if (r) recs.push(r);
      }
      return { expenses: out, recurring: recs, goal: normalizeGoal(data && data.goal) };
    } catch (e) {
      return { expenses: [], recurring: [], goal: null };
    }
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, expenses: state.expenses, recurring: state.recurring || [], goal: state.goal || null }));
      return true;
    } catch (e) {
      toast('مش قادر أحفظ على الموبايل', true);
      return false;
    }
  }

  function sorted() {
    return state.expenses.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.created || 0) - (a.created || 0);
    });
  }

  /* ---------- المصروفات المتكررة ---------- */

  function normalizeGoal(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    return { amount: amount, since: typeof raw.since === 'string' ? raw.since : todayISO() };
  }

  function normalizeRec(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    var day = parseInt(raw.day, 10);
    if (!isFinite(day) || day < 1) day = 1;
    if (day > 31) day = 31;
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      cat: raw.cat && catById(raw.cat).id === raw.cat ? raw.cat : 'other',
      note: typeof raw.note === 'string' ? raw.note.slice(0, 120) : '',
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      day: day,
      on: raw.on !== false,
      from: typeof raw.from === 'string' && /^\d{4}-\d{2}$/.test(raw.from) ? raw.from : ''
    };
  }

  function monthsFrom(start, end) {
    var out = [], k = start, guard = 0;
    while (k <= end && guard++ < 240) { out.push(k); k = shiftMonth(k, 1); }
    return out;
  }

  // بيسجل المصروف المتكرر في الشهور اللي عدّت ومسجلهوش، من غير تكرار
  function runRecurring() {
    var list = state.recurring || [];
    if (!list.length) return 0;
    var today = todayISO(), curKey = today.slice(0, 7), made = 0;
    list.forEach(function (r) {
      if (r.on === false) return;
      var start = r.from || curKey;
      if (start > curKey) start = curKey;
      monthsFrom(start, curKey).forEach(function (mk) {
        var day = Math.min(r.day || 1, daysInMonth(mk));
        var date = mk + '-' + pad(day);
        if (date > today) return;
        var exists = state.expenses.some(function (e) { return e.rec === r.id && e.date.slice(0, 7) === mk; });
        if (exists) return;
        var made1 = normalize({
          id: uid(), date: date, cat: r.cat, amount: r.amount, note: r.note, pay: r.pay, rec: r.id
        });
        if (made1) { state.expenses.push(made1); made++; }
      });
    });
    if (made) persist();
    return made;
  }

  function savedIn(mk) {
    var t = 0;
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.cat === 'saving' && monthOf(e) === mk) t += e.amount;
    }
    return Math.round(t * 100) / 100;
  }

  function goalAmount() {
    return state.goal && state.goal.amount > 0 ? state.goal.amount : 0;
  }

  function renderSaving() {
    if (!el.savingSlot) return;
    var mk = viewMonth;
    var goal = goalAmount();
    var saved = savedIn(mk);
    var name = monthName(mk);
    var head = '<div class="card-head"><h2>هدف الادخار</h2><span class="muted">' + name + '</span></div>';
    if (!goal) {
      el.savingSlot.innerHTML = '<section class="card">' + head +
        '<p class="rp-line">مفيش هدف ادخار لسه. حدد مبلغ شهري وأنا أحسبلك وصلت لكام.</p>' +
        '<button id="goalSetBtn" class="primary" type="button">حدد هدف الادخار</button></section>';
      el.savingSlot.hidden = false;
      return;
    }
    var pct = Math.round(saved / goal * 100);
    var done = saved >= goal;
    var width = Math.min(100, Math.max(0, pct));
    var left = Math.max(0, Math.round((goal - saved) * 100) / 100);
    var dim = daysInMonth(mk);
    var dEl = daysElapsed(mk);
    var rest = dim - dEl;
    var line = done
      ? ('وصلت للهدف ✓' + (saved > goal ? (' وزوّدت ' + fmt(Math.round(saved - goal)) + ' ج.م.') : ''))
      : ('فاضل ' + fmt(left) + ' ج.م' + (rest > 0 ? (' و' + rest + ' يوم على آخر الشهر.') : '.'));
    el.savingSlot.innerHTML = '<section class="card">' + head +
      '<p class="rp-big">' + fmt(saved) + ' <span class="goal-of">من ' + fmt(goal) + ' ج.م</span></p>' +
      '<div class="goal-bar"><span class="' + (done ? 'full' : '') + '" style="width:' + width + '%"></span></div>' +
      '<p class="rp-line">' + pct + '% من الهدف · ' + line + '</p>' +
      '<p class="hint">بحسب اللي بتسجله في تصنيف 💰 تحويلات/ادخار.</p>' +
      '<button id="goalEditBtn" class="ghost" type="button">عدّل الهدف</button></section>';
    el.savingSlot.hidden = false;
  }

  function renderRec() {
    if (!el.recList) return;
    var list = state.recurring || [];
    if (!list.length) {
      el.recList.innerHTML = '<p class="empty">مفيش حاجة متكررة. ضيف الأقساط والاشتراكات مرة واحدة وهتتسجل لوحدها كل شهر في يومها.</p>';
      return;
    }
    el.recList.innerHTML = list.map(function (r) {
      var c = catById(r.cat);
      return '<div class="rrow' + (r.on === false ? ' off' : '') + '">' +
        '<button type="button" class="rtoggle" data-rectog="' + esc(r.id) + '" aria-pressed="' + (r.on === false ? 'false' : 'true') + '">' +
          '<span class="rem">' + c.em + '</span>' +
          '<span class="rtxt"><span class="rname">' + esc(c.name) + (r.note ? ' · ' + esc(r.note) : '') + '</span>' +
          '<span class="rsub">يوم ' + (r.day || 1) + ' من الشهر · ' + (r.on === false ? 'موقوف' : 'شغال') + '</span></span>' +
          '<b class="ramt">' + fmt(r.amount) + '</b>' +
        '</button>' +
        '<button type="button" class="del" data-recdel="' + esc(r.id) + '" aria-label="حذف المتكرر">✕</button>' +
        '</div>';
    }).join('');
  }

  /* ---------- render ---------- */

  function renderChips() {
    el.catChips.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === selectedCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
    el.payChips.innerHTML = PAYS.map(function (p) {
      return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' +
        (p === selectedPay ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  function renderTotals() {
    var mk = viewMonth;
    var total = 0, count = 0, byCat = {};
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.date.slice(0, 7) !== mk) continue;
      total += e.amount; count++;
      byCat[e.cat] = (byCat[e.cat] || 0) + e.amount;
    }
    el.monthTotal.textContent = fmt(total);
    el.monthLabel.textContent = monthName(mk);
    if (el.pillMonth) el.pillMonth.textContent = mk === thisMonth() ? 'الشهر ده' : monthName(mk);
    if (el.sumMonthLabel) el.sumMonthLabel.textContent = monthName(mk);
    if (el.sumMonthLabel2) el.sumMonthLabel2.textContent = monthName(mk);
    if (el.sumTotal2) el.sumTotal2.textContent = fmt(total);
    if (el.sumCount2) el.sumCount2.textContent = String(count);
    if (el.msTotal) el.msTotal.textContent = fmt(total);
    if (el.msCount) el.msCount.textContent = String(count);
    el.statTotal.textContent = fmt(total) + ' ج.م';
    el.statCount.textContent = String(count);

    var topId = null, topVal = 0;
    for (var k in byCat) if (byCat[k] > topVal) { topVal = byCat[k]; topId = k; }
    el.statTop.textContent = topId ? catById(topId).name : '-';

    var rows = CATS.map(function (c) {
      var v = byCat[c.id] || 0;
      return { c: c, v: v };
    }).filter(function (r) { return r.v > 0; })
      .sort(function (a, b) { return b.v - a.v; });

    if (!rows.length) {
      el.breakdown.innerHTML = '<p class="empty">مفيش مصروفات في ' + esc(monthName(viewMonth)) + '.</p>';
      return;
    }
    el.breakdown.innerHTML = rows.map(function (r) {
      var pct = total > 0 ? Math.round(r.v / total * 100) : 0;
      return '<div class="bd"><div class="bd-top"><b>' + r.c.em + ' ' + esc(r.c.name) +
        '</b><span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div></div>';
    }).join('');
  }

  function renderList() {
    var items = sorted().filter(function (e) { return monthOf(e) === viewMonth; });
    el.listCount.textContent = items.length ? items.length + ' مصروف' : '';
    el.empty.hidden = items.length > 0;
    el.empty.textContent = viewMonth === thisMonth()
      ? 'لسه مفيش مصروفات مسجلة. ابدأ بأول واحد من فوق.'
      : 'مفيش مصروفات في ' + monthName(viewMonth) + '. جرّب شهر تاني من فوق.';
    el.list.innerHTML = items.map(function (e) {
      var c = catById(e.cat);
      var sub = [labelDate(e.date), e.pay, e.note].filter(Boolean).join(' · ');
      if (e.rec) sub += ' · متكرر';
      return '<li class="item" data-id="' + esc(e.id) + '">' +
        '<span class="em">' + c.em + '</span>' +
        '<span><span class="nm">' + esc(c.name) + '</span><br><span class="sub">' + esc(sub) + '</span></span>' +
        '<span class="amt">' + fmt(e.amount) + '</span>' +
        '<button type="button" class="del" data-del="' + esc(e.id) + '" aria-label="حذف">✕</button>' +
        '</li>';
    }).join('');
  }

  function renderMonths() {
    if (!el.monthsList || !el.monthsCard) return;
    var map = {};
    for (var i = 0; i < state.expenses.length; i++) {
      var k = monthOf(state.expenses[i]);
      map[k] = (map[k] || 0) + state.expenses[i].amount;
    }
    var keys = Object.keys(map).sort().reverse();
    if (!keys.length) {
      el.monthsCard.hidden = true;
      el.monthsList.innerHTML = '';
      return;
    }
    el.monthsCard.hidden = false;
    el.monthsList.innerHTML = keys.map(function (k) {
      return '<button type="button" class="mrow' + (k === viewMonth ? ' cur' : '') + '" data-month="' + k + '">' +
        '<span>' + esc(monthName(k)) + '</span><b>' + fmt(map[k]) + ' ج.م</b></button>';
    }).join('');
  }

  function renderDateHint() {
    if (!el.dateHint) return;
    var onOther = viewMonth !== thisMonth();
    el.dateHint.hidden = !onOther;
    if (onOther) {
      el.dateHint.textContent = 'أنت بتتفرج على ' + monthName(viewMonth) +
        '. التاريخ فوق هو اللي المصروف هيتسجل بيه، غيّره لو عايزه في الشهر ده.';
    }
  }

  function renderProducts() {
    if (!el.prodBox) return;
    var byName = {}, order = [];
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== viewMonth || !e.product) continue;
      var key = e.product;
      if (!byName[key]) {
        byName[key] = { name: key, spend: 0, count: 0, units: {}, unitOrder: [] };
        order.push(key);
      }
      var p = byName[key];
      p.spend += e.amount;
      p.count++;
      if (e.qty) {
        var u = e.unit || 'كيلو';
        if (!p.units[u]) { p.units[u] = { qty: 0, spend: 0 }; p.unitOrder.push(u); }
        p.units[u].qty += e.qty;
        p.units[u].spend += e.amount;
      }
    }

    var list = order.map(function (k) { return byName[k]; })
      .sort(function (x, y) { return y.spend - x.spend; });

    var totalSpend = 0;
    list.forEach(function (p) { totalSpend += p.spend; });
    if (el.prodMonthLabel) el.prodMonthLabel.textContent = monthName(viewMonth);
    if (el.prodSpend) el.prodSpend.textContent = fmt(totalSpend);
    if (el.prodCount) el.prodCount.textContent = String(list.length);

    if (!list.length) {
      el.prodBox.innerHTML = '';
      if (el.prodTop) el.prodTop.textContent = 'لسه مفيش منتجات في ' + monthName(viewMonth) + '.';
      if (el.prodEmpty) {
        el.prodEmpty.hidden = false;
        el.prodEmpty.textContent = 'مفيش منتجات مسجلة في ' + monthName(viewMonth) + '. سجّل مصروف واكتب اسم المنتج والكمية.';
      }
      return;
    }
    if (el.prodEmpty) el.prodEmpty.hidden = true;

    var top = list.slice().sort(function (x, y) {
      if (y.count !== x.count) return y.count - x.count;
      return y.spend - x.spend;
    })[0];
    if (el.prodTop) {
      var topUnits = top.unitOrder.map(function (u) {
        return fmtQty(top.units[u].qty) + ' ' + u;
      }).join(' + ');
      el.prodTop.textContent = top.name + ' · ' + top.count + ' مرة' + (topUnits ? ' · ' + topUnits : '') +
        ' · ' + fmt(top.spend) + ' ج.م';
    }

    el.prodBox.innerHTML = list.map(function (p) {
      var chips = p.unitOrder.map(function (u) {
        return '<span class="pu-chip">' + esc(fmtQty(p.units[u].qty) + ' ' + u) + ' · ' + esc(fmt(p.units[u].spend)) + ' ج.م</span>';
      }).join('');
      return '<div class="prow has-delta">' +
        '<span class="pl">' + esc(p.name) +
          '<span class="psub"><span class="pwhen">' + esc(p.count + ' مرة') + '</span></span>' +
        '</span>' +
        '<span class="pv">' + esc(fmt(p.spend)) + '<span class="pu">ج.م</span></span>' +
        '</div>' +
        (chips ? '<div class="prod-units">' + chips + '</div>' : '');
    }).join('');
  }


  /* ---------- report ---------- */

  function monthStats(mk) {
    var out = { total: 0, count: 0, byCat: {} };
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== mk) continue;
      out.total += e.amount;
      out.count++;
      out.byCat[e.cat] = (out.byCat[e.cat] || 0) + e.amount;
    }
    return out;
  }

  function daysInMonth(mk) {
    var p = mk.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10), 0).getDate();
  }

  function daysElapsed(mk) {
    if (mk === thisMonth()) return new Date().getDate();
    return mk < thisMonth() ? daysInMonth(mk) : 0;
  }

  function diffLine(nowVal, thenVal, thenName) {
    var d = Math.round((nowVal - thenVal) * 100) / 100;
    if (thenVal <= 0) return 'مفيش بيانات في ' + thenName + '، فمش هقدر أقارن.';
    var pct = Math.round(Math.abs(d) / thenVal * 100);
    if (Math.abs(d) < 0.5) return 'زي ' + thenName + ' تقريباً.';
    return (d > 0 ? 'زاد ' : 'قل ') + fmt(Math.abs(d)) + ' ج.م (' + pct + '%).';
  }

  function renderReport() {
    if (!el.reportBox) return;
    var now = monthStats(viewMonth);
    var prevKey = shiftMonth(viewMonth, -1);
    var prev2Key = shiftMonth(viewMonth, -2);
    var prev = monthStats(prevKey);
    var prev2 = monthStats(prev2Key);
    var name = monthName(viewMonth);
    var days = daysElapsed(viewMonth);
    var dim = daysInMonth(viewMonth);
    var cards = [];

    if (days > 0 && now.total > 0) {
      var perDay = now.total / days;
      var projected = perDay * dim;
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2>' +
        '<span class="muted">يوم ' + days + ' من ' + dim + '</span></div>' +
        '<p class="rp-big">' + fmt(Math.round(perDay)) + ' ج.م في اليوم</p>' +
        '<p class="rp-line">على المعدل ده، ' + name + ' هيقفل على <b>' + fmt(Math.round(projected)) + ' ج.م</b>.</p>' +
        '</section>');
    } else if (days > 0) {
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2></div>' +
        '<p class="rp-line">مفيش مصروفات في ' + name + ' لحد دلوقتي، فمفيش معدل أحسبه.</p></section>');
    } else {
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2></div>' +
        '<p class="rp-line">' + name + ' لسه ما بدأش.</p></section>');
    }

    var goal = goalAmount();
    if (goal > 0) {
      var savedNow = savedIn(viewMonth);
      var dimS = daysInMonth(viewMonth);
      var dS = daysElapsed(viewMonth);
      var expected = dimS > 0 ? Math.round(goal * dS / dimS) : 0;
      var sc = '<section class="card"><div class="card-head"><h2>الادخار</h2>' +
        '<span class="muted">هدفك ' + fmt(goal) + ' ج.م</span></div>';
      if (savedNow >= goal) {
        sc += '<p class="rp-big">' + fmt(savedNow) + ' ج.م</p>' +
          '<p class="rp-line">هدف ' + name + ' اتغطى كامل ✓ لو كمّلت كده كل شهر يبقى تمام.</p>';
      } else if (dS === 0) {
        sc += '<p class="rp-line">' + name + ' لسه ما بدأش، فمفيش حاجة أحسبها.</p>';
      } else {
        var gap = Math.round((goal - savedNow) * 100) / 100;
        sc += '<p class="rp-big">' + fmt(savedNow) + ' ج.م</p>' +
          '<p class="rp-line">عشان توصل للهدف، المفروض تكون وفّرت <b>' + fmt(expected) + ' ج.م</b> لحد يوم ' +
          dS + '، وفاضل <b>' + fmt(gap) + ' ج.م</b>.</p>' +
          '<p class="rp-tip">' + (savedNow >= expected
            ? 'ماشي في السكة، إنت أحسن من المعدل المطلوب.'
            : 'إنت ورا المعدل المطلوب بـ ' + fmt(Math.round((expected - savedNow) * 100) / 100) +
              ' ج.م. سجّل ' + fmt(gap) + ' ج.م في تصنيف تحويلات/ادخار قبل آخر الشهر وتوصل.') + '</p>';
      }
      sc += '</section>';
      cards.push(sc);
    }

    var cmp = '<section class="card"><div class="card-head"><h2>المقارنة</h2></div>' +
      '<p class="rp-big">' + fmt(now.total) + ' ج.م</p>' +
      '<p class="rp-line">مقابل ' + fmt(prev.total) + ' ج.م في ' + monthName(prevKey) + ': ' +
      diffLine(now.total, prev.total, monthName(prevKey)) + '</p>';
    if (prev2.total > 0) {
      cmp += '<p class="rp-line">ومقابل ' + fmt(prev2.total) + ' ج.م في ' + monthName(prev2Key) + ': ' +
        diffLine(now.total, prev2.total, monthName(prev2Key)) + '</p>';
    } else {
      cmp += '<p class="rp-line">' + monthName(prev2Key) + ' فيه ' + fmt(prev2.total) + ' ج.م بس، فمش هقارن بيه.</p>';
    }
    cmp += '</section>';
    cards.push(cmp);

    var catRows = Object.keys(now.byCat).map(function (id) {
      return { id: id, v: now.byCat[id] };
    }).sort(function (x, y) { return y.v - x.v; }).slice(0, 3);
    var top3 = '<section class="card"><div class="card-head"><h2>أكبر 3 تصنيفات</h2>' +
      '<span class="muted">' + name + '</span></div>';
    if (!catRows.length) {
      top3 += '<p class="rp-line">مفيش تصنيفات في ' + name + '.</p>';
    } else {
      top3 += catRows.map(function (r) {
        var c = catById(r.id);
        var pct = now.total > 0 ? Math.round(r.v / now.total * 100) : 0;
        return '<div class="rp-cat"><span>' + c.em + ' ' + esc(c.name) + '</span>' +
          '<span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>';
      }).join('');
    }
    top3 += '</section>';
    cards.push(top3);

    var deltas = [];
    var ids = {};
    Object.keys(now.byCat).forEach(function (k) { ids[k] = 1; });
    Object.keys(prev.byCat).forEach(function (k) { ids[k] = 1; });
    Object.keys(ids).forEach(function (k) {
      deltas.push({ id: k, d: (now.byCat[k] || 0) - (prev.byCat[k] || 0) });
    });
    deltas.sort(function (x, y) { return y.d - x.d; });
    var biggest = deltas.length && deltas[0].d > 0.5 ? deltas[0] : null;

    if (prev.count === 0) {
      cards.push('<section class="card"><div class="card-head"><h2>أكبر زيادة</h2></div>' +
        '<p class="rp-line">' + monthName(prevKey) + ' مفيهوش مصروفات، فمش هقدر أقول إيه اللي زاد. سجّل شهرين على الأقل عشان المقارنة تبان.</p></section>');
      cards.push('<section class="card"><div class="card-head"><h2>توصية</h2></div>' +
        '<p class="rp-tip">لسه مفيش تاريخ كفاية للنصيحة. لما يبقى عندك شهرين ببيانات هقولك على التصنيف اللي زاد ولو رجعته توفر كام.</p></section>');
    } else {
      var growCard = '<section class="card"><div class="card-head"><h2>أكبر زيادة</h2></div>';
      if (biggest) {
        var bc = catById(biggest.id);
        growCard += '<p class="rp-big rp-up">' + bc.em + ' ' + esc(bc.name) + '</p>' +
          '<p class="rp-line">زادت <b>' + fmt(biggest.d) + ' ج.م</b> عن ' + monthName(prevKey) + '.</p>';
      } else {
        growCard += '<p class="rp-line">مفيش تصنيف زاد عن ' + monthName(prevKey) + '. كل التصنيفات زي ما هي أو أقل.</p>';
      }
      growCard += '</section>';
      cards.push(growCard);

      var tips = '';
      if (biggest) {
        var c2 = catById(biggest.id);
        tips += '<p class="rp-tip">لو رجّعت ' + esc(c2.name) + ' لمستوى ' + monthName(prevKey) +
          ' توفر ~' + fmt(biggest.d) + ' ج.م.</p>';
      }
      var positive = deltas.filter(function (x) { return x.d > 0.5; });
      if (positive.length > 1) {
        var other = positive[1];
        var oc = catById(other.id);
        tips += '<p class="rp-tip">و' + esc(oc.name) + ' زادت ' + fmt(other.d) + ' ج.م برضه، لو رجّعتها توفر نفس المبلغ.</p>';
      }
      if (!tips) {
        tips = '<p class="rp-tip">مصروفك في ' + name + ' ' +
          (now.total <= prev.total ? 'أقل من ' + monthName(prevKey) + ' بـ ' + fmt(prev.total - now.total) + ' ج.م، كمّل كده.'
            : 'قرّب من ' + monthName(prevKey) + '.') + '</p>';
      }
      cards.push('<section class="card"><div class="card-head"><h2>توصية</h2></div>' + tips + '</section>');
    }

    el.reportBox.innerHTML = cards.join('');
  }

  function renderProductSuggestions() {
    if (!el.prodList) return;
    var seen = {}, names = [];
    for (var i = 0; i < state.expenses.length; i++) {
      var n = state.expenses[i].product;
      if (n && !seen[n]) { seen[n] = 1; names.push(n); }
    }
    el.prodList.innerHTML = names.slice(0, 50).map(function (n) {
      return '<option value="' + esc(n) + '"></option>';
    }).join('');
  }

  function renderAll() { renderTotals(); renderList(); renderMonths(); renderDateHint(); renderProducts(); renderProductSuggestions(); renderReport(); renderRec(); renderSaving(); }

  /* ---------- form ---------- */

  function setEdit(id) {
    var e = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === id) e = state.expenses[i];
    if (!e) return;
    editingId = id;
    el.amount.value = String(e.amount);
    el.note.value = e.note || '';
    el.date.value = e.date;
    el.prodName.value = e.product || '';
    el.prodQty.value = e.qty ? fmtQty(e.qty) : '';
    el.prodUnit.value = e.unit || 'كيلو';
    selectedCat = e.cat;
    selectedPay = e.pay;
    renderChips();
    el.saveBtn.textContent = 'حفظ التعديل';
    el.cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    el.amount.focus();
  }

  function resetForm(keepCat) {
    editingId = null;
    el.amount.value = '';
    el.note.value = '';
    autoGrow();
    el.date.value = todayISO();
    if (el.prodName) el.prodName.value = '';
    if (el.prodQty) el.prodQty.value = '';
    if (el.prodUnit) el.prodUnit.value = 'كيلو';
    if (!keepCat) selectedCat = CATS[0].id;
    selectedPay = PAYS[0];
    renderChips();
    el.saveBtn.textContent = 'سجّل المصروف';
    el.cancelBtn.hidden = true;
  }

  function onSave() {
    var amount = parseAmount(el.amount.value);
    if (!amount || amount <= 0) {
      toast('اكتب المبلغ الأول', true);
      el.amount.focus();
      return;
    }
    var date = isISO(el.date.value) ? el.date.value : todayISO();
    var product = el.prodName ? el.prodName.value.trim().slice(0, 40) : '';
    var qtyRaw = el.prodQty ? String(el.prodQty.value).replace(/[\u0660-\u0669]/g, function (d) { return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d)); }).replace(',', '.') : '';
    var qty = parseFloat(qtyRaw);
    if (!isFinite(qty) || qty <= 0) qty = null;
    var unit = el.prodUnit && UNITS.indexOf(el.prodUnit.value) >= 0 ? el.prodUnit.value : 'كيلو';

    if (editingId) {
      for (var i = 0; i < state.expenses.length; i++) {
        if (state.expenses[i].id === editingId) {
          state.expenses[i].amount = Math.round(amount * 100) / 100;
          state.expenses[i].cat = selectedCat;
          state.expenses[i].note = el.note.value.trim().slice(0, 200);
          state.expenses[i].date = date;
          state.expenses[i].pay = selectedPay;
          state.expenses[i].product = product;
          state.expenses[i].qty = product ? qty : null;
          state.expenses[i].unit = product ? unit : '';
        }
      }
      persist();
      resetForm(false);
      var moved = monthOf(state.expenses.filter(function (x) { return x.id === editingId; })[0] || { date: date });
      viewMonth = moved;
      renderAll();
      toast('تم تعديل المصروف ✓');
      return;
    }

    state.expenses.push({
      id: uid(),
      amount: Math.round(amount * 100) / 100,
      cat: selectedCat,
      note: el.note.value.trim().slice(0, 200),
      date: date,
      pay: selectedPay,
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      created: Date.now()
    });
    persist();
    var savedMonth = date.slice(0, 7);
    resetForm(true);
    viewMonth = savedMonth;
    renderAll();
    toast(savedMonth === thisMonth()
      ? ('تم تسجيل ' + fmt(amount) + ' ج.م ✓')
      : ('تم تسجيل ' + fmt(amount) + ' ج.م في ' + monthName(savedMonth) + ' ✓'));
  }

  var pendingDelete = null;

  function onDelete(id) {
    var e = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === id) e = state.expenses[i];
    if (!e) return;
    pendingDelete = id;
    el.confirmText.textContent = 'تحذف ' + catById(e.cat).name + ' بمبلغ ' + fmt(e.amount) + ' ج.م؟';
    el.sheet.hidden = false;
  }

  function closeSheet() {
    el.sheet.hidden = true;
    pendingDelete = null;
  }

  function doDelete() {
    if (!pendingDelete) return;
    var id = pendingDelete;
    closeSheet();
    state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    persist();
    if (editingId === id) resetForm(false);
    renderAll();
    toast('تم الحذف');
  }

  /* ---------- export / import ---------- */

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1200);
  }

  function exportJSON() {
    var payload = { app: 'masrofy', version: 1, exportedAt: new Date().toISOString(), expenses: sorted() };
    download('masrofy-' + todayISO() + '.json', JSON.stringify(payload, null, 2), 'application/json');
    toast('تم تصدير الملف');
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function exportCSV() {
    var lines = ['التاريخ,التصنيف,البيان,المبلغ,طريقة الدفع,ملاحظات,المنتج,الكمية,الوحدة'];
    sorted().forEach(function (e) {
      lines.push([e.date, catById(e.cat).name, e.note, e.amount, e.pay, '',
        e.product || '', e.qty ? fmtQty(e.qty) : '', e.unit || ''].map(csvCell).join(','));
    });
    download('masrofy-' + todayISO() + '.csv', '\uFEFF' + lines.join('\r\n'), 'text/csv');
    toast('تم تصدير CSV');
  }

  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; } else q = false;
        } else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (ch !== '\r') cur += ch;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  function catByName(name) {
    var n = String(name || '').trim();
    for (var i = 0; i < CATS.length; i++) if (CATS[i].name === n) return CATS[i].id;
    return 'other';
  }

  function contentKey(e) { return [e.date, e.cat, e.amount, e.note, e.product || '', e.qty || '', e.unit || ''].join('|'); }

  function mergeExpenses(incoming) {
    var seen = {};
    state.expenses.forEach(function (e) { seen[contentKey(e)] = true; });
    var ids = {};
    state.expenses.forEach(function (e) { ids[e.id] = true; });
    var added = 0;
    incoming.forEach(function (raw) {
      var n = normalize(raw);
      if (!n) return;
      if (ids[n.id]) n.id = uid();
      var k = contentKey(n);
      if (seen[k]) return;
      seen[k] = true;
      ids[n.id] = true;
      state.expenses.push(n);
      added++;
    });
    return added;
  }

  function onImportFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      var added = 0;
      try {
        var trimmed = text.replace(/^\uFEFF/, '').trim();
        if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
          var data = JSON.parse(trimmed);
          var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
          added = mergeExpenses(arr);
        } else {
          var rows = parseCSV(trimmed);
          var cols = { date: 0, cat: 1, note: 2, amount: 3, pay: 4, product: -1, qty: -1, unit: -1 };
          if (rows.length && /التاريخ/.test(rows[0][0] || '')) {
            var head = rows[0].map(function (c) { return String(c).trim(); });
            rows.shift();
            cols.date = head.indexOf('التاريخ');
            cols.cat = head.indexOf('التصنيف');
            cols.note = head.indexOf('البيان');
            cols.amount = head.indexOf('المبلغ');
            cols.pay = head.indexOf('طريقة الدفع');
            cols.product = head.indexOf('المنتج');
            cols.qty = head.indexOf('الكمية');
            cols.unit = head.indexOf('الوحدة');
          }
          function at(r, i) { return i >= 0 && i < r.length ? String(r[i] || '').trim() : ''; }
          var list = rows.filter(function (r) { return r.length >= 2 && at(r, cols.date); }).map(function (r) {
            return {
              date: at(r, cols.date).replace(/\//g, '-'),
              cat: catByName(at(r, cols.cat)),
              amount: parseAmount(at(r, cols.amount)),
              pay: PAYS.indexOf(at(r, cols.pay)) >= 0 ? at(r, cols.pay) : PAYS[0],
              note: at(r, cols.note) || '',
              product: at(r, cols.product),
              qty: at(r, cols.qty) ? parseAmount(at(r, cols.qty)) : null,
              unit: at(r, cols.unit)
            };
          });
          added = mergeExpenses(list);
        }
        persist();
        renderAll();
        toast(added ? 'تم استيراد ' + added + ' مصروف ✓' : 'مفيش حاجة جديدة في الملف', !added);
      } catch (err) {
        toast('الملف مش مقروء', true);
      }
    };
    reader.onerror = function () { toast('مش قادر أقرا الملف', true); };
    reader.readAsText(file, 'utf-8');
  }

  /* ---------- events ---------- */

  el.catChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.getAttribute('data-cat');
    renderChips();
  });

  el.payChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pay]');
    if (!b) return;
    selectedPay = b.getAttribute('data-pay');
    renderChips();
  });

  el.saveBtn.addEventListener('click', onSave);
  el.cancelBtn.addEventListener('click', function () { resetForm(false); renderAll(); });

  el.amount.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { ev.preventDefault(); onSave(); }
  });

  el.list.addEventListener('click', function (ev) {
    var del = ev.target.closest('[data-del]');
    if (del) { ev.stopPropagation(); onDelete(del.getAttribute('data-del')); return; }
    var item = ev.target.closest('[data-id]');
    if (item) setEdit(item.getAttribute('data-id'));
  });

  [el.prevMonth, el.prevMonth2, el.prevMonth3].forEach(function (b) {
    if (b) b.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  });
  [el.nextMonth, el.nextMonth2, el.nextMonth3].forEach(function (b) {
    if (b) b.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });
  });
  if (el.monthsList) {
    el.monthsList.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-month]') : null;
      if (b) setMonth(b.getAttribute('data-month'));
    });
  }

  el.confirmYes.addEventListener('click', doDelete);
  el.confirmNo.addEventListener('click', closeSheet);
  el.sheet.addEventListener('click', function (ev) { if (ev.target === el.sheet) closeSheet(); });

  el.exportJson.addEventListener('click', exportJSON);
  el.exportCsv.addEventListener('click', exportCSV);
  el.importBtn.addEventListener('click', function () { el.importFile.click(); });
  el.importFile.addEventListener('change', function () {
    if (el.importFile.files && el.importFile.files[0]) onImportFile(el.importFile.files[0]);
    el.importFile.value = '';
  });

  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    installPrompt = ev;
    el.installBtn.hidden = false;
  });
  el.installBtn.addEventListener('click', function () {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then(function () { installPrompt = null; el.installBtn.hidden = true; });
  });


  /* ---------- prices (gold + fx) ---------- */

  var FX_NAMES = { USD: 'دولار أمريكي', EUR: 'يورو', SAR: 'ريال سعودي', AED: 'درهم إماراتي', GBP: 'جنيه إسترليني' };

  function priceRow(label, value, unit) {
    return '<div class="prow"><span class="pl">' + esc(label) + '</span>' +
      '<span class="pv">' + esc(value) + (unit ? '<span class="pu">' + esc(unit) + '</span>' : '') + '</span></div>';
  }

  function arTime(d) {
    var h = d.getHours() % 12 || 12;
    var m = d.getMinutes();
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + (d.getHours() < 12 ? 'ص' : 'م');
  }

  function freshLabel(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var day = new Date(d.getTime());
    day.setHours(0, 0, 0, 0);
    var diff = Math.round((today - day) / 86400000);
    if (diff === 0) return 'النهاردة ' + arTime(d);
    if (diff === 1) return 'امبارح ' + arTime(d);
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' · ' + arTime(d);
  }

  function setAge(node, iso, stale) {
    if (!node) return;
    var when = freshLabel(iso);
    node.textContent = when ? ('آخر تحديث: ' + when) : '';
    node.className = 'muted' + (stale ? ' pold' : '');
  }

  function setSource(node, src, fallback) {
    if (!node) return;
    if (!src || !src.name) { node.textContent = ''; return; }
    var txt = 'المصدر: ' + src.name + (src.note ? ' · ' + src.note : '');
    if (src.updated_at) {
      var d = new Date(src.updated_at);
      if (!isNaN(d.getTime())) txt += ' · تحديث الموقع ' + arTime(d);
    }
    node.textContent = txt;
    node.className = 'src' + (fallback ? ' srcwarn' : '');
  }

  function setNote(node, text) {
    if (node) node.textContent = text;
  }

  function fxDelta(p) {
    var u = p.usd_change || {};
    var prev = typeof u.previous_close === 'number' ? u.previous_close : null;
    var cur = p.fx && typeof p.fx.USD === 'number' ? p.fx.USD : null;
    var threshold = typeof u.threshold === 'number' ? u.threshold : 0.5;
    var delta = typeof u.delta === 'number' ? u.delta : (prev !== null && cur !== null ? cur - prev : null);
    if (delta === null) return null;
    delta = Math.round(delta * 100) / 100;
    var when = '';
    if (u.previous_date) {
      var d = new Date(u.previous_date + 'T00:00:00');
      var y = new Date();
      y.setHours(0, 0, 0, 0);
      y.setDate(y.getDate() - 1);
      if (!isNaN(d.getTime()) && d.getTime() === y.getTime()) when = 'عن امبارح';
      else if (!isNaN(d.getTime())) when = 'عن ' + d.getDate() + '/' + (d.getMonth() + 1);
    }
    var tone = delta > 0.0001 ? 'up' : (delta < -0.0001 ? 'down' : 'flat');
    var arrow = tone === 'up' ? '\u25B2' : (tone === 'down' ? '\u25BC' : '\u00B7');
    var num = (delta > 0 ? '+' : delta < 0 ? '-' : '') + Math.abs(delta).toFixed(2);
    return {
      tone: tone, arrow: arrow, num: num, when: when, delta: delta,
      threshold: threshold, alert: Math.abs(delta) >= threshold - 1e-9
    };
  }

  function renderPrices(p) {
    if (!p || !p.gold) throw new Error('bad');
    var g = p.gold;
    var rows = [];
    if (g.g24) rows.push(priceRow('عيار 24', fmt(g.g24), 'ج.م / جرام'));
    if (g.g21) rows.push(priceRow('عيار 21', fmt(g.g21), 'ج.م / جرام'));
    if (g.g18) rows.push(priceRow('عيار 18', fmt(g.g18), 'ج.م / جرام'));
    if (g.pound) rows.push(priceRow('الجنيه الذهب', fmt(g.pound), 'ج.م'));
    if (g.ounce_usd) rows.push(priceRow('الأونصة عالمي', fmt(g.ounce_usd), '$'));
    el.goldRows.innerHTML = rows.join('');

    var fx = p.fx || {};
    var usd = fxDelta(p);
    el.fxRows.innerHTML = Object.keys(FX_NAMES).filter(function (k) { return fx[k]; }).map(function (k) {
      if (k !== 'USD' || !usd) return priceRow(FX_NAMES[k], fmt(fx[k]), 'ج.م');
      var cls = 'prow has-delta' + (usd.alert ? ' palert ' + usd.tone : '');
      return '<div class="' + cls + '">' +
        '<span class="pl">' + esc(FX_NAMES[k]) +
          '<span class="psub"><span class="pdelta ' + usd.tone + '">' + esc(usd.arrow + ' ' + usd.num) + '</span>' +
          (usd.when ? '<span class="pwhen">' + esc(usd.when) + '</span>' : '') +
        '</span></span>' +
        '<span class="pv">' + esc(fmt(fx[k])) + '<span class="pu">ج.م</span></span></div>';
    }).join('');

    if (el.fxAlert) {
      if (usd && usd.alert) {
        el.fxAlert.hidden = false;
        el.fxAlert.className = 'fx-alert ' + usd.tone;
        el.fxAlert.textContent = 'الدولار ' + (usd.tone === 'up' ? 'زاد' : 'نزل') + ' ' + usd.num +
          ' جنيه' + (usd.when ? ' ' + usd.when : '') + ' - أكتر من ' + usd.threshold + ' جنيه';
      } else {
        el.fxAlert.hidden = true;
        el.fxAlert.className = 'fx-alert';
        el.fxAlert.textContent = '';
      }
    }

    var hours = NaN;
    if (p.updated_at) {
      var t = Date.parse(p.updated_at);
      if (!isNaN(t)) hours = (Date.now() - t) / 3600000;
    }
    var limit = p.stale_after_hours || 3;
    var stale = !isNaN(hours) && hours > limit;
    setAge(el.goldAge, p.updated_at, stale);
    setAge(el.fxAge, p.updated_at, stale);
    setSource(el.goldSrc, p.source_gold, p.source_gold && /احتياطي/.test(p.source_gold.name || ''));
    setSource(el.fxSrc, p.source_fx, p.source_fx && /احتياطي/.test(p.source_fx.name || ''));
    var staleText = 'الأسعار دي قديمة (أقدم من ' + limit + ' ساعات) - خدها كمؤشر بس.';
    var estimatedText = 'أسعار الدهب دي محسوبة من الأونصة والدولار (تقريبية) لأن سعر الصاغة مش متاح.';
    setNote(el.goldNote, p.estimated ? estimatedText : (stale ? staleText : 'سعر الجرام في السوق المصري، والأونصة بالسعر العالمي.'));
    var thr = usd ? usd.threshold : 0.5;
    setNote(el.fxNote, stale ? staleText
      : 'سعر العملة بالجنيه المصري. التنبيه بيظهر لما الدولار يتحرك ' + thr + ' جنيه أو أكتر عن آخر سعر.');
  }

  function pricesUnavailable() {
    el.goldRows.innerHTML = '';
    el.fxRows.innerHTML = '';
    if (el.fxAlert) { el.fxAlert.hidden = true; el.fxAlert.textContent = ''; }
    setAge(el.goldAge, '', false);
    setAge(el.fxAge, '', false);
    setSource(el.goldSrc, null, false);
    setSource(el.fxSrc, null, false);
    var msg = 'الأسعار غير متاحة دلوقتي - هتظهر أول ما النت يرجع.';
    setNote(el.goldNote, msg);
    setNote(el.fxNote, msg);
  }

  function loadPrices() {
    if (!window.fetch) { pricesUnavailable(); return; }
    fetch('prices.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (p) { renderPrices(p); })
      .catch(function () { pricesUnavailable(); });
  }

  /* ---------- tabs ---------- */

  var TABS = ['expenses', 'gold', 'fx', 'products', 'summary'];

  function showTab(name) {
    if (TABS.indexOf(name) < 0) name = 'expenses';
    TABS.forEach(function (t) {
      var view = document.getElementById('view-' + t);
      if (view) view.hidden = (t !== name);
    });
    var buttons = document.querySelectorAll('.tab');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-selected', buttons[i].getAttribute('data-view') === name ? 'true' : 'false');
    }
    window.scrollTo(0, 0);
  }

  var tabbar = document.querySelector('.tabbar');
  if (tabbar) {
    tabbar.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-view]') : null;
      if (!b) return;
      showTab(b.getAttribute('data-view'));
    });
  }

  /* ---------- المصروفات المتكررة: الشيت ---------- */

  var recCat = selectedCat;

  function renderRecCats() {
    if (!el.recCats) return;
    el.recCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-reccat="' + c.id + '" aria-pressed="' +
        (c.id === recCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
  }

  function openRecSheet() {
    if (!el.recSheet) return;
    el.recAmount.value = '';
    el.recDay.value = '1';
    el.recNote.value = '';
    recCat = selectedCat;
    renderRecCats();
    el.recSheet.hidden = false;
    setTimeout(function () { el.recAmount.focus(); }, 60);
  }

  function closeRecSheet() { if (el.recSheet) el.recSheet.hidden = true; }

  if (el.recAddBtn) el.recAddBtn.addEventListener('click', openRecSheet);
  if (el.recCancel) el.recCancel.addEventListener('click', closeRecSheet);
  if (el.recCats) el.recCats.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-reccat]') : null;
    if (!b) return;
    recCat = b.getAttribute('data-reccat');
    renderRecCats();
  });
  if (el.recSave) el.recSave.addEventListener('click', function () {
    var amount = parseAmount(el.recAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.recAmount.focus(); return; }
    var day = parseInt(el.recDay.value, 10);
    if (!isFinite(day) || day < 1 || day > 31) { toast('اكتب يوم من 1 لـ 31', true); el.recDay.focus(); return; }
    var item = normalizeRec({ id: uid(), amount: amount, cat: recCat, note: el.recNote.value, day: day, pay: selectedPay, on: true, from: todayISO().slice(0, 7) });
    state.recurring = state.recurring || [];
    state.recurring.push(item);
    persist();
    closeRecSheet();
    var made = runRecurring();
    renderAll();
    toast(made ? ('اتسجل ' + made + ' مصروف متكرر ✓') : 'اتحفظ المتكرر ✓');
  });
  if (el.recList) el.recList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-recdel]') : null;
    if (del) {
      var id = del.getAttribute('data-recdel');
      state.recurring = (state.recurring || []).filter(function (r) { return r.id !== id; });
      persist();
      renderRec();
      toast('اتحذف المتكرر');
      return;
    }
    var tog = ev.target.closest ? ev.target.closest('[data-rectog]') : null;
    if (tog) {
      var rid = tog.getAttribute('data-rectog');
      (state.recurring || []).forEach(function (r) { if (r.id === rid) r.on = (r.on === false); });
      persist();
      var made = runRecurring();
      renderAll();
      toast(made ? ('اتسجل ' + made + ' مصروف متكرر ✓') : 'اتحفظ التغيير ✓');
    }
  });

  /* ---------- هدف الادخار ---------- */

  function openGoalSheet() {
    if (!el.goalSheet) return;
    el.goalAmount.value = goalAmount() ? String(goalAmount()) : '';
    if (el.goalClear) el.goalClear.hidden = !goalAmount();
    el.goalSheet.hidden = false;
    setTimeout(function () { el.goalAmount.focus(); }, 60);
  }

  function closeGoalSheet() { if (el.goalSheet) el.goalSheet.hidden = true; }

  if (el.savingSlot) el.savingSlot.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('#goalSetBtn,#goalEditBtn') : null;
    if (b) openGoalSheet();
  });
  if (el.goalCancel) el.goalCancel.addEventListener('click', closeGoalSheet);
  if (el.goalSave) el.goalSave.addEventListener('click', function () {
    var amount = parseAmount(el.goalAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.goalAmount.focus(); return; }
    state.goal = normalizeGoal({ amount: amount, since: state.goal && state.goal.since ? state.goal.since : todayISO() });
    persist();
    closeGoalSheet();
    renderAll();
    toast('اتحفظ هدف الادخار ✓');
  });
  if (el.goalClear) el.goalClear.addEventListener('click', function () {
    state.goal = null;
    persist();
    closeGoalSheet();
    renderAll();
    toast('اتمسح الهدف');
  });

  /* ---------- boot ---------- */

  el.date.value = todayISO();
  renderChips();
  runRecurring();
  renderAll();
  loadPrices();

  el.note.addEventListener('input', autoGrow);
  autoGrow();
  if (el.updateBar) el.updateBar.addEventListener('click', hardUpdate);
  if (el.hardUpdate) el.hardUpdate.addEventListener('click', hardUpdate);
  if (location.search.indexOf('reset=') !== -1) hardUpdate();
  checkBuild();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkBuild();
  });
  if (el.appVersion) el.appVersion.textContent = 'الإصدار ' + VERSION;
  function showViewport() {
    if (!el.dbgView) return;
    var dpr = window.devicePixelRatio || 1;
    el.dbgView.textContent = 'عرض ' + Math.round(window.innerWidth) + ' · ' + dpr.toFixed(2) + 'x';
  }
  showViewport();
  window.addEventListener('resize', showViewport);
  window.addEventListener('orientationchange', showViewport);

  if ('serviceWorker' in navigator) {
    var reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js?v=' + VERSION, { updateViaCache: 'none' })
        .then(function (reg) {
          reg.update().catch(function () {});
          document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') reg.update().catch(function () {});
          });
        })
        .catch(function () {});
    });
  }
})();
(function () {
  'use strict';

  var KEY = 'masrofy_v1';
  var VERSION = '22';
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var CATS = [
    { id: 'benzine', name: 'بنزين', short: 'بنزين', em: '⛽' },
    { id: 'food',    name: 'أكل وخروجات', short: 'أكل', em: '🍔' },
    { id: 'smoke',   name: 'سجائر', short: 'سجائر', em: '🚬' },
    { id: 'phone',   name: 'موبايل وإنترنت', short: 'موبايل', em: '📱' },
    { id: 'home',    name: 'مصروف البيت', short: 'البيت', em: '🏠' },
    { id: 'valu',    name: 'قسط valU', short: 'valU', em: '🧾' },
    { id: 'visa',    name: 'فيزا الأهلي', short: 'الأهلي', em: '💳' },
    { id: 'gam3eya', name: 'جمعية', short: 'جمعية', em: '🤝' },
    { id: 'saving',  name: 'تحويلات/ادخار', short: 'ادخار', em: '💰' },
    { id: 'other',   name: 'أخرى', short: 'أخرى', em: '📦' }
  ];
  var PAYS = ['كاش', 'فيزا', 'محفظة'];
  var UNITS = ['كيلو', 'قطعة', 'لتر', 'علبة', 'كرتونة'];

  var el = {
    amount: document.getElementById('amount'),
    note: document.getElementById('note'),
    date: document.getElementById('date'),
    catChips: document.getElementById('catChips'),
    payChips: document.getElementById('payChips'),
    saveBtn: document.getElementById('saveBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    toast: document.getElementById('toast'),
    monthTotal: document.getElementById('monthTotal'),
    pillMonth: document.getElementById('pillMonth'),
    monthLabel: document.getElementById('monthLabel'),
    prevMonth: document.getElementById('prevMonth'),
    nextMonth: document.getElementById('nextMonth'),
    prevMonth2: document.getElementById('prevMonth2'),
    nextMonth2: document.getElementById('nextMonth2'),
    sumMonthLabel2: document.getElementById('sumMonthLabel2'),
    monthsCard: document.getElementById('monthsCard'),
    monthsList: document.getElementById('monthsList'),
    dateHint: document.getElementById('dateHint'),
    prodName: document.getElementById('prodName'),
    prodQty: document.getElementById('prodQty'),
    prodUnit: document.getElementById('prodUnit'),
    prodList: document.getElementById('prodList'),
    prevMonth3: document.getElementById('prevMonth3'),
    nextMonth3: document.getElementById('nextMonth3'),
    prodMonthLabel: document.getElementById('prodMonthLabel'),
    prodSpend: document.getElementById('prodSpend'),
    prodCount: document.getElementById('prodCount'),
    prodTop: document.getElementById('prodTop'),
    prodBox: document.getElementById('prodBox'),
    prodEmpty: document.getElementById('prodEmpty'),
    reportBox: document.getElementById('reportBox'),
    msTotal: document.getElementById('msTotal'),
    msCount: document.getElementById('msCount'),
    sumMonthLabel: document.getElementById('sumMonthLabel'),
    sumTotal2: document.getElementById('sumTotal2'),
    recList: document.getElementById('recList'),
    recAddBtn: document.getElementById('recAddBtn'),
    recSheet: document.getElementById('recSheet'),
    recAmount: document.getElementById('recAmount'),
    recCats: document.getElementById('recCats'),
    recDay: document.getElementById('recDay'),
    recNote: document.getElementById('recNote'),
    recSave: document.getElementById('recSave'),
    recCancel: document.getElementById('recCancel'),
    savingSlot: document.getElementById('savingSlot'),
    goalSheet: document.getElementById('goalSheet'),
    goalAmount: document.getElementById('goalAmount'),
    goalSave: document.getElementById('goalSave'),
    goalClear: document.getElementById('goalClear'),
    goalCancel: document.getElementById('goalCancel'),
    sumCount2: document.getElementById('sumCount2'),
    goldAge: document.getElementById('goldAge'),
    goldNote: document.getElementById('goldNote'),
    fxAge: document.getElementById('fxAge'),
    fxNote: document.getElementById('fxNote'),
    statTotal: document.getElementById('statTotal'),
    statCount: document.getElementById('statCount'),
    statTop: document.getElementById('statTop'),
    breakdown: document.getElementById('catBreakdown'),
    list: document.getElementById('list'),
    listCount: document.getElementById('listCount'),
    empty: document.getElementById('emptyState'),
    sheet: document.getElementById('confirmSheet'),
    confirmText: document.getElementById('confirmText'),
    confirmYes: document.getElementById('confirmYes'),
    confirmNo: document.getElementById('confirmNo'),
    exportJson: document.getElementById('exportJson'),
    exportCsv: document.getElementById('exportCsv'),
    importBtn: document.getElementById('importBtn'),
    importFile: document.getElementById('importFile'),
    installBtn: document.getElementById('installBtn'),
    pricesAge: document.getElementById('pricesAge'),
    goldRows: document.getElementById('goldRows'),
    fxRows: document.getElementById('fxRows'),
    fxAlert: document.getElementById('fxAlert'),
    goldSrc: document.getElementById('goldSrc'),
    fxSrc: document.getElementById('fxSrc'),
    pricesNote: document.getElementById('pricesNote'),
    appVersion: document.getElementById('appVersion'),
    dbgView: document.getElementById('dbgView'),
    updateBar: document.getElementById('updateBar'),
    hardUpdate: document.getElementById('hardUpdate')
  };

  var state = load();
  var viewMonth = todayISO().slice(0, 7);
  var editingId = null;
  var selectedCat = CATS[0].id;
  var selectedPay = PAYS[0];
  var toastTimer = null;
  var installPrompt = null;

  /* ---------- helpers ---------- */

  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO() { return ymd(new Date()); }
  function isISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function catById(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return CATS[CATS.length - 1];
  }

  function fmt(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    var neg = v < 0 ? '-' : '';
    var abs = Math.abs(v);
    var whole = Math.floor(abs);
    var cents = Math.round((abs - whole) * 100);
    var ws = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return neg + ws + (cents ? '.' + pad(cents) : '');
  }

  function parseAmount(raw) {
    var s = String(raw == null ? '' : raw).trim();
    s = s.replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    s = s.replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); });
    s = s.replace(/[,\u066C\s]/g, '').replace(/\u066B/g, '.');
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }

  function labelDate(iso) {
    if (!isISO(iso)) return '';
    if (iso === todayISO()) return 'النهاردة';
    var y = new Date(); y.setDate(y.getDate() - 1);
    if (iso === ymd(y)) return 'امبارح';
    var p = iso.split('-');
    return p[2] + '/' + p[1];
  }

  function monthName(key) {
    var p = key.split('-');
    return MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function monthOf(e) { return e.date.slice(0, 7); }

  function fmtQty(n) {
    var v = Math.round(n * 100) / 100;
    return String(v).replace(/\.0+$/, '');
  }

  function thisMonth() { return todayISO().slice(0, 7); }

  function shiftMonth(key, delta) {
    var p = key.split('-');
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1 + delta, 1);
    var m = d.getMonth() + 1;
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m;
  }

  function setMonth(key) {
    viewMonth = key;
    renderAll();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }


  function hardUpdate() {
    var done = false;
    function go() {
      if (done) return;
      done = true;
      location.replace(location.pathname + '?updated=' + Date.now());
    }
    var jobs = [];
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister(); }));
        }));
      }
    } catch (e) {}
    try {
      if (window.caches && window.caches.keys) {
        jobs.push(caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }));
      }
    } catch (e) {}
    if (jobs.length && window.Promise) {
      Promise.all(jobs).then(go).catch(go);
      setTimeout(go, 1200);
    } else {
      go();
    }
  }

  function checkBuild() {
    if (!window.fetch) return;
    fetch('version.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (v && v.version && String(v.version) !== VERSION && el.updateBar) {
          el.updateBar.hidden = false;
        }
      })
      .catch(function () {});
  }

  function autoGrow() {
    var t = el.note;
    if (!t || !t.style) return;
    t.style.height = 'auto';
    t.style.height = Math.max(92, Math.min(260, t.scrollHeight)) + 'px';
  }

  function toast(msg, isErr) {
    el.toast.textContent = msg;
    el.toast.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.className = 'toast'; }, 2600);
  }

  /* ---------- storage ---------- */

  function normalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    var cat = raw.cat && catById(raw.cat).id === raw.cat ? raw.cat : 'other';
    var date = isISO(raw.date) ? raw.date : todayISO();
    var product = typeof raw.product === 'string' ? raw.product.trim().slice(0, 40) : '';
    var qty = parseFloat(raw.qty);
    if (!isFinite(qty) || qty <= 0) qty = null;
    var unit = UNITS.indexOf(raw.unit) >= 0 ? raw.unit : 'كيلو';
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      cat: cat,
      note: typeof raw.note === 'string' ? raw.note.slice(0, 200) : '',
      date: date,
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      rec: typeof raw.rec === 'string' && raw.rec ? raw.rec : '',
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { expenses: [], recurring: [], goal: null };
      var data = JSON.parse(raw);
      var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var n = normalize(arr[i]);
        if (n) out.push(n);
      }
      var recs = [];
      var rawRecs = data && Array.isArray(data.recurring) ? data.recurring : [];
      for (var j = 0; j < rawRecs.length; j++) {
        var r = normalizeRec(rawRecs[j]);
        if (r) recs.push(r);
      }
      return { expenses: out, recurring: recs, goal: normalizeGoal(data && data.goal) };
    } catch (e) {
      return { expenses: [], recurring: [], goal: null };
    }
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, expenses: state.expenses, recurring: state.recurring || [], goal: state.goal || null }));
      return true;
    } catch (e) {
      toast('مش قادر أحفظ على الموبايل', true);
      return false;
    }
  }

  function sorted() {
    return state.expenses.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.created || 0) - (a.created || 0);
    });
  }

  /* ---------- المصروفات المتكررة ---------- */

  function normalizeGoal(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    return { amount: amount, since: typeof raw.since === 'string' ? raw.since : todayISO() };
  }

  function normalizeRec(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    var day = parseInt(raw.day, 10);
    if (!isFinite(day) || day < 1) day = 1;
    if (day > 31) day = 31;
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      cat: raw.cat && catById(raw.cat).id === raw.cat ? raw.cat : 'other',
      note: typeof raw.note === 'string' ? raw.note.slice(0, 120) : '',
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      day: day,
      on: raw.on !== false,
      from: typeof raw.from === 'string' && /^\d{4}-\d{2}$/.test(raw.from) ? raw.from : ''
    };
  }

  function monthsFrom(start, end) {
    var out = [], k = start, guard = 0;
    while (k <= end && guard++ < 240) { out.push(k); k = shiftMonth(k, 1); }
    return out;
  }

  // بيسجل المصروف المتكرر في الشهور اللي عدّت ومسجلهوش، من غير تكرار
  function runRecurring() {
    var list = state.recurring || [];
    if (!list.length) return 0;
    var today = todayISO(), curKey = today.slice(0, 7), made = 0;
    list.forEach(function (r) {
      if (r.on === false) return;
      var start = r.from || curKey;
      if (start > curKey) start = curKey;
      monthsFrom(start, curKey).forEach(function (mk) {
        var day = Math.min(r.day || 1, daysInMonth(mk));
        var date = mk + '-' + pad(day);
        if (date > today) return;
        var exists = state.expenses.some(function (e) { return e.rec === r.id && e.date.slice(0, 7) === mk; });
        if (exists) return;
        var made1 = normalize({
          id: uid(), date: date, cat: r.cat, amount: r.amount, note: r.note, pay: r.pay, rec: r.id
        });
        if (made1) { state.expenses.push(made1); made++; }
      });
    });
    if (made) persist();
    return made;
  }

  function savedIn(mk) {
    var t = 0;
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.cat === 'saving' && monthOf(e) === mk) t += e.amount;
    }
    return Math.round(t * 100) / 100;
  }

  function goalAmount() {
    return state.goal && state.goal.amount > 0 ? state.goal.amount : 0;
  }

  function renderSaving() {
    if (!el.savingSlot) return;
    var mk = viewMonth;
    var goal = goalAmount();
    var saved = savedIn(mk);
    var name = monthName(mk);
    var head = '<div class="card-head"><h2>هدف الادخار</h2><span class="muted">' + name + '</span></div>';
    if (!goal) {
      el.savingSlot.innerHTML = '<section class="card">' + head +
        '<p class="rp-line">مفيش هدف ادخار لسه. حدد مبلغ شهري وأنا أحسبلك وصلت لكام.</p>' +
        '<button id="goalSetBtn" class="primary" type="button">حدد هدف الادخار</button></section>';
      el.savingSlot.hidden = false;
      return;
    }
    var pct = Math.round(saved / goal * 100);
    var done = saved >= goal;
    var width = Math.min(100, Math.max(0, pct));
    var left = Math.max(0, Math.round((goal - saved) * 100) / 100);
    var dim = daysInMonth(mk);
    var dEl = daysElapsed(mk);
    var rest = dim - dEl;
    var line = done
      ? ('وصلت للهدف ✓' + (saved > goal ? (' وزوّدت ' + fmt(Math.round(saved - goal)) + ' ج.م.') : ''))
      : ('فاضل ' + fmt(left) + ' ج.م' + (rest > 0 ? (' و' + rest + ' يوم على آخر الشهر.') : '.'));
    el.savingSlot.innerHTML = '<section class="card">' + head +
      '<p class="rp-big">' + fmt(saved) + ' <span class="goal-of">من ' + fmt(goal) + ' ج.م</span></p>' +
      '<div class="goal-bar"><span class="' + (done ? 'full' : '') + '" style="width:' + width + '%"></span></div>' +
      '<p class="rp-line">' + pct + '% من الهدف · ' + line + '</p>' +
      '<p class="hint">بحسب اللي بتسجله في تصنيف 💰 تحويلات/ادخار.</p>' +
      '<button id="goalEditBtn" class="ghost" type="button">عدّل الهدف</button></section>';
    el.savingSlot.hidden = false;
  }

  function renderRec() {
    if (!el.recList) return;
    var list = state.recurring || [];
    if (!list.length) {
      el.recList.innerHTML = '<p class="empty">مفيش حاجة متكررة. ضيف الأقساط والاشتراكات مرة واحدة وهتتسجل لوحدها كل شهر في يومها.</p>';
      return;
    }
    el.recList.innerHTML = list.map(function (r) {
      var c = catById(r.cat);
      return '<div class="rrow' + (r.on === false ? ' off' : '') + '">' +
        '<button type="button" class="rtoggle" data-rectog="' + esc(r.id) + '" aria-pressed="' + (r.on === false ? 'false' : 'true') + '">' +
          '<span class="rem">' + c.em + '</span>' +
          '<span class="rtxt"><span class="rname">' + esc(c.name) + (r.note ? ' · ' + esc(r.note) : '') + '</span>' +
          '<span class="rsub">يوم ' + (r.day || 1) + ' من الشهر · ' + (r.on === false ? 'موقوف' : 'شغال') + '</span></span>' +
          '<b class="ramt">' + fmt(r.amount) + '</b>' +
        '</button>' +
        '<button type="button" class="del" data-recdel="' + esc(r.id) + '" aria-label="حذف المتكرر">✕</button>' +
        '</div>';
    }).join('');
  }

  /* ---------- render ---------- */

  function renderChips() {
    el.catChips.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === selectedCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
    el.payChips.innerHTML = PAYS.map(function (p) {
      return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' +
        (p === selectedPay ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  function renderTotals() {
    var mk = viewMonth;
    var total = 0, count = 0, byCat = {};
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.date.slice(0, 7) !== mk) continue;
      total += e.amount; count++;
      byCat[e.cat] = (byCat[e.cat] || 0) + e.amount;
    }
    el.monthTotal.textContent = fmt(total);
    el.monthLabel.textContent = monthName(mk);
    if (el.pillMonth) el.pillMonth.textContent = mk === thisMonth() ? 'الشهر ده' : monthName(mk);
    if (el.sumMonthLabel) el.sumMonthLabel.textContent = monthName(mk);
    if (el.sumMonthLabel2) el.sumMonthLabel2.textContent = monthName(mk);
    if (el.sumTotal2) el.sumTotal2.textContent = fmt(total);
    if (el.sumCount2) el.sumCount2.textContent = String(count);
    if (el.msTotal) el.msTotal.textContent = fmt(total);
    if (el.msCount) el.msCount.textContent = String(count);
    el.statTotal.textContent = fmt(total) + ' ج.م';
    el.statCount.textContent = String(count);

    var topId = null, topVal = 0;
    for (var k in byCat) if (byCat[k] > topVal) { topVal = byCat[k]; topId = k; }
    el.statTop.textContent = topId ? catById(topId).name : '-';

    var rows = CATS.map(function (c) {
      var v = byCat[c.id] || 0;
      return { c: c, v: v };
    }).filter(function (r) { return r.v > 0; })
      .sort(function (a, b) { return b.v - a.v; });

    if (!rows.length) {
      el.breakdown.innerHTML = '<p class="empty">مفيش مصروفات في ' + esc(monthName(viewMonth)) + '.</p>';
      return;
    }
    el.breakdown.innerHTML = rows.map(function (r) {
      var pct = total > 0 ? Math.round(r.v / total * 100) : 0;
      return '<div class="bd"><div class="bd-top"><b>' + r.c.em + ' ' + esc(r.c.name) +
        '</b><span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div></div>';
    }).join('');
  }

  function renderList() {
    var items = sorted().filter(function (e) { return monthOf(e) === viewMonth; });
    el.listCount.textContent = items.length ? items.length + ' مصروف' : '';
    el.empty.hidden = items.length > 0;
    el.empty.textContent = viewMonth === thisMonth()
      ? 'لسه مفيش مصروفات مسجلة. ابدأ بأول واحد من فوق.'
      : 'مفيش مصروفات في ' + monthName(viewMonth) + '. جرّب شهر تاني من فوق.';
    el.list.innerHTML = items.map(function (e) {
      var c = catById(e.cat);
      var sub = [labelDate(e.date), e.pay, e.note].filter(Boolean).join(' · ');
      if (e.rec) sub += ' · متكرر';
      return '<li class="item" data-id="' + esc(e.id) + '">' +
        '<span class="em">' + c.em + '</span>' +
        '<span><span class="nm">' + esc(c.name) + '</span><br><span class="sub">' + esc(sub) + '</span></span>' +
        '<span class="amt">' + fmt(e.amount) + '</span>' +
        '<button type="button" class="del" data-del="' + esc(e.id) + '" aria-label="حذف">✕</button>' +
        '</li>';
    }).join('');
  }

  function renderMonths() {
    if (!el.monthsList || !el.monthsCard) return;
    var map = {};
    for (var i = 0; i < state.expenses.length; i++) {
      var k = monthOf(state.expenses[i]);
      map[k] = (map[k] || 0) + state.expenses[i].amount;
    }
    var keys = Object.keys(map).sort().reverse();
    if (!keys.length) {
      el.monthsCard.hidden = true;
      el.monthsList.innerHTML = '';
      return;
    }
    el.monthsCard.hidden = false;
    el.monthsList.innerHTML = keys.map(function (k) {
      return '<button type="button" class="mrow' + (k === viewMonth ? ' cur' : '') + '" data-month="' + k + '">' +
        '<span>' + esc(monthName(k)) + '</span><b>' + fmt(map[k]) + ' ج.م</b></button>';
    }).join('');
  }

  function renderDateHint() {
    if (!el.dateHint) return;
    var onOther = viewMonth !== thisMonth();
    el.dateHint.hidden = !onOther;
    if (onOther) {
      el.dateHint.textContent = 'أنت بتتفرج على ' + monthName(viewMonth) +
        '. التاريخ فوق هو اللي المصروف هيتسجل بيه، غيّره لو عايزه في الشهر ده.';
    }
  }

  function renderProducts() {
    if (!el.prodBox) return;
    var byName = {}, order = [];
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== viewMonth || !e.product) continue;
      var key = e.product;
      if (!byName[key]) {
        byName[key] = { name: key, spend: 0, count: 0, units: {}, unitOrder: [] };
        order.push(key);
      }
      var p = byName[key];
      p.spend += e.amount;
      p.count++;
      if (e.qty) {
        var u = e.unit || 'كيلو';
        if (!p.units[u]) { p.units[u] = { qty: 0, spend: 0 }; p.unitOrder.push(u); }
        p.units[u].qty += e.qty;
        p.units[u].spend += e.amount;
      }
    }

    var list = order.map(function (k) { return byName[k]; })
      .sort(function (x, y) { return y.spend - x.spend; });

    var totalSpend = 0;
    list.forEach(function (p) { totalSpend += p.spend; });
    if (el.prodMonthLabel) el.prodMonthLabel.textContent = monthName(viewMonth);
    if (el.prodSpend) el.prodSpend.textContent = fmt(totalSpend);
    if (el.prodCount) el.prodCount.textContent = String(list.length);

    if (!list.length) {
      el.prodBox.innerHTML = '';
      if (el.prodTop) el.prodTop.textContent = 'لسه مفيش منتجات في ' + monthName(viewMonth) + '.';
      if (el.prodEmpty) {
        el.prodEmpty.hidden = false;
        el.prodEmpty.textContent = 'مفيش منتجات مسجلة في ' + monthName(viewMonth) + '. سجّل مصروف واكتب اسم المنتج والكمية.';
      }
      return;
    }
    if (el.prodEmpty) el.prodEmpty.hidden = true;

    var top = list.slice().sort(function (x, y) {
      if (y.count !== x.count) return y.count - x.count;
      return y.spend - x.spend;
    })[0];
    if (el.prodTop) {
      var topUnits = top.unitOrder.map(function (u) {
        return fmtQty(top.units[u].qty) + ' ' + u;
      }).join(' + ');
      el.prodTop.textContent = top.name + ' · ' + top.count + ' مرة' + (topUnits ? ' · ' + topUnits : '') +
        ' · ' + fmt(top.spend) + ' ج.م';
    }

    el.prodBox.innerHTML = list.map(function (p) {
      var chips = p.unitOrder.map(function (u) {
        return '<span class="pu-chip">' + esc(fmtQty(p.units[u].qty) + ' ' + u) + ' · ' + esc(fmt(p.units[u].spend)) + ' ج.م</span>';
      }).join('');
      return '<div class="prow has-delta">' +
        '<span class="pl">' + esc(p.name) +
          '<span class="psub"><span class="pwhen">' + esc(p.count + ' مرة') + '</span></span>' +
        '</span>' +
        '<span class="pv">' + esc(fmt(p.spend)) + '<span class="pu">ج.م</span></span>' +
        '</div>' +
        (chips ? '<div class="prod-units">' + chips + '</div>' : '');
    }).join('');
  }


  /* ---------- report ---------- */

  function monthStats(mk) {
    var out = { total: 0, count: 0, byCat: {} };
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== mk) continue;
      out.total += e.amount;
      out.count++;
      out.byCat[e.cat] = (out.byCat[e.cat] || 0) + e.amount;
    }
    return out;
  }

  function daysInMonth(mk) {
    var p = mk.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10), 0).getDate();
  }

  function daysElapsed(mk) {
    if (mk === thisMonth()) return new Date().getDate();
    return mk < thisMonth() ? daysInMonth(mk) : 0;
  }

  function diffLine(nowVal, thenVal, thenName) {
    var d = Math.round((nowVal - thenVal) * 100) / 100;
    if (thenVal <= 0) return 'مفيش بيانات في ' + thenName + '، فمش هقدر أقارن.';
    var pct = Math.round(Math.abs(d) / thenVal * 100);
    if (Math.abs(d) < 0.5) return 'زي ' + thenName + ' تقريباً.';
    return (d > 0 ? 'زاد ' : 'قل ') + fmt(Math.abs(d)) + ' ج.م (' + pct + '%).';
  }

  function renderReport() {
    if (!el.reportBox) return;
    var now = monthStats(viewMonth);
    var prevKey = shiftMonth(viewMonth, -1);
    var prev2Key = shiftMonth(viewMonth, -2);
    var prev = monthStats(prevKey);
    var prev2 = monthStats(prev2Key);
    var name = monthName(viewMonth);
    var days = daysElapsed(viewMonth);
    var dim = daysInMonth(viewMonth);
    var cards = [];

    if (days > 0 && now.total > 0) {
      var perDay = now.total / days;
      var projected = perDay * dim;
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2>' +
        '<span class="muted">يوم ' + days + ' من ' + dim + '</span></div>' +
        '<p class="rp-big">' + fmt(Math.round(perDay)) + ' ج.م في اليوم</p>' +
        '<p class="rp-line">على المعدل ده، ' + name + ' هيقفل على <b>' + fmt(Math.round(projected)) + ' ج.م</b>.</p>' +
        '</section>');
    } else if (days > 0) {
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2></div>' +
        '<p class="rp-line">مفيش مصروفات في ' + name + ' لحد دلوقتي، فمفيش معدل أحسبه.</p></section>');
    } else {
      cards.push('<section class="card"><div class="card-head"><h2>معدل الصرف</h2></div>' +
        '<p class="rp-line">' + name + ' لسه ما بدأش.</p></section>');
    }

    var goal = goalAmount();
    if (goal > 0) {
      var savedNow = savedIn(viewMonth);
      var dimS = daysInMonth(viewMonth);
      var dS = daysElapsed(viewMonth);
      var expected = dimS > 0 ? Math.round(goal * dS / dimS) : 0;
      var sc = '<section class="card"><div class="card-head"><h2>الادخار</h2>' +
        '<span class="muted">هدفك ' + fmt(goal) + ' ج.م</span></div>';
      if (savedNow >= goal) {
        sc += '<p class="rp-big">' + fmt(savedNow) + ' ج.م</p>' +
          '<p class="rp-line">هدف ' + name + ' اتغطى كامل ✓ لو كمّلت كده كل شهر يبقى تمام.</p>';
      } else if (dS === 0) {
        sc += '<p class="rp-line">' + name + ' لسه ما بدأش، فمفيش حاجة أحسبها.</p>';
      } else {
        var gap = Math.round((goal - savedNow) * 100) / 100;
        sc += '<p class="rp-big">' + fmt(savedNow) + ' ج.م</p>' +
          '<p class="rp-line">عشان توصل للهدف، المفروض تكون وفّرت <b>' + fmt(expected) + ' ج.م</b> لحد يوم ' +
          dS + '، وفاضل <b>' + fmt(gap) + ' ج.م</b>.</p>' +
          '<p class="rp-tip">' + (savedNow >= expected
            ? 'ماشي في السكة، إنت أحسن من المعدل المطلوب.'
            : 'إنت ورا المعدل المطلوب بـ ' + fmt(Math.round((expected - savedNow) * 100) / 100) +
              ' ج.م. سجّل ' + fmt(gap) + ' ج.م في تصنيف تحويلات/ادخار قبل آخر الشهر وتوصل.') + '</p>';
      }
      sc += '</section>';
      cards.push(sc);
    }

    var cmp = '<section class="card"><div class="card-head"><h2>المقارنة</h2></div>' +
      '<p class="rp-big">' + fmt(now.total) + ' ج.م</p>' +
      '<p class="rp-line">مقابل ' + fmt(prev.total) + ' ج.م في ' + monthName(prevKey) + ': ' +
      diffLine(now.total, prev.total, monthName(prevKey)) + '</p>';
    if (prev2.total > 0) {
      cmp += '<p class="rp-line">ومقابل ' + fmt(prev2.total) + ' ج.م في ' + monthName(prev2Key) + ': ' +
        diffLine(now.total, prev2.total, monthName(prev2Key)) + '</p>';
    } else {
      cmp += '<p class="rp-line">' + monthName(prev2Key) + ' فيه ' + fmt(prev2.total) + ' ج.م بس، فمش هقارن بيه.</p>';
    }
    cmp += '</section>';
    cards.push(cmp);

    var catRows = Object.keys(now.byCat).map(function (id) {
      return { id: id, v: now.byCat[id] };
    }).sort(function (x, y) { return y.v - x.v; }).slice(0, 3);
    var top3 = '<section class="card"><div class="card-head"><h2>أكبر 3 تصنيفات</h2>' +
      '<span class="muted">' + name + '</span></div>';
    if (!catRows.length) {
      top3 += '<p class="rp-line">مفيش تصنيفات في ' + name + '.</p>';
    } else {
      top3 += catRows.map(function (r) {
        var c = catById(r.id);
        var pct = now.total > 0 ? Math.round(r.v / now.total * 100) : 0;
        return '<div class="rp-cat"><span>' + c.em + ' ' + esc(c.name) + '</span>' +
          '<span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>';
      }).join('');
    }
    top3 += '</section>';
    cards.push(top3);

    var deltas = [];
    var ids = {};
    Object.keys(now.byCat).forEach(function (k) { ids[k] = 1; });
    Object.keys(prev.byCat).forEach(function (k) { ids[k] = 1; });
    Object.keys(ids).forEach(function (k) {
      deltas.push({ id: k, d: (now.byCat[k] || 0) - (prev.byCat[k] || 0) });
    });
    deltas.sort(function (x, y) { return y.d - x.d; });
    var biggest = deltas.length && deltas[0].d > 0.5 ? deltas[0] : null;

    if (prev.count === 0) {
      cards.push('<section class="card"><div class="card-head"><h2>أكبر زيادة</h2></div>' +
        '<p class="rp-line">' + monthName(prevKey) + ' مفيهوش مصروفات، فمش هقدر أقول إيه اللي زاد. سجّل شهرين على الأقل عشان المقارنة تبان.</p></section>');
      cards.push('<section class="card"><div class="card-head"><h2>توصية</h2></div>' +
        '<p class="rp-tip">لسه مفيش تاريخ كفاية للنصيحة. لما يبقى عندك شهرين ببيانات هقولك على التصنيف اللي زاد ولو رجعته توفر كام.</p></section>');
    } else {
      var growCard = '<section class="card"><div class="card-head"><h2>أكبر زيادة</h2></div>';
      if (biggest) {
        var bc = catById(biggest.id);
        growCard += '<p class="rp-big rp-up">' + bc.em + ' ' + esc(bc.name) + '</p>' +
          '<p class="rp-line">زادت <b>' + fmt(biggest.d) + ' ج.م</b> عن ' + monthName(prevKey) + '.</p>';
      } else {
        growCard += '<p class="rp-line">مفيش تصنيف زاد عن ' + monthName(prevKey) + '. كل التصنيفات زي ما هي أو أقل.</p>';
      }
      growCard += '</section>';
      cards.push(growCard);

      var tips = '';
      if (biggest) {
        var c2 = catById(biggest.id);
        tips += '<p class="rp-tip">لو رجّعت ' + esc(c2.name) + ' لمستوى ' + monthName(prevKey) +
          ' توفر ~' + fmt(biggest.d) + ' ج.م.</p>';
      }
      var positive = deltas.filter(function (x) { return x.d > 0.5; });
      if (positive.length > 1) {
        var other = positive[1];
        var oc = catById(other.id);
        tips += '<p class="rp-tip">و' + esc(oc.name) + ' زادت ' + fmt(other.d) + ' ج.م برضه، لو رجّعتها توفر نفس المبلغ.</p>';
      }
      if (!tips) {
        tips = '<p class="rp-tip">مصروفك في ' + name + ' ' +
          (now.total <= prev.total ? 'أقل من ' + monthName(prevKey) + ' بـ ' + fmt(prev.total - now.total) + ' ج.م، كمّل كده.'
            : 'قرّب من ' + monthName(prevKey) + '.') + '</p>';
      }
      cards.push('<section class="card"><div class="card-head"><h2>توصية</h2></div>' + tips + '</section>');
    }

    el.reportBox.innerHTML = cards.join('');
  }

  function renderProductSuggestions() {
    if (!el.prodList) return;
    var seen = {}, names = [];
    for (var i = 0; i < state.expenses.length; i++) {
      var n = state.expenses[i].product;
      if (n && !seen[n]) { seen[n] = 1; names.push(n); }
    }
    el.prodList.innerHTML = names.slice(0, 50).map(function (n) {
      return '<option value="' + esc(n) + '"></option>';
    }).join('');
  }

  function renderAll() { renderTotals(); renderList(); renderMonths(); renderDateHint(); renderProducts(); renderProductSuggestions(); renderReport(); renderRec(); renderSaving(); }

  /* ---------- form ---------- */

  function setEdit(id) {
    var e = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === id) e = state.expenses[i];
    if (!e) return;
    editingId = id;
    el.amount.value = String(e.amount);
    el.note.value = e.note || '';
    el.date.value = e.date;
    el.prodName.value = e.product || '';
    el.prodQty.value = e.qty ? fmtQty(e.qty) : '';
    el.prodUnit.value = e.unit || 'كيلو';
    selectedCat = e.cat;
    selectedPay = e.pay;
    renderChips();
    el.saveBtn.textContent = 'حفظ التعديل';
    el.cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    el.amount.focus();
  }

  function resetForm(keepCat) {
    editingId = null;
    el.amount.value = '';
    el.note.value = '';
    autoGrow();
    el.date.value = todayISO();
    if (el.prodName) el.prodName.value = '';
    if (el.prodQty) el.prodQty.value = '';
    if (el.prodUnit) el.prodUnit.value = 'كيلو';
    if (!keepCat) selectedCat = CATS[0].id;
    selectedPay = PAYS[0];
    renderChips();
    el.saveBtn.textContent = 'سجّل المصروف';
    el.cancelBtn.hidden = true;
  }

  function onSave() {
    var amount = parseAmount(el.amount.value);
    if (!amount || amount <= 0) {
      toast('اكتب المبلغ الأول', true);
      el.amount.focus();
      return;
    }
    var date = isISO(el.date.value) ? el.date.value : todayISO();
    var product = el.prodName ? el.prodName.value.trim().slice(0, 40) : '';
    var qtyRaw = el.prodQty ? String(el.prodQty.value).replace(/[\u0660-\u0669]/g, function (d) { return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d)); }).replace(',', '.') : '';
    var qty = parseFloat(qtyRaw);
    if (!isFinite(qty) || qty <= 0) qty = null;
    var unit = el.prodUnit && UNITS.indexOf(el.prodUnit.value) >= 0 ? el.prodUnit.value : 'كيلو';

    if (editingId) {
      for (var i = 0; i < state.expenses.length; i++) {
        if (state.expenses[i].id === editingId) {
          state.expenses[i].amount = Math.round(amount * 100) / 100;
          state.expenses[i].cat = selectedCat;
          state.expenses[i].note = el.note.value.trim().slice(0, 200);
          state.expenses[i].date = date;
          state.expenses[i].pay = selectedPay;
          state.expenses[i].product = product;
          state.expenses[i].qty = product ? qty : null;
          state.expenses[i].unit = product ? unit : '';
        }
      }
      persist();
      resetForm(false);
      var moved = monthOf(state.expenses.filter(function (x) { return x.id === editingId; })[0] || { date: date });
      viewMonth = moved;
      renderAll();
      toast('تم تعديل المصروف ✓');
      return;
    }

    state.expenses.push({
      id: uid(),
      amount: Math.round(amount * 100) / 100,
      cat: selectedCat,
      note: el.note.value.trim().slice(0, 200),
      date: date,
      pay: selectedPay,
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      created: Date.now()
    });
    persist();
    var savedMonth = date.slice(0, 7);
    resetForm(true);
    viewMonth = savedMonth;
    renderAll();
    toast(savedMonth === thisMonth()
      ? ('تم تسجيل ' + fmt(amount) + ' ج.م ✓')
      : ('تم تسجيل ' + fmt(amount) + ' ج.م في ' + monthName(savedMonth) + ' ✓'));
  }

  var pendingDelete = null;

  function onDelete(id) {
    var e = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === id) e = state.expenses[i];
    if (!e) return;
    pendingDelete = id;
    el.confirmText.textContent = 'تحذف ' + catById(e.cat).name + ' بمبلغ ' + fmt(e.amount) + ' ج.م؟';
    el.sheet.hidden = false;
  }

  function closeSheet() {
    el.sheet.hidden = true;
    pendingDelete = null;
  }

  function doDelete() {
    if (!pendingDelete) return;
    var id = pendingDelete;
    closeSheet();
    state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    persist();
    if (editingId === id) resetForm(false);
    renderAll();
    toast('تم الحذف');
  }

  /* ---------- export / import ---------- */

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1200);
  }

  function exportJSON() {
    var payload = { app: 'masrofy', version: 1, exportedAt: new Date().toISOString(), expenses: sorted() };
    download('masrofy-' + todayISO() + '.json', JSON.stringify(payload, null, 2), 'application/json');
    toast('تم تصدير الملف');
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function exportCSV() {
    var lines = ['التاريخ,التصنيف,البيان,المبلغ,طريقة الدفع,ملاحظات,المنتج,الكمية,الوحدة'];
    sorted().forEach(function (e) {
      lines.push([e.date, catById(e.cat).name, e.note, e.amount, e.pay, '',
        e.product || '', e.qty ? fmtQty(e.qty) : '', e.unit || ''].map(csvCell).join(','));
    });
    download('masrofy-' + todayISO() + '.csv', '\uFEFF' + lines.join('\r\n'), 'text/csv');
    toast('تم تصدير CSV');
  }

  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; } else q = false;
        } else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (ch !== '\r') cur += ch;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  function catByName(name) {
    var n = String(name || '').trim();
    for (var i = 0; i < CATS.length; i++) if (CATS[i].name === n) return CATS[i].id;
    return 'other';
  }

  function contentKey(e) { return [e.date, e.cat, e.amount, e.note, e.product || '', e.qty || '', e.unit || ''].join('|'); }

  function mergeExpenses(incoming) {
    var seen = {};
    state.expenses.forEach(function (e) { seen[contentKey(e)] = true; });
    var ids = {};
    state.expenses.forEach(function (e) { ids[e.id] = true; });
    var added = 0;
    incoming.forEach(function (raw) {
      var n = normalize(raw);
      if (!n) return;
      if (ids[n.id]) n.id = uid();
      var k = contentKey(n);
      if (seen[k]) return;
      seen[k] = true;
      ids[n.id] = true;
      state.expenses.push(n);
      added++;
    });
    return added;
  }

  function onImportFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      var added = 0;
      try {
        var trimmed = text.replace(/^\uFEFF/, '').trim();
        if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
          var data = JSON.parse(trimmed);
          var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
          added = mergeExpenses(arr);
        } else {
          var rows = parseCSV(trimmed);
          var cols = { date: 0, cat: 1, note: 2, amount: 3, pay: 4, product: -1, qty: -1, unit: -1 };
          if (rows.length && /التاريخ/.test(rows[0][0] || '')) {
            var head = rows[0].map(function (c) { return String(c).trim(); });
            rows.shift();
            cols.date = head.indexOf('التاريخ');
            cols.cat = head.indexOf('التصنيف');
            cols.note = head.indexOf('البيان');
            cols.amount = head.indexOf('المبلغ');
            cols.pay = head.indexOf('طريقة الدفع');
            cols.product = head.indexOf('المنتج');
            cols.qty = head.indexOf('الكمية');
            cols.unit = head.indexOf('الوحدة');
          }
          function at(r, i) { return i >= 0 && i < r.length ? String(r[i] || '').trim() : ''; }
          var list = rows.filter(function (r) { return r.length >= 2 && at(r, cols.date); }).map(function (r) {
            return {
              date: at(r, cols.date).replace(/\//g, '-'),
              cat: catByName(at(r, cols.cat)),
              amount: parseAmount(at(r, cols.amount)),
              pay: PAYS.indexOf(at(r, cols.pay)) >= 0 ? at(r, cols.pay) : PAYS[0],
              note: at(r, cols.note) || '',
              product: at(r, cols.product),
              qty: at(r, cols.qty) ? parseAmount(at(r, cols.qty)) : null,
              unit: at(r, cols.unit)
            };
          });
          added = mergeExpenses(list);
        }
        persist();
        renderAll();
        toast(added ? 'تم استيراد ' + added + ' مصروف ✓' : 'مفيش حاجة جديدة في الملف', !added);
      } catch (err) {
        toast('الملف مش مقروء', true);
      }
    };
    reader.onerror = function () { toast('مش قادر أقرا الملف', true); };
    reader.readAsText(file, 'utf-8');
  }

  /* ---------- events ---------- */

  el.catChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.getAttribute('data-cat');
    renderChips();
  });

  el.payChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pay]');
    if (!b) return;
    selectedPay = b.getAttribute('data-pay');
    renderChips();
  });

  el.saveBtn.addEventListener('click', onSave);
  el.cancelBtn.addEventListener('click', function () { resetForm(false); renderAll(); });

  el.amount.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { ev.preventDefault(); onSave(); }
  });

  el.list.addEventListener('click', function (ev) {
    var del = ev.target.closest('[data-del]');
    if (del) { ev.stopPropagation(); onDelete(del.getAttribute('data-del')); return; }
    var item = ev.target.closest('[data-id]');
    if (item) setEdit(item.getAttribute('data-id'));
  });

  [el.prevMonth, el.prevMonth2, el.prevMonth3].forEach(function (b) {
    if (b) b.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  });
  [el.nextMonth, el.nextMonth2, el.nextMonth3].forEach(function (b) {
    if (b) b.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });
  });
  if (el.monthsList) {
    el.monthsList.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-month]') : null;
      if (b) setMonth(b.getAttribute('data-month'));
    });
  }

  el.confirmYes.addEventListener('click', doDelete);
  el.confirmNo.addEventListener('click', closeSheet);
  el.sheet.addEventListener('click', function (ev) { if (ev.target === el.sheet) closeSheet(); });

  el.exportJson.addEventListener('click', exportJSON);
  el.exportCsv.addEventListener('click', exportCSV);
  el.importBtn.addEventListener('click', function () { el.importFile.click(); });
  el.importFile.addEventListener('change', function () {
    if (el.importFile.files && el.importFile.files[0]) onImportFile(el.importFile.files[0]);
    el.importFile.value = '';
  });

  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    installPrompt = ev;
    el.installBtn.hidden = false;
  });
  el.installBtn.addEventListener('click', function () {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then(function () { installPrompt = null; el.installBtn.hidden = true; });
  });


  /* ---------- prices (gold + fx) ---------- */

  var FX_NAMES = { USD: 'دولار أمريكي', EUR: 'يورو', SAR: 'ريال سعودي', AED: 'درهم إماراتي', GBP: 'جنيه إسترليني' };

  function priceRow(label, value, unit) {
    return '<div class="prow"><span class="pl">' + esc(label) + '</span>' +
      '<span class="pv">' + esc(value) + (unit ? '<span class="pu">' + esc(unit) + '</span>' : '') + '</span></div>';
  }

  function arTime(d) {
    var h = d.getHours() % 12 || 12;
    var m = d.getMinutes();
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + (d.getHours() < 12 ? 'ص' : 'م');
  }

  function freshLabel(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var day = new Date(d.getTime());
    day.setHours(0, 0, 0, 0);
    var diff = Math.round((today - day) / 86400000);
    if (diff === 0) return 'النهاردة ' + arTime(d);
    if (diff === 1) return 'امبارح ' + arTime(d);
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' · ' + arTime(d);
  }

  function setAge(node, iso, stale) {
    if (!node) return;
    var when = freshLabel(iso);
    node.textContent = when ? ('آخر تحديث: ' + when) : '';
    node.className = 'muted' + (stale ? ' pold' : '');
  }

  function setSource(node, src, fallback) {
    if (!node) return;
    if (!src || !src.name) { node.textContent = ''; return; }
    var txt = 'المصدر: ' + src.name + (src.note ? ' · ' + src.note : '');
    if (src.updated_at) {
      var d = new Date(src.updated_at);
      if (!isNaN(d.getTime())) txt += ' · تحديث الموقع ' + arTime(d);
    }
    node.textContent = txt;
    node.className = 'src' + (fallback ? ' srcwarn' : '');
  }

  function setNote(node, text) {
    if (node) node.textContent = text;
  }

  function fxDelta(p) {
    var u = p.usd_change || {};
    var prev = typeof u.previous_close === 'number' ? u.previous_close : null;
    var cur = p.fx && typeof p.fx.USD === 'number' ? p.fx.USD : null;
    var threshold = typeof u.threshold === 'number' ? u.threshold : 0.5;
    var delta = typeof u.delta === 'number' ? u.delta : (prev !== null && cur !== null ? cur - prev : null);
    if (delta === null) return null;
    delta = Math.round(delta * 100) / 100;
    var when = '';
    if (u.previous_date) {
      var d = new Date(u.previous_date + 'T00:00:00');
      var y = new Date();
      y.setHours(0, 0, 0, 0);
      y.setDate(y.getDate() - 1);
      if (!isNaN(d.getTime()) && d.getTime() === y.getTime()) when = 'عن امبارح';
      else if (!isNaN(d.getTime())) when = 'عن ' + d.getDate() + '/' + (d.getMonth() + 1);
    }
    var tone = delta > 0.0001 ? 'up' : (delta < -0.0001 ? 'down' : 'flat');
    var arrow = tone === 'up' ? '\u25B2' : (tone === 'down' ? '\u25BC' : '\u00B7');
    var num = (delta > 0 ? '+' : delta < 0 ? '-' : '') + Math.abs(delta).toFixed(2);
    return {
      tone: tone, arrow: arrow, num: num, when: when, delta: delta,
      threshold: threshold, alert: Math.abs(delta) >= threshold - 1e-9
    };
  }

  function renderPrices(p) {
    if (!p || !p.gold) throw new Error('bad');
    var g = p.gold;
    var rows = [];
    if (g.g24) rows.push(priceRow('عيار 24', fmt(g.g24), 'ج.م / جرام'));
    if (g.g21) rows.push(priceRow('عيار 21', fmt(g.g21), 'ج.م / جرام'));
    if (g.g18) rows.push(priceRow('عيار 18', fmt(g.g18), 'ج.م / جرام'));
    if (g.pound) rows.push(priceRow('الجنيه الذهب', fmt(g.pound), 'ج.م'));
    if (g.ounce_usd) rows.push(priceRow('الأونصة عالمي', fmt(g.ounce_usd), '$'));
    el.goldRows.innerHTML = rows.join('');

    var fx = p.fx || {};
    var usd = fxDelta(p);
    el.fxRows.innerHTML = Object.keys(FX_NAMES).filter(function (k) { return fx[k]; }).map(function (k) {
      if (k !== 'USD' || !usd) return priceRow(FX_NAMES[k], fmt(fx[k]), 'ج.م');
      var cls = 'prow has-delta' + (usd.alert ? ' palert ' + usd.tone : '');
      return '<div class="' + cls + '">' +
        '<span class="pl">' + esc(FX_NAMES[k]) +
          '<span class="psub"><span class="pdelta ' + usd.tone + '">' + esc(usd.arrow + ' ' + usd.num) + '</span>' +
          (usd.when ? '<span class="pwhen">' + esc(usd.when) + '</span>' : '') +
        '</span></span>' +
        '<span class="pv">' + esc(fmt(fx[k])) + '<span class="pu">ج.م</span></span></div>';
    }).join('');

    if (el.fxAlert) {
      if (usd && usd.alert) {
        el.fxAlert.hidden = false;
        el.fxAlert.className = 'fx-alert ' + usd.tone;
        el.fxAlert.textContent = 'الدولار ' + (usd.tone === 'up' ? 'زاد' : 'نزل') + ' ' + usd.num +
          ' جنيه' + (usd.when ? ' ' + usd.when : '') + ' - أكتر من ' + usd.threshold + ' جنيه';
      } else {
        el.fxAlert.hidden = true;
        el.fxAlert.className = 'fx-alert';
        el.fxAlert.textContent = '';
      }
    }

    var hours = NaN;
    if (p.updated_at) {
      var t = Date.parse(p.updated_at);
      if (!isNaN(t)) hours = (Date.now() - t) / 3600000;
    }
    var limit = p.stale_after_hours || 3;
    var stale = !isNaN(hours) && hours > limit;
    setAge(el.goldAge, p.updated_at, stale);
    setAge(el.fxAge, p.updated_at, stale);
    setSource(el.goldSrc, p.source_gold, p.source_gold && /احتياطي/.test(p.source_gold.name || ''));
    setSource(el.fxSrc, p.source_fx, p.source_fx && /احتياطي/.test(p.source_fx.name || ''));
    var staleText = 'الأسعار دي قديمة (أقدم من ' + limit + ' ساعات) - خدها كمؤشر بس.';
    var estimatedText = 'أسعار الدهب دي محسوبة من الأونصة والدولار (تقريبية) لأن سعر الصاغة مش متاح.';
    setNote(el.goldNote, p.estimated ? estimatedText : (stale ? staleText : 'سعر الجرام في السوق المصري، والأونصة بالسعر العالمي.'));
    var thr = usd ? usd.threshold : 0.5;
    setNote(el.fxNote, stale ? staleText
      : 'سعر العملة بالجنيه المصري. التنبيه بيظهر لما الدولار يتحرك ' + thr + ' جنيه أو أكتر عن آخر سعر.');
  }

  function pricesUnavailable() {
    el.goldRows.innerHTML = '';
    el.fxRows.innerHTML = '';
    if (el.fxAlert) { el.fxAlert.hidden = true; el.fxAlert.textContent = ''; }
    setAge(el.goldAge, '', false);
    setAge(el.fxAge, '', false);
    setSource(el.goldSrc, null, false);
    setSource(el.fxSrc, null, false);
    var msg = 'الأسعار غير متاحة دلوقتي - هتظهر أول ما النت يرجع.';
    setNote(el.goldNote, msg);
    setNote(el.fxNote, msg);
  }

  function loadPrices() {
    if (!window.fetch) { pricesUnavailable(); return; }
    fetch('prices.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (p) { renderPrices(p); })
      .catch(function () { pricesUnavailable(); });
  }

  /* ---------- tabs ---------- */

  var TABS = ['expenses', 'gold', 'fx', 'products', 'summary'];

  function showTab(name) {
    if (TABS.indexOf(name) < 0) name = 'expenses';
    TABS.forEach(function (t) {
      var view = document.getElementById('view-' + t);
      if (view) view.hidden = (t !== name);
    });
    var buttons = document.querySelectorAll('.tab');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-selected', buttons[i].getAttribute('data-view') === name ? 'true' : 'false');
    }
    window.scrollTo(0, 0);
  }

  var tabbar = document.querySelector('.tabbar');
  if (tabbar) {
    tabbar.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-view]') : null;
      if (!b) return;
      showTab(b.getAttribute('data-view'));
    });
  }

  /* ---------- المصروفات المتكررة: الشيت ---------- */

  var recCat = selectedCat;

  function renderRecCats() {
    if (!el.recCats) return;
    el.recCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-reccat="' + c.id + '" aria-pressed="' +
        (c.id === recCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
  }

  function openRecSheet() {
    if (!el.recSheet) return;
    el.recAmount.value = '';
    el.recDay.value = '1';
    el.recNote.value = '';
    recCat = selectedCat;
    renderRecCats();
    el.recSheet.hidden = false;
    setTimeout(function () { el.recAmount.focus(); }, 60);
  }

  function closeRecSheet() { if (el.recSheet) el.recSheet.hidden = true; }

  if (el.recAddBtn) el.recAddBtn.addEventListener('click', openRecSheet);
  if (el.recCancel) el.recCancel.addEventListener('click', closeRecSheet);
  if (el.recCats) el.recCats.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-reccat]') : null;
    if (!b) return;
    recCat = b.getAttribute('data-reccat');
    renderRecCats();
  });
  if (el.recSave) el.recSave.addEventListener('click', function () {
    var amount = parseAmount(el.recAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.recAmount.focus(); return; }
    var day = parseInt(el.recDay.value, 10);
    if (!isFinite(day) || day < 1 || day > 31) { toast('اكتب يوم من 1 لـ 31', true); el.recDay.focus(); return; }
    var item = normalizeRec({ id: uid(), amount: amount, cat: recCat, note: el.recNote.value, day: day, pay: selectedPay, on: true, from: todayISO().slice(0, 7) });
    state.recurring = state.recurring || [];
    state.recurring.push(item);
    persist();
    closeRecSheet();
    var made = runRecurring();
    renderAll();
    toast(made ? ('اتسجل ' + made + ' مصروف متكرر ✓') : 'اتحفظ المتكرر ✓');
  });
  if (el.recList) el.recList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-recdel]') : null;
    if (del) {
      var id = del.getAttribute('data-recdel');
      state.recurring = (state.recurring || []).filter(function (r) { return r.id !== id; });
      persist();
      renderRec();
      toast('اتحذف المتكرر');
      return;
    }
    var tog = ev.target.closest ? ev.target.closest('[data-rectog]') : null;
    if (tog) {
      var rid = tog.getAttribute('data-rectog');
      (state.recurring || []).forEach(function (r) { if (r.id === rid) r.on = (r.on === false); });
      persist();
      var made = runRecurring();
      renderAll();
      toast(made ? ('اتسجل ' + made + ' مصروف متكرر ✓') : 'اتحفظ التغيير ✓');
    }
  });

  /* ---------- هدف الادخار ---------- */

  function openGoalSheet() {
    if (!el.goalSheet) return;
    el.goalAmount.value = goalAmount() ? String(goalAmount()) : '';
    if (el.goalClear) el.goalClear.hidden = !goalAmount();
    el.goalSheet.hidden = false;
    setTimeout(function () { el.goalAmount.focus(); }, 60);
  }

  function closeGoalSheet() { if (el.goalSheet) el.goalSheet.hidden = true; }

  if (el.savingSlot) el.savingSlot.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('#goalSetBtn,#goalEditBtn') : null;
    if (b) openGoalSheet();
  });
  if (el.goalCancel) el.goalCancel.addEventListener('click', closeGoalSheet);
  if (el.goalSave) el.goalSave.addEventListener('click', function () {
    var amount = parseAmount(el.goalAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.goalAmount.focus(); return; }
    state.goal = normalizeGoal({ amount: amount, since: state.goal && state.goal.since ? state.goal.since : todayISO() });
    persist();
    closeGoalSheet();
    renderAll();
    toast('اتحفظ هدف الادخار ✓');
  });
  if (el.goalClear) el.goalClear.addEventListener('click', function () {
    state.goal = null;
    persist();
    closeGoalSheet();
    renderAll();
    toast('اتمسح الهدف');
  });

  /* ---------- boot ---------- */

  el.date.value = todayISO();
  renderChips();
  runRecurring();
  renderAll();
  loadPrices();

  el.note.addEventListener('input', autoGrow);
  autoGrow();
  if (el.updateBar) el.updateBar.addEventListener('click', hardUpdate);
  if (el.hardUpdate) el.hardUpdate.addEventListener('click', hardUpdate);
  if (location.search.indexOf('reset=') !== -1) hardUpdate();
  checkBuild();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkBuild();
  });
  if (el.appVersion) el.appVersion.textContent = 'الإصدار ' + VERSION;
  function showViewport() {
    if (!el.dbgView) return;
    var dpr = window.devicePixelRatio || 1;
    el.dbgView.textContent = 'عرض ' + Math.round(window.innerWidth) + ' · ' + dpr.toFixed(2) + 'x';
  }
  showViewport();
  window.addEventListener('resize', showViewport);
  window.addEventListener('orientationchange', showViewport);

  if ('serviceWorker' in navigator) {
    var reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js?v=' + VERSION, { updateViaCache: 'none' })
        .then(function (reg) {
          reg.update().catch(function () {});
          document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') reg.update().catch(function () {});
          });
        })
        .catch(function () {});
    });
  }
})();
