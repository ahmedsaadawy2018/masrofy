(function () {
  'use strict';

  var KEY = 'masrofy_v1';
  var VERSION = '56';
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
    { id: 'other',   name: 'أخرى', short: 'أخرى', em: '📦' },
    { id: 'service', name: 'صيانة العربية', short: 'صيانة', em: '🔧' },
    { id: 'net', name: 'انترنت منزلى', short: 'انترنت منزلى', em: '🌐' },
    { id: 'hambaka', name: 'همبكة', short: 'همبكة', em: '🍽' },
    { id: 'workb', name: 'فطار الشغل', short: 'فطار الشغل', em: '🥪' },
    { id: 'homeout', name: 'خروجات بيت', short: 'خروجات بيت', em: '🏡' },
    { id: 'baby', name: 'البيبي', short: 'البيبي', em: '👶' }
  ];
  var PAYS = ['كاش', 'فيزا', 'محفظة'];
  var INCOME_KINDS = ['راتب', 'شغل حر', 'أخرى'];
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
    msLeft: document.getElementById('msLeft'),
    incMonthLabel: document.getElementById('incMonthLabel'),
    incMonthLabel2: document.getElementById('incMonthLabel2'),
    incTotal: document.getElementById('incTotal'),
    incCount: document.getElementById('incCount'),
    incListCount: document.getElementById('incListCount'),
    incAmount: document.getElementById('incAmount'),
    incNote: document.getElementById('incNote'),
    incDate: document.getElementById('incDate'),
    incChips: document.getElementById('incChips'),
    incSave: document.getElementById('incSave'),
    incList: document.getElementById('incList'),
    incEmpty: document.getElementById('incEmpty'),
    incLeft: document.getElementById('incLeft'),
    incLeftLine: document.getElementById('incLeftLine'),
    carMonthLabel: document.getElementById('carMonthLabel'),
    carSpend: document.getElementById('carSpend'),
    carCount: document.getElementById('carCount'),
    carAvg: document.getElementById('carAvg'),
    carCpk: document.getElementById('carCpk'),
    carDue: document.getElementById('carDue'),
    carAvgNote: document.getElementById('carAvgNote'),
    fillSheet: document.getElementById('fillSheet'),
    fillTotal: document.getElementById('fillTotal'),
    fillPpl: document.getElementById('fillPpl'),
    fillLitres: document.getElementById('fillLitres'),
    fillOdo: document.getElementById('fillOdo'),
    fillSave: document.getElementById('fillSave'),
    fillCancel: document.getElementById('fillCancel'),
    carOdo: document.getElementById('carOdo'),
    carKmMonth: document.getElementById('carKmMonth'),
    cfDate: document.getElementById('cfDate'),
    cfLitres: document.getElementById('cfLitres'),
    cfPpl: document.getElementById('cfPpl'),
    cfTotal: document.getElementById('cfTotal'),
    cfOdo: document.getElementById('cfOdo'),
    cfSave: document.getElementById('cfSave'),
    crOdo: document.getElementById('crOdo'),
    crDate: document.getElementById('crDate'),
    crSave: document.getElementById('crSave'),
    carReadList: document.getElementById('carReadList'),
    carReadEmpty: document.getElementById('carReadEmpty'),
    csDate: document.getElementById('csDate'),
    csIntervalKm: document.getElementById('csIntervalKm'),
    csIntervalMonths: document.getElementById('csIntervalMonths'),
    csCancel: document.getElementById('csCancel'),
    carDueList: document.getElementById('carDueList'),
    csWhat: document.getElementById('csWhat'),
    csCost: document.getElementById('csCost'),
    csOdo: document.getElementById('csOdo'),
    csDueKm: document.getElementById('csDueKm'),
    csDueDate: document.getElementById('csDueDate'),
    csSave: document.getElementById('csSave'),
    carFillList: document.getElementById('carFillList'),
    carFillEmpty: document.getElementById('carFillEmpty'),
    carSvcList: document.getElementById('carSvcList'),
    carSvcEmpty: document.getElementById('carSvcEmpty'),
    prevMonth5: document.getElementById('prevMonth5'),
    nextMonth5: document.getElementById('nextMonth5'),
    pdfBtn: document.getElementById('pdfBtn'),
    pdfFile: document.getElementById('pdfFile'),
    pdfPickBtn: document.getElementById('pdfPickBtn'),
    pdfPreview: document.getElementById('pdfPreview'),
    pdfNote: document.getElementById('pdfNote'),
    prevMonth4: document.getElementById('prevMonth4'),
    nextMonth4: document.getElementById('nextMonth4'),
    limitsSlot: document.getElementById('limitsSlot'),
    limitSheet: document.getElementById('limitSheet'),
    limitAmount: document.getElementById('limitAmount'),
    limitCats: document.getElementById('limitCats'),
    limitSave: document.getElementById('limitSave'),
    limitClear: document.getElementById('limitClear'),
    limitCancel: document.getElementById('limitCancel'),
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
  var catTouched = false, suggestTimer = null;
  function hideCatSuggest() {
    var h = document.getElementById('catSuggest');
    if (h) { h.hidden = true; h.textContent = ''; }
  }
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
  function isISO(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split('-').map(Number), y = p[0], m = p[1], d = p[2];
    var leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    var days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= days[m-1];
  }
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
    s = s.replace(/\s/g, '').replace(/\u066C/g, ',').replace(/\u066B/g, '.');
    // 1,234 = thousands; 24,50 = decimal comma, not 2450.
    if (s.indexOf(',') !== -1) {
      if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
      else if (/^[+-]?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
      else return 0;
    }
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return 0;
    var n = Number(s);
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
  // A budget allocation date is separate from the original transaction date.
  function actualDateValid(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var d = new Date(value + 'T00:00:00Z');
    return isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }
  function expenseActualDate(e) {
    if (actualDateValid(e.sourceDate)) return e.sourceDate;
    var date=e.date;
    if (!actualDateValid(date)) return date;
    // Older imports carried DD-MM in the note when allocated to another month.
    var match=/^([0-9]{2})-([0-9]{2})\s+/.exec(e.note || '');
    if (!match || match[1] !== date.slice(8,10) || match[2] === date.slice(5,7)) return date;
    var year=Number(date.slice(0,4)) - (Number(match[2]) > Number(date.slice(5,7)) ? 1 : 0);
    var source=String(year).padStart(4,'0') + '-' + match[2] + '-' + match[1];
    return actualDateValid(source) ? source : date;
  }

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
      sourceDate: actualDateValid(raw.sourceDate) ? raw.sourceDate : '',
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      rec: typeof raw.rec === 'string' && raw.rec ? raw.rec : '',
      carId: typeof raw.carId === 'string' && raw.carId ? raw.carId : '',
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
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
      var incs = [];
      var rawInc = data && Array.isArray(data.incomes) ? data.incomes : [];
      for (var q = 0; q < rawInc.length; q++) {
        var ni = normalizeIncome(rawInc[q]);
        if (ni) incs.push(ni);
      }
      var car = normalizeCar(data && data.car);
      var carSeeded = !!(data && data.carSeeded);
      return { expenses: out, recurring: recs, goal: normalizeGoal(data && data.goal), limits: normalizeLimits(data && data.limits), incomes: incs, car: car, carSeeded: carSeeded };
    } catch (e) {
      return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
    }
  }

  function persist() {
    try {
      syncFuelExpenses();
      localStorage.setItem(KEY, JSON.stringify({ version: 1, expenses: state.expenses, recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: state.car || { fills: [], services: [], readings: [] }, carSeeded: !!state.carSeeded }));
      return true;
    } catch (e) {
      toast('مش قادر أحفظ على الموبايل', true);
      return false;
    }
  }

  // Recovery guards explicit deletions only. Ordinary edits and imports do not rotate backups.
  var recoveryController = null, recoveryDraw = function () {};
  function recoveryRemove(mutate) {
    if (!recoveryController) { toast('الحذف متوقف: حماية الاسترجاع غير متاحة', true); return false; }
    return recoveryController.remove(mutate);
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

  function normalizeCar(raw) {
    var out = { fills: [], services: [], readings: [], fuelRate: 0 };
    if (!raw || typeof raw !== 'object') return out;
    var configured = parseFloat(raw.fuelRate);
    out.fuelRate = isFinite(configured) && configured >= 1 && configured <= 50 ? configured : 0;
    (Array.isArray(raw.fills) ? raw.fills : []).forEach(function (f) {
      if (!f || typeof f !== 'object') return;
      var litres = Math.round((parseFloat(f.litres) || 0) * 10000) / 10000;
      var total = Math.round((parseFloat(f.total) || 0) * 100) / 100;
      if (total <= 0) return;
      // Keep legacy fills even when litres were not supplied.
      var odo = parseFloat(f.odo);
      var km = parseFloat(f.km);
      out.fills.push({
        id: typeof f.id === 'string' && f.id ? f.id : uid(),
        date: isISO(f.date) ? f.date : todayISO(),
        litres: litres,
        ppl: Math.round((parseFloat(f.ppl) || (litres > 0 ? total / litres : 24.5)) * 100) / 100,
        total: total,
        km: isFinite(km) && km > 0 ? Math.round(km) : 0,
        estimateRate: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? parseFloat(f.estimateRate) : 0,
        estimatedKm: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? Math.round(litres * 100 / parseFloat(f.estimateRate)) : 0,
        expenseId: typeof f.expenseId === 'string' ? f.expenseId : '',
        autoFromExpense: f.autoFromExpense === true,
        litresEstimated: f.litresEstimated === true,
        odo: isFinite(odo) && odo > 0 ? Math.round(odo) : 0
      });
    });
    (Array.isArray(raw.services) ? raw.services : []).forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      var cost = Math.round((parseFloat(s.cost) || 0) * 100) / 100;
      var what = typeof s.what === 'string' ? s.what.trim().slice(0, 80) : '';
      if (!what && cost <= 0) return;
      var odo2 = parseFloat(s.odo);
      var dueKm = parseFloat(s.dueKm);
      out.services.push({
        id: typeof s.id === 'string' && s.id ? s.id : uid(),
        date: isISO(s.date) ? s.date : todayISO(),
        what: what || 'صيانة',
        cost: cost,
        odo: isFinite(odo2) && odo2 > 0 ? Math.round(odo2) : 0,
        dueKm: isFinite(dueKm) && dueKm > 0 ? Math.round(dueKm) : 0,
        dueDate: isISO(s.dueDate) ? s.dueDate : ''
      });
    });
    var byOdo = out.fills.filter(function (x) { return x.odo > 0; })
      .sort(function (x, y) { return x.odo - y.odo; });
    for (var q = 1; q < byOdo.length; q++) {
      if (!byOdo[q].km) {
        var dd = byOdo[q].odo - byOdo[q - 1].odo;
        if (dd > 0) byOdo[q].km = dd;
      }
    }
    (Array.isArray(raw.readings) ? raw.readings : []).forEach(function (r) {
      if (!r || typeof r !== 'object') return;
      var odo3 = parseFloat(r.odo);
      var kmR0 = parseFloat(r.km);
      if ((!isFinite(odo3) || odo3 <= 0) && (!isFinite(kmR0) || kmR0 <= 0)) return;
      if (!isFinite(odo3) || odo3 <= 0) odo3 = 0;
      var kmR = parseFloat(r.km);
      out.readings.push({
        id: typeof r.id === 'string' && r.id ? r.id : uid(),
        date: isISO(r.date) ? r.date : todayISO(),
        km: isFinite(kmR) && kmR > 0 ? Math.round(kmR) : 0,
        odo: Math.round(odo3)
      });
    });
    return out;
  }

  function carOf() {
    if (!state.car) state.car = { fills: [], services: [], readings: [] };
    if (!Array.isArray(state.car.readings)) state.car.readings = [];
    return state.car;
  }

  function carPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().services.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) { return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo); });
  }

  function carFills() {
    return carOf().fills.slice().sort(function (x, y) {
      return (x.odo || 0) - (y.odo || 0) || (x.date < y.date ? -1 : 1);
    });
  }

  var FUEL_PRICE_DEFAULT = 24.5;

  function lastFuelPrice() {
    var f = carOf().fills.slice().sort(function (x, y) {
      return (x.date < y.date ? 1 : (x.date > y.date ? -1 : 0)) || (y.odo - x.odo);
    });
    return f.length && f[0].ppl > 0 ? f[0].ppl : FUEL_PRICE_DEFAULT;
  }

  function carLatestOdo() {
    var max = 0;
    carPoints().forEach(function (p) { if (p.odo > max) max = p.odo; });
    return max;
  }

  function carOdoPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) {
      return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo);
    });
  }

  function fillDistance(d, expDate) {
    if (!d || !(d.odo > 0)) return { km: 0, state: 'noodo' };
    var pts = carOdoPoints();
    var next = null;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p.date > expDate || (p.date === expDate && p.odo > d.odo)) {
        if (!next || p.date < next.date || (p.date === next.date && p.odo < next.odo)) next = p;
      }
    }
    if (!next) return { km: 0, state: 'waiting' };
    if (next.odo <= d.odo) return { km: 0, state: 'bad', nextOdo: next.odo };
    return { km: next.odo - d.odo, state: 'ok', nextOdo: next.odo };
  }

  function benzineExpenses() {
    return state.expenses.filter(function (e) { return e.cat === 'benzine'; })
      .sort(function (x, y) { var xd=expenseActualDate(x), yd=expenseActualDate(y); return xd < yd ? 1 : (xd > yd ? -1 : 0); });
  }

  // Only creates fill metadata. Expenses remain the unique financial records.
  // Old manually entered fills are linked by existing IDs first, then by an
  // unambiguous amount/date match, never by amount alone.
  function syncFuelExpenses() {
    var car=carOf(), all=state.expenses, fills=car.fills;
    var fuel=all.filter(function(e){return e.cat === 'benzine' && e.amount > 0;});
    var claims=Object.create(null), byId=Object.create(null), live=Object.create(null);
    var changed=false;
    fills.forEach(function(f){byId[f.id]=f;});
    fuel.forEach(function(e){if(e.carId && byId[e.carId]) claims[e.carId]=e.id; else if(byId[e.id]) claims[e.id]=e.id;});
    fuel.forEach(function(e){
      live[e.id]=true;
      var d=(e.carId && byId[e.carId] && claims[e.carId]===e.id ? byId[e.carId]:null) ||
        (byId[e.id] && claims[e.id]===e.id ? byId[e.id]:null) ||
        fills.find(function(f){return f.expenseId===e.id && (!claims[f.id] || claims[f.id]===e.id);});
      var date=expenseActualDate(e), amount=Math.round(e.amount*100)/100;
      if (!d) {
        var possibles=fills.filter(function(f){
          return !claims[f.id] && !f.expenseId && f.date===date && Math.abs(f.total-amount)<0.01;
        });
        var similar=fuel.filter(function(other){return !other.carId && expenseActualDate(other)===date && Math.abs(other.amount-amount)<0.01;});
        if (possibles.length===1 && similar.length===1) d=possibles[0];
      }
      if (!d) {
        var id=byId[e.id] ? uid() : e.id;
        d={id:id,date:date,litres:0,ppl:FUEL_PRICE_DEFAULT,total:amount,odo:0,km:0,estimateRate:0,estimatedKm:0,autoFromExpense:true,litresEstimated:true};
        fills.push(d); byId[d.id]=d; changed=true;
      }
      claims[d.id]=e.id;
      function set(o,k,v){if(o[k]!==v){o[k]=v;changed=true;}}
      set(e,'carId',d.id);
      if(date!==e.date) set(e,'sourceDate',date);
      set(d,'expenseId',e.id);
      set(d,'date',date);
      var priorTotal=d.total;
      set(d,'total',amount);
      if (!(d.ppl>0)) set(d,'ppl',d.litres>0 ? Math.round(amount/d.litres*100)/100 : FUEL_PRICE_DEFAULT);
      if (!(d.litres>0)) set(d,'litresEstimated',true);
      if (!(d.litres>0) || (d.litresEstimated && Math.abs(priorTotal-amount)>0.001)) {
        set(d,'litres',Math.round(amount/d.ppl*10000)/10000);
      }
      if(d.estimateRate>=1 && d.estimateRate<=50) set(d,'estimatedKm',Math.round(d.litres*100/d.estimateRate));
    });
    // Remove metadata for explicitly reclassified/deleted expenses, not unrelated standalone fills.
    var kept=fills.filter(function(f){
      return !(f.expenseId && !live[f.expenseId]);
    });
    if(kept.length!==fills.length){car.fills=kept;changed=true;}
    all.forEach(function(e){
      if(e.cat!=='benzine' && e.carId && byId[e.carId] && !live[byId[e.carId].expenseId]) {e.carId='';changed=true;}
    });
    return changed;
  }

  function fillDetail(exp) {
    var f = carOf().fills;
    for (var i = 0; i < f.length; i++) {
      if (exp.carId && f[i].id === exp.carId) return f[i];
      if (f[i].id === exp.id) return f[i];
    }
    return null;
  }

  function carFillRows() {
    return benzineExpenses().map(function (exp) {
      return { exp: exp, d: fillDetail(exp), actualDate: expenseActualDate(exp) };
    });
  }

  function carStats() {
    var litres = 0, km = 0, cost = 0, n = 0, skipped = 0;
    carFillRows().forEach(function (r) {
      var dist = fillDistance(r.d, r.actualDate);
      if (r.d && r.d.litres > 0 && dist.state === 'ok') {
        litres += r.d.litres; km += dist.km; cost += r.exp.amount; n++;
      } else {
        skipped++;
      }
    });
    if (!(km > 0)) return { avg: null, cpk: null, km: 0, n: 0, skipped: skipped };
    return {
      avg: Math.round(litres / km * 100 * 10) / 10,
      cpk: Math.round(cost / km * 100) / 100,
      km: km, n: n, skipped: skipped
    };
  }

  function latestFillSummary() {
    var rows = carFillRows();
    var newest = rows.length ? rows[0] : null;
    var newestState = newest ? fillDistance(newest.d, newest.actualDate).state : null;
    var completed = null;
    for (var i = 0; i < rows.length; i++) {
      var dist = fillDistance(rows[i].d, rows[i].actualDate);
      if (rows[i].d && rows[i].d.litres > 0 && dist.state === 'ok' && dist.km > 0) {
        completed = { row: rows[i], dist: dist };
        break;
      }
    }
    return { newest: newest, newestState: newestState, completed: completed };
  }

  function fillCpk(exp, dist) {
    if (!dist || dist.state !== 'ok' || !(dist.km > 0)) return null;
    return Math.round(exp.amount / dist.km * 100) / 100;
  }

  function fillConsumption(d, dist) {
    if (!d || !(d.litres > 0) || !dist || dist.state !== 'ok') return { text: '', ok: false };
    return { text: Math.round(d.litres / dist.km * 100 * 10) / 10 + ' لتر/100كم', ok: true };
  }

  function maintenanceKey(what) {
    return String(what || '').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064B-\u065F\u0640]/g,'').replace(/\s+/g,' ');
  }
  function maintenanceDays(date, today) {
    var diff = (Date.parse(date + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000;
    return isFinite(diff) ? diff : null;
  }
  function maintenanceAddMonths(date, months) {
    var p = date.split('-').map(Number);
    var stamp = new Date(Date.UTC(p[0], p[1] - 1 + months, 1));
    if (!isFinite(stamp.getTime())) return '';
    var limit = new Date(Date.UTC(stamp.getUTCFullYear(), stamp.getUTCMonth() + 1, 0)).getUTCDate();
    return stamp.getUTCFullYear() + '-' + pad(stamp.getUTCMonth() + 1) + '-' + pad(Math.min(p[2], limit));
  }
  function maintenanceSchedule(services, odo, today) {
    var latest = Object.create(null);
    services.forEach(function(s) {
      if (!s || !s.what) return;
      var key = maintenanceKey(s.what);
      if (!latest[key] || s.date >= latest[key].date) latest[key] = s;
    });
    return Object.keys(latest).map(function(key) {
      var s = latest[key];
      var km = s.dueKm > 0 && odo > 0 ? s.dueKm - odo : null;
      var days = s.dueDate ? maintenanceDays(s.dueDate,today) : null;
      if (!(s.dueKm > 0) && days === null) return null;
      var status = (km !== null && km < 0) || (days !== null && days < 0) ? 'overdue'
        : (km === 0 || days === 0) ? 'due'
        : (km !== null && km <= 500) || (days !== null && days <= 14) ? 'near'
        : km !== null || days !== null ? 'later' : 'unknown';
      return { service:s, km:km, days:days, status:status };
    }).filter(Boolean).sort(function(a,b) {
      var order={overdue:0,due:1,near:2,later:3,unknown:4};
      function priority(d) {
        return Math.min(d.km === null ? Infinity : d.km / 500, d.days === null ? Infinity : d.days / 14);
      }
      return order[a.status]-order[b.status] || priority(a)-priority(b);
    });
  }
  function maintenanceLabel(d) {
    var bits=[];
    if (d.km !== null) bits.push(d.km < 0 ? 'متأخرة ' + fmt(-d.km) + ' كم' : d.km === 0 ? 'مستحقة بالعداد' : 'فاضل ' + fmt(d.km) + ' كم');
    if (d.days !== null) bits.push(d.days < 0 ? 'متأخرة ' + fmt(-d.days) + ' يوم' : d.days === 0 ? 'مستحقة اليوم' : 'فاضل ' + fmt(d.days) + ' يوم');
    if (!bits.length) return 'سجّل قراءة العداد';
    return bits.join(' · ');
  }
  // النتيجة مدى تقريبي للوقود المضاف وليست قراءة العداد أو مسافة فعلية.
  function fuelEstimate(total, price, rate, litresOverride) {
    if (!(total > 0) || !(price > 0) || !(rate >= 1 && rate <= 50)) return null;
    var litres = litresOverride > 0 ? litresOverride : total / price;
    var rawKm = litres * 100 / rate;
    if (!isFinite(rawKm) || rawKm <= 0) return null;
    return { litres: Math.round(litres * 100) / 100, km: Math.round(rawKm),
      cpk: Math.round(total / rawKm * 100) / 100 };
  }

  function fuelRateBasis() {
    var manual = Number(carOf().fuelRate);
    if (manual >= 1 && manual <= 50) return { rate: manual, source: 'متوسط الاستهلاك اللي حددته' };
    var measured = carStats().avg;
    if (measured >= 1 && measured <= 50) return { rate: measured, source: 'متوسط سجل العداد عندك' };
    return { rate: 8, source: 'افتراض مبدئي 8 لتر/100 كم؛ عدّله حسب عربيتك' };
  }

  function storedFuelEstimate(row) {
    var d = row.d;
    if (!d || !(d.litres > 0) || !(d.ppl > 0)) return null;
    var basis = d.estimateRate >= 1 && d.estimateRate <= 50 ? {rate:d.estimateRate, source:'متوسط استهلاك وقت التفويلة'} : fuelRateBasis();
    return fuelEstimate(row.exp.amount, d.ppl, basis.rate, d.litres);
  }

  function renderFuelEstimate() {
    var preview = document.getElementById('fuelEstimatePreview');
    if (!preview || !el.cfTotal || !el.cfPpl) return;
    var basis = fuelRateBasis();
    var typed = el.cfLitres && el.cfLitres.dataset.touched ? parseAmount(el.cfLitres.value) : 0;
    var total = parseAmount(el.cfTotal.value);
    var price = parseAmount(el.cfPpl.value);
    var estimate = fuelEstimate(total, price, basis.rate, typed);
    var rateLabel = document.getElementById('fuelRateBasis');
    if (rateLabel) rateLabel.textContent = fmt(basis.rate) + ' لتر/100 كم · ' + basis.source;
    var rateInput = document.getElementById('fuelRateInput');
    if (rateInput && document.activeElement !== rateInput) rateInput.value = carOf().fuelRate > 0 ? String(carOf().fuelRate) : '';
    var priceLabel = document.getElementById('fuelPriceLabel');
    if (priceLabel) priceLabel.textContent = (price > 0 ? fmt(price) : '24.50') + ' ج.م/لتر';
    preview.innerHTML = estimate
      ? '<div class="fuel-grid"><div><span>كمية الوقود</span><b>' + fmt(estimate.litres) + ' لتر</b></div>' +
        '<div><span>مدى سير تقديري</span><b>≈ ' + fmt(estimate.km) + ' كم</b></div>' +
        '<div><span>تكلفة الكيلو التقديرية</span><b>' + fmt(estimate.cpk) + ' ج.م</b></div></div>'
      : '<p class="hint">اكتب المبلغ المدفوع، واللترات والكيلومترات هتتحسب تلقائيًا.</p>';
    var month = document.getElementById('carEstimatedMonth');
    if (month) {
      var n = 0, count = 0;
      carFillRows().forEach(function(row) {
        if (row.actualDate.slice(0,7) !== viewMonth) return;
        var v = storedFuelEstimate(row);
        if (v) { n += v.km; count++; }
      });
      month.textContent = count ? ('≈ ' + fmt(n) + ' كم') : '-';
    }
  }

  function carNextDue() {
    return maintenanceSchedule(carOf().services, carLatestOdo(), todayISO())[0] || null;
  }

  function carKmInMonth(mk) {
    var km = 0;
    carFillRows().forEach(function (r) {
      if (r.actualDate.slice(0, 7) !== mk) return;
      var dist = fillDistance(r.d, r.actualDate);
      if (dist.state === 'ok') km += dist.km;
    });
    return km > 0 ? km : null;
  }

  function carSpendInMonth(mk) {
    var t = 0, n = 0;
    benzineExpenses().forEach(function (e) { if (expenseActualDate(e).slice(0, 7) === mk) { t += e.amount; n++; } });
    carOf().services.forEach(function (x) { if (x.date.slice(0, 7) === mk) { t += x.cost; n++; } });
    return { total: Math.round(t * 100) / 100, count: n };
  }

  function renderCar() {
    var mk = viewMonth;
    var spend = carSpendInMonth(mk);
    var st = carStats();
    var odo = carLatestOdo();
    var due = carNextDue();
    var km = carKmInMonth(mk);
    if (el.carMonthLabel) el.carMonthLabel.textContent = monthName(mk);
    if (el.carSpend) el.carSpend.textContent = fmt(spend.total);
    if (el.carCount) el.carCount.textContent = String(spend.count);
    var fuelMonth = document.getElementById('carFuelMonthSummary');
    if (fuelMonth) {
      var currentFills = carFillRows().filter(function(r) { return r.actualDate.slice(0, 7) === mk; });
      var fuelCents = 0, fuelLitres = 0, estimatedLitres = false;
      currentFills.forEach(function(r) {
        fuelCents += Math.round(r.exp.amount * 100);
        if (r.d && r.d.litres > 0) { fuelLitres += r.d.litres; estimatedLitres = estimatedLitres || !!r.d.litresEstimated; }
      });
      fuelMonth.textContent = currentFills.length + ' تفويلة · ' + (estimatedLitres ? '≈ ' : '') +
        fmt(fuelLitres) + ' لتر · ' + fmt(fuelCents / 100) + ' ج.م بنزين';
    }
    var lf = latestFillSummary();
    var lfWaiting = !!(lf.newest && lf.newestState === 'waiting');
    var lfDone = lf.completed;
    var lfCons = lfDone ? Math.round(lfDone.row.d.litres / lfDone.dist.km * 100 * 10) / 10 : null;
    var lfCpk = lfDone ? fillCpk(lfDone.row.exp, lfDone.dist) : null;
    if (el.carAvg) el.carAvg.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (lfCons + ' لتر/100كم') : 'محتاج كيلومترات');
    if (el.carCpk) el.carCpk.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (fmt(lfCpk) + ' ج.م/كم') : 'محتاج كيلومترات');
    if (el.carOdo) el.carOdo.textContent = odo > 0 ? (fmt(odo) + ' كم') : '-';
    if (el.carKmMonth) el.carKmMonth.textContent = km === null ? '-' : (fmt(km) + ' كم');
    if (el.carAvgNote) {
      var noteTxt;
      if (lfDone) {
        noteTxt = (lfWaiting ? 'آخر تفويلة مقفولة: ' : 'آخر تفويلة: ') +
          labelDate(lfDone.row.actualDate) + ' · ' + fmt(lfDone.dist.km) + ' كم';
        if (lfWaiting) noteTxt += ' · ' + lfCons + ' لتر/100كم · ' + fmt(lfCpk) + ' ج.م/كم';
        noteTxt += '.';
      } else {
        noteTxt = 'المسافة الفعلية تحتاج قراءة عداد، لكن تقدر تسجّل التفويلات بالمبلغ فقط وتشوف المدى التقديري للوقود.';
      }
      el.carAvgNote.textContent = noteTxt;
    }
    if (el.carDue) {
      if (!due) el.carDue.textContent = 'مفيش صيانة محددة';
      else el.carDue.textContent = due.service.what + ' · ' + maintenanceLabel(due);
    }
    if (el.carDueList) {
      var reminders = maintenanceSchedule(carOf().services, odo, todayISO());
      el.carDueList.innerHTML = reminders.length ? reminders.map(function (d) {
        var info = [];
        if (d.service.dueKm > 0) info.push('عند ' + fmt(d.service.dueKm) + ' كم');
        if (d.service.dueDate) info.push(d.service.dueDate.split('-').reverse().join('/'));
        return '<li class="maintenance-reminder"><span><strong>' + esc(d.service.what) + '</strong><br><small>' + esc(info.join(' · ')) + '</small></span><span class="maintenance-status ' + d.status + '">' + esc(maintenanceLabel(d)) + '</span></li>';
      }).join('') : '<li class="muted">حدد ميعاد أو مسافة في سجل الصيانة عشان تظهر هنا.</li>';
    }

    if (el.cfPpl && !el.cfPpl.value) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    renderFuelEstimate();
    renderCarHistory(mk);
  }

  function renderCarHistory(mk) {
    var f=localFilterValues('car');
    var rows=carFillRows().filter(function(r){
      return (!f.kind || f.kind==='fuel') && localFilterDate(r.actualDate,f,mk,false) &&
        localFilterMatches(f.q,['بنزين تفويلة وقود',r.exp.note,r.actualDate,r.exp.amount,fmt(r.exp.amount),r.d&&r.d.odo,r.d&&r.d.litres]);
    });
    var rd2=carOf().readings.filter(function(x){
      return (!f.kind || f.kind==='odo') && localFilterDate(x.date,f,mk,true) &&
        localFilterMatches(f.q,['قراءة عداد',x.date,x.odo,fmt(x.odo)]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    if (el.carReadEmpty) {
      el.carReadEmpty.hidden = rd2.length > 0;
      el.carReadEmpty.textContent = f.active ? 'مفيش قراءات عداد مطابقة.' : 'مفيش قراءات عدّاد لوحدها. سجّل قراءة العداد لو قستها بين التفويلات.';
    }
    if (el.carReadList) {
      el.carReadList.innerHTML = rd2.map(function (x) {
        return '<li class="item">' +
          '<span class="em">🧭</span>' +
          '<span><span class="nm">' + fmt(x.odo) + ' كم</span><br><span class="sub">' + esc(labelDate(x.date)) + '</span></span>' +
          '<button type="button" class="del" data-carrdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    if (el.carFillEmpty) {
      el.carFillEmpty.hidden = rows.length > 0;
      el.carFillEmpty.textContent = f.active ? 'مفيش تفويلات مطابقة.' : 'مفيش تفويلات بالتاريخ الفعلي في الشهر ده. مصروف البنزين بيظهر هنا تلقائيًا بتاريخه الفعلي.';
    }
    if (el.carFillList) {
      el.carFillList.innerHTML = rows.map(function (r) {
        var x = r.exp;
        var d = r.d;
        var dist = fillDistance(d, r.actualDate);
        var cons = fillConsumption(d, dist);
        var bits = [labelDate(r.actualDate)];
        if (x.date !== r.actualDate) bits.push('محسوبة في ميزانية ' + monthName(monthOf(x)));
        if (d && d.litres > 0) bits.push((d.litresEstimated ? '≈ ' : '') + fmt(d.litres) + ' لتر');
        if (d && d.ppl > 0) bits.push(fmt(d.ppl) + ' ج/لتر');
        if (d && d.odo > 0) bits.push('عداد ' + fmt(d.odo));
        var tail;
        var estimate = storedFuelEstimate(r);
        if (!d || !(d.odo > 0) || !(d.litres > 0)) {
          tail = estimate ? ('مدى تقديري ≈ ' + fmt(estimate.km) + ' كم · ' + fmt(estimate.cpk) + ' ج.م/كم (ليس قراءة عداد)') : 'ناقص البيانات — دوس تكمّلها';
        } else if (dist.state === 'waiting') {
          tail = 'مستني التفويلة الجاية عشان أحسب المسافة';
        } else if (dist.state === 'bad') {
          tail = 'قراءة اللي بعدها أقل (' + fmt(dist.nextOdo) + ') — مستبعدة';
        } else {
          var rowCpk = fillCpk(x, dist);
          tail = fmt(dist.km) + ' كم · ' + cons.text + (rowCpk === null ? '' : ' · ' + fmt(rowCpk) + ' ج.م/كم');
        }
        return '<li class="item' + (dist.state === 'ok' && d && d.litres > 0 ? '' : ' inc') + '" data-fillid="' + esc(x.id) + '">' +
          '<span class="em">⛽</span>' +
          '<span><span class="nm">' + fmt(x.amount) + ' ج.م</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span>' +
          '<br><span class="sub">' + tail + '</span></span>' +
          '<button type="button" class="del" data-carfdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    renderMaintenanceReview();
    var svc=carOf().services.filter(function(s){
      return (!f.kind || f.kind==='service') && localFilterDate(s.date,f,mk,true) &&
        localFilterMatches(f.q,['صيانة',s.what,s.date,s.cost,fmt(s.cost),s.odo,s.dueKm,s.dueDate]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    var filteredSpend=localFilterSum(rows,function(r){return r.exp.amount;})+localFilterSum(svc,function(s){return s.cost;});
    localFilterResult('car',rows.length+' تفويلة · '+svc.length+' صيانة · '+rd2.length+' قراءة عداد · '+fmt(filteredSpend)+' ج.م');
    if (el.carSvcEmpty) {
      el.carSvcEmpty.hidden = svc.length > 0;
      el.carSvcEmpty.textContent = f.active ? 'مفيش صيانات مطابقة.' : 'مفيش صيانة مسجلة. سجّل أي صيانة عملتها وتكلفتها.';
    }
    if (el.carSvcList) {
      el.carSvcList.innerHTML = svc.map(function (s) {
        var bits = [labelDate(s.date)];
        if (s.odo > 0) bits.push('عداد ' + fmt(s.odo));
        if (s.dueKm > 0) bits.push('الجاية عند ' + fmt(s.dueKm) + ' كم');
        if (s.dueDate) bits.push('أو ' + labelDate(s.dueDate));
        return '<li class="item">' +
          '<span class="em">🔧</span>' +
          '<span><span class="nm">' + esc(s.what) + '</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span></span>' +
          '<span class="amt">' + fmt(s.cost) + '</span>' +
          '<span class="service-actions"><button type="button" class="service-edit" data-carsedit="' + esc(s.id) + '" aria-label="تعديل الصيانة">✎</button>' +
          '<button type="button" class="del" data-carsdel="' + esc(s.id) + '" aria-label="حذف">✕</button></span>' +
          '</li>';
      }).join('');
    }
  }


  // Maintenance is one financial expense plus one non-financial car record.
  // Match only an actual date and integer piastre amount, never amount alone.
  function sameServicePayment(e, date, cost) {
    return e.cat === 'service' && expenseActualDate(e) === date &&
      Math.round(e.amount * 100) === Math.round(cost * 100);
  }

  function serviceLedgerCandidates(date, cost) {
    return state.expenses.filter(function(e) {
      return !e.carId && !e.rec && sameServicePayment(e, date, cost);
    });
  }

  function serviceLinkedExpenses(s) {
    return state.expenses.filter(function(e) {return e.cat === 'service' && e.carId === s.id;});
  }

  function serviceDuplicatePairs() {
    var pairs = [];
    carOf().services.forEach(function(s) {
      if (!(s.cost > 0)) return;
      var linked = serviceLinkedExpenses(s);
      // Do not guess which transaction to retain if several are already linked.
      if (linked.length !== 1 || !sameServicePayment(linked[0], s.date, s.cost)) return;
      serviceLedgerCandidates(s.date,s.cost).forEach(function(e) {
        pairs.push({service:s, linked:linked[0], manual:e});
      });
    });
    return pairs;
  }

  function renderMaintenanceReview() {
    var box=document.getElementById('serviceDuplicateReview');
    var list=document.getElementById('serviceDuplicateList');
    if(!box || !list) return;
    var pairs=serviceDuplicatePairs();
    ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
      var n=document.getElementById(id);
      if(n) n.hidden=!pairs.length;
    });
    box.hidden=!pairs.length;
    list.innerHTML=pairs.map(function(p){
      return '<li class="item"><span class="em">🔧</span><span><span class="nm">'+esc(p.service.what)+'</span><br><span class="sub">'+esc(p.service.date)+' · '+esc(p.manual.note || 'مصروف صيانة بدون بيان')+' · '+fmt(p.manual.amount)+' ج.م</span></span>'+
        '<button type="button" class="service-merge-button" data-service-merge="'+esc(p.service.id)+'" data-expense-merge="'+esc(p.manual.id)+'">دمج</button></li>';
    }).join('');
  }

  function mergeServiceDuplicate(serviceId, manualId) {
    var pair=serviceDuplicatePairs().find(function(p){return p.service.id===serviceId && p.manual.id===manualId;});
    if(!pair) return false;
    if(!window.confirm('هل دول نفس عملية الصيانة؟\n'+pair.service.what+' · '+pair.service.date+' · '+fmt(pair.service.cost)+' ج.م\nالمصروف العادي: '+(pair.manual.note || 'بدون بيان')+'\nموافق: احتساب مبلغ واحد مع الاحتفاظ بالمصروف العادي وسجل الصيانة. إلغاء: بدون تغيير.')) return false;
    if(!recoveryRemove(function(){
      pair.manual.carId=pair.service.id;
      state.expenses=state.expenses.filter(function(e){return e.id!==pair.linked.id;});
    })) return false;
    renderAll(); toast('تم الدمج، التكلفة اتحسبت مرة واحدة ✓'); return true;
  }

  function findExistingServiceExpense(rec) {
    var matches=serviceLedgerCandidates(rec.date, rec.cost);
    for(var k=0;k<matches.length;k++){
      var e=matches[k];
      if(window.confirm('في مصروف صيانة موجود بالفعل: '+(e.note || 'بدون بيان')+' · '+fmt(e.amount)+' ج.م بتاريخ '+rec.date+'\nهل دي نفس الصيانة؟ موافق: ربط المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: متابعة البحث أو تسجيل صيانة مستقلة.')) return e;
    }
    return null;
  }

  function recordMaintenanceExpense(rec) {
    if(!(rec.cost>0)) return;
    var existing=findExistingServiceExpense(rec);
    if(existing) existing.carId=rec.id;
    else addCarExpense('service',rec.cost,rec.date,rec.what,rec.id);
  }

  function preventDuplicateManualService(date, amount, note, pay) {
    var matches=carOf().services.filter(function(s){
      return s.date===date && Math.round(s.cost*100)===Math.round(amount*100) &&
        serviceLinkedExpenses(s).some(function(e){return sameServicePayment(e,date,amount);});
    });
    for(var i=0;i<matches.length;i++){
      var s=matches[i], linked=serviceLinkedExpenses(s);
      if(linked.length!==1) continue;
      if(!window.confirm('الصيانة دي ممكن تكون متسجلة في العربية بالفعل: '+s.what+' · '+fmt(s.cost)+' ج.م بتاريخ '+s.date+'\nموافق: استخدام المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: تسجيل مصروف مستقل.')) continue;
      var e=linked[0], oldNote=e.note, oldPay=e.pay, oldSourceDate=e.sourceDate;
      if(date!==e.date) e.sourceDate=date;
      if(note) e.note=note;
      e.pay=pay;
      if(!persist()){e.note=oldNote;e.pay=oldPay;e.sourceDate=oldSourceDate;return true;}
      resetForm(true); viewMonth=monthOf(e); renderAll(); toast('المصروف مربوط بالصيانة ومتحسب مرة واحدة ✓'); return true;
    }
    return false;
  }

  function addCarExpense(cat, amount, date, note, carId) {
    if (!(amount > 0)) return;
    state.expenses.push({
      id: uid(), amount: Math.round(amount * 100) / 100, cat: cat, note: note,
      date: date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: carId, created: Date.now()
    });
  }

  function dropCarExpense(carId) {
    state.expenses = state.expenses.filter(function (x) { return x.carId !== carId; });
  }

  function normalizeIncome(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      label: INCOME_KINDS.indexOf(raw.label) >= 0 ? raw.label : INCOME_KINDS[0],
      note: typeof raw.note === 'string' ? raw.note.slice(0, 120) : '',
      date: isISO(raw.date) ? raw.date : todayISO(),
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function normalizeLimits(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (k) {
      if (!catById(k) || catById(k).id !== k) return;
      var v = Math.round(parseFloat(raw[k]) * 100) / 100;
      if (isFinite(v) && v > 0) out[k] = v;
    });
    return out;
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

  function incomeTotal(mk) {
    var t = 0;
    var arr = state.incomes || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].date.slice(0, 7) === mk) t += arr[i].amount;
    }
    return Math.round(t * 100) / 100;
  }

  // التخطيط محلي بالكامل: الحساب بيتعمل من السجل الحالي بدون أي اتصال بالبنك.
  // القيم بالسنت/القرش داخل الحساب لتفادي أخطاء التقريب.
  function computeMonthPlan(mk, today, expenses, incomes, recurring, goal) {
    if (mk !== today.slice(0, 7)) return null;
    var parts = mk.split('-');
    var dim = new Date(Number(parts[0]), Number(parts[1]), 0).getDate();
    var elapsed = Number(today.slice(8, 10));
    var daysLeft = dim - elapsed + 1;
    function cents(n) { return Math.max(0, Math.round(Number(n || 0) * 100)); }
    function add(a, b) { return a + cents(b); }
    function sameMonth(x) { return x && typeof x.date === 'string' && x.date.slice(0, 7) === mk; }
    var income = 0, futureIncome = 0, spent = 0, planned = 0, fixedDue = 0;
    var saved = 0, futureSaved = 0, flexible = 0, futureFlexible = 0, recordedRec = Object.create(null);
    (incomes || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.date <= today) income = add(income, x.amount);
      else futureIncome = add(futureIncome, x.amount);
    });
    (expenses || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.rec) recordedRec[x.rec] = true;
      if (expenseActualDate(x) <= today) {
        spent = add(spent, x.amount);
        if (x.cat === 'saving') saved = add(saved, x.amount);
        else if (!x.rec) flexible = add(flexible, x.amount);
      } else {
        planned = add(planned, x.amount);
        if (x.cat === 'saving') futureSaved = add(futureSaved, x.amount);
        else if (!x.rec) futureFlexible = add(futureFlexible, x.amount);
      }
    });
    (recurring || []).forEach(function (r) {
      if (!r || r.on === false || (r.from && r.from > mk) || recordedRec[r.id]) return;
      // المتكرر اللي متسجلش في الشهر ده لسه التزام، حتى لو موعده عدّى.
      fixedDue = add(fixedDue, r.amount);
      if (r.cat === 'saving') futureSaved = add(futureSaved, r.amount);
    });
    var committed = planned + fixedDue;
    var saveReserve = Math.max(0, cents(goal) - saved - futureSaved);
    var available = income - spent - committed - saveReserve;
    var expected = spent + committed + saveReserve +
      Math.max(0, Math.round(flexible / Math.max(1, elapsed) * Math.max(0, dim - elapsed)) - futureFlexible);
    return {
      income: income / 100, futureIncome: futureIncome / 100,
      spent: spent / 100, planned: planned / 100, fixedDue: fixedDue / 100,
      committed: committed / 100, saveReserve: saveReserve / 100,
      available: available / 100, daysLeft: daysLeft,
      safeDaily: income > 0 ? Math.max(0, Math.floor(available / daysLeft)) / 100 : null,
      expected: expected / 100,
      expectedGap: income > 0 ? (income - expected) / 100 : null,
      flexible: flexible / 100, saved: saved / 100, futureSaved: futureSaved / 100
    };
  }

  function planForCurrentMonth() {
    return computeMonthPlan(viewMonth, todayISO(), state.expenses, state.incomes, state.recurring, goalAmount());
  }

  function renderBudgetPlan() {
    var slot = document.getElementById('budgetPlan');
    if (!slot) return;
    var plan = planForCurrentMonth();
    slot.hidden = !plan;
    if (!plan) return;
    var bad = plan.income > 0 && plan.available < 0;
    var money = function (n) { return fmt(n) + ' ج.م'; };
    var rows = [
      ['الدخل المسجل حتى اليوم', plan.income],
      ['المصروفات المسجلة', plan.spent],
      ['مصروفات والتزامات لسه مستحقة', plan.committed],
      ['المتبقي من هدف الادخار للحجز', plan.saveReserve]
    ];
    var summary = plan.safeDaily === null
      ? '<p class="bp-number">سجّل دخلك أولًا</p><p class="bp-caption">مش هنحسب حد الصرف قبل ما يبقى دخل الشهر مسجل.</p>'
      : '<p class="bp-number' + (bad ? ' bp-bad' : '') + '">' + money(plan.safeDaily) +
        ' <small>في اليوم</small></p>' +
        '<p class="bp-caption">' + (bad
          ? 'فيه عجز ' + money(-plan.available) + ' بعد حجز الالتزامات والادخار.'
          : 'متبقي للصرف ' + money(plan.available) + ' موزعة على ' + plan.daysLeft + ' يوم (شامل النهارده).') + '</p>';
    var detail = rows.map(function (r) {
      return '<div class="bp-row"><span>' + r[0] + '</span><b>' + money(r[1]) + '</b></div>';
    }).join('');
    var forecast = plan.income > 0
      ? '<p class="bp-caption' + (plan.expectedGap < 0 ? ' bp-bad' : '') + '">' +
        (plan.expectedGap < 0 ? 'على المعدل الحالي ممكن تتجاوز الدخل بـ ' + money(-plan.expectedGap)
         : 'على المعدل الحالي ممكن يتبقى ' + money(plan.expectedGap)) + '.</p>'
      : '';
    slot.innerHTML = '<div class="card-head"><h2>ميزانية الصرف اليومية</h2><span class="muted">💡 ' +
      monthName(viewMonth) + '</span></div>' + summary +
      '<div class="bp-forecast"><span>تقدير المصروفات والادخار لنهاية الشهر</span><b>' + money(plan.expected) + '</b></div>' + forecast +
      '<details class="bp-details"><summary>تفاصيل الحساب</summary>' + detail +
      (plan.futureIncome > 0 ? '<p class="hint">دخل مسجل بتاريخ بعد النهارده، مش محسوب كمتاح: ' + money(plan.futureIncome) + '.</p>' : '') +
      '<p class="hint">التقدير على أساس متوسط المصروفات غير المتكررة حتى اليوم، مع استبعاد المصروفات المستقبلية المسجلة من تكرار التقدير وحجز الالتزامات وهدف الادخار. الأرقام مبنية فقط على اللي سجّلته، ومش رصيد حسابك البنكي.</p></details>';
  }

  function renderIncome() {
    var mk = viewMonth;
    var monthList=(state.incomes||[]).filter(function(x){return x.date.slice(0,7)===mk;});
    var f=localFilterValues('inc');
    var list=(state.incomes||[]).filter(function(x){
      return localFilterDate(x.date,f,mk,false) && (!f.kind || x.label===f.kind) &&
        localFilterMatches(f.q,[x.label,x.note,x.date,x.amount,fmt(x.amount)]);
    }).sort(function(x,y){return x.date<y.date?1:(x.date>y.date?-1:0);});
    localFilterResult('inc',list.length+' نتيجة · '+fmt(localFilterSum(list,function(e){return e.amount;}))+' ج.م');
    var total = incomeTotal(mk);
    var spent = monthStats(mk).total;
    var left = Math.round((total - spent) * 100) / 100;
    if (el.incMonthLabel) el.incMonthLabel.textContent = monthName(mk);
    if (el.incMonthLabel2) el.incMonthLabel2.textContent = monthName(mk);
    if (el.incTotal) el.incTotal.textContent = fmt(total);
    if (el.incCount) el.incCount.textContent = String(monthList.length);
    if (el.incListCount) el.incListCount.textContent = list.length ? (list.length + ' دخل') : '';
    if (el.incLeft) {
      el.incLeft.textContent = total > 0 ? (fmt(left) + ' ج.م') : '-';
      el.incLeft.className = 'rp-big' + (left < 0 ? ' rp-up' : '');
    }
    if (el.incLeftLine) {
      el.incLeftLine.textContent = total > 0
        ? ('دخلك ' + fmt(total) + ' ج.م، وصرفت ' + fmt(spent) + ' ج.م في ' + monthName(mk) + '.')
        : ('لسه مفيش دخل مسجل في ' + monthName(mk) + '. سجّله فوق عشان تعرف فاضل معاك كام بعد المصروفات.');
    }
    if (el.incEmpty) {
      el.incEmpty.hidden = list.length > 0;
      el.incEmpty.textContent = f.active ? 'مفيش دخل مطابق للفلتر.' : 'مفيش دخل مسجل في ' + monthName(mk) + '. ضيف راتبك أو أي دخل الشهر ده.';
    }
    if (el.incList) {
      el.incList.innerHTML = list.map(function (x) {
        var sub = [labelDate(x.date), x.note].filter(Boolean).join(' · ');
        return '<li class="item" data-incid="' + esc(x.id) + '">' +
          '<span class="em">💵</span>' +
          '<span><span class="nm">' + esc(x.label) + '</span><br><span class="sub">' + esc(sub) + '</span></span>' +
          '<span class="amt inc-amt">' + fmt(x.amount) + '</span>' +
          '<button type="button" class="del" data-incdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }
  }

  function catSpent(mk, cat) {
    var t = 0;
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.cat === cat && monthOf(e) === mk) t += e.amount;
    }
    return Math.round(t * 100) / 100;
  }

  function renderLimits() {
    if (!el.limitsSlot) return;
    var mk = viewMonth;
    var lim = state.limits || {};
    var ids = Object.keys(lim).filter(function (k) { return lim[k] > 0 && catById(k).id === k; });
    var head = '<div class="card-head"><h2>الحدود</h2><span class="muted">' + monthName(mk) + '</span></div>';
    var body = '';
    if (!ids.length) {
      body = '<p class="rp-line">مفيش حدود لسه. حدد حد شهري لأي تصنيف وأنا أنبهك أول ما تعديه.</p>';
    } else {
      ids.forEach(function (id) {
        var c = catById(id);
        var spent = catSpent(mk, id);
        var over = spent > lim[id];
        var pct = Math.min(100, Math.round(spent / lim[id] * 100));
        body += '<div class="lim-row' + (over ? ' over' : '') + '" data-limcat="' + id + '">' +
          '<div class="lim-top"><span>' + c.em + ' ' + esc(c.short || c.name) + '</span>' +
          '<span class="lim-num">' + fmt(spent) + ' من ' + fmt(lim[id]) + ' ج.م</span></div>' +
          '<div class="lim-bar"><span style="width:' + pct + '%"></span></div>' +
          (over ? '<div class="lim-over">عدّيت الحد بـ ' + fmt(Math.round((spent - lim[id]) * 100) / 100) + ' ج.م</div>' : '') +
          '</div>';
      });
    }
    el.limitsSlot.innerHTML = '<section class="card">' + head + body +
      '<button id="limitAddBtn" class="primary" type="button">حدد حد لتصنيف</button></section>';
    el.limitsSlot.hidden = false;
  }

  function renderSaving() {
    if (!el.savingSlot) return;
    var mk = viewMonth;
    var goal = goalAmount();
    var saved = savedIn(mk);
    var head = '<div class="card-head"><h2>الادخار</h2><span class="muted">' + monthName(mk) + '</span></div>';
    if (!goal) {
      el.savingSlot.innerHTML = '<section class="card">' + head +
        '<p class="rp-line muted">مفيش هدف ادخار لسه.</p>' +
        '<button id="goalSetBtn" class="ghost ghost-primary" type="button">حدد هدف الادخار</button></section>';
      el.savingSlot.hidden = false;
      return;
    }
    var pct = Math.max(0, Math.round(saved / goal * 100));
    var done = saved >= goal;
    var left = Math.round((goal - saved) * 100) / 100;
    el.savingSlot.innerHTML = '<section class="card">' + head +
      '<div class="bd-top"><b>' + fmt(saved) + ' ج.م · ' + Math.min(100, pct) + '%</b><span>' +
      (done ? 'الهدف اتغطى ✓' : 'فاضل ' + fmt(left) + ' ج.م') + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, Math.max(2, pct)) + '%"></i></div>' +
      '<div class="bd-top" style="margin-top:10px"><span>الهدف</span><span>' + fmt(goal) + ' ج.م</span></div>' +
      '<button id="goalEditBtn" class="ghost" type="button">عدّل الهدف</button></section>';
    el.savingSlot.hidden = false;
  }

  function renderRec() {
    if (!el.recList) return;
    var f=localFilterValues('rec');
    var list=(state.recurring||[]).filter(function(r){
      return (!f.kind || f.kind===(r.on===false?'off':'on')) && localFilterMatches(f.q,[catById(r.cat).name,r.note,r.amount,fmt(r.amount)]);
    });
    localFilterResult('rec',list.length+' نتيجة · '+fmt(localFilterSum(list,function(r){return r.amount;}))+' ج.م');
    if (!list.length) {
      el.recList.innerHTML = f.active ? '<p class="empty">مفيش مصروفات متكررة مطابقة.</p>' : '<p class="empty">مفيش حاجة متكررة. ضيف الأقساط والاشتراكات مرة واحدة وهتتسجل لوحدها كل شهر في يومها.</p>';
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
    var limAll = state.limits || {};
    el.catChips.innerHTML = CATS.map(function (c) {
      var L = limAll[c.id];
      var ratio = L > 0 ? catSpent(viewMonth, c.id) / L : 0;
      var cls = 'cat' + (ratio >= 1 ? ' over' : (ratio >= 0.85 ? ' near' : ''));
      return '<button type="button" class="' + cls + '" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === selectedCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
    el.payChips.innerHTML = PAYS.map(function (p) {
      return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' +
        (p === selectedPay ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  function renderTotals() {
    var mk = viewMonth, stat = monthStats(mk);
    var total = stat.total, count = stat.count, byCat = stat.byCat;
    el.monthTotal.textContent = fmt(total);
    el.monthLabel.textContent = monthName(mk);
    if (el.pillMonth) el.pillMonth.textContent = mk === thisMonth() ? 'الشهر ده' : monthName(mk);
    if (el.sumMonthLabel) el.sumMonthLabel.textContent = monthName(mk);
    if (el.sumMonthLabel2) el.sumMonthLabel2.textContent = monthName(mk);
    if (el.sumTotal2) el.sumTotal2.textContent = fmt(total);
    if (el.sumCount2) el.sumCount2.textContent = String(count);
    if (el.msTotal) el.msTotal.textContent = fmt(total);
    if (el.msCount) el.msCount.textContent = String(count);
    if (el.msLeft) {
      var incT = incomeTotal(mk);
      if (incT > 0) {
        var leftT = Math.round((incT - total) * 100) / 100;
        el.msLeft.hidden = false;
        el.msLeft.textContent = (leftT >= 0 ? 'فاضل معاك ' : 'زودت ') + fmt(Math.abs(leftT)) + ' ج.م من دخل ' + fmt(incT);
      } else {
        el.msLeft.hidden = true;
      }
    }
    el.statTotal.textContent = fmt(total) + ' ج.م';
    el.statCount.textContent = String(count);

    var topId = null, topVal = 0;
    for (var k in byCat) if (byCat[k] > topVal) { topVal = byCat[k]; topId = k; }
    el.statTop.textContent = topId ? catById(topId).name : '-';

    var selected=localFilterExpenses('sum',state.expenses);
    var selectedTotal=localFilterSum(selected,function(e){return e.amount;});
    var selectedCats=Object.create(null);
    selected.forEach(function(e){selectedCats[e.cat]=(selectedCats[e.cat]||0)+Math.round(e.amount*100);});
    localFilterResult('sum',selected.length+' نتيجة · '+fmt(selectedTotal)+' ج.م');
    var rows = CATS.map(function (c) {
      var v = (selectedCats[c.id] || 0)/100;
      return { c: c, v: v };
    }).filter(function (r) { return r.v > 0; })
      .sort(function (a, b) { return b.v - a.v; });

    if (!rows.length) {
      el.breakdown.innerHTML = localFilterValues('sum').active ? '<p class="empty">مفيش نتائج مطابقة للفلتر.</p>' : '<p class="empty">مفيش مصروفات في ' + esc(monthName(viewMonth)) + '.</p>';
      return;
    }
    el.breakdown.innerHTML = rows.map(function (r) {
      var pct = selectedTotal > 0 ? Math.round(r.v / selectedTotal * 100) : 0;
      return '<div class="bd"><div class="bd-top"><b>' + r.c.em + ' ' + esc(r.c.name) +
        '</b><span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div></div>';
    }).join('');
  }


  /* Local filters: read only, never persisted. */
  function localFilterText(value) {
    return String(value == null ? '' : value).toLowerCase().trim()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0640]/g,'')
      .replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));})
      .replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));});
  }
  function localFilterMatches(query, values) {
    var q=localFilterText(query), hay=localFilterText(values.join(' '));
    return !q || q.split(/\s+/).every(function(term){return hay.indexOf(term)>=0;});
  }
  function localFilterValues(prefix) {
    var f={};
    ['q','cat','pay','kind','from','to','min','max'].forEach(function(k){
      var node=document.getElementById('lf-'+prefix+'-'+k);
      f[k]=node ? String(node.value || '').trim() : '';
    });
    f.hasDates=Boolean(f.from || f.to);
    f.invalid=Boolean(f.from && f.to && f.from>f.to) ||
      (f.min!=='' && f.max!=='' && Number(f.min)>Number(f.max));
    f.active=Boolean(f.q || f.cat || f.pay || f.kind || f.hasDates || f.min!=='' || f.max!=='');
    return f;
  }
  function localFilterDate(date,f,month,allHistory) {
    if(f.invalid || !date) return false;
    if(f.hasDates) return (!f.from || date>=f.from) && (!f.to || date<=f.to);
    return allHistory || date.slice(0,7)===month;
  }
  function localFilterAmount(amount,f) {
    return !f.invalid && (f.min==='' || amount>=Number(f.min)) && (f.max==='' || amount<=Number(f.max));
  }
  function localFilterExpenses(prefix,items) {
    var f=localFilterValues(prefix);
    return items.filter(function(e){
      return localFilterDate(e.date,f,viewMonth,false) && localFilterAmount(e.amount,f) &&
        (!f.cat || e.cat===f.cat) && (!f.pay || e.pay===f.pay) &&
        localFilterMatches(f.q,[e.note,e.product,catById(e.cat).name,e.pay,e.date,expenseActualDate(e),e.amount,fmt(e.amount)]);
    });
  }
  function localFilterSum(rows,amount) {
    return rows.reduce(function(total,row){return total+Math.round((Number(amount(row))||0)*100);},0)/100;
  }
  function localFilterResult(prefix,text) {
    var node=document.getElementById('lf-'+prefix+'-result');
    if(node) node.textContent=localFilterValues(prefix).invalid ? 'راجع ترتيب التاريخ أو المبلغ من الأقل للأكبر.' : text;
  }
  var lastFilterPrices=null;
  function initializeLocalFilters() {
    function options(prefix,field,rows) {
      var node=document.getElementById('lf-'+prefix+'-'+field);
      if(!node) return;
      rows.forEach(function(row){
        var option=document.createElement('option');option.value=row[0];option.textContent=row[1];node.appendChild(option);
      });
    }
    options('exp','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('sum','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('exp','pay',PAYS.map(function(p){return [p,p];}));
    options('inc','kind',INCOME_KINDS.map(function(k){return [k,k];}));
    function refresh(prefix) {
      if(prefix==='exp') renderList();
      else if(prefix==='inc') renderIncome();
      else if(prefix==='car') renderCarHistory(viewMonth);
      else if(prefix==='prod') renderProducts();
      else if(prefix==='sum') renderTotals();
      else if(prefix==='rec') renderRec();
      else if((prefix==='gold'||prefix==='fx') && lastFilterPrices) renderPrices(lastFilterPrices);
    }
    document.addEventListener('input',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='INPUT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('change',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='SELECT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('click',function(ev){
      var clear=ev.target.closest ? ev.target.closest('[data-clear-filter]') : null;
      if(!clear) return;
      var prefix=clear.getAttribute('data-clear-filter'), panel=clear.closest('[data-local-filter]');
      if(!panel) return;
      panel.querySelectorAll('input,select').forEach(function(node){node.value='';});
      refresh(prefix);
    });
  }

  function renderList() {
    var items=localFilterExpenses('exp',sorted()), f=localFilterValues('exp');
    localFilterResult('exp',items.length+' نتيجة · '+fmt(localFilterSum(items,function(e){return e.amount;}))+' ج.م');
    el.listCount.textContent = items.length ? items.length + ' مصروف' : '';
    el.empty.hidden = items.length > 0;
    el.empty.textContent = f.active ? 'مفيش مصروفات مطابقة للفلتر.' : viewMonth === thisMonth()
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
      localFilterResult('prod','0 نتيجة');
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

    var f=localFilterValues('prod');
    list=list.filter(function(p){return localFilterMatches(f.q,[p.name,p.spend,fmt(p.spend),p.unitOrder.join(' ')]);});
    localFilterResult('prod',list.length+' نتيجة · '+fmt(localFilterSum(list,function(p){return p.spend;}))+' ج.م');
    if(!list.length && el.prodEmpty){el.prodEmpty.hidden=false;el.prodEmpty.textContent='مفيش منتجات مطابقة للفلتر.';}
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

  function monthStats(mk, throughDate) {
    var out = { total: 0, count: 0, byCat: {} };
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== mk || (throughDate && expenseActualDate(e) > throughDate)) continue;
      var cents = Math.round(e.amount * 100);
      out.total += cents; out.count++;
      out.byCat[e.cat] = (out.byCat[e.cat] || 0) + cents;
    }
    out.total /= 100;
    Object.keys(out.byCat).forEach(function(k) { out.byCat[k] /= 100; });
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


  /* ---------- monthly spending insights (local records, integer piastres) ---------- */
  function computeSpendingInsights(expenses, year, today) {
    var byMonth=Object.create(null), allCats=Object.create(null), total=0, count=0;
    var current=today.slice(0,7);
    function ranked(cats) {
      return Object.keys(cats).map(function(id){return {id:id,cents:cats[id]};})
        .sort(function(a,b){return b.cents-a.cents || a.id.localeCompare(b.id);});
    }
    (expenses||[]).forEach(function(e){
      if(!e || !isISO(e.date) || e.date.slice(0,4)!==year) return;
      var mk=monthOf(e), date=expenseActualDate(e), cents=Math.round(Number(e.amount)*100);
      if(mk>current || !isISO(date) || date>today || !isFinite(cents) || cents<=0) return;
      var cat=catById(e.cat).id===e.cat ? e.cat : 'other';
      if(!byMonth[mk]) byMonth[mk]={key:mk,cents:0,count:0,cats:Object.create(null)};
      var rec=byMonth[mk];
      rec.cents+=cents;rec.count++;rec.cats[cat]=(rec.cats[cat]||0)+cents;
      allCats[cat]=(allCats[cat]||0)+cents;total+=cents;count++;
    });
    var months=Object.keys(byMonth).sort().map(function(key){
      var m=byMonth[key], partial=key===current, days=partial?Number(today.slice(8,10)):daysInMonth(key);
      var top=ranked(m.cats)[0];
      return {key:key,total:m.cents/100,count:m.count,days:days,partial:partial,
        daily:days>0?Math.round(m.cents/days)/100:0,
        top:top?{id:top.id,amount:top.cents/100,share:Math.round(top.cents/m.cents*100)}:null};
    });
    var ended=months.filter(function(m){return !m.partial;});
    var endedCents=ended.reduce(function(sum,m){return sum+Math.round(m.total*100);},0);
    var rankedCats=ranked(allCats).map(function(c){return {id:c.id,amount:c.cents/100,
      share:total?Math.round(c.cents/total*100):0};});
    return {months:months, recordedMonths:months.length, endedMonths:ended.length, count:count,
      total:total/100, average:ended.length?Math.round(endedCents/ended.length)/100:null,
      averageAll:months.length?Math.round(total/months.length)/100:null,
      topCategories:rankedCats, highest:months.slice().sort(function(a,b){return b.total-a.total || a.key.localeCompare(b.key);})[0]||null};
  }

  function renderSpendingInsights() {
    var panel=document.getElementById('spendingInsights'), pick=document.getElementById('insightsYear'),
        body=document.getElementById('insightsBody');
    if(!panel || !pick || !body) return;
    var today=todayISO(), years=Object.create(null);
    years[today.slice(0,4)]=true;years[viewMonth.slice(0,4)]=true;
    state.expenses.forEach(function(e){if(isISO(e.date)) years[e.date.slice(0,4)]=true;});
    var keys=Object.keys(years).sort().reverse(), before=pick.value;
    if(pick.getAttribute('data-years')!==keys.join(',')){
      pick.innerHTML=keys.map(function(y){return '<option value="'+esc(y)+'">'+esc(y)+'</option>';}).join('');
      pick.setAttribute('data-years',keys.join(','));
      pick.value=keys.indexOf(before)>=0?before:viewMonth.slice(0,4);
    }
    var year=keys.indexOf(pick.value)>=0?pick.value:viewMonth.slice(0,4);
    var d=computeSpendingInsights(state.expenses,year,today);
    var money=function(n){return fmt(n)+' ج.م';};
    if(!d.months.length){
      body.innerHTML='<p class="empty">مفيش مصروفات مسجلة في سنة '+esc(year)+' لحد النهارده.</p>';
      return;
    }
    var top=d.topCategories[0], topCat=top?catById(top.id):null;
    var avg=d.average===null ? '—' : money(d.average);
    var avgHint=d.endedMonths?('على '+d.endedMonths+' شهر انتهوا وفيهم تسجيلات'):'لسه مفيش شهر انتهى وفيه تسجيلات';
    var topMarkup=topCat?esc(topCat.em+' '+topCat.name):'—';
    var html='<div class="si-kpis">'+
      '<article class="si-kpi"><span>متوسط الشهر</span><b>'+avg+'</b><small>'+avgHint+'</small></article>'+
      '<article class="si-kpi"><span>إجمالي الصرف المسجل</span><b>'+money(d.total)+'</b><small>'+d.recordedMonths+' شهر · '+d.count+' مصروف</small></article>'+
      '<article class="si-kpi si-top"><span>أكبر تصنيف في السنة المختارة</span><b>'+topMarkup+'</b><small>'+
        (top?money(top.amount)+' · '+top.share+'% من الإجمالي':'')+'</small></article></div>';
    html+='<p class="hint si-average">متوسط كل الشهور اللي فيها تسجيلات (شامل الشهر الحالي لحد اليوم): <b>'+money(d.averageAll)+'</b>.</p>';
    if(d.highest) html+='<p class="hint si-average">أعلى شهر مسجل: <b>'+esc(monthName(d.highest.key))+' · '+money(d.highest.total)+'</b>'+(d.highest.partial?' (لحد اليوم)':'')+'.</p>';
    html+='<h3 class="si-subtitle">مقارنة الشهور</h3><div class="si-months">';
    var peak=d.highest?d.highest.total:0;
    d.months.slice().reverse().forEach(function(m){
      var cat=m.top?catById(m.top.id):null, width=peak>0?Math.round(m.total/peak*100):0;
      html+='<article class="si-month'+(m.key===viewMonth?' si-selected':'')+'">'+
        '<div class="si-month-head"><b>'+esc(monthName(m.key))+(m.partial?' <small>لحد اليوم</small>':'')+
        '</b><strong>'+money(m.total)+'</strong></div>'+
        '<div class="si-track" aria-hidden="true"><i style="width:'+width+'%"></i></div>'+
        '<div class="si-month-info"><span>متوسط اليوم <b>'+money(m.daily)+'</b></span>'+
        '<span>أكبر تصنيف <b>'+(cat?esc(cat.em+' '+cat.name):'—')+'</b>'+
        (m.top?' · '+money(m.top.amount)+' ('+m.top.share+'%)':'')+'</span></div>'+
        '<small class="muted">'+m.count+' مصروف · '+m.days+' يوم في حساب المتوسط</small></article>';
    });
    html+='</div><h3 class="si-subtitle">أكبر 3 تصنيفات في السنة المختارة</h3><div class="si-cats">';
    d.topCategories.slice(0,3).forEach(function(c){
      var cat=catById(c.id);
      html+='<div class="si-cat"><span>'+esc(cat.em+' '+cat.name)+'</span><b>'+money(c.amount)+' · '+c.share+'%</b></div>';
    });
    html+='</div><details class="bp-details si-method"><summary>بيتحسب إزاي؟</summary><p class="hint">الحساب حسب الشهر اللي خصصته للمصروف في التطبيق. بنستبعد المصروفات اللي تاريخها الفعلي بعد النهارده، والشهور اللي مفيهاش تسجيلات مش بتتحسب كصفر. متوسط الشهور المنتهية مش شامل الشهر الحالي، ومتوسط اليوم على عدد أيام الشهر أو الأيام المنقضية إذا لسه شغال. كل تصنيفات المصروفات المسجلة داخلة في الحساب، بما فيها الأقساط والادخار، والنتيجة مستقلة عن فلاتر باقي الملخص.</p></details>';
    body.innerHTML=html;
  }

  function renderReport() {
    if (!el.reportBox) return;
    var mk = viewMonth;
    var now = monthStats(mk);
    var name = monthName(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - now.total) * 100) / 100;
    var prevKey = shiftMonth(mk, -1);
    var prev = monthStats(prevKey);
    var cards = [];

    /* 1) رأس: الشهر + الأرقام اللي بيبص عليها الأول */
    var h = '<section class="card sum-hdr">' +
      '<div class="sum-month">' + esc(name) + '</div>' +
      '<div class="sum-nums">' +
        '<div class="sum-cell"><span>صرفت</span><b>' + fmt(now.total) + '</b><i>ج.م</i></div>' +
        '<div class="sum-cell"><span>دخلك</span><b>' + (inc > 0 ? fmt(inc) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
        '<div class="sum-cell' + (inc > 0 ? (left < 0 ? ' neg' : ' pos') : '') + '"><span>الباقي معاك</span><b>' + (inc > 0 ? fmt(left) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
      '</div>';
    if (prev.total > 0) {
      h += '<div class="sum-cmp">مقارنة بـ ' + esc(monthName(prevKey)) + ': ' +
        (now.total >= prev.total ? 'أكتر بـ ' + fmt(Math.round((now.total - prev.total) * 100) / 100)
                                 : 'أقل بـ ' + fmt(Math.round((prev.total - now.total) * 100) / 100)) + ' ج.م</div>';
    }
    h += '</section>';
    cards.push(h);

    /* 2) التصنيفات: من الأكبر للأصغر، مبلغ ونسبة وبار */
    var rows = Object.keys(now.byCat).map(function (id) { return { id: id, v: now.byCat[id] }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, y) { return y.v - x.v; });
    var catCard = '<section class="card"><div class="card-head"><h2>التصنيفات</h2>' +
      '<span class="muted">' + rows.length + ' تصنيف</span></div>';
    if (!rows.length) {
      catCard += '<p class="empty">مفيش مصروفات في ' + esc(name) + '.</p>';
    } else {
      catCard += '<div class="bd-list">' + rows.map(function (r) {
        var c = catById(r.id);
        var pct = now.total > 0 ? Math.round(r.v / now.total * 100) : 0;
        return '<div class="bd-row">' +
          '<div class="bd-top"><b>' + c.em + ' ' + esc(c.short || c.name) + '</b>' +
          '<span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
          '<div class="bar"><i style="width:' + Math.max(2, pct) + '%"></i></div>' +
          '</div>';
      }).join('') + '</div>';
    }
    catCard += '</section>';
    cards.push(catCard);

    /* 3) العربية */
    var carSpend = carSpendInMonth(mk);
    var lf = latestFillSummary();
    if (carSpend.count > 0 || lf.completed) {
      var carCard = '<section class="card"><div class="card-head"><h2>العربية</h2>' +
        '<span class="muted">' + fmt(carSpend.total) + ' ج.م</span></div>';
      if (lf.completed) {
        var cons = Math.round(lf.completed.row.d.litres / lf.completed.dist.km * 100 * 10) / 10;
        carCard += '<div class="kv"><span>آخر تفويلة</span><b>' + esc(labelDate(lf.completed.row.exp.date)) + '</b></div>' +
          '<div class="kv"><span>الاستهلاك</span><b>' + cons + ' لتر/100كم</b></div>' +
          '<div class="kv"><span>تكلفة الكيلو</span><b>' + fmt(fillCpk(lf.completed.row.exp, lf.completed.dist)) + ' ج.م</b></div>';
      } else {
        carCard += '<p class="rp-line muted">لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.</p>';
      }
      carCard += '</section>';
      cards.push(carCard);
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

  function renderAll() { renderTotals(); renderBudgetPlan(); renderList(); renderMonths(); renderDateHint(); renderProducts(); renderProductSuggestions(); renderReport(); renderSpendingInsights(); renderRec(); renderSaving(); renderLimits(); renderIncome(); renderCar(); monthEndPrompt(); }

  function meDismissed() {
    try { return localStorage.getItem('masrofy_me_dismiss') || ''; } catch (e) { return ''; }
  }

  function monthEndPrompt() {
    var box = document.getElementById('monthEndPrompt');
    if (!box) return;
    var mk = shiftMonth(thisMonth(), -1);
    var n = 0;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].date.slice(0, 7) === mk) n++;
    if (!n || meDismissed() === mk) { box.hidden = true; return; }
    box.innerHTML = '<div class="mep-body"><b>شهر ' + esc(monthName(mk)) + ' خلص</b>' +
      '<span class="muted">' + n + ' مصروف مسجلين · تحب تصدّر تقريره؟</span></div>' +
      '<div class="mep-actions">' +
      '<button type="button" class="primary mep-go" data-mep="' + esc(mk) + '">صدّر تقرير ' + esc(monthName(mk)) + '</button>' +
      '<button type="button" class="ghost mep-no" data-mepno="' + esc(mk) + '">مش دلوقتي</button>' +
      '</div>';
    box.hidden = false;
  }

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
    catTouched = false;
    if (suggestTimer) clearTimeout(suggestTimer);
    hideCatSuggest();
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
          var prev=state.expenses[i];
          if (prev.date !== date) prev.sourceDate=date;
          else if (expenseActualDate(prev)!==prev.date) prev.sourceDate=expenseActualDate(prev);
          if (prev.cat === 'benzine' && selectedCat !== 'benzine') {
            var linkedFill=fillDetail(prev);
            if(linkedFill) carOf().fills=carOf().fills.filter(function(f){return f.id!==linkedFill.id;});
            prev.carId='';
          }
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
      var edited = state.expenses.filter(function (x) { return x.id === editingId; })[0];
      if (edited && edited.carId) {
        var cid2 = edited.carId;
        carOf().services.forEach(function (x) { if (x.id === cid2) { x.cost = edited.amount; x.date = expenseActualDate(edited); } });
      }
      persist();
      resetForm(false);
      var moved = monthOf(state.expenses.filter(function (x) { return x.id === editingId; })[0] || { date: date });
      viewMonth = moved;
      renderAll();
      toast('تم تعديل المصروف ✓');
      return;
    }

    if (selectedCat === 'service' && preventDuplicateManualService(date, amount, el.note.value.trim().slice(0,200), selectedPay)) return;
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
    var lim = (state.limits || {})[selectedCat];
    var spentNow = catSpent(savedMonth, selectedCat);
    if (lim > 0) {
      var cc = catById(selectedCat);
      var left = Math.round((lim - spentNow) * 100) / 100;
      if (spentNow > lim) {
        toast('⚠️ عدّيت حد ' + (cc.short || cc.name) + ' بـ ' + fmt(Math.abs(left)) + ' ج.م · الحد ' + fmt(lim), true);
        return;
      }
      if (spentNow >= lim * 0.85) {
        toast('⚠️ قربت من حد ' + (cc.short || cc.name) + ' · فاضل ' + fmt(left) + ' ج.م من ' + fmt(lim), true);
        return;
      }
    }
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
    var gone = null;
    for (var gi = 0; gi < state.expenses.length; gi++) if (state.expenses[gi].id === id) gone = state.expenses[gi];
    if (!recoveryRemove(function () {
      if (gone && (gone.carId || gone.cat === 'benzine')) {
        var cid = gone.carId || gone.id;
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== cid && x.id !== gone.id; });
        carOf().services = carOf().services.filter(function (x) { return x.id !== cid; });
      }
      state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    })) return;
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
    var payload = { app: 'masrofy', version: 2, exportedAt: new Date().toISOString(), expenses: sorted(), recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: carOf(), carSeeded: !!state.carSeeded };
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
      // Same ID belongs to an existing record; preserve the user's current edit.
      if (ids[n.id]) return;
      var k = contentKey(n);
      if (seen[k]) return;
      seen[k] = true;
      ids[n.id] = true;
      state.expenses.push(n);
      added++;
    });
    return added;
  }

  // استرجاع النسخة الكاملة يضيف السجلات الغير موجودة بالمعرّف، ولا يكتب فوق بيانات الجهاز.
  function mergeFullBackup(data) {
    if (!data || data.app !== 'masrofy' || data.version !== 2 || !Array.isArray(data.expenses) ||
        !Array.isArray(data.incomes) || !Array.isArray(data.recurring) || !data.car ||
        !Array.isArray(data.car.fills) || !Array.isArray(data.car.services) || !Array.isArray(data.car.readings)) {
      throw new Error('invalid full backup');
    }
    // طبع وتحقق من جميع السجلات قبل أي تعديل.
    var Expenses = data.expenses.map(normalize).filter(Boolean);
    var Incomes = data.incomes.map(normalizeIncome).filter(Boolean);
    var Recurring = data.recurring.map(normalizeRec).filter(Boolean);
    var Car = normalizeCar(data.car);
    var Goal = normalizeGoal(data.goal), Limits = normalizeLimits(data.limits);
    var added = 0;
    function mergeIds(to, from) {
      var ids = Object.create(null);
      to.forEach(function (x) { if (x.id) ids[x.id] = true; });
      from.forEach(function (x) { if (x.id && !ids[x.id]) { to.push(x); ids[x.id] = true; added++; } });
    }
    if (!state.incomes) state.incomes = [];
    if (!state.recurring) state.recurring = [];
    if (!state.limits) state.limits = {};
    mergeIds(state.expenses, Expenses);
    mergeIds(state.incomes, Incomes);
    mergeIds(state.recurring, Recurring);
    var car = carOf();
    mergeIds(car.fills, Car.fills); mergeIds(car.services, Car.services); mergeIds(car.readings, Car.readings);
    if (!state.goal && Goal) { state.goal = Goal; added++; }
    Object.keys(Limits).forEach(function (key) {
      if (!(state.limits[key] > 0)) { state.limits[key] = Limits[key]; added++; }
    });
    if (!(car.fuelRate > 0) && Car.fuelRate > 0) { car.fuelRate = Car.fuelRate; added++; }
    if (data.carSeeded) state.carSeeded = true;
    return added;
  }

  function importStatus(msg, isErr) {
    var status = document.getElementById('importStatus');
    if (status) { status.textContent = msg; status.setAttribute('data-error', isErr ? 'true' : 'false'); }
    toast(msg, isErr);
  }
  function applyImportedText(text) {
    var added = 0, full = false, before = JSON.stringify(state), saved = false;
    try {
        var trimmed = text.replace(/^\uFEFF/, '').trim();
        if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
          var data = JSON.parse(trimmed);
          if (data && data.app === 'masrofy' && data.version === 2) {
            if (!window.confirm('استرجاع النسخة الكاملة محليًا؟ هنضيف السجلات الناقصة بدون تغيير السجلات الموجودة.')) { importStatus('تم إلغاء الاستيراد'); return; }
            full = true; added = mergeFullBackup(data);
          } else {
            var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
            added = mergeExpenses(arr);
          }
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

        if (!persist()) { state = JSON.parse(before); importStatus('تعذر الحفظ على جهازك. بياناتك القديمة لم تتغير.', true); return; }
        saved = true;
        renderAll();
        importStatus(added ? 'تم استيراد ' + added + (full ? ' بند ✓' : ' مصروف ✓') : 'مفيش حاجة جديدة في الملف — السجلات ممكن تكون موجودة بالفعل.', !added);
    } catch (err) {
      if (!saved) state = JSON.parse(before);
      importStatus(saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'الملف مش مقروء. بياناتك القديمة لم تتغير.', true);
    }
  }

  function onImportFile(file) {
    if (!file) { importStatus('لم يتم اختيار ملف', true); return; }
    importStatus('جاري قراءة الملف…');
    function done(text) {
      el.importFile.value = '';
      applyImportedText(String(text || ''));
    }
    function fail() { el.importFile.value = ''; importStatus('مش قادر أقرا الملف. جرّب تحفظه في Downloads أولاً.', true); }
    function readFallback() {
      try {
        var reader = new FileReader();
        reader.onload = function () { done(reader.result); };
        reader.onerror = fail;
        reader.onabort = fail;
        reader.readAsText(file, 'utf-8');
      } catch (e) { fail(); }
    }
    if (typeof file.text === 'function') {
      try { file.text().then(done, readFallback); } catch (e) { readFallback(); }
    } else readFallback();
  }

  // Private import links: payload stays in the URL fragment, never sent to the site server.
  // The user sees the count, month and total and must confirm before any local write.
  var linkImportBusy = false;
  function parseLinkPayload(data) {
    if (!data || data.v !== 1 || !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.m) ||
        !Array.isArray(data.r) || !data.r.length || data.r.length > 1000) throw Error('invalid link');
    return data.r.map(function(r) {
      if (!Array.isArray(r) || r.length !== 4 || !Number.isInteger(r[0]) || r[0] < 1 || r[0] > daysInMonth(data.m) ||
          !CATS.some(function(c) { return c.id === r[1]; }) || typeof r[2] !== 'number' || !isFinite(r[2]) ||
          r[2] <= 0 || r[2] > 1e9 || typeof r[3] !== 'string' || r[3].length > 200) throw Error('invalid row');
      return { date: data.m + '-' + pad(r[0]), cat: r[1], amount: Math.round(r[2] * 100) / 100, note: r[3], pay: PAYS[0] };
    });
  }
  function clearImportHash() {
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  }
  async function readImportLink() {
    var hash = location.hash || '';
    if (linkImportBusy || hash.indexOf('#import-v1=') !== 0) return;
    linkImportBusy = true;
    var before = null, saved = false;
    try {
      var encoded = hash.slice(11);
      if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > 40000) throw Error('invalid link');
      var binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
      var bytes = Uint8Array.from(binary, function(c) { return c.charCodeAt(0); });
      if (typeof DecompressionStream !== 'function') throw Error('unsupported browser');
      var reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
      var decoder = new TextDecoder(), contents = '', size = 0;
      for (;;) {
        var part = await reader.read();
        if (part.done) break;
        size += part.value.byteLength;
        if (size > 500000) { await reader.cancel(); throw Error('oversize link'); }
        contents += decoder.decode(part.value, { stream: true });
      }
      contents += decoder.decode();
      var data = JSON.parse(contents), list = parseLinkPayload(data);
      var total = list.reduce(function(sum, row) { return sum + row.amount; }, 0);
      if (!window.confirm('استيراد ' + list.length + ' مصروف إلى ' + monthName(data.m) + ' بإجمالي ' + fmt(total) + ' جنيه؟\nالبيانات هتتحفظ محلياً بدون حذف الموجود.')) {
        clearImportHash(); importStatus('تم إلغاء الاستيراد'); return;
      }
      before = JSON.stringify(state);
      var added = mergeExpenses(list);
      if (!persist()) {
        state = JSON.parse(before); clearImportHash(); importStatus('تعذر الحفظ على جهازك. افتح الرابط مرة أخرى.', true); return;
      }
      saved = true;
      clearImportHash();
      viewMonth = data.m;
      showTab('expenses');
      renderAll();
      var msg = added ? 'تم استيراد ' + added + ' مصروف ✓' : 'المصروفات موجودة بالفعل ✓';
      importStatus(msg);
      window.alert(msg);
    } catch (err) {
      if (before && !saved) state = JSON.parse(before);
      clearImportHash();
      var msg = saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'تعذر قراءة رابط الاستيراد. جرّب Chrome حديث أو ملف JSON.';
      importStatus(msg, !saved);
      window.alert(msg);
    } finally { linkImportBusy = false; }
  }

  /* ---------- events ---------- */

  document.addEventListener('click', function (ev) {
    var go = ev.target.closest ? ev.target.closest('[data-mep]') : null;
    if (go) {
      var mk = go.getAttribute('data-mep');
      try { localStorage.setItem('masrofy_me_dismiss', mk); } catch (e) {}
      viewMonth = mk;
      renderAll();
      exportPdf();
      monthEndPrompt();
      return;
    }
    var no = ev.target.closest ? ev.target.closest('[data-mepno]') : null;
    if (no) {
      try { localStorage.setItem('masrofy_me_dismiss', no.getAttribute('data-mepno')); } catch (e) {}
      monthEndPrompt();
      return;
    }
    var s = ev.target.closest ? ev.target.closest('[data-suggestcat]') : null;
    if (!s) return;
    selectedCat = s.getAttribute('data-suggestcat');
    catTouched = true;
    hideCatSuggest();
    renderChips();
  });

  el.catChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.getAttribute('data-cat');
    catTouched = true;
    hideCatSuggest();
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
    lastFilterPrices=p;
    var g=p.gold, goldFilter=localFilterValues('gold');
    var rows=[
      ['عيار 24',g.g24,'ج.م / جرام','24k'],['عيار 21',g.g21,'ج.م / جرام','21k'],
      ['عيار 18',g.g18,'ج.م / جرام','18k'],['الجنيه الذهب',g.pound,'ج.م','pound'],
      ['الأونصة عالمي',g.ounce_usd,'$','ounce']
    ].filter(function(row){return row[1]&&localFilterMatches(goldFilter.q,[row[0],row[3]]);});
    localFilterResult('gold',rows.length+' نتيجة');
    el.goldRows.innerHTML=rows.map(function(row){return priceRow(row[0],fmt(row[1]),row[2]);}).join('');

    var fx = p.fx || {};
    var usd = fxDelta(p);
    var fxFilter = localFilterValues('fx');
    var currencyKeys=Object.keys(FX_NAMES).filter(function(k){return fx[k] && localFilterMatches(fxFilter.q,[FX_NAMES[k],k]);});
    localFilterResult('fx',currencyKeys.length+' نتيجة');
    el.fxRows.innerHTML = currencyKeys.map(function (k) {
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
    lastFilterPrices=null;localFilterResult('gold','');localFilterResult('fx','');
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

  var TABS = ['expenses', 'income', 'car', 'maps', 'gold', 'fx', 'products', 'summary'];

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

  // Quick actions keep the frequent tasks one tap away.
  document.addEventListener('click', function(ev) {
    var b = ev.target.closest ? ev.target.closest('[data-quick-view]') : null;
    if (!b) return;
    showTab(b.getAttribute('data-quick-view'));
    var target = document.getElementById(b.getAttribute('data-quick-target') || '');
    if (!target) return;
    requestAnimationFrame(function() {
      var less = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (target.scrollIntoView) target.scrollIntoView({behavior: less ? 'auto' : 'smooth', block:'start'});
    });
  });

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
      if (!recoveryRemove(function () {
        state.recurring = (state.recurring || []).filter(function (r) { return r.id !== id; });
      })) return;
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

  /* ---------- حدود التصنيفات ---------- */

  var limitCat = 'food';

  function renderLimitCats() {
    if (!el.limitCats) return;
    el.limitCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-limcatpick="' + c.id + '" aria-pressed="' +
        (c.id === limitCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
  }

  function openLimitSheet(catId) {
    if (!el.limitSheet) return;
    var lim = state.limits || {};
    limitCat = (catId && catById(catId).id === catId) ? catId : (Object.keys(lim)[0] || 'food');
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
    el.limitSheet.hidden = false;
    setTimeout(function () { el.limitAmount.focus(); }, 60);
  }

  function closeLimitSheet() { if (el.limitSheet) el.limitSheet.hidden = true; }

  if (el.limitsSlot) el.limitsSlot.addEventListener('click', function (ev) {
    var add = ev.target.closest ? ev.target.closest('#limitAddBtn') : null;
    if (add) { openLimitSheet(''); return; }
    var row = ev.target.closest ? ev.target.closest('[data-limcat]') : null;
    if (row) openLimitSheet(row.getAttribute('data-limcat'));
  });
  if (el.limitCancel) el.limitCancel.addEventListener('click', closeLimitSheet);
  if (el.limitCats) el.limitCats.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-limcatpick]') : null;
    if (!b) return;
    limitCat = b.getAttribute('data-limcatpick');
    var lim = state.limits || {};
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
  });
  if (el.limitSave) el.limitSave.addEventListener('click', function () {
    var amount = parseAmount(el.limitAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.limitAmount.focus(); return; }
    state.limits = state.limits || {};
    state.limits[limitCat] = Math.round(amount * 100) / 100;
    persist();
    closeLimitSheet();
    renderAll();
    var c = catById(limitCat);
    toast('اتحفظ حد ' + (c.short || c.name) + ' ✓');
  });
  if (el.limitClear) el.limitClear.addEventListener('click', function () {
    if (state.limits) delete state.limits[limitCat];
    persist();
    closeLimitSheet();
    renderAll();
    toast('اتمسح الحد');
  });

  /* ---------- كمّل تفويلة ---------- */

  var editingFillId = '';

  function openFillSheet(expId) {
    if (!el.fillSheet) return;
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === expId) exp = state.expenses[i];
    if (!exp) return;
    editingFillId = expId;
    var d = fillDetail(exp);
    el.fillTotal.value = String(exp.amount);
    el.fillPpl.value = String(d && d.ppl > 0 ? d.ppl : lastFuelPrice());
    el.fillLitres.value = d && d.litres > 0 ? String(Math.round(d.litres * 100) / 100) : '';
    if (d && !d.litresEstimated) el.fillLitres.dataset.touched='1';
    else delete el.fillLitres.dataset.touched;
    if (el.fillOdo) el.fillOdo.value = d && d.odo > 0 ? String(d.odo) : '';
    el.fillSheet.hidden = false;
    setTimeout(function () { el.fillTotal.focus(); }, 60);
  }

  function closeFillSheet() { if (el.fillSheet) el.fillSheet.hidden = true; }

  function fillCalcLitres() {
    var t = parseAmount(el.fillTotal.value);
    var p = parseAmount(el.fillPpl.value);
    if (t > 0 && p > 0 && el.fillLitres && !el.fillLitres.dataset.touched) {
      el.fillLitres.value = String(Math.round(t / p * 100) / 100);
    }
  }
  if (el.fillTotal) el.fillTotal.addEventListener('input', fillCalcLitres);
  if (el.fillPpl) el.fillPpl.addEventListener('input', fillCalcLitres);
  if (el.fillLitres) el.fillLitres.addEventListener('input', function () { el.fillLitres.dataset.touched = '1'; });
  if (el.fillCancel) el.fillCancel.addEventListener('click', closeFillSheet);
  if (el.fillSave) el.fillSave.addEventListener('click', function () {
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === editingFillId) exp = state.expenses[i];
    if (!exp) { closeFillSheet(); return; }
    var total = parseAmount(el.fillTotal.value);
    var ppl = parseAmount(el.fillPpl.value);
    var litresTyped = parseAmount(el.fillLitres.value);
    var litres = (el.fillLitres.dataset.touched && litresTyped > 0) ? litresTyped : (ppl > 0 ? total / ppl : 0);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.fillOdo ? el.fillOdo.value : '');
    if (!total || total <= 0) { toast('اكتب المدفوع', true); el.fillTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.fillPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب اللترات', true); el.fillLitres.focus(); return; }
    // قراءة العداد اختيارية؛ التقدير لن يتحول إلى قراءة فعلية.
    exp.amount = Math.round(total * 100) / 100;
    var det = fillDetail(exp);
    if (!det) { det = { id: exp.id }; carOf().fills.push(det); }
    exp.carId = det.id;
    det.expenseId = exp.id;
    det.date = expenseActualDate(exp);
    det.autoFromExpense = false;
    det.litresEstimated = !el.fillLitres.dataset.touched;
    det.litres = litres;
    det.ppl = Math.round(ppl * 100) / 100;
    det.total = Math.round(total * 100) / 100;
    det.odo = odo > 0 ? Math.round(odo) : 0;
    var rate = det.estimateRate >= 1 && det.estimateRate <= 50 ? det.estimateRate : fuelRateBasis().rate;
    det.estimateRate = rate;
    det.estimatedKm = fuelEstimate(total, ppl, rate, litres).km;
    persist();
    closeFillSheet();
    renderAll();
    toast('اتكملت التفويلة ✓');
  });

  /* ---------- الدخل ---------- */

  var incKind = INCOME_KINDS[0];

  function renderIncChips() {
    if (!el.incChips) return;
    el.incChips.innerHTML = INCOME_KINDS.map(function (k) {
      return '<button type="button" class="chip" data-inckind="' + esc(k) + '" aria-pressed="' +
        (k === incKind ? 'true' : 'false') + '">' + esc(k) + '</button>';
    }).join('');
  }

  if (el.incChips) el.incChips.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-inckind]') : null;
    if (!b) return;
    incKind = b.getAttribute('data-inckind');
    renderIncChips();
  });

  if (el.incSave) el.incSave.addEventListener('click', function () {
    var amount = parseAmount(el.incAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.incAmount.focus(); return; }
    var date = isISO(el.incDate.value) ? el.incDate.value : todayISO();
    state.incomes = state.incomes || [];
    state.incomes.push(normalizeIncome({
      id: uid(), amount: amount, label: incKind,
      note: el.incNote.value, date: date, created: Date.now()
    }));
    persist();
    el.incAmount.value = '';
    el.incNote.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجل دخل ' + fmt(amount) + ' ج.م ✓');
  });

  if (el.incList) el.incList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-incdel]') : null;
    if (!del) return;
    var id = del.getAttribute('data-incdel');
    if (!recoveryRemove(function () {
      state.incomes = (state.incomes || []).filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذف الدخل');
  });

  if (el.prevMonth4) el.prevMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth4) el.nextMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- تصدير PDF ---------- */

  function pdfHeader(ctx, W, PAD, title, sub) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 44px system-ui, Tahoma, Arial';
    ctx.fillText(title, W - PAD, PAD);
    ctx.fillStyle = '#647673';
    ctx.font = '400 28px system-ui, Tahoma, Arial';
    ctx.fillText(sub, W - PAD, PAD + 58);
  }

  function reportPages(mk) {
    var W = 1240, H = 1754, PAD = 70;
    var pages = [], ctx, y;
    function newPage() {
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      pages.push(cv);
      y = PAD + 20;
    }
    function need(h) { if (y + h > H - PAD) newPage(); }
    function line(str, size, weight, color, gap) {
      need(size + 16);
      ctx.font = (weight || '400') + ' ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = color || '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(str, W - PAD, y);
      y += size + (gap === undefined ? 12 : gap);
    }
    function pair(left, right, size, color, gap) {
      need(size + 18);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = color || '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + (gap === undefined ? 12 : gap);
    }
    function rule() { need(26); ctx.fillStyle = '#e3eae9'; ctx.fillRect(PAD, y, W - 2 * PAD, 2); y += 22; }
    function barRow(left, right, pct, size) {
      need(size + 34);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + 8;
      var bw = W - 2 * PAD;
      ctx.fillStyle = '#e9efee';
      ctx.fillRect(PAD, y, bw, 10);
      var w2 = Math.max(6, Math.round(bw * Math.min(100, Math.max(0, pct)) / 100));
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(W - PAD - w2, y, w2, 10);
      y += 10 + 18;
    }

    newPage();
    pdfHeader(ctx, W, PAD, 'A.S tools', 'تقرير ' + monthName(mk));
    y += 40;
    rule();

    var stats = monthStats(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - stats.total) * 100) / 100;

    pair('صرفت', fmt(stats.total) + ' ج.م', 34, '#0f1f1d', 10);
    if (inc > 0) {
      pair('دخلك', fmt(inc) + ' ج.م', 30, '#0f766e', 10);
      pair('الباقي معاك', fmt(left) + ' ج.م', 30, left < 0 ? '#c0392b' : '#0f766e', 10);
    }
    var prevK = shiftMonth(mk, -1);
    var prevS = monthStats(prevK);
    if (prevS.total > 0) {
      line('مقارنة بـ ' + monthName(prevK) + ': ' +
        (stats.total >= prevS.total ? 'أكتر بـ ' + fmt(Math.round((stats.total - prevS.total) * 100) / 100)
                                    : 'أقل بـ ' + fmt(Math.round((prevS.total - stats.total) * 100) / 100)) + ' ج.م',
        22, '400', '#647673', 10);
    }
    rule();

    line('التصنيفات', 32, '700', '#0f1f1d', 12);
    var rows = CATS.map(function (c) { return { c: c, v: stats.byCat[c.id] || 0 }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, z) { return z.v - x.v; });
    if (!rows.length) {
      line('مفيش مصروفات في ' + monthName(mk) + '.', 24, '400', '#647673', 10);
    }
    rows.forEach(function (r) {
      var pct = stats.total > 0 ? Math.round(r.v / stats.total * 100) : 0;
      barRow(r.c.em + ' ' + r.c.name, fmt(r.v) + ' ج.م · ' + pct + '%', pct, 30);
    });
    rule();

    var spend = carSpendInMonth(mk);
    var lf2 = latestFillSummary();
    if (spend.count > 0 || lf2.completed) {
      line('العربية', 32, '700', '#0f1f1d', 12);
      pair('مصروف العربية الشهر ده', fmt(spend.total) + ' ج.م', 26);
      if (lf2.completed) {
        var cons2 = Math.round(lf2.completed.row.d.litres / lf2.completed.dist.km * 100 * 10) / 10;
        pair('آخر تفويلة · ' + labelDate(lf2.completed.row.exp.date), cons2 + ' لتر/100كم', 26);
        pair('تكلفة كيلو آخر تفويلة', fmt(fillCpk(lf2.completed.row.exp, lf2.completed.dist)) + ' ج.م/كم', 26);
      } else {
        line('لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.', 24, '400', '#647673', 10);
      }
      rule();
    }

    var goal2 = goalAmount();
    if (goal2 > 0) {
      var saved2 = savedIn(mk);
      var pctG = Math.min(100, Math.round(saved2 / goal2 * 100));
      line('الادخار', 32, '700', '#0f1f1d', 12);
      barRow('وفّرت ' + fmt(saved2) + ' ج.م من ' + fmt(goal2) + ' ج.م', pctG + '%', pctG, 26);
      rule();
    }

    var lim2 = state.limits || {};
    var limRows2 = Object.keys(lim2).filter(function (k) { return lim2[k] > 0 && catById(k).id === k; })
      .map(function (k) { var s = catSpent(mk, k); return { id: k, s: s, l: lim2[k], r: s / lim2[k] }; })
      .filter(function (x) { return x.r >= 0.85; })
      .sort(function (x, y) { return y.r - x.r; });
    if (limRows2.length) {
      line('الحدود', 32, '700', '#0f1f1d', 12);
      limRows2.forEach(function (x) {
        var c = catById(x.id);
        var rest = Math.round((x.l - x.s) * 100) / 100;
        pair(c.name + ' (الحد ' + fmt(x.l) + ')',
          rest >= 0 ? ('فاضل ' + fmt(rest) + ' ج.م') : ('عدّيت بـ ' + fmt(Math.abs(rest)) + ' ج.م'),
          25, rest >= 0 ? '#b45309' : '#c0392b');
      });
      rule();
    }

    need(40);
    y = H - PAD - 10;
    ctx.font = '400 20px system-ui, Tahoma, Arial';
    ctx.fillStyle = '#9aa9a6';
    ctx.textAlign = 'right';
    ctx.fillText('A.S tools · بياناتك على جهازك · الإصدار ' + VERSION, W - PAD, y);
    return pages;
  }

  function pdfFromJpegs(pages) {
    var W = 595.28, H = 841.89;
    var parts = [], offs = [], len = 0;
    function pushBytes(u8) { parts.push(u8); len += u8.length; }
    function pushStr(s) {
      var u = new Uint8Array(s.length);
      for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 0xff;
      pushBytes(u);
    }
    var objs = [];
    var n = pages.length;
    objs.push('<< /Type /Catalog /Pages 2 0 R >>');
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    objs.push('<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');

    pushStr('%PDF-1.4\n');
    addObj(1, objs[0]);
    addObj(2, objs[1]);
    function addObj(idx, dict, streamBytes) {
      offs[idx] = len;
      pushStr(idx + ' 0 obj\n' + dict + '\n');
      if (streamBytes) { pushStr('stream\n'); pushBytes(streamBytes); pushStr('\nendstream\n'); }
      pushStr('endobj\n');
    }
    var jpegBytes = pages.map(function (url) {
      var b64 = url.split(',')[1];
      var raw = atob(b64);
      var u = new Uint8Array(raw.length);
      for (var k = 0; k < raw.length; k++) u[k] = raw.charCodeAt(k);
      return u;
    });
    for (var p = 0; p < n; p++) {
      var pageId = 3 + p * 3, imgId = pageId + 1, cntId = pageId + 2;
      addObj(pageId, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + cntId + ' 0 R >>');
      addObj(imgId, '<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpegBytes[p].length + ' >>', jpegBytes[p]);
      var content = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
      addObj(cntId, '<< /Length ' + content.length + ' >>', (function (s) {
        var u = new Uint8Array(s.length);
        for (var i2 = 0; i2 < s.length; i2++) u[i2] = s.charCodeAt(i2) & 0xff;
        return u;
      })(content));
    }
    var xref = len;
    var total = 2 + n * 3;
    var x = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var o = 1; o <= total; o++) {
      var off = offs[o] || 0;
      var s2 = String(off);
      while (s2.length < 10) s2 = '0' + s2;
      x += s2 + ' 00000 n \n';
    }
    pushStr(x);
    pushStr('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(len);
    var pos = 0;
    parts.forEach(function (u) { out.set(u, pos); pos += u.length; });
    return new Blob([out], { type: 'application/pdf' });
  }

  function exportPdf() {
    try {
      var pages = reportPages(viewMonth).map(function (cv) { return cv.toDataURL('image/jpeg', 0.9); });
      var blob = pdfFromJpegs(pages);
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'masrofy-' + viewMonth + '.pdf';
      document.body.appendChild(link);
      link.click();
      setTimeout(function () { URL.revokeObjectURL(url); link.remove(); }, 4000);
      toast('اتصدّر التقرير ✓');
    } catch (e) {
      toast('مش قادر أعمل الـ PDF', true);
    }
  }

  if (el.pdfBtn) el.pdfBtn.addEventListener('click', exportPdf);

  /* ---------- استيراد PDF ---------- */

  var pdfRows = [];
  var pdfUnreadable = [];
  var pdfMonth = '';

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      s.onload = function () {
        try {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        } catch (e) {}
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
  }

  function pdfLinesFromText(items) {
    var groups = {};
    items.forEach(function (it) {
      if (!it.str || !it.str.trim()) return;
      var yy = Math.round((it.transform ? it.transform[5] : 0) / 4) * 4;
      if (!groups[yy]) groups[yy] = [];
      groups[yy].push({ x: it.transform ? it.transform[4] : 0, s: it.str });
    });
    return Object.keys(groups).map(Number).sort(function (p, q) { return q - p; }).map(function (yy) {
      return groups[yy].sort(function (p, q) { return p.x - q.x; })
        .map(function (o) { return o.s; }).join(' ').replace(/\s+/g, ' ').trim();
    }).filter(function (s) { return s.length > 1; });
  }

  function parseAmountToken(tok) {
    var s = String(tok).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[^0-9.,-]/g, '');
    if (!s) return 0;
    s = s.replace(/,/g, '');
    var v = parseFloat(s);
    return isFinite(v) ? Math.round(Math.abs(v) * 100) / 100 : 0;
  }

  function arLogical(seg) {
    var s = String(seg || '');
    try { s = s.normalize('NFKC'); } catch (e) {}
    var letters = s.replace(/[^\u0621-\u064A]/g, '');
    return letters.split('').reverse().join('');
  }

  function normAr(s) {
    return String(s || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function mapCategory(desc) {
    var d = normAr(desc);
    var flat = d.replace(/ /g, '');
    function has(w) { return flat.indexOf(normAr(w).replace(/ /g, '')) > -1; }
    if (has('وقود') || has('بنزين')) return 'benzine';
    if (has('فطار')) return 'workb';
    if (has('سداد بنك اهلي') || has('بنك اهلي')) return 'visa';
    if (has('جمعيه')) return 'gam3eya';
    if (has('سجاير') || has('سجائر')) return 'smoke';
    if (has('طلبات بيت') || has('كارفور') || has('مزارع دينا') || has('سعودي') || has('عيش')) return 'home';
    return 'other';
  }

  function noteTokens(s) {
    var n = normAr(s);
    return n.split(/[^\u0621-\u064A0-9a-z]+/).filter(function (w) { return w.length >= 3; });
  }

  function bestHistoryMatch(text) {
    var toks = noteTokens(text);
    if (!toks.length) return null;
    var best = null, bestScore = 0;
    var pool = state.expenses || [];
    for (var i = 0; i < pool.length; i++) {
      var e = pool[i];
      if (!e || !e.note) continue;
      var pt = noteTokens(e.note);
      if (!pt.length) continue;
      var hit = 0;
      for (var k = 0; k < toks.length; k++) { if (pt.indexOf(toks[k]) > -1) hit++; }
      if (!hit) continue;
      var score = hit / Math.min(toks.length, pt.length);
      if (score > bestScore + 0.0001 || (Math.abs(score - bestScore) < 0.0001 && best && e.date > best.date)) {
        bestScore = score; best = e;
      }
    }
    return bestScore >= 0.75 ? best : null;
  }

  function historyCat(text) {
    var m = bestHistoryMatch(text);
    return m ? m.cat : null;
  }

  var PDF_SKIP = ['رقمالتقرير', 'اسمالحساب', 'تاريخاصدار', 'المتبقي', 'مجموعالمقبوضات',
    'مجموعالمصروفات', 'تقريرللفترة', 'انشئتبواسطة', 'الرصيد', 'الشرح', 'التاريخ', 'عهدتي'];

  function parseLine(line) {
    var key = normAr(arLogical(line)).replace(/ /g, '');
    for (var s = 0; s < PDF_SKIP.length; s++) {
      if (key.indexOf(normAr(PDF_SKIP[s])) > -1) return null;
    }
    var dm = line.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
    if (dm) {
      var date = dm[3] + '-' + ('0' + dm[2]).slice(-2) + '-' + ('0' + dm[1]).slice(-2);
      var before = line.slice(0, line.indexOf(dm[0]));
      var after = line.slice(line.indexOf(dm[0]) + dm[0].length);
      var nums = (before.match(/-?\d[\d,]*(\.\d+)?/g) || []).map(function (t) { return parseAmountToken(t); });
      var signed = before.match(/-\s*\d[\d,]*(\.\d+)?/g) || [];
      var desc = arLogical(after) || arLogical(before) || '';
      desc = desc.slice(0, 80);
      if (nums.length >= 2) {
        var vals = nums.slice();
        if (signed.length && Math.abs(parseAmountToken(signed[0])) === vals[0]) vals = vals.slice(1);
        if (!desc) desc = 'مصروف من الملف';
        if (vals.length >= 2) {
          var sarf = vals[0], qabd = vals[1];
          if (sarf > 0) return { type: 'expense', date: date, amount: sarf, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
          if (qabd > 0) return { type: 'income', date: date, amount: qabd, desc: desc, cat: 'other', on: true };
          return null;
        }
        if (vals.length === 1 && vals[0] > 0) {
          if (!desc) desc = 'مصروف من الملف';
          return { type: 'expense', date: date, amount: vals[0], desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
        }
      }
    }
    return parseLineGeneric(line);
  }

  function parseLineGeneric(line) {
    var m = line.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/) ||
            line.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if (!m) return null;
    var date = '';
    if (m[1].length === 4) {
      date = m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    } else {
      var yy = m[3].length === 2 ? ('20' + m[3]) : m[3];
      date = yy + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
    }
    var rest = line.replace(m[0], ' ');
    var nums = rest.match(/-?\d[\d.,]*\d|-?\d/g) || [];
    var amount = 0, amtTok = '';
    for (var i = nums.length - 1; i >= 0; i--) {
      var v = parseAmountToken(nums[i]);
      if (v > 0) { amount = v; amtTok = nums[i]; break; }
    }
    if (!amount) return null;
    var desc = rest.replace(amtTok, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (!desc) desc = 'مصروف من الملف';
    return { type: 'expense', date: date, amount: amount, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
  }

  function renderPdfPreview() {
    if (!el.pdfPreview) return;
    if (!pdfRows.length && !pdfUnreadable.length) { el.pdfPreview.innerHTML = ''; return; }
    var html = '';
    if (pdfRows.length) {
      var months = {};
      months[viewMonth] = 1;
      pdfRows.forEach(function (r) { if (r.date) months[r.date.slice(0, 7)] = 1; });
      var keys = Object.keys(months).sort();
      var target = pdfMonth && months[pdfMonth] ? pdfMonth : viewMonth;
      html += '<div class="pdf-month"><label class="field-lbl" for="pdfMonthSel">هتتسجل في شهر</label>' +
        '<select id="pdfMonthSel">' + keys.map(function (k) {
          return '<option value="' + k + '"' + (k === target ? ' selected' : '') + '>' + esc(monthName(k)) + '</option>';
        }).join('') + '</select>' +
        '<p class="hint" style="margin:6px 0 0">تاريخ كل سطر زي ما هو في الملاحظة (مثال: 25-11)، والشهر اللي تختاره هنا هو اللي بيتحسب فيه.</p></div>';
      html += '<div class="pdf-tbl">';
      pdfRows.forEach(function (r, i) {
        html += '<div class="pdf-row' + (r.on ? '' : ' off') + '">' +
          '<input type="checkbox" data-pdfon="' + i + '"' + (r.on ? ' checked' : '') + ' aria-label="اختار">' +
          '<input type="text" class="pdf-date" data-pdfdate="' + i + '" value="' + esc(r.date) + '">' +
          '<input type="text" class="pdf-desc" data-pdfdesc="' + i + '" value="' + esc(r.desc) + '">' +
          '<input type="text" class="pdf-amt" data-pdfamt="' + i + '" value="' + r.amount + '">' +
          (r.type === 'income'
            ? '<span class="pdf-inc">دخل</span>'
            : '<select data-pdfcat="' + i + '">' + CATS.map(function (c) {
              return '<option value="' + c.id + '"' + (c.id === r.cat ? ' selected' : '') + '>' + esc(c.short || c.name) + '</option>';
            }).join('') + '</select>') +
          '</div>';
      });
      html += '</div>';
      html += '<button id="pdfImportBtn" class="primary" type="button">استورد المحدد (' + pdfRows.filter(function (r) { return r.on; }).length + ')</button>';
    }
    if (pdfUnreadable.length) {
      html += '<p class="hint" style="margin:10px 0 4px"><b>سطور مش قادر أقراها (' + pdfUnreadable.length + '):</b></p>';
      html += '<div class="pdf-bad">' + pdfUnreadable.slice(0, 40).map(function (s) { return '<div>' + esc(s) + '</div>'; }).join('') + '</div>';
    }
    el.pdfPreview.innerHTML = html;
  }

  function pdfRowFor(r, target) {
    var mk = target || viewMonth;
    if (!isISO(r.date) || r.date.slice(0, 7) === mk) return { date: r.date, note: r.desc };
    var p = r.date.split('-');
    var day = Math.min(parseInt(p[2], 10), daysInMonth(mk));
    return { date: mk + '-' + ('0' + day).slice(-2), note: p[2] + '-' + p[1] + ' ' + r.desc };
  }

  function pdfImport() {
    var added = 0, addedInc = 0, dup = 0;
    state.incomes = state.incomes || [];
    var target = pdfMonth || viewMonth;
    pdfRows.forEach(function (r) {
      if (!r.on) return;
      if (!r.amount || r.amount <= 0 || !isISO(r.date)) return;
      var placed = pdfRowFor(r, target);
      var amt = Math.round(r.amount * 100) / 100;
      if (r.type === 'income') {
        var dupInc = state.incomes.some(function (x) {
          return x.date === placed.date && Math.abs(x.amount - amt) < 0.01 && (x.note || '') === placed.note;
        });
        if (dupInc) { dup++; return; }
        state.incomes.push({
          id: uid(), amount: amt, label: 'أخرى', note: placed.note, date: placed.date, created: Date.now()
        });
        addedInc++;
        return;
      }
      var exists = state.expenses.some(function (e) {
        return e.date === placed.date && Math.abs(e.amount - amt) < 0.01 && (e.note || '') === placed.note;
      });
      if (exists) { dup++; return; }
      state.expenses.push({
        id: uid(), amount: amt, cat: r.cat,
        note: placed.note, date: placed.date, sourceDate: r.date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: '', created: Date.now()
      });
      added++;
    });
    persist();
    renderAll();
    pdfRows = [];
    pdfUnreadable = [];
    renderPdfPreview();
    var bits = [];
    if (added) bits.push('اتسجل ' + added + ' مصروف');
    if (addedInc) bits.push(addedInc + ' دخل');
    if (!bits.length) bits.push('مفيش جديد');
    toast(bits.join(' · ') + (dup ? (' · ' + dup + ' كانوا موجودين') : '') + ' ✓');
  }

  if (el.pdfPreview) el.pdfPreview.addEventListener('click', function (ev) {
    if (ev.target && ev.target.id === 'pdfImportBtn') pdfImport();
  });
  if (el.pdfPreview) el.pdfPreview.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t || !t.getAttribute) return;
    var i;
    if (t.id === 'pdfMonthSel') { pdfMonth = t.value; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfon') !== null) { i = +t.getAttribute('data-pdfon'); pdfRows[i].on = t.checked; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfcat') !== null) { i = +t.getAttribute('data-pdfcat'); pdfRows[i].cat = t.value; }
    else if (t.getAttribute('data-pdfdate') !== null) { i = +t.getAttribute('data-pdfdate'); pdfRows[i].date = t.value.trim(); }
    else if (t.getAttribute('data-pdfamt') !== null) { i = +t.getAttribute('data-pdfamt'); pdfRows[i].amount = parseAmountToken(t.value); }
    else if (t.getAttribute('data-pdfdesc') !== null) { i = +t.getAttribute('data-pdfdesc'); pdfRows[i].desc = t.value.trim().slice(0, 80); }
  });

  if (el.pdfPickBtn && el.pdfFile) {
    el.pdfPickBtn.addEventListener('click', function () { el.pdfFile.click(); });
    el.pdfFile.addEventListener('change', function () {
      var f = el.pdfFile.files && el.pdfFile.files[0];
      if (!f) return;
      pdfRows = []; pdfUnreadable = []; pdfMonth = viewMonth;
      renderPdfPreview();
      if (el.pdfNote) el.pdfNote.textContent = 'بقرأ الملف...';
      loadPdfJs().then(function (lib) {
        return f.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; });
      }).then(function (doc) {
        var chain = Promise.resolve();
        var lines = [];
        for (var p = 1; p <= doc.numPages; p++) {
          (function (pn) {
            chain = chain.then(function () {
              return doc.getPage(pn).then(function (pg) { return pg.getTextContent(); })
                .then(function (tc) { lines = lines.concat(pdfLinesFromText(tc.items)); });
            });
          })(p);
        }
        return chain.then(function () { return lines; });
      }).then(function (lines) {
        var textLen = lines.join(' ').length;
        if (textLen < 20) {
          if (el.pdfNote) el.pdfNote.textContent = 'الملف ده صور مش نص (سكان)، فمش قادر أقرأ منه حاجة. صوّر الشاشة أو هات نسخة PDF فيها نص.';
          return;
        }
        lines.forEach(function (ln) {
          var row = parseLine(ln);
          if (row) pdfRows.push(row);
          else if (/\d/.test(ln) && ln.length > 4) pdfUnreadable.push(ln);
        });
        if (el.pdfNote) {
          el.pdfNote.textContent = pdfRows.length
            ? ('لقيت ' + pdfRows.length + ' سطر ممكن يكونوا مصروفات. راجعهم وعدّل اللي تحبه قبل الاستيراد.')
            : 'مفيش سطور شكلها مصروفات في الملف.';
        }
        renderPdfPreview();
      }).catch(function (err) {
        if (el.pdfNote) el.pdfNote.textContent = (err && err.message === 'cdn')
          ? 'مش قادر أحمّل قارئ الـ PDF (محتاج نت أول مرة). جرّب تاني وانت متصل.'
          : 'حصلت مشكلة في قراءة الملف. جرّب ملف تاني.';
      });
    });
  }

  /* ---------- العربية ---------- */

  function cfCalcLitres() {
    var t = parseAmount(el.cfTotal.value);
    var p = parseAmount(el.cfPpl.value);
    if (el.cfLitres && !el.cfLitres.dataset.touched) {
      el.cfLitres.value = t > 0 && p > 0 ? String(Math.round(t / p * 100) / 100) : '';
    }
    renderFuelEstimate();
  }
  if (el.cfTotal) el.cfTotal.addEventListener('input', cfCalcLitres);
  if (el.cfPpl) el.cfPpl.addEventListener('input', cfCalcLitres);
  if (el.cfLitres) el.cfLitres.addEventListener('input', function () { el.cfLitres.dataset.touched = '1'; renderFuelEstimate(); });
  var rateSave = document.getElementById('fuelRateSave');
  if (rateSave) rateSave.addEventListener('click', function () {
    var input = document.getElementById('fuelRateInput');
    var value = parseAmount(input.value);
    if (input.value.trim() && !(value >= 1 && value <= 50)) { toast('اكتب استهلاك بين 1 و50 لتر/100 كم', true); return; }
    carOf().fuelRate = input.value.trim() ? value : 0;
    persist(); renderAll(); toast('تم حفظ متوسط الاستهلاك ✓');
  });

  if (el.cfSave) el.cfSave.addEventListener('click', function () {
    var total = parseAmount(el.cfTotal.value);
    var ppl = parseAmount(el.cfPpl.value);
    var litresTyped = parseAmount(el.cfLitres.value);
    var litres = (el.cfLitres.dataset.touched && litresTyped > 0) ? litresTyped : (total / ppl);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.cfOdo.value);
    if (!total || total <= 0) { toast('اكتب المبلغ المدفوع', true); el.cfTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.cfPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب عدد اللترات', true); el.cfLitres.focus(); return; }
    // قراءة العداد اختيارية في التفويلة السريعة.
    var date = isISO(el.cfDate.value) ? el.cfDate.value : todayISO();
    var rate = fuelRateBasis().rate;
    var rec = { id: uid(), date: date, litres: litres, ppl: ppl, total: total, odo: odo > 0 ? Math.round(odo) : 0, estimateRate: rate, estimatedKm: fuelEstimate(total, ppl, rate, litres).km, litresEstimated: !el.cfLitres.dataset.touched };
    carOf().fills.push(rec);
    addCarExpense('benzine', total, date, 'تفويلة ' + fmt(litres) + ' لتر', rec.id);
    persist();
    el.cfTotal.value = ''; el.cfLitres.value = ''; el.cfOdo.value = '';
    delete el.cfLitres.dataset.touched;
    el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    delete el.cfTotal.dataset.touched;
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت التفويلة ✓');
  });

  var editingMaintenanceId = '';
  function resetMaintenanceForm() {
    editingMaintenanceId = '';
    el.csWhat.value = ''; el.csCost.value = ''; el.csOdo.value = ''; el.csDueKm.value = ''; el.csDueDate.value = '';
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = ''; el.csDate.value = todayISO();
    el.csSave.textContent = 'سجّل الصيانة';
    el.csCancel.hidden = true;
  }
  function openMaintenanceEdit(s) {
    editingMaintenanceId = s.id;
    el.csWhat.value = s.what; el.csCost.value = s.cost || '';
    el.csOdo.value = s.odo || ''; el.csDueKm.value = s.dueKm || '';
    el.csDueDate.value = s.dueDate || ''; el.csDate.value = s.date;
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = '';
    el.csSave.textContent = 'احفظ التعديل';
    el.csCancel.hidden = false;
    el.csWhat.scrollIntoView({ block:'center',behavior:'smooth' });
    el.csWhat.focus();
  }
  if (el.csCancel) el.csCancel.addEventListener('click', resetMaintenanceForm);
  if (el.csSave) el.csSave.addEventListener('click', function () {
    var what = (el.csWhat.value || '').trim();
    var cost = parseAmount(el.csCost.value);
    var odo = parseAmount(el.csOdo.value);
    var dueKm = parseAmount(el.csDueKm.value);
    var intervalKm = parseAmount(el.csIntervalKm.value), months = parseAmount(el.csIntervalMonths.value);
    if (!what) { toast('اكتب عملت إيه في العربية', true); el.csWhat.focus(); return; }
    if (cost < 0 || odo < 0 || dueKm < 0 || intervalKm < 0 || months < 0 || months !== Math.round(months) || months > 120) {
      toast('راجع الأرقام والفاصل الدوري (الشهور من 1 إلى 120)', true); return;
    }
    var date = isISO(el.csDate.value) ? el.csDate.value : todayISO();
    var dueDate = isISO(el.csDueDate.value) ? el.csDueDate.value : '';
    if (!dueKm && intervalKm > 0) {
      if (!(odo > 0)) { toast('سجّل قراءة العداد لحساب موعد الصيانة بالكيلومتر', true); el.csOdo.focus(); return; }
      dueKm = odo + intervalKm;
    }
    if (!dueDate && months > 0) dueDate = maintenanceAddMonths(date, months);
    if (dueKm > 0 && odo > 0 && dueKm < odo || dueDate && dueDate < date) {
      toast('موعد الصيانة الجاية لازم يكون بعد الصيانة الحالية',true); return;
    }
    var rec = {
      id: editingMaintenanceId || uid(), date: date, what: what.slice(0, 80), cost: Math.round(cost * 100) / 100,
      odo: odo > 0 ? Math.round(odo) : 0,
      dueKm: dueKm > 0 ? Math.round(dueKm) : 0,
      dueDate: dueDate
    };
    var changed = Boolean(editingMaintenanceId);
    if (changed) {
      var idx = carOf().services.findIndex(function(x){ return x.id === rec.id; });
      if (idx < 0) { resetMaintenanceForm(); return; }
      var priorService=carOf().services[idx];
      carOf().services[idx] = rec;
      // Preserve the existing expense's budget month and manual note unless its real date changes.
      var linked = serviceLinkedExpenses(rec)[0];
      if (rec.cost > 0) {
        if (linked) {
          linked.amount = rec.cost;
          if (priorService.date !== rec.date) {linked.date=rec.date;linked.sourceDate=rec.date;}
          if (linked.note === priorService.what) linked.note=rec.what;
        } else recordMaintenanceExpense(rec);
      } else dropCarExpense(rec.id);
    } else {
      carOf().services.push(rec);
      recordMaintenanceExpense(rec);
    }
    persist();
    resetMaintenanceForm();
    viewMonth = date.slice(0, 7);
    renderAll();
    toast(changed ? 'تم تعديل الصيانة ✓' : 'اتسجلت الصيانة ✓');
  });

  if (el.carFillList) el.carFillList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-carfdel]') : null;
    if (del) {
      var id = del.getAttribute('data-carfdel');
      var expense=state.expenses.find(function(e){return e.id===id;});
      var det=expense && fillDetail(expense);
      if (!recoveryRemove(function () {
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== id && (!det || x.id !== det.id); });
        state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
      })) return;
      if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
      renderAll();
      toast('اتحذفت التفويلة');
      return;
    }
    var row = ev.target.closest ? ev.target.closest('[data-fillid]') : null;
    if (row) openFillSheet(row.getAttribute('data-fillid'));
  });
  ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
    var n=document.getElementById(id);
    if(n) n.addEventListener('click',function(){showTab('car');var box=document.getElementById('serviceDuplicateReview');if(box){box.open=true;box.scrollIntoView({block:'start',behavior:'smooth'});}});
  });
  var serviceDuplicateList=document.getElementById('serviceDuplicateList');
  if(serviceDuplicateList) serviceDuplicateList.addEventListener('click',function(ev){
    var b=ev.target.closest ? ev.target.closest('[data-service-merge]') : null;
    if(b) mergeServiceDuplicate(b.getAttribute('data-service-merge'),b.getAttribute('data-expense-merge'));
  });
  if (el.carSvcList) el.carSvcList.addEventListener('click', function (ev) {
    var edit = ev.target.closest ? ev.target.closest('[data-carsedit]') : null;
    if (edit) {
      var service = carOf().services.find(function (x) { return x.id === edit.getAttribute('data-carsedit'); });
      if (service) openMaintenanceEdit(service);
      return;
    }
    var b = ev.target.closest ? ev.target.closest('[data-carsdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carsdel');
    if (!recoveryRemove(function () {
      carOf().services = carOf().services.filter(function (x) { return x.id !== id; });
      dropCarExpense(id);
    })) return;
    if (editingMaintenanceId === id) resetMaintenanceForm();
    renderAll();
    toast('اتحذفت الصيانة');
  });
  if (el.crSave) el.crSave.addEventListener('click', function () {
    var odo = parseAmount(el.crOdo.value);
    if (!(odo > 0)) { toast('اكتب قراءة العداد', true); el.crOdo.focus(); return; }
    var date = isISO(el.crDate.value) ? el.crDate.value : todayISO();
    carOf().readings.push({ id: uid(), date: date, odo: Math.round(odo) });
    persist();
    el.crOdo.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت قراءة العداد ✓');
  });
  if (el.carReadList) el.carReadList.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-carrdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carrdel');
    if (!recoveryRemove(function () {
      carOf().readings = carOf().readings.filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذفت القراءة');
  });

  if (el.prevMonth5) el.prevMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth5) el.nextMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- local recovery boot ---------- */
  if (window.MasrofyRecovery) {
    recoveryController = window.MasrofyRecovery.create({
      storage: localStorage,
      getState: function () { return state; },
      setState: function (s) { state = s; },
      sync: syncFuelExpenses,
      persist: persist,
      refresh: function () { renderAll(); recoveryDraw(); },
      notify: function (msg, err) {
        var status = document.getElementById('recoveryStatus');
        if (status) { status.textContent = msg; status.setAttribute('data-error', err ? 'true' : 'false'); }
        toast(msg, err);
      }
    });
    recoveryDraw = window.MasrofyRecovery.mount(recoveryController, document, function (msg) { return window.confirm(msg); });
  }

  /* ---------- boot ---------- */

  el.date.value = todayISO();
  if (el.incDate) el.incDate.value = todayISO();
  if (el.cfDate) el.cfDate.value = todayISO();
  if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
  if (el.csDate) el.csDate.value = todayISO();
  if (el.crDate) el.crDate.value = todayISO();
  initializeLocalFilters();
  var insightsPick=document.getElementById('insightsYear');
  if(insightsPick) insightsPick.addEventListener('change',renderSpendingInsights);
  renderIncChips();
  renderChips();
  runRecurring();
  if (syncFuelExpenses()) persist();
  renderAll();
  loadPrices();

  el.note.addEventListener('input', autoGrow);
  el.note.addEventListener('input', function () {
    if (suggestTimer) clearTimeout(suggestTimer);
    suggestTimer = setTimeout(function () {
      if (catTouched || editingId) { hideCatSuggest(); return; }
      var m = bestHistoryMatch(el.note.value);
      if (!m || m.cat === selectedCat) { hideCatSuggest(); return; }
      var hint = document.getElementById('catSuggest');
      if (hint) {
        var c = catById(m.cat);
        hint.innerHTML = 'اقتراح من كلامك قبل كده: <button type="button" class="suggest-chip" data-suggestcat="' + esc(m.cat) + '">' + c.em + ' ' + esc(c.short || c.name) + '</button>';
        hint.hidden = false;
      }
    }, 220);
  });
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
  readImportLink();
  window.addEventListener('hashchange', readImportLink);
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
    msLeft: document.getElementById('msLeft'),
    incMonthLabel: document.getElementById('incMonthLabel'),
    incMonthLabel2: document.getElementById('incMonthLabel2'),
    incTotal: document.getElementById('incTotal'),
    incCount: document.getElementById('incCount'),
    incListCount: document.getElementById('incListCount'),
    incAmount: document.getElementById('incAmount'),
    incNote: document.getElementById('incNote'),
    incDate: document.getElementById('incDate'),
    incChips: document.getElementById('incChips'),
    incSave: document.getElementById('incSave'),
    incList: document.getElementById('incList'),
    incEmpty: document.getElementById('incEmpty'),
    incLeft: document.getElementById('incLeft'),
    incLeftLine: document.getElementById('incLeftLine'),
    carMonthLabel: document.getElementById('carMonthLabel'),
    carSpend: document.getElementById('carSpend'),
    carCount: document.getElementById('carCount'),
    carAvg: document.getElementById('carAvg'),
    carCpk: document.getElementById('carCpk'),
    carDue: document.getElementById('carDue'),
    carAvgNote: document.getElementById('carAvgNote'),
    fillSheet: document.getElementById('fillSheet'),
    fillTotal: document.getElementById('fillTotal'),
    fillPpl: document.getElementById('fillPpl'),
    fillLitres: document.getElementById('fillLitres'),
    fillOdo: document.getElementById('fillOdo'),
    fillSave: document.getElementById('fillSave'),
    fillCancel: document.getElementById('fillCancel'),
    carOdo: document.getElementById('carOdo'),
    carKmMonth: document.getElementById('carKmMonth'),
    cfDate: document.getElementById('cfDate'),
    cfLitres: document.getElementById('cfLitres'),
    cfPpl: document.getElementById('cfPpl'),
    cfTotal: document.getElementById('cfTotal'),
    cfOdo: document.getElementById('cfOdo'),
    cfSave: document.getElementById('cfSave'),
    crOdo: document.getElementById('crOdo'),
    crDate: document.getElementById('crDate'),
    crSave: document.getElementById('crSave'),
    carReadList: document.getElementById('carReadList'),
    carReadEmpty: document.getElementById('carReadEmpty'),
    csDate: document.getElementById('csDate'),
    csIntervalKm: document.getElementById('csIntervalKm'),
    csIntervalMonths: document.getElementById('csIntervalMonths'),
    csCancel: document.getElementById('csCancel'),
    carDueList: document.getElementById('carDueList'),
    csWhat: document.getElementById('csWhat'),
    csCost: document.getElementById('csCost'),
    csOdo: document.getElementById('csOdo'),
    csDueKm: document.getElementById('csDueKm'),
    csDueDate: document.getElementById('csDueDate'),
    csSave: document.getElementById('csSave'),
    carFillList: document.getElementById('carFillList'),
    carFillEmpty: document.getElementById('carFillEmpty'),
    carSvcList: document.getElementById('carSvcList'),
    carSvcEmpty: document.getElementById('carSvcEmpty'),
    prevMonth5: document.getElementById('prevMonth5'),
    nextMonth5: document.getElementById('nextMonth5'),
    pdfBtn: document.getElementById('pdfBtn'),
    pdfFile: document.getElementById('pdfFile'),
    pdfPickBtn: document.getElementById('pdfPickBtn'),
    pdfPreview: document.getElementById('pdfPreview'),
    pdfNote: document.getElementById('pdfNote'),
    prevMonth4: document.getElementById('prevMonth4'),
    nextMonth4: document.getElementById('nextMonth4'),
    limitsSlot: document.getElementById('limitsSlot'),
    limitSheet: document.getElementById('limitSheet'),
    limitAmount: document.getElementById('limitAmount'),
    limitCats: document.getElementById('limitCats'),
    limitSave: document.getElementById('limitSave'),
    limitClear: document.getElementById('limitClear'),
    limitCancel: document.getElementById('limitCancel'),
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
  var catTouched = false, suggestTimer = null;
  function hideCatSuggest() {
    var h = document.getElementById('catSuggest');
    if (h) { h.hidden = true; h.textContent = ''; }
  }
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
  function isISO(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split('-').map(Number), y = p[0], m = p[1], d = p[2];
    var leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    var days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= days[m-1];
  }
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
    s = s.replace(/\s/g, '').replace(/\u066C/g, ',').replace(/\u066B/g, '.');
    // 1,234 = thousands; 24,50 = decimal comma, not 2450.
    if (s.indexOf(',') !== -1) {
      if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
      else if (/^[+-]?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
      else return 0;
    }
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return 0;
    var n = Number(s);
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
  // A budget allocation date is separate from the original transaction date.
  function actualDateValid(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var d = new Date(value + 'T00:00:00Z');
    return isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }
  function expenseActualDate(e) {
    if (actualDateValid(e.sourceDate)) return e.sourceDate;
    var date=e.date;
    if (!actualDateValid(date)) return date;
    // Older imports carried DD-MM in the note when allocated to another month.
    var match=/^([0-9]{2})-([0-9]{2})\s+/.exec(e.note || '');
    if (!match || match[1] !== date.slice(8,10) || match[2] === date.slice(5,7)) return date;
    var year=Number(date.slice(0,4)) - (Number(match[2]) > Number(date.slice(5,7)) ? 1 : 0);
    var source=String(year).padStart(4,'0') + '-' + match[2] + '-' + match[1];
    return actualDateValid(source) ? source : date;
  }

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
      sourceDate: actualDateValid(raw.sourceDate) ? raw.sourceDate : '',
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      rec: typeof raw.rec === 'string' && raw.rec ? raw.rec : '',
      carId: typeof raw.carId === 'string' && raw.carId ? raw.carId : '',
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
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
      var incs = [];
      var rawInc = data && Array.isArray(data.incomes) ? data.incomes : [];
      for (var q = 0; q < rawInc.length; q++) {
        var ni = normalizeIncome(rawInc[q]);
        if (ni) incs.push(ni);
      }
      var car = normalizeCar(data && data.car);
      var carSeeded = !!(data && data.carSeeded);
      return { expenses: out, recurring: recs, goal: normalizeGoal(data && data.goal), limits: normalizeLimits(data && data.limits), incomes: incs, car: car, carSeeded: carSeeded };
    } catch (e) {
      return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
    }
  }

  function persist() {
    try {
      syncFuelExpenses();
      localStorage.setItem(KEY, JSON.stringify({ version: 1, expenses: state.expenses, recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: state.car || { fills: [], services: [], readings: [] }, carSeeded: !!state.carSeeded }));
      return true;
    } catch (e) {
      toast('مش قادر أحفظ على الموبايل', true);
      return false;
    }
  }

  // Recovery guards explicit deletions only. Ordinary edits and imports do not rotate backups.
  var recoveryController = null, recoveryDraw = function () {};
  function recoveryRemove(mutate) {
    if (!recoveryController) { toast('الحذف متوقف: حماية الاسترجاع غير متاحة', true); return false; }
    return recoveryController.remove(mutate);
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

  function normalizeCar(raw) {
    var out = { fills: [], services: [], readings: [], fuelRate: 0 };
    if (!raw || typeof raw !== 'object') return out;
    var configured = parseFloat(raw.fuelRate);
    out.fuelRate = isFinite(configured) && configured >= 1 && configured <= 50 ? configured : 0;
    (Array.isArray(raw.fills) ? raw.fills : []).forEach(function (f) {
      if (!f || typeof f !== 'object') return;
      var litres = Math.round((parseFloat(f.litres) || 0) * 10000) / 10000;
      var total = Math.round((parseFloat(f.total) || 0) * 100) / 100;
      if (total <= 0) return;
      // Keep legacy fills even when litres were not supplied.
      var odo = parseFloat(f.odo);
      var km = parseFloat(f.km);
      out.fills.push({
        id: typeof f.id === 'string' && f.id ? f.id : uid(),
        date: isISO(f.date) ? f.date : todayISO(),
        litres: litres,
        ppl: Math.round((parseFloat(f.ppl) || (litres > 0 ? total / litres : 24.5)) * 100) / 100,
        total: total,
        km: isFinite(km) && km > 0 ? Math.round(km) : 0,
        estimateRate: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? parseFloat(f.estimateRate) : 0,
        estimatedKm: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? Math.round(litres * 100 / parseFloat(f.estimateRate)) : 0,
        expenseId: typeof f.expenseId === 'string' ? f.expenseId : '',
        autoFromExpense: f.autoFromExpense === true,
        litresEstimated: f.litresEstimated === true,
        odo: isFinite(odo) && odo > 0 ? Math.round(odo) : 0
      });
    });
    (Array.isArray(raw.services) ? raw.services : []).forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      var cost = Math.round((parseFloat(s.cost) || 0) * 100) / 100;
      var what = typeof s.what === 'string' ? s.what.trim().slice(0, 80) : '';
      if (!what && cost <= 0) return;
      var odo2 = parseFloat(s.odo);
      var dueKm = parseFloat(s.dueKm);
      out.services.push({
        id: typeof s.id === 'string' && s.id ? s.id : uid(),
        date: isISO(s.date) ? s.date : todayISO(),
        what: what || 'صيانة',
        cost: cost,
        odo: isFinite(odo2) && odo2 > 0 ? Math.round(odo2) : 0,
        dueKm: isFinite(dueKm) && dueKm > 0 ? Math.round(dueKm) : 0,
        dueDate: isISO(s.dueDate) ? s.dueDate : ''
      });
    });
    var byOdo = out.fills.filter(function (x) { return x.odo > 0; })
      .sort(function (x, y) { return x.odo - y.odo; });
    for (var q = 1; q < byOdo.length; q++) {
      if (!byOdo[q].km) {
        var dd = byOdo[q].odo - byOdo[q - 1].odo;
        if (dd > 0) byOdo[q].km = dd;
      }
    }
    (Array.isArray(raw.readings) ? raw.readings : []).forEach(function (r) {
      if (!r || typeof r !== 'object') return;
      var odo3 = parseFloat(r.odo);
      var kmR0 = parseFloat(r.km);
      if ((!isFinite(odo3) || odo3 <= 0) && (!isFinite(kmR0) || kmR0 <= 0)) return;
      if (!isFinite(odo3) || odo3 <= 0) odo3 = 0;
      var kmR = parseFloat(r.km);
      out.readings.push({
        id: typeof r.id === 'string' && r.id ? r.id : uid(),
        date: isISO(r.date) ? r.date : todayISO(),
        km: isFinite(kmR) && kmR > 0 ? Math.round(kmR) : 0,
        odo: Math.round(odo3)
      });
    });
    return out;
  }

  function carOf() {
    if (!state.car) state.car = { fills: [], services: [], readings: [] };
    if (!Array.isArray(state.car.readings)) state.car.readings = [];
    return state.car;
  }

  function carPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().services.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) { return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo); });
  }

  function carFills() {
    return carOf().fills.slice().sort(function (x, y) {
      return (x.odo || 0) - (y.odo || 0) || (x.date < y.date ? -1 : 1);
    });
  }

  var FUEL_PRICE_DEFAULT = 24.5;

  function lastFuelPrice() {
    var f = carOf().fills.slice().sort(function (x, y) {
      return (x.date < y.date ? 1 : (x.date > y.date ? -1 : 0)) || (y.odo - x.odo);
    });
    return f.length && f[0].ppl > 0 ? f[0].ppl : FUEL_PRICE_DEFAULT;
  }

  function carLatestOdo() {
    var max = 0;
    carPoints().forEach(function (p) { if (p.odo > max) max = p.odo; });
    return max;
  }

  function carOdoPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) {
      return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo);
    });
  }

  function fillDistance(d, expDate) {
    if (!d || !(d.odo > 0)) return { km: 0, state: 'noodo' };
    var pts = carOdoPoints();
    var next = null;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p.date > expDate || (p.date === expDate && p.odo > d.odo)) {
        if (!next || p.date < next.date || (p.date === next.date && p.odo < next.odo)) next = p;
      }
    }
    if (!next) return { km: 0, state: 'waiting' };
    if (next.odo <= d.odo) return { km: 0, state: 'bad', nextOdo: next.odo };
    return { km: next.odo - d.odo, state: 'ok', nextOdo: next.odo };
  }

  function benzineExpenses() {
    return state.expenses.filter(function (e) { return e.cat === 'benzine'; })
      .sort(function (x, y) { var xd=expenseActualDate(x), yd=expenseActualDate(y); return xd < yd ? 1 : (xd > yd ? -1 : 0); });
  }

  // Only creates fill metadata. Expenses remain the unique financial records.
  // Old manually entered fills are linked by existing IDs first, then by an
  // unambiguous amount/date match, never by amount alone.
  function syncFuelExpenses() {
    var car=carOf(), all=state.expenses, fills=car.fills;
    var fuel=all.filter(function(e){return e.cat === 'benzine' && e.amount > 0;});
    var claims=Object.create(null), byId=Object.create(null), live=Object.create(null);
    var changed=false;
    fills.forEach(function(f){byId[f.id]=f;});
    fuel.forEach(function(e){if(e.carId && byId[e.carId]) claims[e.carId]=e.id; else if(byId[e.id]) claims[e.id]=e.id;});
    fuel.forEach(function(e){
      live[e.id]=true;
      var d=(e.carId && byId[e.carId] && claims[e.carId]===e.id ? byId[e.carId]:null) ||
        (byId[e.id] && claims[e.id]===e.id ? byId[e.id]:null) ||
        fills.find(function(f){return f.expenseId===e.id && (!claims[f.id] || claims[f.id]===e.id);});
      var date=expenseActualDate(e), amount=Math.round(e.amount*100)/100;
      if (!d) {
        var possibles=fills.filter(function(f){
          return !claims[f.id] && !f.expenseId && f.date===date && Math.abs(f.total-amount)<0.01;
        });
        var similar=fuel.filter(function(other){return !other.carId && expenseActualDate(other)===date && Math.abs(other.amount-amount)<0.01;});
        if (possibles.length===1 && similar.length===1) d=possibles[0];
      }
      if (!d) {
        var id=byId[e.id] ? uid() : e.id;
        d={id:id,date:date,litres:0,ppl:FUEL_PRICE_DEFAULT,total:amount,odo:0,km:0,estimateRate:0,estimatedKm:0,autoFromExpense:true,litresEstimated:true};
        fills.push(d); byId[d.id]=d; changed=true;
      }
      claims[d.id]=e.id;
      function set(o,k,v){if(o[k]!==v){o[k]=v;changed=true;}}
      set(e,'carId',d.id);
      if(date!==e.date) set(e,'sourceDate',date);
      set(d,'expenseId',e.id);
      set(d,'date',date);
      var priorTotal=d.total;
      set(d,'total',amount);
      if (!(d.ppl>0)) set(d,'ppl',d.litres>0 ? Math.round(amount/d.litres*100)/100 : FUEL_PRICE_DEFAULT);
      if (!(d.litres>0)) set(d,'litresEstimated',true);
      if (!(d.litres>0) || (d.litresEstimated && Math.abs(priorTotal-amount)>0.001)) {
        set(d,'litres',Math.round(amount/d.ppl*10000)/10000);
      }
      if(d.estimateRate>=1 && d.estimateRate<=50) set(d,'estimatedKm',Math.round(d.litres*100/d.estimateRate));
    });
    // Remove metadata for explicitly reclassified/deleted expenses, not unrelated standalone fills.
    var kept=fills.filter(function(f){
      return !(f.expenseId && !live[f.expenseId]);
    });
    if(kept.length!==fills.length){car.fills=kept;changed=true;}
    all.forEach(function(e){
      if(e.cat!=='benzine' && e.carId && byId[e.carId] && !live[byId[e.carId].expenseId]) {e.carId='';changed=true;}
    });
    return changed;
  }

  function fillDetail(exp) {
    var f = carOf().fills;
    for (var i = 0; i < f.length; i++) {
      if (exp.carId && f[i].id === exp.carId) return f[i];
      if (f[i].id === exp.id) return f[i];
    }
    return null;
  }

  function carFillRows() {
    return benzineExpenses().map(function (exp) {
      return { exp: exp, d: fillDetail(exp), actualDate: expenseActualDate(exp) };
    });
  }

  function carStats() {
    var litres = 0, km = 0, cost = 0, n = 0, skipped = 0;
    carFillRows().forEach(function (r) {
      var dist = fillDistance(r.d, r.actualDate);
      if (r.d && r.d.litres > 0 && dist.state === 'ok') {
        litres += r.d.litres; km += dist.km; cost += r.exp.amount; n++;
      } else {
        skipped++;
      }
    });
    if (!(km > 0)) return { avg: null, cpk: null, km: 0, n: 0, skipped: skipped };
    return {
      avg: Math.round(litres / km * 100 * 10) / 10,
      cpk: Math.round(cost / km * 100) / 100,
      km: km, n: n, skipped: skipped
    };
  }

  function latestFillSummary() {
    var rows = carFillRows();
    var newest = rows.length ? rows[0] : null;
    var newestState = newest ? fillDistance(newest.d, newest.actualDate).state : null;
    var completed = null;
    for (var i = 0; i < rows.length; i++) {
      var dist = fillDistance(rows[i].d, rows[i].actualDate);
      if (rows[i].d && rows[i].d.litres > 0 && dist.state === 'ok' && dist.km > 0) {
        completed = { row: rows[i], dist: dist };
        break;
      }
    }
    return { newest: newest, newestState: newestState, completed: completed };
  }

  function fillCpk(exp, dist) {
    if (!dist || dist.state !== 'ok' || !(dist.km > 0)) return null;
    return Math.round(exp.amount / dist.km * 100) / 100;
  }

  function fillConsumption(d, dist) {
    if (!d || !(d.litres > 0) || !dist || dist.state !== 'ok') return { text: '', ok: false };
    return { text: Math.round(d.litres / dist.km * 100 * 10) / 10 + ' لتر/100كم', ok: true };
  }

  function maintenanceKey(what) {
    return String(what || '').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064B-\u065F\u0640]/g,'').replace(/\s+/g,' ');
  }
  function maintenanceDays(date, today) {
    var diff = (Date.parse(date + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000;
    return isFinite(diff) ? diff : null;
  }
  function maintenanceAddMonths(date, months) {
    var p = date.split('-').map(Number);
    var stamp = new Date(Date.UTC(p[0], p[1] - 1 + months, 1));
    if (!isFinite(stamp.getTime())) return '';
    var limit = new Date(Date.UTC(stamp.getUTCFullYear(), stamp.getUTCMonth() + 1, 0)).getUTCDate();
    return stamp.getUTCFullYear() + '-' + pad(stamp.getUTCMonth() + 1) + '-' + pad(Math.min(p[2], limit));
  }
  function maintenanceSchedule(services, odo, today) {
    var latest = Object.create(null);
    services.forEach(function(s) {
      if (!s || !s.what) return;
      var key = maintenanceKey(s.what);
      if (!latest[key] || s.date >= latest[key].date) latest[key] = s;
    });
    return Object.keys(latest).map(function(key) {
      var s = latest[key];
      var km = s.dueKm > 0 && odo > 0 ? s.dueKm - odo : null;
      var days = s.dueDate ? maintenanceDays(s.dueDate,today) : null;
      if (!(s.dueKm > 0) && days === null) return null;
      var status = (km !== null && km < 0) || (days !== null && days < 0) ? 'overdue'
        : (km === 0 || days === 0) ? 'due'
        : (km !== null && km <= 500) || (days !== null && days <= 14) ? 'near'
        : km !== null || days !== null ? 'later' : 'unknown';
      return { service:s, km:km, days:days, status:status };
    }).filter(Boolean).sort(function(a,b) {
      var order={overdue:0,due:1,near:2,later:3,unknown:4};
      function priority(d) {
        return Math.min(d.km === null ? Infinity : d.km / 500, d.days === null ? Infinity : d.days / 14);
      }
      return order[a.status]-order[b.status] || priority(a)-priority(b);
    });
  }
  function maintenanceLabel(d) {
    var bits=[];
    if (d.km !== null) bits.push(d.km < 0 ? 'متأخرة ' + fmt(-d.km) + ' كم' : d.km === 0 ? 'مستحقة بالعداد' : 'فاضل ' + fmt(d.km) + ' كم');
    if (d.days !== null) bits.push(d.days < 0 ? 'متأخرة ' + fmt(-d.days) + ' يوم' : d.days === 0 ? 'مستحقة اليوم' : 'فاضل ' + fmt(d.days) + ' يوم');
    if (!bits.length) return 'سجّل قراءة العداد';
    return bits.join(' · ');
  }
  // النتيجة مدى تقريبي للوقود المضاف وليست قراءة العداد أو مسافة فعلية.
  function fuelEstimate(total, price, rate, litresOverride) {
    if (!(total > 0) || !(price > 0) || !(rate >= 1 && rate <= 50)) return null;
    var litres = litresOverride > 0 ? litresOverride : total / price;
    var rawKm = litres * 100 / rate;
    if (!isFinite(rawKm) || rawKm <= 0) return null;
    return { litres: Math.round(litres * 100) / 100, km: Math.round(rawKm),
      cpk: Math.round(total / rawKm * 100) / 100 };
  }

  function fuelRateBasis() {
    var manual = Number(carOf().fuelRate);
    if (manual >= 1 && manual <= 50) return { rate: manual, source: 'متوسط الاستهلاك اللي حددته' };
    var measured = carStats().avg;
    if (measured >= 1 && measured <= 50) return { rate: measured, source: 'متوسط سجل العداد عندك' };
    return { rate: 8, source: 'افتراض مبدئي 8 لتر/100 كم؛ عدّله حسب عربيتك' };
  }

  function storedFuelEstimate(row) {
    var d = row.d;
    if (!d || !(d.litres > 0) || !(d.ppl > 0)) return null;
    var basis = d.estimateRate >= 1 && d.estimateRate <= 50 ? {rate:d.estimateRate, source:'متوسط استهلاك وقت التفويلة'} : fuelRateBasis();
    return fuelEstimate(row.exp.amount, d.ppl, basis.rate, d.litres);
  }

  function renderFuelEstimate() {
    var preview = document.getElementById('fuelEstimatePreview');
    if (!preview || !el.cfTotal || !el.cfPpl) return;
    var basis = fuelRateBasis();
    var typed = el.cfLitres && el.cfLitres.dataset.touched ? parseAmount(el.cfLitres.value) : 0;
    var total = parseAmount(el.cfTotal.value);
    var price = parseAmount(el.cfPpl.value);
    var estimate = fuelEstimate(total, price, basis.rate, typed);
    var rateLabel = document.getElementById('fuelRateBasis');
    if (rateLabel) rateLabel.textContent = fmt(basis.rate) + ' لتر/100 كم · ' + basis.source;
    var rateInput = document.getElementById('fuelRateInput');
    if (rateInput && document.activeElement !== rateInput) rateInput.value = carOf().fuelRate > 0 ? String(carOf().fuelRate) : '';
    var priceLabel = document.getElementById('fuelPriceLabel');
    if (priceLabel) priceLabel.textContent = (price > 0 ? fmt(price) : '24.50') + ' ج.م/لتر';
    preview.innerHTML = estimate
      ? '<div class="fuel-grid"><div><span>كمية الوقود</span><b>' + fmt(estimate.litres) + ' لتر</b></div>' +
        '<div><span>مدى سير تقديري</span><b>≈ ' + fmt(estimate.km) + ' كم</b></div>' +
        '<div><span>تكلفة الكيلو التقديرية</span><b>' + fmt(estimate.cpk) + ' ج.م</b></div></div>'
      : '<p class="hint">اكتب المبلغ المدفوع، واللترات والكيلومترات هتتحسب تلقائيًا.</p>';
    var month = document.getElementById('carEstimatedMonth');
    if (month) {
      var n = 0, count = 0;
      carFillRows().forEach(function(row) {
        if (row.actualDate.slice(0,7) !== viewMonth) return;
        var v = storedFuelEstimate(row);
        if (v) { n += v.km; count++; }
      });
      month.textContent = count ? ('≈ ' + fmt(n) + ' كم') : '-';
    }
  }

  function carNextDue() {
    return maintenanceSchedule(carOf().services, carLatestOdo(), todayISO())[0] || null;
  }

  function carKmInMonth(mk) {
    var km = 0;
    carFillRows().forEach(function (r) {
      if (r.actualDate.slice(0, 7) !== mk) return;
      var dist = fillDistance(r.d, r.actualDate);
      if (dist.state === 'ok') km += dist.km;
    });
    return km > 0 ? km : null;
  }

  function carSpendInMonth(mk) {
    var t = 0, n = 0;
    benzineExpenses().forEach(function (e) { if (expenseActualDate(e).slice(0, 7) === mk) { t += e.amount; n++; } });
    carOf().services.forEach(function (x) { if (x.date.slice(0, 7) === mk) { t += x.cost; n++; } });
    return { total: Math.round(t * 100) / 100, count: n };
  }

  function renderCar() {
    var mk = viewMonth;
    var spend = carSpendInMonth(mk);
    var st = carStats();
    var odo = carLatestOdo();
    var due = carNextDue();
    var km = carKmInMonth(mk);
    if (el.carMonthLabel) el.carMonthLabel.textContent = monthName(mk);
    if (el.carSpend) el.carSpend.textContent = fmt(spend.total);
    if (el.carCount) el.carCount.textContent = String(spend.count);
    var fuelMonth = document.getElementById('carFuelMonthSummary');
    if (fuelMonth) {
      var currentFills = carFillRows().filter(function(r) { return r.actualDate.slice(0, 7) === mk; });
      var fuelCents = 0, fuelLitres = 0, estimatedLitres = false;
      currentFills.forEach(function(r) {
        fuelCents += Math.round(r.exp.amount * 100);
        if (r.d && r.d.litres > 0) { fuelLitres += r.d.litres; estimatedLitres = estimatedLitres || !!r.d.litresEstimated; }
      });
      fuelMonth.textContent = currentFills.length + ' تفويلة · ' + (estimatedLitres ? '≈ ' : '') +
        fmt(fuelLitres) + ' لتر · ' + fmt(fuelCents / 100) + ' ج.م بنزين';
    }
    var lf = latestFillSummary();
    var lfWaiting = !!(lf.newest && lf.newestState === 'waiting');
    var lfDone = lf.completed;
    var lfCons = lfDone ? Math.round(lfDone.row.d.litres / lfDone.dist.km * 100 * 10) / 10 : null;
    var lfCpk = lfDone ? fillCpk(lfDone.row.exp, lfDone.dist) : null;
    if (el.carAvg) el.carAvg.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (lfCons + ' لتر/100كم') : 'محتاج كيلومترات');
    if (el.carCpk) el.carCpk.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (fmt(lfCpk) + ' ج.م/كم') : 'محتاج كيلومترات');
    if (el.carOdo) el.carOdo.textContent = odo > 0 ? (fmt(odo) + ' كم') : '-';
    if (el.carKmMonth) el.carKmMonth.textContent = km === null ? '-' : (fmt(km) + ' كم');
    if (el.carAvgNote) {
      var noteTxt;
      if (lfDone) {
        noteTxt = (lfWaiting ? 'آخر تفويلة مقفولة: ' : 'آخر تفويلة: ') +
          labelDate(lfDone.row.actualDate) + ' · ' + fmt(lfDone.dist.km) + ' كم';
        if (lfWaiting) noteTxt += ' · ' + lfCons + ' لتر/100كم · ' + fmt(lfCpk) + ' ج.م/كم';
        noteTxt += '.';
      } else {
        noteTxt = 'المسافة الفعلية تحتاج قراءة عداد، لكن تقدر تسجّل التفويلات بالمبلغ فقط وتشوف المدى التقديري للوقود.';
      }
      el.carAvgNote.textContent = noteTxt;
    }
    if (el.carDue) {
      if (!due) el.carDue.textContent = 'مفيش صيانة محددة';
      else el.carDue.textContent = due.service.what + ' · ' + maintenanceLabel(due);
    }
    if (el.carDueList) {
      var reminders = maintenanceSchedule(carOf().services, odo, todayISO());
      el.carDueList.innerHTML = reminders.length ? reminders.map(function (d) {
        var info = [];
        if (d.service.dueKm > 0) info.push('عند ' + fmt(d.service.dueKm) + ' كم');
        if (d.service.dueDate) info.push(d.service.dueDate.split('-').reverse().join('/'));
        return '<li class="maintenance-reminder"><span><strong>' + esc(d.service.what) + '</strong><br><small>' + esc(info.join(' · ')) + '</small></span><span class="maintenance-status ' + d.status + '">' + esc(maintenanceLabel(d)) + '</span></li>';
      }).join('') : '<li class="muted">حدد ميعاد أو مسافة في سجل الصيانة عشان تظهر هنا.</li>';
    }

    if (el.cfPpl && !el.cfPpl.value) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    renderFuelEstimate();
    renderCarHistory(mk);
  }

  function renderCarHistory(mk) {
    var f=localFilterValues('car');
    var rows=carFillRows().filter(function(r){
      return (!f.kind || f.kind==='fuel') && localFilterDate(r.actualDate,f,mk,false) &&
        localFilterMatches(f.q,['بنزين تفويلة وقود',r.exp.note,r.actualDate,r.exp.amount,fmt(r.exp.amount),r.d&&r.d.odo,r.d&&r.d.litres]);
    });
    var rd2=carOf().readings.filter(function(x){
      return (!f.kind || f.kind==='odo') && localFilterDate(x.date,f,mk,true) &&
        localFilterMatches(f.q,['قراءة عداد',x.date,x.odo,fmt(x.odo)]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    if (el.carReadEmpty) {
      el.carReadEmpty.hidden = rd2.length > 0;
      el.carReadEmpty.textContent = f.active ? 'مفيش قراءات عداد مطابقة.' : 'مفيش قراءات عدّاد لوحدها. سجّل قراءة العداد لو قستها بين التفويلات.';
    }
    if (el.carReadList) {
      el.carReadList.innerHTML = rd2.map(function (x) {
        return '<li class="item">' +
          '<span class="em">🧭</span>' +
          '<span><span class="nm">' + fmt(x.odo) + ' كم</span><br><span class="sub">' + esc(labelDate(x.date)) + '</span></span>' +
          '<button type="button" class="del" data-carrdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    if (el.carFillEmpty) {
      el.carFillEmpty.hidden = rows.length > 0;
      el.carFillEmpty.textContent = f.active ? 'مفيش تفويلات مطابقة.' : 'مفيش تفويلات بالتاريخ الفعلي في الشهر ده. مصروف البنزين بيظهر هنا تلقائيًا بتاريخه الفعلي.';
    }
    if (el.carFillList) {
      el.carFillList.innerHTML = rows.map(function (r) {
        var x = r.exp;
        var d = r.d;
        var dist = fillDistance(d, r.actualDate);
        var cons = fillConsumption(d, dist);
        var bits = [labelDate(r.actualDate)];
        if (x.date !== r.actualDate) bits.push('محسوبة في ميزانية ' + monthName(monthOf(x)));
        if (d && d.litres > 0) bits.push((d.litresEstimated ? '≈ ' : '') + fmt(d.litres) + ' لتر');
        if (d && d.ppl > 0) bits.push(fmt(d.ppl) + ' ج/لتر');
        if (d && d.odo > 0) bits.push('عداد ' + fmt(d.odo));
        var tail;
        var estimate = storedFuelEstimate(r);
        if (!d || !(d.odo > 0) || !(d.litres > 0)) {
          tail = estimate ? ('مدى تقديري ≈ ' + fmt(estimate.km) + ' كم · ' + fmt(estimate.cpk) + ' ج.م/كم (ليس قراءة عداد)') : 'ناقص البيانات — دوس تكمّلها';
        } else if (dist.state === 'waiting') {
          tail = 'مستني التفويلة الجاية عشان أحسب المسافة';
        } else if (dist.state === 'bad') {
          tail = 'قراءة اللي بعدها أقل (' + fmt(dist.nextOdo) + ') — مستبعدة';
        } else {
          var rowCpk = fillCpk(x, dist);
          tail = fmt(dist.km) + ' كم · ' + cons.text + (rowCpk === null ? '' : ' · ' + fmt(rowCpk) + ' ج.م/كم');
        }
        return '<li class="item' + (dist.state === 'ok' && d && d.litres > 0 ? '' : ' inc') + '" data-fillid="' + esc(x.id) + '">' +
          '<span class="em">⛽</span>' +
          '<span><span class="nm">' + fmt(x.amount) + ' ج.م</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span>' +
          '<br><span class="sub">' + tail + '</span></span>' +
          '<button type="button" class="del" data-carfdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    renderMaintenanceReview();
    var svc=carOf().services.filter(function(s){
      return (!f.kind || f.kind==='service') && localFilterDate(s.date,f,mk,true) &&
        localFilterMatches(f.q,['صيانة',s.what,s.date,s.cost,fmt(s.cost),s.odo,s.dueKm,s.dueDate]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    var filteredSpend=localFilterSum(rows,function(r){return r.exp.amount;})+localFilterSum(svc,function(s){return s.cost;});
    localFilterResult('car',rows.length+' تفويلة · '+svc.length+' صيانة · '+rd2.length+' قراءة عداد · '+fmt(filteredSpend)+' ج.م');
    if (el.carSvcEmpty) {
      el.carSvcEmpty.hidden = svc.length > 0;
      el.carSvcEmpty.textContent = f.active ? 'مفيش صيانات مطابقة.' : 'مفيش صيانة مسجلة. سجّل أي صيانة عملتها وتكلفتها.';
    }
    if (el.carSvcList) {
      el.carSvcList.innerHTML = svc.map(function (s) {
        var bits = [labelDate(s.date)];
        if (s.odo > 0) bits.push('عداد ' + fmt(s.odo));
        if (s.dueKm > 0) bits.push('الجاية عند ' + fmt(s.dueKm) + ' كم');
        if (s.dueDate) bits.push('أو ' + labelDate(s.dueDate));
        return '<li class="item">' +
          '<span class="em">🔧</span>' +
          '<span><span class="nm">' + esc(s.what) + '</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span></span>' +
          '<span class="amt">' + fmt(s.cost) + '</span>' +
          '<span class="service-actions"><button type="button" class="service-edit" data-carsedit="' + esc(s.id) + '" aria-label="تعديل الصيانة">✎</button>' +
          '<button type="button" class="del" data-carsdel="' + esc(s.id) + '" aria-label="حذف">✕</button></span>' +
          '</li>';
      }).join('');
    }
  }


  // Maintenance is one financial expense plus one non-financial car record.
  // Match only an actual date and integer piastre amount, never amount alone.
  function sameServicePayment(e, date, cost) {
    return e.cat === 'service' && expenseActualDate(e) === date &&
      Math.round(e.amount * 100) === Math.round(cost * 100);
  }

  function serviceLedgerCandidates(date, cost) {
    return state.expenses.filter(function(e) {
      return !e.carId && !e.rec && sameServicePayment(e, date, cost);
    });
  }

  function serviceLinkedExpenses(s) {
    return state.expenses.filter(function(e) {return e.cat === 'service' && e.carId === s.id;});
  }

  function serviceDuplicatePairs() {
    var pairs = [];
    carOf().services.forEach(function(s) {
      if (!(s.cost > 0)) return;
      var linked = serviceLinkedExpenses(s);
      // Do not guess which transaction to retain if several are already linked.
      if (linked.length !== 1 || !sameServicePayment(linked[0], s.date, s.cost)) return;
      serviceLedgerCandidates(s.date,s.cost).forEach(function(e) {
        pairs.push({service:s, linked:linked[0], manual:e});
      });
    });
    return pairs;
  }

  function renderMaintenanceReview() {
    var box=document.getElementById('serviceDuplicateReview');
    var list=document.getElementById('serviceDuplicateList');
    if(!box || !list) return;
    var pairs=serviceDuplicatePairs();
    ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
      var n=document.getElementById(id);
      if(n) n.hidden=!pairs.length;
    });
    box.hidden=!pairs.length;
    list.innerHTML=pairs.map(function(p){
      return '<li class="item"><span class="em">🔧</span><span><span class="nm">'+esc(p.service.what)+'</span><br><span class="sub">'+esc(p.service.date)+' · '+esc(p.manual.note || 'مصروف صيانة بدون بيان')+' · '+fmt(p.manual.amount)+' ج.م</span></span>'+
        '<button type="button" class="service-merge-button" data-service-merge="'+esc(p.service.id)+'" data-expense-merge="'+esc(p.manual.id)+'">دمج</button></li>';
    }).join('');
  }

  function mergeServiceDuplicate(serviceId, manualId) {
    var pair=serviceDuplicatePairs().find(function(p){return p.service.id===serviceId && p.manual.id===manualId;});
    if(!pair) return false;
    if(!window.confirm('هل دول نفس عملية الصيانة؟\n'+pair.service.what+' · '+pair.service.date+' · '+fmt(pair.service.cost)+' ج.م\nالمصروف العادي: '+(pair.manual.note || 'بدون بيان')+'\nموافق: احتساب مبلغ واحد مع الاحتفاظ بالمصروف العادي وسجل الصيانة. إلغاء: بدون تغيير.')) return false;
    if(!recoveryRemove(function(){
      pair.manual.carId=pair.service.id;
      state.expenses=state.expenses.filter(function(e){return e.id!==pair.linked.id;});
    })) return false;
    renderAll(); toast('تم الدمج، التكلفة اتحسبت مرة واحدة ✓'); return true;
  }

  function findExistingServiceExpense(rec) {
    var matches=serviceLedgerCandidates(rec.date, rec.cost);
    for(var k=0;k<matches.length;k++){
      var e=matches[k];
      if(window.confirm('في مصروف صيانة موجود بالفعل: '+(e.note || 'بدون بيان')+' · '+fmt(e.amount)+' ج.م بتاريخ '+rec.date+'\nهل دي نفس الصيانة؟ موافق: ربط المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: متابعة البحث أو تسجيل صيانة مستقلة.')) return e;
    }
    return null;
  }

  function recordMaintenanceExpense(rec) {
    if(!(rec.cost>0)) return;
    var existing=findExistingServiceExpense(rec);
    if(existing) existing.carId=rec.id;
    else addCarExpense('service',rec.cost,rec.date,rec.what,rec.id);
  }

  function preventDuplicateManualService(date, amount, note, pay) {
    var matches=carOf().services.filter(function(s){
      return s.date===date && Math.round(s.cost*100)===Math.round(amount*100) &&
        serviceLinkedExpenses(s).some(function(e){return sameServicePayment(e,date,amount);});
    });
    for(var i=0;i<matches.length;i++){
      var s=matches[i], linked=serviceLinkedExpenses(s);
      if(linked.length!==1) continue;
      if(!window.confirm('الصيانة دي ممكن تكون متسجلة في العربية بالفعل: '+s.what+' · '+fmt(s.cost)+' ج.م بتاريخ '+s.date+'\nموافق: استخدام المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: تسجيل مصروف مستقل.')) continue;
      var e=linked[0], oldNote=e.note, oldPay=e.pay, oldSourceDate=e.sourceDate;
      if(date!==e.date) e.sourceDate=date;
      if(note) e.note=note;
      e.pay=pay;
      if(!persist()){e.note=oldNote;e.pay=oldPay;e.sourceDate=oldSourceDate;return true;}
      resetForm(true); viewMonth=monthOf(e); renderAll(); toast('المصروف مربوط بالصيانة ومتحسب مرة واحدة ✓'); return true;
    }
    return false;
  }

  function addCarExpense(cat, amount, date, note, carId) {
    if (!(amount > 0)) return;
    state.expenses.push({
      id: uid(), amount: Math.round(amount * 100) / 100, cat: cat, note: note,
      date: date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: carId, created: Date.now()
    });
  }

  function dropCarExpense(carId) {
    state.expenses = state.expenses.filter(function (x) { return x.carId !== carId; });
  }

  function normalizeIncome(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      label: INCOME_KINDS.indexOf(raw.label) >= 0 ? raw.label : INCOME_KINDS[0],
      note: typeof raw.note === 'string' ? raw.note.slice(0, 120) : '',
      date: isISO(raw.date) ? raw.date : todayISO(),
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function normalizeLimits(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (k) {
      if (!catById(k) || catById(k).id !== k) return;
      var v = Math.round(parseFloat(raw[k]) * 100) / 100;
      if (isFinite(v) && v > 0) out[k] = v;
    });
    return out;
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

  function incomeTotal(mk) {
    var t = 0;
    var arr = state.incomes || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].date.slice(0, 7) === mk) t += arr[i].amount;
    }
    return Math.round(t * 100) / 100;
  }

  // التخطيط محلي بالكامل: الحساب بيتعمل من السجل الحالي بدون أي اتصال بالبنك.
  // القيم بالسنت/القرش داخل الحساب لتفادي أخطاء التقريب.
  function computeMonthPlan(mk, today, expenses, incomes, recurring, goal) {
    if (mk !== today.slice(0, 7)) return null;
    var parts = mk.split('-');
    var dim = new Date(Number(parts[0]), Number(parts[1]), 0).getDate();
    var elapsed = Number(today.slice(8, 10));
    var daysLeft = dim - elapsed + 1;
    function cents(n) { return Math.max(0, Math.round(Number(n || 0) * 100)); }
    function add(a, b) { return a + cents(b); }
    function sameMonth(x) { return x && typeof x.date === 'string' && x.date.slice(0, 7) === mk; }
    var income = 0, futureIncome = 0, spent = 0, planned = 0, fixedDue = 0;
    var saved = 0, futureSaved = 0, flexible = 0, futureFlexible = 0, recordedRec = Object.create(null);
    (incomes || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.date <= today) income = add(income, x.amount);
      else futureIncome = add(futureIncome, x.amount);
    });
    (expenses || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.rec) recordedRec[x.rec] = true;
      if (expenseActualDate(x) <= today) {
        spent = add(spent, x.amount);
        if (x.cat === 'saving') saved = add(saved, x.amount);
        else if (!x.rec) flexible = add(flexible, x.amount);
      } else {
        planned = add(planned, x.amount);
        if (x.cat === 'saving') futureSaved = add(futureSaved, x.amount);
        else if (!x.rec) futureFlexible = add(futureFlexible, x.amount);
      }
    });
    (recurring || []).forEach(function (r) {
      if (!r || r.on === false || (r.from && r.from > mk) || recordedRec[r.id]) return;
      // المتكرر اللي متسجلش في الشهر ده لسه التزام، حتى لو موعده عدّى.
      fixedDue = add(fixedDue, r.amount);
      if (r.cat === 'saving') futureSaved = add(futureSaved, r.amount);
    });
    var committed = planned + fixedDue;
    var saveReserve = Math.max(0, cents(goal) - saved - futureSaved);
    var available = income - spent - committed - saveReserve;
    var expected = spent + committed + saveReserve +
      Math.max(0, Math.round(flexible / Math.max(1, elapsed) * Math.max(0, dim - elapsed)) - futureFlexible);
    return {
      income: income / 100, futureIncome: futureIncome / 100,
      spent: spent / 100, planned: planned / 100, fixedDue: fixedDue / 100,
      committed: committed / 100, saveReserve: saveReserve / 100,
      available: available / 100, daysLeft: daysLeft,
      safeDaily: income > 0 ? Math.max(0, Math.floor(available / daysLeft)) / 100 : null,
      expected: expected / 100,
      expectedGap: income > 0 ? (income - expected) / 100 : null,
      flexible: flexible / 100, saved: saved / 100, futureSaved: futureSaved / 100
    };
  }

  function planForCurrentMonth() {
    return computeMonthPlan(viewMonth, todayISO(), state.expenses, state.incomes, state.recurring, goalAmount());
  }

  function renderBudgetPlan() {
    var slot = document.getElementById('budgetPlan');
    if (!slot) return;
    var plan = planForCurrentMonth();
    slot.hidden = !plan;
    if (!plan) return;
    var bad = plan.income > 0 && plan.available < 0;
    var money = function (n) { return fmt(n) + ' ج.م'; };
    var rows = [
      ['الدخل المسجل حتى اليوم', plan.income],
      ['المصروفات المسجلة', plan.spent],
      ['مصروفات والتزامات لسه مستحقة', plan.committed],
      ['المتبقي من هدف الادخار للحجز', plan.saveReserve]
    ];
    var summary = plan.safeDaily === null
      ? '<p class="bp-number">سجّل دخلك أولًا</p><p class="bp-caption">مش هنحسب حد الصرف قبل ما يبقى دخل الشهر مسجل.</p>'
      : '<p class="bp-number' + (bad ? ' bp-bad' : '') + '">' + money(plan.safeDaily) +
        ' <small>في اليوم</small></p>' +
        '<p class="bp-caption">' + (bad
          ? 'فيه عجز ' + money(-plan.available) + ' بعد حجز الالتزامات والادخار.'
          : 'متبقي للصرف ' + money(plan.available) + ' موزعة على ' + plan.daysLeft + ' يوم (شامل النهارده).') + '</p>';
    var detail = rows.map(function (r) {
      return '<div class="bp-row"><span>' + r[0] + '</span><b>' + money(r[1]) + '</b></div>';
    }).join('');
    var forecast = plan.income > 0
      ? '<p class="bp-caption' + (plan.expectedGap < 0 ? ' bp-bad' : '') + '">' +
        (plan.expectedGap < 0 ? 'على المعدل الحالي ممكن تتجاوز الدخل بـ ' + money(-plan.expectedGap)
         : 'على المعدل الحالي ممكن يتبقى ' + money(plan.expectedGap)) + '.</p>'
      : '';
    slot.innerHTML = '<div class="card-head"><h2>ميزانية الصرف اليومية</h2><span class="muted">💡 ' +
      monthName(viewMonth) + '</span></div>' + summary +
      '<div class="bp-forecast"><span>تقدير المصروفات والادخار لنهاية الشهر</span><b>' + money(plan.expected) + '</b></div>' + forecast +
      '<details class="bp-details"><summary>تفاصيل الحساب</summary>' + detail +
      (plan.futureIncome > 0 ? '<p class="hint">دخل مسجل بتاريخ بعد النهارده، مش محسوب كمتاح: ' + money(plan.futureIncome) + '.</p>' : '') +
      '<p class="hint">التقدير على أساس متوسط المصروفات غير المتكررة حتى اليوم، مع استبعاد المصروفات المستقبلية المسجلة من تكرار التقدير وحجز الالتزامات وهدف الادخار. الأرقام مبنية فقط على اللي سجّلته، ومش رصيد حسابك البنكي.</p></details>';
  }

  function renderIncome() {
    var mk = viewMonth;
    var monthList=(state.incomes||[]).filter(function(x){return x.date.slice(0,7)===mk;});
    var f=localFilterValues('inc');
    var list=(state.incomes||[]).filter(function(x){
      return localFilterDate(x.date,f,mk,false) && (!f.kind || x.label===f.kind) &&
        localFilterMatches(f.q,[x.label,x.note,x.date,x.amount,fmt(x.amount)]);
    }).sort(function(x,y){return x.date<y.date?1:(x.date>y.date?-1:0);});
    localFilterResult('inc',list.length+' نتيجة · '+fmt(localFilterSum(list,function(e){return e.amount;}))+' ج.م');
    var total = incomeTotal(mk);
    var spent = monthStats(mk).total;
    var left = Math.round((total - spent) * 100) / 100;
    if (el.incMonthLabel) el.incMonthLabel.textContent = monthName(mk);
    if (el.incMonthLabel2) el.incMonthLabel2.textContent = monthName(mk);
    if (el.incTotal) el.incTotal.textContent = fmt(total);
    if (el.incCount) el.incCount.textContent = String(monthList.length);
    if (el.incListCount) el.incListCount.textContent = list.length ? (list.length + ' دخل') : '';
    if (el.incLeft) {
      el.incLeft.textContent = total > 0 ? (fmt(left) + ' ج.م') : '-';
      el.incLeft.className = 'rp-big' + (left < 0 ? ' rp-up' : '');
    }
    if (el.incLeftLine) {
      el.incLeftLine.textContent = total > 0
        ? ('دخلك ' + fmt(total) + ' ج.م، وصرفت ' + fmt(spent) + ' ج.م في ' + monthName(mk) + '.')
        : ('لسه مفيش دخل مسجل في ' + monthName(mk) + '. سجّله فوق عشان تعرف فاضل معاك كام بعد المصروفات.');
    }
    if (el.incEmpty) {
      el.incEmpty.hidden = list.length > 0;
      el.incEmpty.textContent = f.active ? 'مفيش دخل مطابق للفلتر.' : 'مفيش دخل مسجل في ' + monthName(mk) + '. ضيف راتبك أو أي دخل الشهر ده.';
    }
    if (el.incList) {
      el.incList.innerHTML = list.map(function (x) {
        var sub = [labelDate(x.date), x.note].filter(Boolean).join(' · ');
        return '<li class="item" data-incid="' + esc(x.id) + '">' +
          '<span class="em">💵</span>' +
          '<span><span class="nm">' + esc(x.label) + '</span><br><span class="sub">' + esc(sub) + '</span></span>' +
          '<span class="amt inc-amt">' + fmt(x.amount) + '</span>' +
          '<button type="button" class="del" data-incdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }
  }

  function catSpent(mk, cat) {
    var t = 0;
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.cat === cat && monthOf(e) === mk) t += e.amount;
    }
    return Math.round(t * 100) / 100;
  }

  function renderLimits() {
    if (!el.limitsSlot) return;
    var mk = viewMonth;
    var lim = state.limits || {};
    var ids = Object.keys(lim).filter(function (k) { return lim[k] > 0 && catById(k).id === k; });
    var head = '<div class="card-head"><h2>الحدود</h2><span class="muted">' + monthName(mk) + '</span></div>';
    var body = '';
    if (!ids.length) {
      body = '<p class="rp-line">مفيش حدود لسه. حدد حد شهري لأي تصنيف وأنا أنبهك أول ما تعديه.</p>';
    } else {
      ids.forEach(function (id) {
        var c = catById(id);
        var spent = catSpent(mk, id);
        var over = spent > lim[id];
        var pct = Math.min(100, Math.round(spent / lim[id] * 100));
        body += '<div class="lim-row' + (over ? ' over' : '') + '" data-limcat="' + id + '">' +
          '<div class="lim-top"><span>' + c.em + ' ' + esc(c.short || c.name) + '</span>' +
          '<span class="lim-num">' + fmt(spent) + ' من ' + fmt(lim[id]) + ' ج.م</span></div>' +
          '<div class="lim-bar"><span style="width:' + pct + '%"></span></div>' +
          (over ? '<div class="lim-over">عدّيت الحد بـ ' + fmt(Math.round((spent - lim[id]) * 100) / 100) + ' ج.م</div>' : '') +
          '</div>';
      });
    }
    el.limitsSlot.innerHTML = '<section class="card">' + head + body +
      '<button id="limitAddBtn" class="primary" type="button">حدد حد لتصنيف</button></section>';
    el.limitsSlot.hidden = false;
  }

  function renderSaving() {
    if (!el.savingSlot) return;
    var mk = viewMonth;
    var goal = goalAmount();
    var saved = savedIn(mk);
    var head = '<div class="card-head"><h2>الادخار</h2><span class="muted">' + monthName(mk) + '</span></div>';
    if (!goal) {
      el.savingSlot.innerHTML = '<section class="card">' + head +
        '<p class="rp-line muted">مفيش هدف ادخار لسه.</p>' +
        '<button id="goalSetBtn" class="ghost ghost-primary" type="button">حدد هدف الادخار</button></section>';
      el.savingSlot.hidden = false;
      return;
    }
    var pct = Math.max(0, Math.round(saved / goal * 100));
    var done = saved >= goal;
    var left = Math.round((goal - saved) * 100) / 100;
    el.savingSlot.innerHTML = '<section class="card">' + head +
      '<div class="bd-top"><b>' + fmt(saved) + ' ج.م · ' + Math.min(100, pct) + '%</b><span>' +
      (done ? 'الهدف اتغطى ✓' : 'فاضل ' + fmt(left) + ' ج.م') + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, Math.max(2, pct)) + '%"></i></div>' +
      '<div class="bd-top" style="margin-top:10px"><span>الهدف</span><span>' + fmt(goal) + ' ج.م</span></div>' +
      '<button id="goalEditBtn" class="ghost" type="button">عدّل الهدف</button></section>';
    el.savingSlot.hidden = false;
  }

  function renderRec() {
    if (!el.recList) return;
    var f=localFilterValues('rec');
    var list=(state.recurring||[]).filter(function(r){
      return (!f.kind || f.kind===(r.on===false?'off':'on')) && localFilterMatches(f.q,[catById(r.cat).name,r.note,r.amount,fmt(r.amount)]);
    });
    localFilterResult('rec',list.length+' نتيجة · '+fmt(localFilterSum(list,function(r){return r.amount;}))+' ج.م');
    if (!list.length) {
      el.recList.innerHTML = f.active ? '<p class="empty">مفيش مصروفات متكررة مطابقة.</p>' : '<p class="empty">مفيش حاجة متكررة. ضيف الأقساط والاشتراكات مرة واحدة وهتتسجل لوحدها كل شهر في يومها.</p>';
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
    var limAll = state.limits || {};
    el.catChips.innerHTML = CATS.map(function (c) {
      var L = limAll[c.id];
      var ratio = L > 0 ? catSpent(viewMonth, c.id) / L : 0;
      var cls = 'cat' + (ratio >= 1 ? ' over' : (ratio >= 0.85 ? ' near' : ''));
      return '<button type="button" class="' + cls + '" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === selectedCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
    el.payChips.innerHTML = PAYS.map(function (p) {
      return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' +
        (p === selectedPay ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  function renderTotals() {
    var mk = viewMonth, stat = monthStats(mk);
    var total = stat.total, count = stat.count, byCat = stat.byCat;
    el.monthTotal.textContent = fmt(total);
    el.monthLabel.textContent = monthName(mk);
    if (el.pillMonth) el.pillMonth.textContent = mk === thisMonth() ? 'الشهر ده' : monthName(mk);
    if (el.sumMonthLabel) el.sumMonthLabel.textContent = monthName(mk);
    if (el.sumMonthLabel2) el.sumMonthLabel2.textContent = monthName(mk);
    if (el.sumTotal2) el.sumTotal2.textContent = fmt(total);
    if (el.sumCount2) el.sumCount2.textContent = String(count);
    if (el.msTotal) el.msTotal.textContent = fmt(total);
    if (el.msCount) el.msCount.textContent = String(count);
    if (el.msLeft) {
      var incT = incomeTotal(mk);
      if (incT > 0) {
        var leftT = Math.round((incT - total) * 100) / 100;
        el.msLeft.hidden = false;
        el.msLeft.textContent = (leftT >= 0 ? 'فاضل معاك ' : 'زودت ') + fmt(Math.abs(leftT)) + ' ج.م من دخل ' + fmt(incT);
      } else {
        el.msLeft.hidden = true;
      }
    }
    el.statTotal.textContent = fmt(total) + ' ج.م';
    el.statCount.textContent = String(count);

    var topId = null, topVal = 0;
    for (var k in byCat) if (byCat[k] > topVal) { topVal = byCat[k]; topId = k; }
    el.statTop.textContent = topId ? catById(topId).name : '-';

    var selected=localFilterExpenses('sum',state.expenses);
    var selectedTotal=localFilterSum(selected,function(e){return e.amount;});
    var selectedCats=Object.create(null);
    selected.forEach(function(e){selectedCats[e.cat]=(selectedCats[e.cat]||0)+Math.round(e.amount*100);});
    localFilterResult('sum',selected.length+' نتيجة · '+fmt(selectedTotal)+' ج.م');
    var rows = CATS.map(function (c) {
      var v = (selectedCats[c.id] || 0)/100;
      return { c: c, v: v };
    }).filter(function (r) { return r.v > 0; })
      .sort(function (a, b) { return b.v - a.v; });

    if (!rows.length) {
      el.breakdown.innerHTML = localFilterValues('sum').active ? '<p class="empty">مفيش نتائج مطابقة للفلتر.</p>' : '<p class="empty">مفيش مصروفات في ' + esc(monthName(viewMonth)) + '.</p>';
      return;
    }
    el.breakdown.innerHTML = rows.map(function (r) {
      var pct = selectedTotal > 0 ? Math.round(r.v / selectedTotal * 100) : 0;
      return '<div class="bd"><div class="bd-top"><b>' + r.c.em + ' ' + esc(r.c.name) +
        '</b><span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div></div>';
    }).join('');
  }


  /* Local filters: read only, never persisted. */
  function localFilterText(value) {
    return String(value == null ? '' : value).toLowerCase().trim()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0640]/g,'')
      .replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));})
      .replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));});
  }
  function localFilterMatches(query, values) {
    var q=localFilterText(query), hay=localFilterText(values.join(' '));
    return !q || q.split(/\s+/).every(function(term){return hay.indexOf(term)>=0;});
  }
  function localFilterValues(prefix) {
    var f={};
    ['q','cat','pay','kind','from','to','min','max'].forEach(function(k){
      var node=document.getElementById('lf-'+prefix+'-'+k);
      f[k]=node ? String(node.value || '').trim() : '';
    });
    f.hasDates=Boolean(f.from || f.to);
    f.invalid=Boolean(f.from && f.to && f.from>f.to) ||
      (f.min!=='' && f.max!=='' && Number(f.min)>Number(f.max));
    f.active=Boolean(f.q || f.cat || f.pay || f.kind || f.hasDates || f.min!=='' || f.max!=='');
    return f;
  }
  function localFilterDate(date,f,month,allHistory) {
    if(f.invalid || !date) return false;
    if(f.hasDates) return (!f.from || date>=f.from) && (!f.to || date<=f.to);
    return allHistory || date.slice(0,7)===month;
  }
  function localFilterAmount(amount,f) {
    return !f.invalid && (f.min==='' || amount>=Number(f.min)) && (f.max==='' || amount<=Number(f.max));
  }
  function localFilterExpenses(prefix,items) {
    var f=localFilterValues(prefix);
    return items.filter(function(e){
      return localFilterDate(e.date,f,viewMonth,false) && localFilterAmount(e.amount,f) &&
        (!f.cat || e.cat===f.cat) && (!f.pay || e.pay===f.pay) &&
        localFilterMatches(f.q,[e.note,e.product,catById(e.cat).name,e.pay,e.date,expenseActualDate(e),e.amount,fmt(e.amount)]);
    });
  }
  function localFilterSum(rows,amount) {
    return rows.reduce(function(total,row){return total+Math.round((Number(amount(row))||0)*100);},0)/100;
  }
  function localFilterResult(prefix,text) {
    var node=document.getElementById('lf-'+prefix+'-result');
    if(node) node.textContent=localFilterValues(prefix).invalid ? 'راجع ترتيب التاريخ أو المبلغ من الأقل للأكبر.' : text;
  }
  var lastFilterPrices=null;
  function initializeLocalFilters() {
    function options(prefix,field,rows) {
      var node=document.getElementById('lf-'+prefix+'-'+field);
      if(!node) return;
      rows.forEach(function(row){
        var option=document.createElement('option');option.value=row[0];option.textContent=row[1];node.appendChild(option);
      });
    }
    options('exp','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('sum','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('exp','pay',PAYS.map(function(p){return [p,p];}));
    options('inc','kind',INCOME_KINDS.map(function(k){return [k,k];}));
    function refresh(prefix) {
      if(prefix==='exp') renderList();
      else if(prefix==='inc') renderIncome();
      else if(prefix==='car') renderCarHistory(viewMonth);
      else if(prefix==='prod') renderProducts();
      else if(prefix==='sum') renderTotals();
      else if(prefix==='rec') renderRec();
      else if((prefix==='gold'||prefix==='fx') && lastFilterPrices) renderPrices(lastFilterPrices);
    }
    document.addEventListener('input',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='INPUT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('change',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='SELECT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('click',function(ev){
      var clear=ev.target.closest ? ev.target.closest('[data-clear-filter]') : null;
      if(!clear) return;
      var prefix=clear.getAttribute('data-clear-filter'), panel=clear.closest('[data-local-filter]');
      if(!panel) return;
      panel.querySelectorAll('input,select').forEach(function(node){node.value='';});
      refresh(prefix);
    });
  }

  function renderList() {
    var items=localFilterExpenses('exp',sorted()), f=localFilterValues('exp');
    localFilterResult('exp',items.length+' نتيجة · '+fmt(localFilterSum(items,function(e){return e.amount;}))+' ج.م');
    el.listCount.textContent = items.length ? items.length + ' مصروف' : '';
    el.empty.hidden = items.length > 0;
    el.empty.textContent = f.active ? 'مفيش مصروفات مطابقة للفلتر.' : viewMonth === thisMonth()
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
      localFilterResult('prod','0 نتيجة');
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

    var f=localFilterValues('prod');
    list=list.filter(function(p){return localFilterMatches(f.q,[p.name,p.spend,fmt(p.spend),p.unitOrder.join(' ')]);});
    localFilterResult('prod',list.length+' نتيجة · '+fmt(localFilterSum(list,function(p){return p.spend;}))+' ج.م');
    if(!list.length && el.prodEmpty){el.prodEmpty.hidden=false;el.prodEmpty.textContent='مفيش منتجات مطابقة للفلتر.';}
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

  function monthStats(mk, throughDate) {
    var out = { total: 0, count: 0, byCat: {} };
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== mk || (throughDate && expenseActualDate(e) > throughDate)) continue;
      var cents = Math.round(e.amount * 100);
      out.total += cents; out.count++;
      out.byCat[e.cat] = (out.byCat[e.cat] || 0) + cents;
    }
    out.total /= 100;
    Object.keys(out.byCat).forEach(function(k) { out.byCat[k] /= 100; });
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


  /* ---------- monthly spending insights (local records, integer piastres) ---------- */
  function computeSpendingInsights(expenses, year, today) {
    var byMonth=Object.create(null), allCats=Object.create(null), total=0, count=0;
    var current=today.slice(0,7);
    function ranked(cats) {
      return Object.keys(cats).map(function(id){return {id:id,cents:cats[id]};})
        .sort(function(a,b){return b.cents-a.cents || a.id.localeCompare(b.id);});
    }
    (expenses||[]).forEach(function(e){
      if(!e || !isISO(e.date) || e.date.slice(0,4)!==year) return;
      var mk=monthOf(e), date=expenseActualDate(e), cents=Math.round(Number(e.amount)*100);
      if(mk>current || !isISO(date) || date>today || !isFinite(cents) || cents<=0) return;
      var cat=catById(e.cat).id===e.cat ? e.cat : 'other';
      if(!byMonth[mk]) byMonth[mk]={key:mk,cents:0,count:0,cats:Object.create(null)};
      var rec=byMonth[mk];
      rec.cents+=cents;rec.count++;rec.cats[cat]=(rec.cats[cat]||0)+cents;
      allCats[cat]=(allCats[cat]||0)+cents;total+=cents;count++;
    });
    var months=Object.keys(byMonth).sort().map(function(key){
      var m=byMonth[key], partial=key===current, days=partial?Number(today.slice(8,10)):daysInMonth(key);
      var top=ranked(m.cats)[0];
      return {key:key,total:m.cents/100,count:m.count,days:days,partial:partial,
        daily:days>0?Math.round(m.cents/days)/100:0,
        top:top?{id:top.id,amount:top.cents/100,share:Math.round(top.cents/m.cents*100)}:null};
    });
    var ended=months.filter(function(m){return !m.partial;});
    var endedCents=ended.reduce(function(sum,m){return sum+Math.round(m.total*100);},0);
    var rankedCats=ranked(allCats).map(function(c){return {id:c.id,amount:c.cents/100,
      share:total?Math.round(c.cents/total*100):0};});
    return {months:months, recordedMonths:months.length, endedMonths:ended.length, count:count,
      total:total/100, average:ended.length?Math.round(endedCents/ended.length)/100:null,
      averageAll:months.length?Math.round(total/months.length)/100:null,
      topCategories:rankedCats, highest:months.slice().sort(function(a,b){return b.total-a.total || a.key.localeCompare(b.key);})[0]||null};
  }

  function renderSpendingInsights() {
    var panel=document.getElementById('spendingInsights'), pick=document.getElementById('insightsYear'),
        body=document.getElementById('insightsBody');
    if(!panel || !pick || !body) return;
    var today=todayISO(), years=Object.create(null);
    years[today.slice(0,4)]=true;years[viewMonth.slice(0,4)]=true;
    state.expenses.forEach(function(e){if(isISO(e.date)) years[e.date.slice(0,4)]=true;});
    var keys=Object.keys(years).sort().reverse(), before=pick.value;
    if(pick.getAttribute('data-years')!==keys.join(',')){
      pick.innerHTML=keys.map(function(y){return '<option value="'+esc(y)+'">'+esc(y)+'</option>';}).join('');
      pick.setAttribute('data-years',keys.join(','));
      pick.value=keys.indexOf(before)>=0?before:viewMonth.slice(0,4);
    }
    var year=keys.indexOf(pick.value)>=0?pick.value:viewMonth.slice(0,4);
    var d=computeSpendingInsights(state.expenses,year,today);
    var money=function(n){return fmt(n)+' ج.م';};
    if(!d.months.length){
      body.innerHTML='<p class="empty">مفيش مصروفات مسجلة في سنة '+esc(year)+' لحد النهارده.</p>';
      return;
    }
    var top=d.topCategories[0], topCat=top?catById(top.id):null;
    var avg=d.average===null ? '—' : money(d.average);
    var avgHint=d.endedMonths?('على '+d.endedMonths+' شهر انتهوا وفيهم تسجيلات'):'لسه مفيش شهر انتهى وفيه تسجيلات';
    var topMarkup=topCat?esc(topCat.em+' '+topCat.name):'—';
    var html='<div class="si-kpis">'+
      '<article class="si-kpi"><span>متوسط الشهر</span><b>'+avg+'</b><small>'+avgHint+'</small></article>'+
      '<article class="si-kpi"><span>إجمالي الصرف المسجل</span><b>'+money(d.total)+'</b><small>'+d.recordedMonths+' شهر · '+d.count+' مصروف</small></article>'+
      '<article class="si-kpi si-top"><span>أكبر تصنيف في السنة المختارة</span><b>'+topMarkup+'</b><small>'+
        (top?money(top.amount)+' · '+top.share+'% من الإجمالي':'')+'</small></article></div>';
    html+='<p class="hint si-average">متوسط كل الشهور اللي فيها تسجيلات (شامل الشهر الحالي لحد اليوم): <b>'+money(d.averageAll)+'</b>.</p>';
    if(d.highest) html+='<p class="hint si-average">أعلى شهر مسجل: <b>'+esc(monthName(d.highest.key))+' · '+money(d.highest.total)+'</b>'+(d.highest.partial?' (لحد اليوم)':'')+'.</p>';
    html+='<h3 class="si-subtitle">مقارنة الشهور</h3><div class="si-months">';
    var peak=d.highest?d.highest.total:0;
    d.months.slice().reverse().forEach(function(m){
      var cat=m.top?catById(m.top.id):null, width=peak>0?Math.round(m.total/peak*100):0;
      html+='<article class="si-month'+(m.key===viewMonth?' si-selected':'')+'">'+
        '<div class="si-month-head"><b>'+esc(monthName(m.key))+(m.partial?' <small>لحد اليوم</small>':'')+
        '</b><strong>'+money(m.total)+'</strong></div>'+
        '<div class="si-track" aria-hidden="true"><i style="width:'+width+'%"></i></div>'+
        '<div class="si-month-info"><span>متوسط اليوم <b>'+money(m.daily)+'</b></span>'+
        '<span>أكبر تصنيف <b>'+(cat?esc(cat.em+' '+cat.name):'—')+'</b>'+
        (m.top?' · '+money(m.top.amount)+' ('+m.top.share+'%)':'')+'</span></div>'+
        '<small class="muted">'+m.count+' مصروف · '+m.days+' يوم في حساب المتوسط</small></article>';
    });
    html+='</div><h3 class="si-subtitle">أكبر 3 تصنيفات في السنة المختارة</h3><div class="si-cats">';
    d.topCategories.slice(0,3).forEach(function(c){
      var cat=catById(c.id);
      html+='<div class="si-cat"><span>'+esc(cat.em+' '+cat.name)+'</span><b>'+money(c.amount)+' · '+c.share+'%</b></div>';
    });
    html+='</div><details class="bp-details si-method"><summary>بيتحسب إزاي؟</summary><p class="hint">الحساب حسب الشهر اللي خصصته للمصروف في التطبيق. بنستبعد المصروفات اللي تاريخها الفعلي بعد النهارده، والشهور اللي مفيهاش تسجيلات مش بتتحسب كصفر. متوسط الشهور المنتهية مش شامل الشهر الحالي، ومتوسط اليوم على عدد أيام الشهر أو الأيام المنقضية إذا لسه شغال. كل تصنيفات المصروفات المسجلة داخلة في الحساب، بما فيها الأقساط والادخار، والنتيجة مستقلة عن فلاتر باقي الملخص.</p></details>';
    body.innerHTML=html;
  }

  function renderReport() {
    if (!el.reportBox) return;
    var mk = viewMonth;
    var now = monthStats(mk);
    var name = monthName(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - now.total) * 100) / 100;
    var prevKey = shiftMonth(mk, -1);
    var prev = monthStats(prevKey);
    var cards = [];

    /* 1) رأس: الشهر + الأرقام اللي بيبص عليها الأول */
    var h = '<section class="card sum-hdr">' +
      '<div class="sum-month">' + esc(name) + '</div>' +
      '<div class="sum-nums">' +
        '<div class="sum-cell"><span>صرفت</span><b>' + fmt(now.total) + '</b><i>ج.م</i></div>' +
        '<div class="sum-cell"><span>دخلك</span><b>' + (inc > 0 ? fmt(inc) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
        '<div class="sum-cell' + (inc > 0 ? (left < 0 ? ' neg' : ' pos') : '') + '"><span>الباقي معاك</span><b>' + (inc > 0 ? fmt(left) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
      '</div>';
    if (prev.total > 0) {
      h += '<div class="sum-cmp">مقارنة بـ ' + esc(monthName(prevKey)) + ': ' +
        (now.total >= prev.total ? 'أكتر بـ ' + fmt(Math.round((now.total - prev.total) * 100) / 100)
                                 : 'أقل بـ ' + fmt(Math.round((prev.total - now.total) * 100) / 100)) + ' ج.م</div>';
    }
    h += '</section>';
    cards.push(h);

    /* 2) التصنيفات: من الأكبر للأصغر، مبلغ ونسبة وبار */
    var rows = Object.keys(now.byCat).map(function (id) { return { id: id, v: now.byCat[id] }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, y) { return y.v - x.v; });
    var catCard = '<section class="card"><div class="card-head"><h2>التصنيفات</h2>' +
      '<span class="muted">' + rows.length + ' تصنيف</span></div>';
    if (!rows.length) {
      catCard += '<p class="empty">مفيش مصروفات في ' + esc(name) + '.</p>';
    } else {
      catCard += '<div class="bd-list">' + rows.map(function (r) {
        var c = catById(r.id);
        var pct = now.total > 0 ? Math.round(r.v / now.total * 100) : 0;
        return '<div class="bd-row">' +
          '<div class="bd-top"><b>' + c.em + ' ' + esc(c.short || c.name) + '</b>' +
          '<span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
          '<div class="bar"><i style="width:' + Math.max(2, pct) + '%"></i></div>' +
          '</div>';
      }).join('') + '</div>';
    }
    catCard += '</section>';
    cards.push(catCard);

    /* 3) العربية */
    var carSpend = carSpendInMonth(mk);
    var lf = latestFillSummary();
    if (carSpend.count > 0 || lf.completed) {
      var carCard = '<section class="card"><div class="card-head"><h2>العربية</h2>' +
        '<span class="muted">' + fmt(carSpend.total) + ' ج.م</span></div>';
      if (lf.completed) {
        var cons = Math.round(lf.completed.row.d.litres / lf.completed.dist.km * 100 * 10) / 10;
        carCard += '<div class="kv"><span>آخر تفويلة</span><b>' + esc(labelDate(lf.completed.row.exp.date)) + '</b></div>' +
          '<div class="kv"><span>الاستهلاك</span><b>' + cons + ' لتر/100كم</b></div>' +
          '<div class="kv"><span>تكلفة الكيلو</span><b>' + fmt(fillCpk(lf.completed.row.exp, lf.completed.dist)) + ' ج.م</b></div>';
      } else {
        carCard += '<p class="rp-line muted">لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.</p>';
      }
      carCard += '</section>';
      cards.push(carCard);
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

  function renderAll() { renderTotals(); renderBudgetPlan(); renderList(); renderMonths(); renderDateHint(); renderProducts(); renderProductSuggestions(); renderReport(); renderSpendingInsights(); renderRec(); renderSaving(); renderLimits(); renderIncome(); renderCar(); monthEndPrompt(); }

  function meDismissed() {
    try { return localStorage.getItem('masrofy_me_dismiss') || ''; } catch (e) { return ''; }
  }

  function monthEndPrompt() {
    var box = document.getElementById('monthEndPrompt');
    if (!box) return;
    var mk = shiftMonth(thisMonth(), -1);
    var n = 0;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].date.slice(0, 7) === mk) n++;
    if (!n || meDismissed() === mk) { box.hidden = true; return; }
    box.innerHTML = '<div class="mep-body"><b>شهر ' + esc(monthName(mk)) + ' خلص</b>' +
      '<span class="muted">' + n + ' مصروف مسجلين · تحب تصدّر تقريره؟</span></div>' +
      '<div class="mep-actions">' +
      '<button type="button" class="primary mep-go" data-mep="' + esc(mk) + '">صدّر تقرير ' + esc(monthName(mk)) + '</button>' +
      '<button type="button" class="ghost mep-no" data-mepno="' + esc(mk) + '">مش دلوقتي</button>' +
      '</div>';
    box.hidden = false;
  }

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
    catTouched = false;
    if (suggestTimer) clearTimeout(suggestTimer);
    hideCatSuggest();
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
          var prev=state.expenses[i];
          if (prev.date !== date) prev.sourceDate=date;
          else if (expenseActualDate(prev)!==prev.date) prev.sourceDate=expenseActualDate(prev);
          if (prev.cat === 'benzine' && selectedCat !== 'benzine') {
            var linkedFill=fillDetail(prev);
            if(linkedFill) carOf().fills=carOf().fills.filter(function(f){return f.id!==linkedFill.id;});
            prev.carId='';
          }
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
      var edited = state.expenses.filter(function (x) { return x.id === editingId; })[0];
      if (edited && edited.carId) {
        var cid2 = edited.carId;
        carOf().services.forEach(function (x) { if (x.id === cid2) { x.cost = edited.amount; x.date = expenseActualDate(edited); } });
      }
      persist();
      resetForm(false);
      var moved = monthOf(state.expenses.filter(function (x) { return x.id === editingId; })[0] || { date: date });
      viewMonth = moved;
      renderAll();
      toast('تم تعديل المصروف ✓');
      return;
    }

    if (selectedCat === 'service' && preventDuplicateManualService(date, amount, el.note.value.trim().slice(0,200), selectedPay)) return;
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
    var lim = (state.limits || {})[selectedCat];
    var spentNow = catSpent(savedMonth, selectedCat);
    if (lim > 0) {
      var cc = catById(selectedCat);
      var left = Math.round((lim - spentNow) * 100) / 100;
      if (spentNow > lim) {
        toast('⚠️ عدّيت حد ' + (cc.short || cc.name) + ' بـ ' + fmt(Math.abs(left)) + ' ج.م · الحد ' + fmt(lim), true);
        return;
      }
      if (spentNow >= lim * 0.85) {
        toast('⚠️ قربت من حد ' + (cc.short || cc.name) + ' · فاضل ' + fmt(left) + ' ج.م من ' + fmt(lim), true);
        return;
      }
    }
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
    var gone = null;
    for (var gi = 0; gi < state.expenses.length; gi++) if (state.expenses[gi].id === id) gone = state.expenses[gi];
    if (!recoveryRemove(function () {
      if (gone && (gone.carId || gone.cat === 'benzine')) {
        var cid = gone.carId || gone.id;
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== cid && x.id !== gone.id; });
        carOf().services = carOf().services.filter(function (x) { return x.id !== cid; });
      }
      state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    })) return;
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
    var payload = { app: 'masrofy', version: 2, exportedAt: new Date().toISOString(), expenses: sorted(), recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: carOf(), carSeeded: !!state.carSeeded };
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
      // Same ID belongs to an existing record; preserve the user's current edit.
      if (ids[n.id]) return;
      var k = contentKey(n);
      if (seen[k]) return;
      seen[k] = true;
      ids[n.id] = true;
      state.expenses.push(n);
      added++;
    });
    return added;
  }

  // استرجاع النسخة الكاملة يضيف السجلات الغير موجودة بالمعرّف، ولا يكتب فوق بيانات الجهاز.
  function mergeFullBackup(data) {
    if (!data || data.app !== 'masrofy' || data.version !== 2 || !Array.isArray(data.expenses) ||
        !Array.isArray(data.incomes) || !Array.isArray(data.recurring) || !data.car ||
        !Array.isArray(data.car.fills) || !Array.isArray(data.car.services) || !Array.isArray(data.car.readings)) {
      throw new Error('invalid full backup');
    }
    // طبع وتحقق من جميع السجلات قبل أي تعديل.
    var Expenses = data.expenses.map(normalize).filter(Boolean);
    var Incomes = data.incomes.map(normalizeIncome).filter(Boolean);
    var Recurring = data.recurring.map(normalizeRec).filter(Boolean);
    var Car = normalizeCar(data.car);
    var Goal = normalizeGoal(data.goal), Limits = normalizeLimits(data.limits);
    var added = 0;
    function mergeIds(to, from) {
      var ids = Object.create(null);
      to.forEach(function (x) { if (x.id) ids[x.id] = true; });
      from.forEach(function (x) { if (x.id && !ids[x.id]) { to.push(x); ids[x.id] = true; added++; } });
    }
    if (!state.incomes) state.incomes = [];
    if (!state.recurring) state.recurring = [];
    if (!state.limits) state.limits = {};
    mergeIds(state.expenses, Expenses);
    mergeIds(state.incomes, Incomes);
    mergeIds(state.recurring, Recurring);
    var car = carOf();
    mergeIds(car.fills, Car.fills); mergeIds(car.services, Car.services); mergeIds(car.readings, Car.readings);
    if (!state.goal && Goal) { state.goal = Goal; added++; }
    Object.keys(Limits).forEach(function (key) {
      if (!(state.limits[key] > 0)) { state.limits[key] = Limits[key]; added++; }
    });
    if (!(car.fuelRate > 0) && Car.fuelRate > 0) { car.fuelRate = Car.fuelRate; added++; }
    if (data.carSeeded) state.carSeeded = true;
    return added;
  }

  function importStatus(msg, isErr) {
    var status = document.getElementById('importStatus');
    if (status) { status.textContent = msg; status.setAttribute('data-error', isErr ? 'true' : 'false'); }
    toast(msg, isErr);
  }
  function applyImportedText(text) {
    var added = 0, full = false, before = JSON.stringify(state), saved = false;
    try {
        var trimmed = text.replace(/^\uFEFF/, '').trim();
        if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
          var data = JSON.parse(trimmed);
          if (data && data.app === 'masrofy' && data.version === 2) {
            if (!window.confirm('استرجاع النسخة الكاملة محليًا؟ هنضيف السجلات الناقصة بدون تغيير السجلات الموجودة.')) { importStatus('تم إلغاء الاستيراد'); return; }
            full = true; added = mergeFullBackup(data);
          } else {
            var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
            added = mergeExpenses(arr);
          }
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

        if (!persist()) { state = JSON.parse(before); importStatus('تعذر الحفظ على جهازك. بياناتك القديمة لم تتغير.', true); return; }
        saved = true;
        renderAll();
        importStatus(added ? 'تم استيراد ' + added + (full ? ' بند ✓' : ' مصروف ✓') : 'مفيش حاجة جديدة في الملف — السجلات ممكن تكون موجودة بالفعل.', !added);
    } catch (err) {
      if (!saved) state = JSON.parse(before);
      importStatus(saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'الملف مش مقروء. بياناتك القديمة لم تتغير.', true);
    }
  }

  function onImportFile(file) {
    if (!file) { importStatus('لم يتم اختيار ملف', true); return; }
    importStatus('جاري قراءة الملف…');
    function done(text) {
      el.importFile.value = '';
      applyImportedText(String(text || ''));
    }
    function fail() { el.importFile.value = ''; importStatus('مش قادر أقرا الملف. جرّب تحفظه في Downloads أولاً.', true); }
    function readFallback() {
      try {
        var reader = new FileReader();
        reader.onload = function () { done(reader.result); };
        reader.onerror = fail;
        reader.onabort = fail;
        reader.readAsText(file, 'utf-8');
      } catch (e) { fail(); }
    }
    if (typeof file.text === 'function') {
      try { file.text().then(done, readFallback); } catch (e) { readFallback(); }
    } else readFallback();
  }

  // Private import links: payload stays in the URL fragment, never sent to the site server.
  // The user sees the count, month and total and must confirm before any local write.
  var linkImportBusy = false;
  function parseLinkPayload(data) {
    if (!data || data.v !== 1 || !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.m) ||
        !Array.isArray(data.r) || !data.r.length || data.r.length > 1000) throw Error('invalid link');
    return data.r.map(function(r) {
      if (!Array.isArray(r) || r.length !== 4 || !Number.isInteger(r[0]) || r[0] < 1 || r[0] > daysInMonth(data.m) ||
          !CATS.some(function(c) { return c.id === r[1]; }) || typeof r[2] !== 'number' || !isFinite(r[2]) ||
          r[2] <= 0 || r[2] > 1e9 || typeof r[3] !== 'string' || r[3].length > 200) throw Error('invalid row');
      return { date: data.m + '-' + pad(r[0]), cat: r[1], amount: Math.round(r[2] * 100) / 100, note: r[3], pay: PAYS[0] };
    });
  }
  function clearImportHash() {
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  }
  async function readImportLink() {
    var hash = location.hash || '';
    if (linkImportBusy || hash.indexOf('#import-v1=') !== 0) return;
    linkImportBusy = true;
    var before = null, saved = false;
    try {
      var encoded = hash.slice(11);
      if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > 40000) throw Error('invalid link');
      var binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
      var bytes = Uint8Array.from(binary, function(c) { return c.charCodeAt(0); });
      if (typeof DecompressionStream !== 'function') throw Error('unsupported browser');
      var reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
      var decoder = new TextDecoder(), contents = '', size = 0;
      for (;;) {
        var part = await reader.read();
        if (part.done) break;
        size += part.value.byteLength;
        if (size > 500000) { await reader.cancel(); throw Error('oversize link'); }
        contents += decoder.decode(part.value, { stream: true });
      }
      contents += decoder.decode();
      var data = JSON.parse(contents), list = parseLinkPayload(data);
      var total = list.reduce(function(sum, row) { return sum + row.amount; }, 0);
      if (!window.confirm('استيراد ' + list.length + ' مصروف إلى ' + monthName(data.m) + ' بإجمالي ' + fmt(total) + ' جنيه؟\nالبيانات هتتحفظ محلياً بدون حذف الموجود.')) {
        clearImportHash(); importStatus('تم إلغاء الاستيراد'); return;
      }
      before = JSON.stringify(state);
      var added = mergeExpenses(list);
      if (!persist()) {
        state = JSON.parse(before); clearImportHash(); importStatus('تعذر الحفظ على جهازك. افتح الرابط مرة أخرى.', true); return;
      }
      saved = true;
      clearImportHash();
      viewMonth = data.m;
      showTab('expenses');
      renderAll();
      var msg = added ? 'تم استيراد ' + added + ' مصروف ✓' : 'المصروفات موجودة بالفعل ✓';
      importStatus(msg);
      window.alert(msg);
    } catch (err) {
      if (before && !saved) state = JSON.parse(before);
      clearImportHash();
      var msg = saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'تعذر قراءة رابط الاستيراد. جرّب Chrome حديث أو ملف JSON.';
      importStatus(msg, !saved);
      window.alert(msg);
    } finally { linkImportBusy = false; }
  }

  /* ---------- events ---------- */

  document.addEventListener('click', function (ev) {
    var go = ev.target.closest ? ev.target.closest('[data-mep]') : null;
    if (go) {
      var mk = go.getAttribute('data-mep');
      try { localStorage.setItem('masrofy_me_dismiss', mk); } catch (e) {}
      viewMonth = mk;
      renderAll();
      exportPdf();
      monthEndPrompt();
      return;
    }
    var no = ev.target.closest ? ev.target.closest('[data-mepno]') : null;
    if (no) {
      try { localStorage.setItem('masrofy_me_dismiss', no.getAttribute('data-mepno')); } catch (e) {}
      monthEndPrompt();
      return;
    }
    var s = ev.target.closest ? ev.target.closest('[data-suggestcat]') : null;
    if (!s) return;
    selectedCat = s.getAttribute('data-suggestcat');
    catTouched = true;
    hideCatSuggest();
    renderChips();
  });

  el.catChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.getAttribute('data-cat');
    catTouched = true;
    hideCatSuggest();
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
    lastFilterPrices=p;
    var g=p.gold, goldFilter=localFilterValues('gold');
    var rows=[
      ['عيار 24',g.g24,'ج.م / جرام','24k'],['عيار 21',g.g21,'ج.م / جرام','21k'],
      ['عيار 18',g.g18,'ج.م / جرام','18k'],['الجنيه الذهب',g.pound,'ج.م','pound'],
      ['الأونصة عالمي',g.ounce_usd,'$','ounce']
    ].filter(function(row){return row[1]&&localFilterMatches(goldFilter.q,[row[0],row[3]]);});
    localFilterResult('gold',rows.length+' نتيجة');
    el.goldRows.innerHTML=rows.map(function(row){return priceRow(row[0],fmt(row[1]),row[2]);}).join('');

    var fx = p.fx || {};
    var usd = fxDelta(p);
    var fxFilter = localFilterValues('fx');
    var currencyKeys=Object.keys(FX_NAMES).filter(function(k){return fx[k] && localFilterMatches(fxFilter.q,[FX_NAMES[k],k]);});
    localFilterResult('fx',currencyKeys.length+' نتيجة');
    el.fxRows.innerHTML = currencyKeys.map(function (k) {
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
    lastFilterPrices=null;localFilterResult('gold','');localFilterResult('fx','');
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

  var TABS = ['expenses', 'income', 'car', 'maps', 'gold', 'fx', 'products', 'summary'];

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

  // Quick actions keep the frequent tasks one tap away.
  document.addEventListener('click', function(ev) {
    var b = ev.target.closest ? ev.target.closest('[data-quick-view]') : null;
    if (!b) return;
    showTab(b.getAttribute('data-quick-view'));
    var target = document.getElementById(b.getAttribute('data-quick-target') || '');
    if (!target) return;
    requestAnimationFrame(function() {
      var less = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (target.scrollIntoView) target.scrollIntoView({behavior: less ? 'auto' : 'smooth', block:'start'});
    });
  });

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
      if (!recoveryRemove(function () {
        state.recurring = (state.recurring || []).filter(function (r) { return r.id !== id; });
      })) return;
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

  /* ---------- حدود التصنيفات ---------- */

  var limitCat = 'food';

  function renderLimitCats() {
    if (!el.limitCats) return;
    el.limitCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-limcatpick="' + c.id + '" aria-pressed="' +
        (c.id === limitCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
  }

  function openLimitSheet(catId) {
    if (!el.limitSheet) return;
    var lim = state.limits || {};
    limitCat = (catId && catById(catId).id === catId) ? catId : (Object.keys(lim)[0] || 'food');
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
    el.limitSheet.hidden = false;
    setTimeout(function () { el.limitAmount.focus(); }, 60);
  }

  function closeLimitSheet() { if (el.limitSheet) el.limitSheet.hidden = true; }

  if (el.limitsSlot) el.limitsSlot.addEventListener('click', function (ev) {
    var add = ev.target.closest ? ev.target.closest('#limitAddBtn') : null;
    if (add) { openLimitSheet(''); return; }
    var row = ev.target.closest ? ev.target.closest('[data-limcat]') : null;
    if (row) openLimitSheet(row.getAttribute('data-limcat'));
  });
  if (el.limitCancel) el.limitCancel.addEventListener('click', closeLimitSheet);
  if (el.limitCats) el.limitCats.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-limcatpick]') : null;
    if (!b) return;
    limitCat = b.getAttribute('data-limcatpick');
    var lim = state.limits || {};
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
  });
  if (el.limitSave) el.limitSave.addEventListener('click', function () {
    var amount = parseAmount(el.limitAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.limitAmount.focus(); return; }
    state.limits = state.limits || {};
    state.limits[limitCat] = Math.round(amount * 100) / 100;
    persist();
    closeLimitSheet();
    renderAll();
    var c = catById(limitCat);
    toast('اتحفظ حد ' + (c.short || c.name) + ' ✓');
  });
  if (el.limitClear) el.limitClear.addEventListener('click', function () {
    if (state.limits) delete state.limits[limitCat];
    persist();
    closeLimitSheet();
    renderAll();
    toast('اتمسح الحد');
  });

  /* ---------- كمّل تفويلة ---------- */

  var editingFillId = '';

  function openFillSheet(expId) {
    if (!el.fillSheet) return;
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === expId) exp = state.expenses[i];
    if (!exp) return;
    editingFillId = expId;
    var d = fillDetail(exp);
    el.fillTotal.value = String(exp.amount);
    el.fillPpl.value = String(d && d.ppl > 0 ? d.ppl : lastFuelPrice());
    el.fillLitres.value = d && d.litres > 0 ? String(Math.round(d.litres * 100) / 100) : '';
    if (d && !d.litresEstimated) el.fillLitres.dataset.touched='1';
    else delete el.fillLitres.dataset.touched;
    if (el.fillOdo) el.fillOdo.value = d && d.odo > 0 ? String(d.odo) : '';
    el.fillSheet.hidden = false;
    setTimeout(function () { el.fillTotal.focus(); }, 60);
  }

  function closeFillSheet() { if (el.fillSheet) el.fillSheet.hidden = true; }

  function fillCalcLitres() {
    var t = parseAmount(el.fillTotal.value);
    var p = parseAmount(el.fillPpl.value);
    if (t > 0 && p > 0 && el.fillLitres && !el.fillLitres.dataset.touched) {
      el.fillLitres.value = String(Math.round(t / p * 100) / 100);
    }
  }
  if (el.fillTotal) el.fillTotal.addEventListener('input', fillCalcLitres);
  if (el.fillPpl) el.fillPpl.addEventListener('input', fillCalcLitres);
  if (el.fillLitres) el.fillLitres.addEventListener('input', function () { el.fillLitres.dataset.touched = '1'; });
  if (el.fillCancel) el.fillCancel.addEventListener('click', closeFillSheet);
  if (el.fillSave) el.fillSave.addEventListener('click', function () {
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === editingFillId) exp = state.expenses[i];
    if (!exp) { closeFillSheet(); return; }
    var total = parseAmount(el.fillTotal.value);
    var ppl = parseAmount(el.fillPpl.value);
    var litresTyped = parseAmount(el.fillLitres.value);
    var litres = (el.fillLitres.dataset.touched && litresTyped > 0) ? litresTyped : (ppl > 0 ? total / ppl : 0);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.fillOdo ? el.fillOdo.value : '');
    if (!total || total <= 0) { toast('اكتب المدفوع', true); el.fillTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.fillPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب اللترات', true); el.fillLitres.focus(); return; }
    // قراءة العداد اختيارية؛ التقدير لن يتحول إلى قراءة فعلية.
    exp.amount = Math.round(total * 100) / 100;
    var det = fillDetail(exp);
    if (!det) { det = { id: exp.id }; carOf().fills.push(det); }
    exp.carId = det.id;
    det.expenseId = exp.id;
    det.date = expenseActualDate(exp);
    det.autoFromExpense = false;
    det.litresEstimated = !el.fillLitres.dataset.touched;
    det.litres = litres;
    det.ppl = Math.round(ppl * 100) / 100;
    det.total = Math.round(total * 100) / 100;
    det.odo = odo > 0 ? Math.round(odo) : 0;
    var rate = det.estimateRate >= 1 && det.estimateRate <= 50 ? det.estimateRate : fuelRateBasis().rate;
    det.estimateRate = rate;
    det.estimatedKm = fuelEstimate(total, ppl, rate, litres).km;
    persist();
    closeFillSheet();
    renderAll();
    toast('اتكملت التفويلة ✓');
  });

  /* ---------- الدخل ---------- */

  var incKind = INCOME_KINDS[0];

  function renderIncChips() {
    if (!el.incChips) return;
    el.incChips.innerHTML = INCOME_KINDS.map(function (k) {
      return '<button type="button" class="chip" data-inckind="' + esc(k) + '" aria-pressed="' +
        (k === incKind ? 'true' : 'false') + '">' + esc(k) + '</button>';
    }).join('');
  }

  if (el.incChips) el.incChips.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-inckind]') : null;
    if (!b) return;
    incKind = b.getAttribute('data-inckind');
    renderIncChips();
  });

  if (el.incSave) el.incSave.addEventListener('click', function () {
    var amount = parseAmount(el.incAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.incAmount.focus(); return; }
    var date = isISO(el.incDate.value) ? el.incDate.value : todayISO();
    state.incomes = state.incomes || [];
    state.incomes.push(normalizeIncome({
      id: uid(), amount: amount, label: incKind,
      note: el.incNote.value, date: date, created: Date.now()
    }));
    persist();
    el.incAmount.value = '';
    el.incNote.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجل دخل ' + fmt(amount) + ' ج.م ✓');
  });

  if (el.incList) el.incList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-incdel]') : null;
    if (!del) return;
    var id = del.getAttribute('data-incdel');
    if (!recoveryRemove(function () {
      state.incomes = (state.incomes || []).filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذف الدخل');
  });

  if (el.prevMonth4) el.prevMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth4) el.nextMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- تصدير PDF ---------- */

  function pdfHeader(ctx, W, PAD, title, sub) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 44px system-ui, Tahoma, Arial';
    ctx.fillText(title, W - PAD, PAD);
    ctx.fillStyle = '#647673';
    ctx.font = '400 28px system-ui, Tahoma, Arial';
    ctx.fillText(sub, W - PAD, PAD + 58);
  }

  function reportPages(mk) {
    var W = 1240, H = 1754, PAD = 70;
    var pages = [], ctx, y;
    function newPage() {
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      pages.push(cv);
      y = PAD + 20;
    }
    function need(h) { if (y + h > H - PAD) newPage(); }
    function line(str, size, weight, color, gap) {
      need(size + 16);
      ctx.font = (weight || '400') + ' ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = color || '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(str, W - PAD, y);
      y += size + (gap === undefined ? 12 : gap);
    }
    function pair(left, right, size, color, gap) {
      need(size + 18);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = color || '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + (gap === undefined ? 12 : gap);
    }
    function rule() { need(26); ctx.fillStyle = '#e3eae9'; ctx.fillRect(PAD, y, W - 2 * PAD, 2); y += 22; }
    function barRow(left, right, pct, size) {
      need(size + 34);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + 8;
      var bw = W - 2 * PAD;
      ctx.fillStyle = '#e9efee';
      ctx.fillRect(PAD, y, bw, 10);
      var w2 = Math.max(6, Math.round(bw * Math.min(100, Math.max(0, pct)) / 100));
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(W - PAD - w2, y, w2, 10);
      y += 10 + 18;
    }

    newPage();
    pdfHeader(ctx, W, PAD, 'A.S tools', 'تقرير ' + monthName(mk));
    y += 40;
    rule();

    var stats = monthStats(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - stats.total) * 100) / 100;

    pair('صرفت', fmt(stats.total) + ' ج.م', 34, '#0f1f1d', 10);
    if (inc > 0) {
      pair('دخلك', fmt(inc) + ' ج.م', 30, '#0f766e', 10);
      pair('الباقي معاك', fmt(left) + ' ج.م', 30, left < 0 ? '#c0392b' : '#0f766e', 10);
    }
    var prevK = shiftMonth(mk, -1);
    var prevS = monthStats(prevK);
    if (prevS.total > 0) {
      line('مقارنة بـ ' + monthName(prevK) + ': ' +
        (stats.total >= prevS.total ? 'أكتر بـ ' + fmt(Math.round((stats.total - prevS.total) * 100) / 100)
                                    : 'أقل بـ ' + fmt(Math.round((prevS.total - stats.total) * 100) / 100)) + ' ج.م',
        22, '400', '#647673', 10);
    }
    rule();

    line('التصنيفات', 32, '700', '#0f1f1d', 12);
    var rows = CATS.map(function (c) { return { c: c, v: stats.byCat[c.id] || 0 }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, z) { return z.v - x.v; });
    if (!rows.length) {
      line('مفيش مصروفات في ' + monthName(mk) + '.', 24, '400', '#647673', 10);
    }
    rows.forEach(function (r) {
      var pct = stats.total > 0 ? Math.round(r.v / stats.total * 100) : 0;
      barRow(r.c.em + ' ' + r.c.name, fmt(r.v) + ' ج.م · ' + pct + '%', pct, 30);
    });
    rule();

    var spend = carSpendInMonth(mk);
    var lf2 = latestFillSummary();
    if (spend.count > 0 || lf2.completed) {
      line('العربية', 32, '700', '#0f1f1d', 12);
      pair('مصروف العربية الشهر ده', fmt(spend.total) + ' ج.م', 26);
      if (lf2.completed) {
        var cons2 = Math.round(lf2.completed.row.d.litres / lf2.completed.dist.km * 100 * 10) / 10;
        pair('آخر تفويلة · ' + labelDate(lf2.completed.row.exp.date), cons2 + ' لتر/100كم', 26);
        pair('تكلفة كيلو آخر تفويلة', fmt(fillCpk(lf2.completed.row.exp, lf2.completed.dist)) + ' ج.م/كم', 26);
      } else {
        line('لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.', 24, '400', '#647673', 10);
      }
      rule();
    }

    var goal2 = goalAmount();
    if (goal2 > 0) {
      var saved2 = savedIn(mk);
      var pctG = Math.min(100, Math.round(saved2 / goal2 * 100));
      line('الادخار', 32, '700', '#0f1f1d', 12);
      barRow('وفّرت ' + fmt(saved2) + ' ج.م من ' + fmt(goal2) + ' ج.م', pctG + '%', pctG, 26);
      rule();
    }

    var lim2 = state.limits || {};
    var limRows2 = Object.keys(lim2).filter(function (k) { return lim2[k] > 0 && catById(k).id === k; })
      .map(function (k) { var s = catSpent(mk, k); return { id: k, s: s, l: lim2[k], r: s / lim2[k] }; })
      .filter(function (x) { return x.r >= 0.85; })
      .sort(function (x, y) { return y.r - x.r; });
    if (limRows2.length) {
      line('الحدود', 32, '700', '#0f1f1d', 12);
      limRows2.forEach(function (x) {
        var c = catById(x.id);
        var rest = Math.round((x.l - x.s) * 100) / 100;
        pair(c.name + ' (الحد ' + fmt(x.l) + ')',
          rest >= 0 ? ('فاضل ' + fmt(rest) + ' ج.م') : ('عدّيت بـ ' + fmt(Math.abs(rest)) + ' ج.م'),
          25, rest >= 0 ? '#b45309' : '#c0392b');
      });
      rule();
    }

    need(40);
    y = H - PAD - 10;
    ctx.font = '400 20px system-ui, Tahoma, Arial';
    ctx.fillStyle = '#9aa9a6';
    ctx.textAlign = 'right';
    ctx.fillText('A.S tools · بياناتك على جهازك · الإصدار ' + VERSION, W - PAD, y);
    return pages;
  }

  function pdfFromJpegs(pages) {
    var W = 595.28, H = 841.89;
    var parts = [], offs = [], len = 0;
    function pushBytes(u8) { parts.push(u8); len += u8.length; }
    function pushStr(s) {
      var u = new Uint8Array(s.length);
      for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 0xff;
      pushBytes(u);
    }
    var objs = [];
    var n = pages.length;
    objs.push('<< /Type /Catalog /Pages 2 0 R >>');
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    objs.push('<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');

    pushStr('%PDF-1.4\n');
    addObj(1, objs[0]);
    addObj(2, objs[1]);
    function addObj(idx, dict, streamBytes) {
      offs[idx] = len;
      pushStr(idx + ' 0 obj\n' + dict + '\n');
      if (streamBytes) { pushStr('stream\n'); pushBytes(streamBytes); pushStr('\nendstream\n'); }
      pushStr('endobj\n');
    }
    var jpegBytes = pages.map(function (url) {
      var b64 = url.split(',')[1];
      var raw = atob(b64);
      var u = new Uint8Array(raw.length);
      for (var k = 0; k < raw.length; k++) u[k] = raw.charCodeAt(k);
      return u;
    });
    for (var p = 0; p < n; p++) {
      var pageId = 3 + p * 3, imgId = pageId + 1, cntId = pageId + 2;
      addObj(pageId, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + cntId + ' 0 R >>');
      addObj(imgId, '<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpegBytes[p].length + ' >>', jpegBytes[p]);
      var content = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
      addObj(cntId, '<< /Length ' + content.length + ' >>', (function (s) {
        var u = new Uint8Array(s.length);
        for (var i2 = 0; i2 < s.length; i2++) u[i2] = s.charCodeAt(i2) & 0xff;
        return u;
      })(content));
    }
    var xref = len;
    var total = 2 + n * 3;
    var x = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var o = 1; o <= total; o++) {
      var off = offs[o] || 0;
      var s2 = String(off);
      while (s2.length < 10) s2 = '0' + s2;
      x += s2 + ' 00000 n \n';
    }
    pushStr(x);
    pushStr('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(len);
    var pos = 0;
    parts.forEach(function (u) { out.set(u, pos); pos += u.length; });
    return new Blob([out], { type: 'application/pdf' });
  }

  function exportPdf() {
    try {
      var pages = reportPages(viewMonth).map(function (cv) { return cv.toDataURL('image/jpeg', 0.9); });
      var blob = pdfFromJpegs(pages);
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'masrofy-' + viewMonth + '.pdf';
      document.body.appendChild(link);
      link.click();
      setTimeout(function () { URL.revokeObjectURL(url); link.remove(); }, 4000);
      toast('اتصدّر التقرير ✓');
    } catch (e) {
      toast('مش قادر أعمل الـ PDF', true);
    }
  }

  if (el.pdfBtn) el.pdfBtn.addEventListener('click', exportPdf);

  /* ---------- استيراد PDF ---------- */

  var pdfRows = [];
  var pdfUnreadable = [];
  var pdfMonth = '';

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      s.onload = function () {
        try {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        } catch (e) {}
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
  }

  function pdfLinesFromText(items) {
    var groups = {};
    items.forEach(function (it) {
      if (!it.str || !it.str.trim()) return;
      var yy = Math.round((it.transform ? it.transform[5] : 0) / 4) * 4;
      if (!groups[yy]) groups[yy] = [];
      groups[yy].push({ x: it.transform ? it.transform[4] : 0, s: it.str });
    });
    return Object.keys(groups).map(Number).sort(function (p, q) { return q - p; }).map(function (yy) {
      return groups[yy].sort(function (p, q) { return p.x - q.x; })
        .map(function (o) { return o.s; }).join(' ').replace(/\s+/g, ' ').trim();
    }).filter(function (s) { return s.length > 1; });
  }

  function parseAmountToken(tok) {
    var s = String(tok).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[^0-9.,-]/g, '');
    if (!s) return 0;
    s = s.replace(/,/g, '');
    var v = parseFloat(s);
    return isFinite(v) ? Math.round(Math.abs(v) * 100) / 100 : 0;
  }

  function arLogical(seg) {
    var s = String(seg || '');
    try { s = s.normalize('NFKC'); } catch (e) {}
    var letters = s.replace(/[^\u0621-\u064A]/g, '');
    return letters.split('').reverse().join('');
  }

  function normAr(s) {
    return String(s || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function mapCategory(desc) {
    var d = normAr(desc);
    var flat = d.replace(/ /g, '');
    function has(w) { return flat.indexOf(normAr(w).replace(/ /g, '')) > -1; }
    if (has('وقود') || has('بنزين')) return 'benzine';
    if (has('فطار')) return 'workb';
    if (has('سداد بنك اهلي') || has('بنك اهلي')) return 'visa';
    if (has('جمعيه')) return 'gam3eya';
    if (has('سجاير') || has('سجائر')) return 'smoke';
    if (has('طلبات بيت') || has('كارفور') || has('مزارع دينا') || has('سعودي') || has('عيش')) return 'home';
    return 'other';
  }

  function noteTokens(s) {
    var n = normAr(s);
    return n.split(/[^\u0621-\u064A0-9a-z]+/).filter(function (w) { return w.length >= 3; });
  }

  function bestHistoryMatch(text) {
    var toks = noteTokens(text);
    if (!toks.length) return null;
    var best = null, bestScore = 0;
    var pool = state.expenses || [];
    for (var i = 0; i < pool.length; i++) {
      var e = pool[i];
      if (!e || !e.note) continue;
      var pt = noteTokens(e.note);
      if (!pt.length) continue;
      var hit = 0;
      for (var k = 0; k < toks.length; k++) { if (pt.indexOf(toks[k]) > -1) hit++; }
      if (!hit) continue;
      var score = hit / Math.min(toks.length, pt.length);
      if (score > bestScore + 0.0001 || (Math.abs(score - bestScore) < 0.0001 && best && e.date > best.date)) {
        bestScore = score; best = e;
      }
    }
    return bestScore >= 0.75 ? best : null;
  }

  function historyCat(text) {
    var m = bestHistoryMatch(text);
    return m ? m.cat : null;
  }

  var PDF_SKIP = ['رقمالتقرير', 'اسمالحساب', 'تاريخاصدار', 'المتبقي', 'مجموعالمقبوضات',
    'مجموعالمصروفات', 'تقريرللفترة', 'انشئتبواسطة', 'الرصيد', 'الشرح', 'التاريخ', 'عهدتي'];

  function parseLine(line) {
    var key = normAr(arLogical(line)).replace(/ /g, '');
    for (var s = 0; s < PDF_SKIP.length; s++) {
      if (key.indexOf(normAr(PDF_SKIP[s])) > -1) return null;
    }
    var dm = line.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
    if (dm) {
      var date = dm[3] + '-' + ('0' + dm[2]).slice(-2) + '-' + ('0' + dm[1]).slice(-2);
      var before = line.slice(0, line.indexOf(dm[0]));
      var after = line.slice(line.indexOf(dm[0]) + dm[0].length);
      var nums = (before.match(/-?\d[\d,]*(\.\d+)?/g) || []).map(function (t) { return parseAmountToken(t); });
      var signed = before.match(/-\s*\d[\d,]*(\.\d+)?/g) || [];
      var desc = arLogical(after) || arLogical(before) || '';
      desc = desc.slice(0, 80);
      if (nums.length >= 2) {
        var vals = nums.slice();
        if (signed.length && Math.abs(parseAmountToken(signed[0])) === vals[0]) vals = vals.slice(1);
        if (!desc) desc = 'مصروف من الملف';
        if (vals.length >= 2) {
          var sarf = vals[0], qabd = vals[1];
          if (sarf > 0) return { type: 'expense', date: date, amount: sarf, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
          if (qabd > 0) return { type: 'income', date: date, amount: qabd, desc: desc, cat: 'other', on: true };
          return null;
        }
        if (vals.length === 1 && vals[0] > 0) {
          if (!desc) desc = 'مصروف من الملف';
          return { type: 'expense', date: date, amount: vals[0], desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
        }
      }
    }
    return parseLineGeneric(line);
  }

  function parseLineGeneric(line) {
    var m = line.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/) ||
            line.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if (!m) return null;
    var date = '';
    if (m[1].length === 4) {
      date = m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    } else {
      var yy = m[3].length === 2 ? ('20' + m[3]) : m[3];
      date = yy + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
    }
    var rest = line.replace(m[0], ' ');
    var nums = rest.match(/-?\d[\d.,]*\d|-?\d/g) || [];
    var amount = 0, amtTok = '';
    for (var i = nums.length - 1; i >= 0; i--) {
      var v = parseAmountToken(nums[i]);
      if (v > 0) { amount = v; amtTok = nums[i]; break; }
    }
    if (!amount) return null;
    var desc = rest.replace(amtTok, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (!desc) desc = 'مصروف من الملف';
    return { type: 'expense', date: date, amount: amount, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
  }

  function renderPdfPreview() {
    if (!el.pdfPreview) return;
    if (!pdfRows.length && !pdfUnreadable.length) { el.pdfPreview.innerHTML = ''; return; }
    var html = '';
    if (pdfRows.length) {
      var months = {};
      months[viewMonth] = 1;
      pdfRows.forEach(function (r) { if (r.date) months[r.date.slice(0, 7)] = 1; });
      var keys = Object.keys(months).sort();
      var target = pdfMonth && months[pdfMonth] ? pdfMonth : viewMonth;
      html += '<div class="pdf-month"><label class="field-lbl" for="pdfMonthSel">هتتسجل في شهر</label>' +
        '<select id="pdfMonthSel">' + keys.map(function (k) {
          return '<option value="' + k + '"' + (k === target ? ' selected' : '') + '>' + esc(monthName(k)) + '</option>';
        }).join('') + '</select>' +
        '<p class="hint" style="margin:6px 0 0">تاريخ كل سطر زي ما هو في الملاحظة (مثال: 25-11)، والشهر اللي تختاره هنا هو اللي بيتحسب فيه.</p></div>';
      html += '<div class="pdf-tbl">';
      pdfRows.forEach(function (r, i) {
        html += '<div class="pdf-row' + (r.on ? '' : ' off') + '">' +
          '<input type="checkbox" data-pdfon="' + i + '"' + (r.on ? ' checked' : '') + ' aria-label="اختار">' +
          '<input type="text" class="pdf-date" data-pdfdate="' + i + '" value="' + esc(r.date) + '">' +
          '<input type="text" class="pdf-desc" data-pdfdesc="' + i + '" value="' + esc(r.desc) + '">' +
          '<input type="text" class="pdf-amt" data-pdfamt="' + i + '" value="' + r.amount + '">' +
          (r.type === 'income'
            ? '<span class="pdf-inc">دخل</span>'
            : '<select data-pdfcat="' + i + '">' + CATS.map(function (c) {
              return '<option value="' + c.id + '"' + (c.id === r.cat ? ' selected' : '') + '>' + esc(c.short || c.name) + '</option>';
            }).join('') + '</select>') +
          '</div>';
      });
      html += '</div>';
      html += '<button id="pdfImportBtn" class="primary" type="button">استورد المحدد (' + pdfRows.filter(function (r) { return r.on; }).length + ')</button>';
    }
    if (pdfUnreadable.length) {
      html += '<p class="hint" style="margin:10px 0 4px"><b>سطور مش قادر أقراها (' + pdfUnreadable.length + '):</b></p>';
      html += '<div class="pdf-bad">' + pdfUnreadable.slice(0, 40).map(function (s) { return '<div>' + esc(s) + '</div>'; }).join('') + '</div>';
    }
    el.pdfPreview.innerHTML = html;
  }

  function pdfRowFor(r, target) {
    var mk = target || viewMonth;
    if (!isISO(r.date) || r.date.slice(0, 7) === mk) return { date: r.date, note: r.desc };
    var p = r.date.split('-');
    var day = Math.min(parseInt(p[2], 10), daysInMonth(mk));
    return { date: mk + '-' + ('0' + day).slice(-2), note: p[2] + '-' + p[1] + ' ' + r.desc };
  }

  function pdfImport() {
    var added = 0, addedInc = 0, dup = 0;
    state.incomes = state.incomes || [];
    var target = pdfMonth || viewMonth;
    pdfRows.forEach(function (r) {
      if (!r.on) return;
      if (!r.amount || r.amount <= 0 || !isISO(r.date)) return;
      var placed = pdfRowFor(r, target);
      var amt = Math.round(r.amount * 100) / 100;
      if (r.type === 'income') {
        var dupInc = state.incomes.some(function (x) {
          return x.date === placed.date && Math.abs(x.amount - amt) < 0.01 && (x.note || '') === placed.note;
        });
        if (dupInc) { dup++; return; }
        state.incomes.push({
          id: uid(), amount: amt, label: 'أخرى', note: placed.note, date: placed.date, created: Date.now()
        });
        addedInc++;
        return;
      }
      var exists = state.expenses.some(function (e) {
        return e.date === placed.date && Math.abs(e.amount - amt) < 0.01 && (e.note || '') === placed.note;
      });
      if (exists) { dup++; return; }
      state.expenses.push({
        id: uid(), amount: amt, cat: r.cat,
        note: placed.note, date: placed.date, sourceDate: r.date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: '', created: Date.now()
      });
      added++;
    });
    persist();
    renderAll();
    pdfRows = [];
    pdfUnreadable = [];
    renderPdfPreview();
    var bits = [];
    if (added) bits.push('اتسجل ' + added + ' مصروف');
    if (addedInc) bits.push(addedInc + ' دخل');
    if (!bits.length) bits.push('مفيش جديد');
    toast(bits.join(' · ') + (dup ? (' · ' + dup + ' كانوا موجودين') : '') + ' ✓');
  }

  if (el.pdfPreview) el.pdfPreview.addEventListener('click', function (ev) {
    if (ev.target && ev.target.id === 'pdfImportBtn') pdfImport();
  });
  if (el.pdfPreview) el.pdfPreview.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t || !t.getAttribute) return;
    var i;
    if (t.id === 'pdfMonthSel') { pdfMonth = t.value; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfon') !== null) { i = +t.getAttribute('data-pdfon'); pdfRows[i].on = t.checked; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfcat') !== null) { i = +t.getAttribute('data-pdfcat'); pdfRows[i].cat = t.value; }
    else if (t.getAttribute('data-pdfdate') !== null) { i = +t.getAttribute('data-pdfdate'); pdfRows[i].date = t.value.trim(); }
    else if (t.getAttribute('data-pdfamt') !== null) { i = +t.getAttribute('data-pdfamt'); pdfRows[i].amount = parseAmountToken(t.value); }
    else if (t.getAttribute('data-pdfdesc') !== null) { i = +t.getAttribute('data-pdfdesc'); pdfRows[i].desc = t.value.trim().slice(0, 80); }
  });

  if (el.pdfPickBtn && el.pdfFile) {
    el.pdfPickBtn.addEventListener('click', function () { el.pdfFile.click(); });
    el.pdfFile.addEventListener('change', function () {
      var f = el.pdfFile.files && el.pdfFile.files[0];
      if (!f) return;
      pdfRows = []; pdfUnreadable = []; pdfMonth = viewMonth;
      renderPdfPreview();
      if (el.pdfNote) el.pdfNote.textContent = 'بقرأ الملف...';
      loadPdfJs().then(function (lib) {
        return f.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; });
      }).then(function (doc) {
        var chain = Promise.resolve();
        var lines = [];
        for (var p = 1; p <= doc.numPages; p++) {
          (function (pn) {
            chain = chain.then(function () {
              return doc.getPage(pn).then(function (pg) { return pg.getTextContent(); })
                .then(function (tc) { lines = lines.concat(pdfLinesFromText(tc.items)); });
            });
          })(p);
        }
        return chain.then(function () { return lines; });
      }).then(function (lines) {
        var textLen = lines.join(' ').length;
        if (textLen < 20) {
          if (el.pdfNote) el.pdfNote.textContent = 'الملف ده صور مش نص (سكان)، فمش قادر أقرأ منه حاجة. صوّر الشاشة أو هات نسخة PDF فيها نص.';
          return;
        }
        lines.forEach(function (ln) {
          var row = parseLine(ln);
          if (row) pdfRows.push(row);
          else if (/\d/.test(ln) && ln.length > 4) pdfUnreadable.push(ln);
        });
        if (el.pdfNote) {
          el.pdfNote.textContent = pdfRows.length
            ? ('لقيت ' + pdfRows.length + ' سطر ممكن يكونوا مصروفات. راجعهم وعدّل اللي تحبه قبل الاستيراد.')
            : 'مفيش سطور شكلها مصروفات في الملف.';
        }
        renderPdfPreview();
      }).catch(function (err) {
        if (el.pdfNote) el.pdfNote.textContent = (err && err.message === 'cdn')
          ? 'مش قادر أحمّل قارئ الـ PDF (محتاج نت أول مرة). جرّب تاني وانت متصل.'
          : 'حصلت مشكلة في قراءة الملف. جرّب ملف تاني.';
      });
    });
  }

  /* ---------- العربية ---------- */

  function cfCalcLitres() {
    var t = parseAmount(el.cfTotal.value);
    var p = parseAmount(el.cfPpl.value);
    if (el.cfLitres && !el.cfLitres.dataset.touched) {
      el.cfLitres.value = t > 0 && p > 0 ? String(Math.round(t / p * 100) / 100) : '';
    }
    renderFuelEstimate();
  }
  if (el.cfTotal) el.cfTotal.addEventListener('input', cfCalcLitres);
  if (el.cfPpl) el.cfPpl.addEventListener('input', cfCalcLitres);
  if (el.cfLitres) el.cfLitres.addEventListener('input', function () { el.cfLitres.dataset.touched = '1'; renderFuelEstimate(); });
  var rateSave = document.getElementById('fuelRateSave');
  if (rateSave) rateSave.addEventListener('click', function () {
    var input = document.getElementById('fuelRateInput');
    var value = parseAmount(input.value);
    if (input.value.trim() && !(value >= 1 && value <= 50)) { toast('اكتب استهلاك بين 1 و50 لتر/100 كم', true); return; }
    carOf().fuelRate = input.value.trim() ? value : 0;
    persist(); renderAll(); toast('تم حفظ متوسط الاستهلاك ✓');
  });

  if (el.cfSave) el.cfSave.addEventListener('click', function () {
    var total = parseAmount(el.cfTotal.value);
    var ppl = parseAmount(el.cfPpl.value);
    var litresTyped = parseAmount(el.cfLitres.value);
    var litres = (el.cfLitres.dataset.touched && litresTyped > 0) ? litresTyped : (total / ppl);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.cfOdo.value);
    if (!total || total <= 0) { toast('اكتب المبلغ المدفوع', true); el.cfTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.cfPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب عدد اللترات', true); el.cfLitres.focus(); return; }
    // قراءة العداد اختيارية في التفويلة السريعة.
    var date = isISO(el.cfDate.value) ? el.cfDate.value : todayISO();
    var rate = fuelRateBasis().rate;
    var rec = { id: uid(), date: date, litres: litres, ppl: ppl, total: total, odo: odo > 0 ? Math.round(odo) : 0, estimateRate: rate, estimatedKm: fuelEstimate(total, ppl, rate, litres).km, litresEstimated: !el.cfLitres.dataset.touched };
    carOf().fills.push(rec);
    addCarExpense('benzine', total, date, 'تفويلة ' + fmt(litres) + ' لتر', rec.id);
    persist();
    el.cfTotal.value = ''; el.cfLitres.value = ''; el.cfOdo.value = '';
    delete el.cfLitres.dataset.touched;
    el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    delete el.cfTotal.dataset.touched;
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت التفويلة ✓');
  });

  var editingMaintenanceId = '';
  function resetMaintenanceForm() {
    editingMaintenanceId = '';
    el.csWhat.value = ''; el.csCost.value = ''; el.csOdo.value = ''; el.csDueKm.value = ''; el.csDueDate.value = '';
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = ''; el.csDate.value = todayISO();
    el.csSave.textContent = 'سجّل الصيانة';
    el.csCancel.hidden = true;
  }
  function openMaintenanceEdit(s) {
    editingMaintenanceId = s.id;
    el.csWhat.value = s.what; el.csCost.value = s.cost || '';
    el.csOdo.value = s.odo || ''; el.csDueKm.value = s.dueKm || '';
    el.csDueDate.value = s.dueDate || ''; el.csDate.value = s.date;
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = '';
    el.csSave.textContent = 'احفظ التعديل';
    el.csCancel.hidden = false;
    el.csWhat.scrollIntoView({ block:'center',behavior:'smooth' });
    el.csWhat.focus();
  }
  if (el.csCancel) el.csCancel.addEventListener('click', resetMaintenanceForm);
  if (el.csSave) el.csSave.addEventListener('click', function () {
    var what = (el.csWhat.value || '').trim();
    var cost = parseAmount(el.csCost.value);
    var odo = parseAmount(el.csOdo.value);
    var dueKm = parseAmount(el.csDueKm.value);
    var intervalKm = parseAmount(el.csIntervalKm.value), months = parseAmount(el.csIntervalMonths.value);
    if (!what) { toast('اكتب عملت إيه في العربية', true); el.csWhat.focus(); return; }
    if (cost < 0 || odo < 0 || dueKm < 0 || intervalKm < 0 || months < 0 || months !== Math.round(months) || months > 120) {
      toast('راجع الأرقام والفاصل الدوري (الشهور من 1 إلى 120)', true); return;
    }
    var date = isISO(el.csDate.value) ? el.csDate.value : todayISO();
    var dueDate = isISO(el.csDueDate.value) ? el.csDueDate.value : '';
    if (!dueKm && intervalKm > 0) {
      if (!(odo > 0)) { toast('سجّل قراءة العداد لحساب موعد الصيانة بالكيلومتر', true); el.csOdo.focus(); return; }
      dueKm = odo + intervalKm;
    }
    if (!dueDate && months > 0) dueDate = maintenanceAddMonths(date, months);
    if (dueKm > 0 && odo > 0 && dueKm < odo || dueDate && dueDate < date) {
      toast('موعد الصيانة الجاية لازم يكون بعد الصيانة الحالية',true); return;
    }
    var rec = {
      id: editingMaintenanceId || uid(), date: date, what: what.slice(0, 80), cost: Math.round(cost * 100) / 100,
      odo: odo > 0 ? Math.round(odo) : 0,
      dueKm: dueKm > 0 ? Math.round(dueKm) : 0,
      dueDate: dueDate
    };
    var changed = Boolean(editingMaintenanceId);
    if (changed) {
      var idx = carOf().services.findIndex(function(x){ return x.id === rec.id; });
      if (idx < 0) { resetMaintenanceForm(); return; }
      var priorService=carOf().services[idx];
      carOf().services[idx] = rec;
      // Preserve the existing expense's budget month and manual note unless its real date changes.
      var linked = serviceLinkedExpenses(rec)[0];
      if (rec.cost > 0) {
        if (linked) {
          linked.amount = rec.cost;
          if (priorService.date !== rec.date) {linked.date=rec.date;linked.sourceDate=rec.date;}
          if (linked.note === priorService.what) linked.note=rec.what;
        } else recordMaintenanceExpense(rec);
      } else dropCarExpense(rec.id);
    } else {
      carOf().services.push(rec);
      recordMaintenanceExpense(rec);
    }
    persist();
    resetMaintenanceForm();
    viewMonth = date.slice(0, 7);
    renderAll();
    toast(changed ? 'تم تعديل الصيانة ✓' : 'اتسجلت الصيانة ✓');
  });

  if (el.carFillList) el.carFillList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-carfdel]') : null;
    if (del) {
      var id = del.getAttribute('data-carfdel');
      var expense=state.expenses.find(function(e){return e.id===id;});
      var det=expense && fillDetail(expense);
      if (!recoveryRemove(function () {
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== id && (!det || x.id !== det.id); });
        state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
      })) return;
      if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
      renderAll();
      toast('اتحذفت التفويلة');
      return;
    }
    var row = ev.target.closest ? ev.target.closest('[data-fillid]') : null;
    if (row) openFillSheet(row.getAttribute('data-fillid'));
  });
  ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
    var n=document.getElementById(id);
    if(n) n.addEventListener('click',function(){showTab('car');var box=document.getElementById('serviceDuplicateReview');if(box){box.open=true;box.scrollIntoView({block:'start',behavior:'smooth'});}});
  });
  var serviceDuplicateList=document.getElementById('serviceDuplicateList');
  if(serviceDuplicateList) serviceDuplicateList.addEventListener('click',function(ev){
    var b=ev.target.closest ? ev.target.closest('[data-service-merge]') : null;
    if(b) mergeServiceDuplicate(b.getAttribute('data-service-merge'),b.getAttribute('data-expense-merge'));
  });
  if (el.carSvcList) el.carSvcList.addEventListener('click', function (ev) {
    var edit = ev.target.closest ? ev.target.closest('[data-carsedit]') : null;
    if (edit) {
      var service = carOf().services.find(function (x) { return x.id === edit.getAttribute('data-carsedit'); });
      if (service) openMaintenanceEdit(service);
      return;
    }
    var b = ev.target.closest ? ev.target.closest('[data-carsdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carsdel');
    if (!recoveryRemove(function () {
      carOf().services = carOf().services.filter(function (x) { return x.id !== id; });
      dropCarExpense(id);
    })) return;
    if (editingMaintenanceId === id) resetMaintenanceForm();
    renderAll();
    toast('اتحذفت الصيانة');
  });
  if (el.crSave) el.crSave.addEventListener('click', function () {
    var odo = parseAmount(el.crOdo.value);
    if (!(odo > 0)) { toast('اكتب قراءة العداد', true); el.crOdo.focus(); return; }
    var date = isISO(el.crDate.value) ? el.crDate.value : todayISO();
    carOf().readings.push({ id: uid(), date: date, odo: Math.round(odo) });
    persist();
    el.crOdo.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت قراءة العداد ✓');
  });
  if (el.carReadList) el.carReadList.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-carrdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carrdel');
    if (!recoveryRemove(function () {
      carOf().readings = carOf().readings.filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذفت القراءة');
  });

  if (el.prevMonth5) el.prevMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth5) el.nextMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- local recovery boot ---------- */
  if (window.MasrofyRecovery) {
    recoveryController = window.MasrofyRecovery.create({
      storage: localStorage,
      getState: function () { return state; },
      setState: function (s) { state = s; },
      sync: syncFuelExpenses,
      persist: persist,
      refresh: function () { renderAll(); recoveryDraw(); },
      notify: function (msg, err) {
        var status = document.getElementById('recoveryStatus');
        if (status) { status.textContent = msg; status.setAttribute('data-error', err ? 'true' : 'false'); }
        toast(msg, err);
      }
    });
    recoveryDraw = window.MasrofyRecovery.mount(recoveryController, document, function (msg) { return window.confirm(msg); });
  }

  /* ---------- boot ---------- */

  el.date.value = todayISO();
  if (el.incDate) el.incDate.value = todayISO();
  if (el.cfDate) el.cfDate.value = todayISO();
  if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
  if (el.csDate) el.csDate.value = todayISO();
  if (el.crDate) el.crDate.value = todayISO();
  initializeLocalFilters();
  var insightsPick=document.getElementById('insightsYear');
  if(insightsPick) insightsPick.addEventListener('change',renderSpendingInsights);
  renderIncChips();
  renderChips();
  runRecurring();
  if (syncFuelExpenses()) persist();
  renderAll();
  loadPrices();

  el.note.addEventListener('input', autoGrow);
  el.note.addEventListener('input', function () {
    if (suggestTimer) clearTimeout(suggestTimer);
    suggestTimer = setTimeout(function () {
      if (catTouched || editingId) { hideCatSuggest(); return; }
      var m = bestHistoryMatch(el.note.value);
      if (!m || m.cat === selectedCat) { hideCatSuggest(); return; }
      var hint = document.getElementById('catSuggest');
      if (hint) {
        var c = catById(m.cat);
        hint.innerHTML = 'اقتراح من كلامك قبل كده: <button type="button" class="suggest-chip" data-suggestcat="' + esc(m.cat) + '">' + c.em + ' ' + esc(c.short || c.name) + '</button>';
        hint.hidden = false;
      }
    }, 220);
  });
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
  readImportLink();
  window.addEventListener('hashchange', readImportLink);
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
    carMonthLabel: document.getElementById('carMonthLabel'),
    carSpend: document.getElementById('carSpend'),
    carCount: document.getElementById('carCount'),
    carAvg: document.getElementById('carAvg'),
    carCpk: document.getElementById('carCpk'),
    carDue: document.getElementById('carDue'),
    carAvgNote: document.getElementById('carAvgNote'),
    fillSheet: document.getElementById('fillSheet'),
    fillTotal: document.getElementById('fillTotal'),
    fillPpl: document.getElementById('fillPpl'),
    fillLitres: document.getElementById('fillLitres'),
    fillOdo: document.getElementById('fillOdo'),
    fillSave: document.getElementById('fillSave'),
    fillCancel: document.getElementById('fillCancel'),
    carOdo: document.getElementById('carOdo'),
    carKmMonth: document.getElementById('carKmMonth'),
    cfDate: document.getElementById('cfDate'),
    cfLitres: document.getElementById('cfLitres'),
    cfPpl: document.getElementById('cfPpl'),
    cfTotal: document.getElementById('cfTotal'),
    cfOdo: document.getElementById('cfOdo'),
    cfSave: document.getElementById('cfSave'),
    crOdo: document.getElementById('crOdo'),
    crDate: document.getElementById('crDate'),
    crSave: document.getElementById('crSave'),
    carReadList: document.getElementById('carReadList'),
    carReadEmpty: document.getElementById('carReadEmpty'),
    csDate: document.getElementById('csDate'),
    csIntervalKm: document.getElementById('csIntervalKm'),
    csIntervalMonths: document.getElementById('csIntervalMonths'),
    csCancel: document.getElementById('csCancel'),
    carDueList: document.getElementById('carDueList'),
    csWhat: document.getElementById('csWhat'),
    csCost: document.getElementById('csCost'),
    csOdo: document.getElementById('csOdo'),
    csDueKm: document.getElementById('csDueKm'),
    csDueDate: document.getElementById('csDueDate'),
    csSave: document.getElementById('csSave'),
    carFillList: document.getElementById('carFillList'),
    carFillEmpty: document.getElementById('carFillEmpty'),
    carSvcList: document.getElementById('carSvcList'),
    carSvcEmpty: document.getElementById('carSvcEmpty'),
    prevMonth5: document.getElementById('prevMonth5'),
    nextMonth5: document.getElementById('nextMonth5'),
    pdfBtn: document.getElementById('pdfBtn'),
    pdfFile: document.getElementById('pdfFile'),
    pdfPickBtn: document.getElementById('pdfPickBtn'),
    pdfPreview: document.getElementById('pdfPreview'),
    pdfNote: document.getElementById('pdfNote'),
    prevMonth4: document.getElementById('prevMonth4'),
    nextMonth4: document.getElementById('nextMonth4'),
    limitsSlot: document.getElementById('limitsSlot'),
    limitSheet: document.getElementById('limitSheet'),
    limitAmount: document.getElementById('limitAmount'),
    limitCats: document.getElementById('limitCats'),
    limitSave: document.getElementById('limitSave'),
    limitClear: document.getElementById('limitClear'),
    limitCancel: document.getElementById('limitCancel'),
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
  var catTouched = false, suggestTimer = null;
  function hideCatSuggest() {
    var h = document.getElementById('catSuggest');
    if (h) { h.hidden = true; h.textContent = ''; }
  }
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
  function isISO(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split('-').map(Number), y = p[0], m = p[1], d = p[2];
    var leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    var days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= days[m-1];
  }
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
    s = s.replace(/\s/g, '').replace(/\u066C/g, ',').replace(/\u066B/g, '.');
    // 1,234 = thousands; 24,50 = decimal comma, not 2450.
    if (s.indexOf(',') !== -1) {
      if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
      else if (/^[+-]?\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
      else return 0;
    }
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return 0;
    var n = Number(s);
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
  // A budget allocation date is separate from the original transaction date.
  function actualDateValid(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var d = new Date(value + 'T00:00:00Z');
    return isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }
  function expenseActualDate(e) {
    if (actualDateValid(e.sourceDate)) return e.sourceDate;
    var date=e.date;
    if (!actualDateValid(date)) return date;
    // Older imports carried DD-MM in the note when allocated to another month.
    var match=/^([0-9]{2})-([0-9]{2})\s+/.exec(e.note || '');
    if (!match || match[1] !== date.slice(8,10) || match[2] === date.slice(5,7)) return date;
    var year=Number(date.slice(0,4)) - (Number(match[2]) > Number(date.slice(5,7)) ? 1 : 0);
    var source=String(year).padStart(4,'0') + '-' + match[2] + '-' + match[1];
    return actualDateValid(source) ? source : date;
  }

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
      sourceDate: actualDateValid(raw.sourceDate) ? raw.sourceDate : '',
      pay: PAYS.indexOf(raw.pay) >= 0 ? raw.pay : PAYS[0],
      product: product,
      qty: product ? qty : null,
      unit: product ? unit : '',
      rec: typeof raw.rec === 'string' && raw.rec ? raw.rec : '',
      carId: typeof raw.carId === 'string' && raw.carId ? raw.carId : '',
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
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
      var incs = [];
      var rawInc = data && Array.isArray(data.incomes) ? data.incomes : [];
      for (var q = 0; q < rawInc.length; q++) {
        var ni = normalizeIncome(rawInc[q]);
        if (ni) incs.push(ni);
      }
      var car = normalizeCar(data && data.car);
      var carSeeded = !!(data && data.carSeeded);
      return { expenses: out, recurring: recs, goal: normalizeGoal(data && data.goal), limits: normalizeLimits(data && data.limits), incomes: incs, car: car, carSeeded: carSeeded };
    } catch (e) {
      return { expenses: [], recurring: [], goal: null, limits: {}, incomes: [], car: { fills: [], services: [] } };
    }
  }

  function persist() {
    try {
      syncFuelExpenses();
      localStorage.setItem(KEY, JSON.stringify({ version: 1, expenses: state.expenses, recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: state.car || { fills: [], services: [], readings: [] }, carSeeded: !!state.carSeeded }));
      return true;
    } catch (e) {
      toast('مش قادر أحفظ على الموبايل', true);
      return false;
    }
  }

  // Recovery guards explicit deletions only. Ordinary edits and imports do not rotate backups.
  var recoveryController = null, recoveryDraw = function () {};
  function recoveryRemove(mutate) {
    if (!recoveryController) { toast('الحذف متوقف: حماية الاسترجاع غير متاحة', true); return false; }
    return recoveryController.remove(mutate);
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

  function normalizeCar(raw) {
    var out = { fills: [], services: [], readings: [], fuelRate: 0 };
    if (!raw || typeof raw !== 'object') return out;
    var configured = parseFloat(raw.fuelRate);
    out.fuelRate = isFinite(configured) && configured >= 1 && configured <= 50 ? configured : 0;
    (Array.isArray(raw.fills) ? raw.fills : []).forEach(function (f) {
      if (!f || typeof f !== 'object') return;
      var litres = Math.round((parseFloat(f.litres) || 0) * 10000) / 10000;
      var total = Math.round((parseFloat(f.total) || 0) * 100) / 100;
      if (total <= 0) return;
      // Keep legacy fills even when litres were not supplied.
      var odo = parseFloat(f.odo);
      var km = parseFloat(f.km);
      out.fills.push({
        id: typeof f.id === 'string' && f.id ? f.id : uid(),
        date: isISO(f.date) ? f.date : todayISO(),
        litres: litres,
        ppl: Math.round((parseFloat(f.ppl) || (litres > 0 ? total / litres : 24.5)) * 100) / 100,
        total: total,
        km: isFinite(km) && km > 0 ? Math.round(km) : 0,
        estimateRate: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? parseFloat(f.estimateRate) : 0,
        estimatedKm: parseFloat(f.estimateRate) >= 1 && parseFloat(f.estimateRate) <= 50 ? Math.round(litres * 100 / parseFloat(f.estimateRate)) : 0,
        expenseId: typeof f.expenseId === 'string' ? f.expenseId : '',
        autoFromExpense: f.autoFromExpense === true,
        litresEstimated: f.litresEstimated === true,
        odo: isFinite(odo) && odo > 0 ? Math.round(odo) : 0
      });
    });
    (Array.isArray(raw.services) ? raw.services : []).forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      var cost = Math.round((parseFloat(s.cost) || 0) * 100) / 100;
      var what = typeof s.what === 'string' ? s.what.trim().slice(0, 80) : '';
      if (!what && cost <= 0) return;
      var odo2 = parseFloat(s.odo);
      var dueKm = parseFloat(s.dueKm);
      out.services.push({
        id: typeof s.id === 'string' && s.id ? s.id : uid(),
        date: isISO(s.date) ? s.date : todayISO(),
        what: what || 'صيانة',
        cost: cost,
        odo: isFinite(odo2) && odo2 > 0 ? Math.round(odo2) : 0,
        dueKm: isFinite(dueKm) && dueKm > 0 ? Math.round(dueKm) : 0,
        dueDate: isISO(s.dueDate) ? s.dueDate : ''
      });
    });
    var byOdo = out.fills.filter(function (x) { return x.odo > 0; })
      .sort(function (x, y) { return x.odo - y.odo; });
    for (var q = 1; q < byOdo.length; q++) {
      if (!byOdo[q].km) {
        var dd = byOdo[q].odo - byOdo[q - 1].odo;
        if (dd > 0) byOdo[q].km = dd;
      }
    }
    (Array.isArray(raw.readings) ? raw.readings : []).forEach(function (r) {
      if (!r || typeof r !== 'object') return;
      var odo3 = parseFloat(r.odo);
      var kmR0 = parseFloat(r.km);
      if ((!isFinite(odo3) || odo3 <= 0) && (!isFinite(kmR0) || kmR0 <= 0)) return;
      if (!isFinite(odo3) || odo3 <= 0) odo3 = 0;
      var kmR = parseFloat(r.km);
      out.readings.push({
        id: typeof r.id === 'string' && r.id ? r.id : uid(),
        date: isISO(r.date) ? r.date : todayISO(),
        km: isFinite(kmR) && kmR > 0 ? Math.round(kmR) : 0,
        odo: Math.round(odo3)
      });
    });
    return out;
  }

  function carOf() {
    if (!state.car) state.car = { fills: [], services: [], readings: [] };
    if (!Array.isArray(state.car.readings)) state.car.readings = [];
    return state.car;
  }

  function carPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().services.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) { return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo); });
  }

  function carFills() {
    return carOf().fills.slice().sort(function (x, y) {
      return (x.odo || 0) - (y.odo || 0) || (x.date < y.date ? -1 : 1);
    });
  }

  var FUEL_PRICE_DEFAULT = 24.5;

  function lastFuelPrice() {
    var f = carOf().fills.slice().sort(function (x, y) {
      return (x.date < y.date ? 1 : (x.date > y.date ? -1 : 0)) || (y.odo - x.odo);
    });
    return f.length && f[0].ppl > 0 ? f[0].ppl : FUEL_PRICE_DEFAULT;
  }

  function carLatestOdo() {
    var max = 0;
    carPoints().forEach(function (p) { if (p.odo > max) max = p.odo; });
    return max;
  }

  function carOdoPoints() {
    var pts = [];
    carOf().fills.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    carOf().readings.forEach(function (x) { if (x.odo > 0) pts.push({ date: x.date, odo: x.odo }); });
    return pts.sort(function (p, q) {
      return (p.date < q.date ? -1 : (p.date > q.date ? 1 : 0)) || (p.odo - q.odo);
    });
  }

  function fillDistance(d, expDate) {
    if (!d || !(d.odo > 0)) return { km: 0, state: 'noodo' };
    var pts = carOdoPoints();
    var next = null;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p.date > expDate || (p.date === expDate && p.odo > d.odo)) {
        if (!next || p.date < next.date || (p.date === next.date && p.odo < next.odo)) next = p;
      }
    }
    if (!next) return { km: 0, state: 'waiting' };
    if (next.odo <= d.odo) return { km: 0, state: 'bad', nextOdo: next.odo };
    return { km: next.odo - d.odo, state: 'ok', nextOdo: next.odo };
  }

  function benzineExpenses() {
    return state.expenses.filter(function (e) { return e.cat === 'benzine'; })
      .sort(function (x, y) { var xd=expenseActualDate(x), yd=expenseActualDate(y); return xd < yd ? 1 : (xd > yd ? -1 : 0); });
  }

  // Only creates fill metadata. Expenses remain the unique financial records.
  // Old manually entered fills are linked by existing IDs first, then by an
  // unambiguous amount/date match, never by amount alone.
  function syncFuelExpenses() {
    var car=carOf(), all=state.expenses, fills=car.fills;
    var fuel=all.filter(function(e){return e.cat === 'benzine' && e.amount > 0;});
    var claims=Object.create(null), byId=Object.create(null), live=Object.create(null);
    var changed=false;
    fills.forEach(function(f){byId[f.id]=f;});
    fuel.forEach(function(e){if(e.carId && byId[e.carId]) claims[e.carId]=e.id; else if(byId[e.id]) claims[e.id]=e.id;});
    fuel.forEach(function(e){
      live[e.id]=true;
      var d=(e.carId && byId[e.carId] && claims[e.carId]===e.id ? byId[e.carId]:null) ||
        (byId[e.id] && claims[e.id]===e.id ? byId[e.id]:null) ||
        fills.find(function(f){return f.expenseId===e.id && (!claims[f.id] || claims[f.id]===e.id);});
      var date=expenseActualDate(e), amount=Math.round(e.amount*100)/100;
      if (!d) {
        var possibles=fills.filter(function(f){
          return !claims[f.id] && !f.expenseId && f.date===date && Math.abs(f.total-amount)<0.01;
        });
        var similar=fuel.filter(function(other){return !other.carId && expenseActualDate(other)===date && Math.abs(other.amount-amount)<0.01;});
        if (possibles.length===1 && similar.length===1) d=possibles[0];
      }
      if (!d) {
        var id=byId[e.id] ? uid() : e.id;
        d={id:id,date:date,litres:0,ppl:FUEL_PRICE_DEFAULT,total:amount,odo:0,km:0,estimateRate:0,estimatedKm:0,autoFromExpense:true,litresEstimated:true};
        fills.push(d); byId[d.id]=d; changed=true;
      }
      claims[d.id]=e.id;
      function set(o,k,v){if(o[k]!==v){o[k]=v;changed=true;}}
      set(e,'carId',d.id);
      if(date!==e.date) set(e,'sourceDate',date);
      set(d,'expenseId',e.id);
      set(d,'date',date);
      var priorTotal=d.total;
      set(d,'total',amount);
      if (!(d.ppl>0)) set(d,'ppl',d.litres>0 ? Math.round(amount/d.litres*100)/100 : FUEL_PRICE_DEFAULT);
      if (!(d.litres>0)) set(d,'litresEstimated',true);
      if (!(d.litres>0) || (d.litresEstimated && Math.abs(priorTotal-amount)>0.001)) {
        set(d,'litres',Math.round(amount/d.ppl*10000)/10000);
      }
      if(d.estimateRate>=1 && d.estimateRate<=50) set(d,'estimatedKm',Math.round(d.litres*100/d.estimateRate));
    });
    // Remove metadata for explicitly reclassified/deleted expenses, not unrelated standalone fills.
    var kept=fills.filter(function(f){
      return !(f.expenseId && !live[f.expenseId]);
    });
    if(kept.length!==fills.length){car.fills=kept;changed=true;}
    all.forEach(function(e){
      if(e.cat!=='benzine' && e.carId && byId[e.carId] && !live[byId[e.carId].expenseId]) {e.carId='';changed=true;}
    });
    return changed;
  }

  function fillDetail(exp) {
    var f = carOf().fills;
    for (var i = 0; i < f.length; i++) {
      if (exp.carId && f[i].id === exp.carId) return f[i];
      if (f[i].id === exp.id) return f[i];
    }
    return null;
  }

  function carFillRows() {
    return benzineExpenses().map(function (exp) {
      return { exp: exp, d: fillDetail(exp), actualDate: expenseActualDate(exp) };
    });
  }

  function carStats() {
    var litres = 0, km = 0, cost = 0, n = 0, skipped = 0;
    carFillRows().forEach(function (r) {
      var dist = fillDistance(r.d, r.actualDate);
      if (r.d && r.d.litres > 0 && dist.state === 'ok') {
        litres += r.d.litres; km += dist.km; cost += r.exp.amount; n++;
      } else {
        skipped++;
      }
    });
    if (!(km > 0)) return { avg: null, cpk: null, km: 0, n: 0, skipped: skipped };
    return {
      avg: Math.round(litres / km * 100 * 10) / 10,
      cpk: Math.round(cost / km * 100) / 100,
      km: km, n: n, skipped: skipped
    };
  }

  function latestFillSummary() {
    var rows = carFillRows();
    var newest = rows.length ? rows[0] : null;
    var newestState = newest ? fillDistance(newest.d, newest.actualDate).state : null;
    var completed = null;
    for (var i = 0; i < rows.length; i++) {
      var dist = fillDistance(rows[i].d, rows[i].actualDate);
      if (rows[i].d && rows[i].d.litres > 0 && dist.state === 'ok' && dist.km > 0) {
        completed = { row: rows[i], dist: dist };
        break;
      }
    }
    return { newest: newest, newestState: newestState, completed: completed };
  }

  function fillCpk(exp, dist) {
    if (!dist || dist.state !== 'ok' || !(dist.km > 0)) return null;
    return Math.round(exp.amount / dist.km * 100) / 100;
  }

  function fillConsumption(d, dist) {
    if (!d || !(d.litres > 0) || !dist || dist.state !== 'ok') return { text: '', ok: false };
    return { text: Math.round(d.litres / dist.km * 100 * 10) / 10 + ' لتر/100كم', ok: true };
  }

  function maintenanceKey(what) {
    return String(what || '').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064B-\u065F\u0640]/g,'').replace(/\s+/g,' ');
  }
  function maintenanceDays(date, today) {
    var diff = (Date.parse(date + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000;
    return isFinite(diff) ? diff : null;
  }
  function maintenanceAddMonths(date, months) {
    var p = date.split('-').map(Number);
    var stamp = new Date(Date.UTC(p[0], p[1] - 1 + months, 1));
    if (!isFinite(stamp.getTime())) return '';
    var limit = new Date(Date.UTC(stamp.getUTCFullYear(), stamp.getUTCMonth() + 1, 0)).getUTCDate();
    return stamp.getUTCFullYear() + '-' + pad(stamp.getUTCMonth() + 1) + '-' + pad(Math.min(p[2], limit));
  }
  function maintenanceSchedule(services, odo, today) {
    var latest = Object.create(null);
    services.forEach(function(s) {
      if (!s || !s.what) return;
      var key = maintenanceKey(s.what);
      if (!latest[key] || s.date >= latest[key].date) latest[key] = s;
    });
    return Object.keys(latest).map(function(key) {
      var s = latest[key];
      var km = s.dueKm > 0 && odo > 0 ? s.dueKm - odo : null;
      var days = s.dueDate ? maintenanceDays(s.dueDate,today) : null;
      if (!(s.dueKm > 0) && days === null) return null;
      var status = (km !== null && km < 0) || (days !== null && days < 0) ? 'overdue'
        : (km === 0 || days === 0) ? 'due'
        : (km !== null && km <= 500) || (days !== null && days <= 14) ? 'near'
        : km !== null || days !== null ? 'later' : 'unknown';
      return { service:s, km:km, days:days, status:status };
    }).filter(Boolean).sort(function(a,b) {
      var order={overdue:0,due:1,near:2,later:3,unknown:4};
      function priority(d) {
        return Math.min(d.km === null ? Infinity : d.km / 500, d.days === null ? Infinity : d.days / 14);
      }
      return order[a.status]-order[b.status] || priority(a)-priority(b);
    });
  }
  function maintenanceLabel(d) {
    var bits=[];
    if (d.km !== null) bits.push(d.km < 0 ? 'متأخرة ' + fmt(-d.km) + ' كم' : d.km === 0 ? 'مستحقة بالعداد' : 'فاضل ' + fmt(d.km) + ' كم');
    if (d.days !== null) bits.push(d.days < 0 ? 'متأخرة ' + fmt(-d.days) + ' يوم' : d.days === 0 ? 'مستحقة اليوم' : 'فاضل ' + fmt(d.days) + ' يوم');
    if (!bits.length) return 'سجّل قراءة العداد';
    return bits.join(' · ');
  }
  // النتيجة مدى تقريبي للوقود المضاف وليست قراءة العداد أو مسافة فعلية.
  function fuelEstimate(total, price, rate, litresOverride) {
    if (!(total > 0) || !(price > 0) || !(rate >= 1 && rate <= 50)) return null;
    var litres = litresOverride > 0 ? litresOverride : total / price;
    var rawKm = litres * 100 / rate;
    if (!isFinite(rawKm) || rawKm <= 0) return null;
    return { litres: Math.round(litres * 100) / 100, km: Math.round(rawKm),
      cpk: Math.round(total / rawKm * 100) / 100 };
  }

  function fuelRateBasis() {
    var manual = Number(carOf().fuelRate);
    if (manual >= 1 && manual <= 50) return { rate: manual, source: 'متوسط الاستهلاك اللي حددته' };
    var measured = carStats().avg;
    if (measured >= 1 && measured <= 50) return { rate: measured, source: 'متوسط سجل العداد عندك' };
    return { rate: 8, source: 'افتراض مبدئي 8 لتر/100 كم؛ عدّله حسب عربيتك' };
  }

  function storedFuelEstimate(row) {
    var d = row.d;
    if (!d || !(d.litres > 0) || !(d.ppl > 0)) return null;
    var basis = d.estimateRate >= 1 && d.estimateRate <= 50 ? {rate:d.estimateRate, source:'متوسط استهلاك وقت التفويلة'} : fuelRateBasis();
    return fuelEstimate(row.exp.amount, d.ppl, basis.rate, d.litres);
  }

  function renderFuelEstimate() {
    var preview = document.getElementById('fuelEstimatePreview');
    if (!preview || !el.cfTotal || !el.cfPpl) return;
    var basis = fuelRateBasis();
    var typed = el.cfLitres && el.cfLitres.dataset.touched ? parseAmount(el.cfLitres.value) : 0;
    var total = parseAmount(el.cfTotal.value);
    var price = parseAmount(el.cfPpl.value);
    var estimate = fuelEstimate(total, price, basis.rate, typed);
    var rateLabel = document.getElementById('fuelRateBasis');
    if (rateLabel) rateLabel.textContent = fmt(basis.rate) + ' لتر/100 كم · ' + basis.source;
    var rateInput = document.getElementById('fuelRateInput');
    if (rateInput && document.activeElement !== rateInput) rateInput.value = carOf().fuelRate > 0 ? String(carOf().fuelRate) : '';
    var priceLabel = document.getElementById('fuelPriceLabel');
    if (priceLabel) priceLabel.textContent = (price > 0 ? fmt(price) : '24.50') + ' ج.م/لتر';
    preview.innerHTML = estimate
      ? '<div class="fuel-grid"><div><span>كمية الوقود</span><b>' + fmt(estimate.litres) + ' لتر</b></div>' +
        '<div><span>مدى سير تقديري</span><b>≈ ' + fmt(estimate.km) + ' كم</b></div>' +
        '<div><span>تكلفة الكيلو التقديرية</span><b>' + fmt(estimate.cpk) + ' ج.م</b></div></div>'
      : '<p class="hint">اكتب المبلغ المدفوع، واللترات والكيلومترات هتتحسب تلقائيًا.</p>';
    var month = document.getElementById('carEstimatedMonth');
    if (month) {
      var n = 0, count = 0;
      carFillRows().forEach(function(row) {
        if (row.actualDate.slice(0,7) !== viewMonth) return;
        var v = storedFuelEstimate(row);
        if (v) { n += v.km; count++; }
      });
      month.textContent = count ? ('≈ ' + fmt(n) + ' كم') : '-';
    }
  }

  function carNextDue() {
    return maintenanceSchedule(carOf().services, carLatestOdo(), todayISO())[0] || null;
  }

  function carKmInMonth(mk) {
    var km = 0;
    carFillRows().forEach(function (r) {
      if (r.actualDate.slice(0, 7) !== mk) return;
      var dist = fillDistance(r.d, r.actualDate);
      if (dist.state === 'ok') km += dist.km;
    });
    return km > 0 ? km : null;
  }

  function carSpendInMonth(mk) {
    var t = 0, n = 0;
    benzineExpenses().forEach(function (e) { if (expenseActualDate(e).slice(0, 7) === mk) { t += e.amount; n++; } });
    carOf().services.forEach(function (x) { if (x.date.slice(0, 7) === mk) { t += x.cost; n++; } });
    return { total: Math.round(t * 100) / 100, count: n };
  }

  function renderCar() {
    var mk = viewMonth;
    var spend = carSpendInMonth(mk);
    var st = carStats();
    var odo = carLatestOdo();
    var due = carNextDue();
    var km = carKmInMonth(mk);
    if (el.carMonthLabel) el.carMonthLabel.textContent = monthName(mk);
    if (el.carSpend) el.carSpend.textContent = fmt(spend.total);
    if (el.carCount) el.carCount.textContent = String(spend.count);
    var fuelMonth = document.getElementById('carFuelMonthSummary');
    if (fuelMonth) {
      var currentFills = carFillRows().filter(function(r) { return r.actualDate.slice(0, 7) === mk; });
      var fuelCents = 0, fuelLitres = 0, estimatedLitres = false;
      currentFills.forEach(function(r) {
        fuelCents += Math.round(r.exp.amount * 100);
        if (r.d && r.d.litres > 0) { fuelLitres += r.d.litres; estimatedLitres = estimatedLitres || !!r.d.litresEstimated; }
      });
      fuelMonth.textContent = currentFills.length + ' تفويلة · ' + (estimatedLitres ? '≈ ' : '') +
        fmt(fuelLitres) + ' لتر · ' + fmt(fuelCents / 100) + ' ج.م بنزين';
    }
    var lf = latestFillSummary();
    var lfWaiting = !!(lf.newest && lf.newestState === 'waiting');
    var lfDone = lf.completed;
    var lfCons = lfDone ? Math.round(lfDone.row.d.litres / lfDone.dist.km * 100 * 10) / 10 : null;
    var lfCpk = lfDone ? fillCpk(lfDone.row.exp, lfDone.dist) : null;
    if (el.carAvg) el.carAvg.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (lfCons + ' لتر/100كم') : 'محتاج كيلومترات');
    if (el.carCpk) el.carCpk.textContent = lfWaiting ? 'مستني التفويلة الجاية' : (lfDone ? (fmt(lfCpk) + ' ج.م/كم') : 'محتاج كيلومترات');
    if (el.carOdo) el.carOdo.textContent = odo > 0 ? (fmt(odo) + ' كم') : '-';
    if (el.carKmMonth) el.carKmMonth.textContent = km === null ? '-' : (fmt(km) + ' كم');
    if (el.carAvgNote) {
      var noteTxt;
      if (lfDone) {
        noteTxt = (lfWaiting ? 'آخر تفويلة مقفولة: ' : 'آخر تفويلة: ') +
          labelDate(lfDone.row.actualDate) + ' · ' + fmt(lfDone.dist.km) + ' كم';
        if (lfWaiting) noteTxt += ' · ' + lfCons + ' لتر/100كم · ' + fmt(lfCpk) + ' ج.م/كم';
        noteTxt += '.';
      } else {
        noteTxt = 'المسافة الفعلية تحتاج قراءة عداد، لكن تقدر تسجّل التفويلات بالمبلغ فقط وتشوف المدى التقديري للوقود.';
      }
      el.carAvgNote.textContent = noteTxt;
    }
    if (el.carDue) {
      if (!due) el.carDue.textContent = 'مفيش صيانة محددة';
      else el.carDue.textContent = due.service.what + ' · ' + maintenanceLabel(due);
    }
    if (el.carDueList) {
      var reminders = maintenanceSchedule(carOf().services, odo, todayISO());
      el.carDueList.innerHTML = reminders.length ? reminders.map(function (d) {
        var info = [];
        if (d.service.dueKm > 0) info.push('عند ' + fmt(d.service.dueKm) + ' كم');
        if (d.service.dueDate) info.push(d.service.dueDate.split('-').reverse().join('/'));
        return '<li class="maintenance-reminder"><span><strong>' + esc(d.service.what) + '</strong><br><small>' + esc(info.join(' · ')) + '</small></span><span class="maintenance-status ' + d.status + '">' + esc(maintenanceLabel(d)) + '</span></li>';
      }).join('') : '<li class="muted">حدد ميعاد أو مسافة في سجل الصيانة عشان تظهر هنا.</li>';
    }

    if (el.cfPpl && !el.cfPpl.value) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    renderFuelEstimate();
    renderCarHistory(mk);
  }

  function renderCarHistory(mk) {
    var f=localFilterValues('car');
    var rows=carFillRows().filter(function(r){
      return (!f.kind || f.kind==='fuel') && localFilterDate(r.actualDate,f,mk,false) &&
        localFilterMatches(f.q,['بنزين تفويلة وقود',r.exp.note,r.actualDate,r.exp.amount,fmt(r.exp.amount),r.d&&r.d.odo,r.d&&r.d.litres]);
    });
    var rd2=carOf().readings.filter(function(x){
      return (!f.kind || f.kind==='odo') && localFilterDate(x.date,f,mk,true) &&
        localFilterMatches(f.q,['قراءة عداد',x.date,x.odo,fmt(x.odo)]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    if (el.carReadEmpty) {
      el.carReadEmpty.hidden = rd2.length > 0;
      el.carReadEmpty.textContent = f.active ? 'مفيش قراءات عداد مطابقة.' : 'مفيش قراءات عدّاد لوحدها. سجّل قراءة العداد لو قستها بين التفويلات.';
    }
    if (el.carReadList) {
      el.carReadList.innerHTML = rd2.map(function (x) {
        return '<li class="item">' +
          '<span class="em">🧭</span>' +
          '<span><span class="nm">' + fmt(x.odo) + ' كم</span><br><span class="sub">' + esc(labelDate(x.date)) + '</span></span>' +
          '<button type="button" class="del" data-carrdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    if (el.carFillEmpty) {
      el.carFillEmpty.hidden = rows.length > 0;
      el.carFillEmpty.textContent = f.active ? 'مفيش تفويلات مطابقة.' : 'مفيش تفويلات بالتاريخ الفعلي في الشهر ده. مصروف البنزين بيظهر هنا تلقائيًا بتاريخه الفعلي.';
    }
    if (el.carFillList) {
      el.carFillList.innerHTML = rows.map(function (r) {
        var x = r.exp;
        var d = r.d;
        var dist = fillDistance(d, r.actualDate);
        var cons = fillConsumption(d, dist);
        var bits = [labelDate(r.actualDate)];
        if (x.date !== r.actualDate) bits.push('محسوبة في ميزانية ' + monthName(monthOf(x)));
        if (d && d.litres > 0) bits.push((d.litresEstimated ? '≈ ' : '') + fmt(d.litres) + ' لتر');
        if (d && d.ppl > 0) bits.push(fmt(d.ppl) + ' ج/لتر');
        if (d && d.odo > 0) bits.push('عداد ' + fmt(d.odo));
        var tail;
        var estimate = storedFuelEstimate(r);
        if (!d || !(d.odo > 0) || !(d.litres > 0)) {
          tail = estimate ? ('مدى تقديري ≈ ' + fmt(estimate.km) + ' كم · ' + fmt(estimate.cpk) + ' ج.م/كم (ليس قراءة عداد)') : 'ناقص البيانات — دوس تكمّلها';
        } else if (dist.state === 'waiting') {
          tail = 'مستني التفويلة الجاية عشان أحسب المسافة';
        } else if (dist.state === 'bad') {
          tail = 'قراءة اللي بعدها أقل (' + fmt(dist.nextOdo) + ') — مستبعدة';
        } else {
          var rowCpk = fillCpk(x, dist);
          tail = fmt(dist.km) + ' كم · ' + cons.text + (rowCpk === null ? '' : ' · ' + fmt(rowCpk) + ' ج.م/كم');
        }
        return '<li class="item' + (dist.state === 'ok' && d && d.litres > 0 ? '' : ' inc') + '" data-fillid="' + esc(x.id) + '">' +
          '<span class="em">⛽</span>' +
          '<span><span class="nm">' + fmt(x.amount) + ' ج.م</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span>' +
          '<br><span class="sub">' + tail + '</span></span>' +
          '<button type="button" class="del" data-carfdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }

    renderMaintenanceReview();
    var svc=carOf().services.filter(function(s){
      return (!f.kind || f.kind==='service') && localFilterDate(s.date,f,mk,true) &&
        localFilterMatches(f.q,['صيانة',s.what,s.date,s.cost,fmt(s.cost),s.odo,s.dueKm,s.dueDate]);
    }).sort(function(x,y){return x.date<y.date?1:-1;});
    var filteredSpend=localFilterSum(rows,function(r){return r.exp.amount;})+localFilterSum(svc,function(s){return s.cost;});
    localFilterResult('car',rows.length+' تفويلة · '+svc.length+' صيانة · '+rd2.length+' قراءة عداد · '+fmt(filteredSpend)+' ج.م');
    if (el.carSvcEmpty) {
      el.carSvcEmpty.hidden = svc.length > 0;
      el.carSvcEmpty.textContent = f.active ? 'مفيش صيانات مطابقة.' : 'مفيش صيانة مسجلة. سجّل أي صيانة عملتها وتكلفتها.';
    }
    if (el.carSvcList) {
      el.carSvcList.innerHTML = svc.map(function (s) {
        var bits = [labelDate(s.date)];
        if (s.odo > 0) bits.push('عداد ' + fmt(s.odo));
        if (s.dueKm > 0) bits.push('الجاية عند ' + fmt(s.dueKm) + ' كم');
        if (s.dueDate) bits.push('أو ' + labelDate(s.dueDate));
        return '<li class="item">' +
          '<span class="em">🔧</span>' +
          '<span><span class="nm">' + esc(s.what) + '</span><br><span class="sub">' + esc(bits.join(' · ')) + '</span></span>' +
          '<span class="amt">' + fmt(s.cost) + '</span>' +
          '<span class="service-actions"><button type="button" class="service-edit" data-carsedit="' + esc(s.id) + '" aria-label="تعديل الصيانة">✎</button>' +
          '<button type="button" class="del" data-carsdel="' + esc(s.id) + '" aria-label="حذف">✕</button></span>' +
          '</li>';
      }).join('');
    }
  }


  // Maintenance is one financial expense plus one non-financial car record.
  // Match only an actual date and integer piastre amount, never amount alone.
  function sameServicePayment(e, date, cost) {
    return e.cat === 'service' && expenseActualDate(e) === date &&
      Math.round(e.amount * 100) === Math.round(cost * 100);
  }

  function serviceLedgerCandidates(date, cost) {
    return state.expenses.filter(function(e) {
      return !e.carId && !e.rec && sameServicePayment(e, date, cost);
    });
  }

  function serviceLinkedExpenses(s) {
    return state.expenses.filter(function(e) {return e.cat === 'service' && e.carId === s.id;});
  }

  function serviceDuplicatePairs() {
    var pairs = [];
    carOf().services.forEach(function(s) {
      if (!(s.cost > 0)) return;
      var linked = serviceLinkedExpenses(s);
      // Do not guess which transaction to retain if several are already linked.
      if (linked.length !== 1 || !sameServicePayment(linked[0], s.date, s.cost)) return;
      serviceLedgerCandidates(s.date,s.cost).forEach(function(e) {
        pairs.push({service:s, linked:linked[0], manual:e});
      });
    });
    return pairs;
  }

  function renderMaintenanceReview() {
    var box=document.getElementById('serviceDuplicateReview');
    var list=document.getElementById('serviceDuplicateList');
    if(!box || !list) return;
    var pairs=serviceDuplicatePairs();
    ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
      var n=document.getElementById(id);
      if(n) n.hidden=!pairs.length;
    });
    box.hidden=!pairs.length;
    list.innerHTML=pairs.map(function(p){
      return '<li class="item"><span class="em">🔧</span><span><span class="nm">'+esc(p.service.what)+'</span><br><span class="sub">'+esc(p.service.date)+' · '+esc(p.manual.note || 'مصروف صيانة بدون بيان')+' · '+fmt(p.manual.amount)+' ج.م</span></span>'+
        '<button type="button" class="service-merge-button" data-service-merge="'+esc(p.service.id)+'" data-expense-merge="'+esc(p.manual.id)+'">دمج</button></li>';
    }).join('');
  }

  function mergeServiceDuplicate(serviceId, manualId) {
    var pair=serviceDuplicatePairs().find(function(p){return p.service.id===serviceId && p.manual.id===manualId;});
    if(!pair) return false;
    if(!window.confirm('هل دول نفس عملية الصيانة؟\n'+pair.service.what+' · '+pair.service.date+' · '+fmt(pair.service.cost)+' ج.م\nالمصروف العادي: '+(pair.manual.note || 'بدون بيان')+'\nموافق: احتساب مبلغ واحد مع الاحتفاظ بالمصروف العادي وسجل الصيانة. إلغاء: بدون تغيير.')) return false;
    if(!recoveryRemove(function(){
      pair.manual.carId=pair.service.id;
      state.expenses=state.expenses.filter(function(e){return e.id!==pair.linked.id;});
    })) return false;
    renderAll(); toast('تم الدمج، التكلفة اتحسبت مرة واحدة ✓'); return true;
  }

  function findExistingServiceExpense(rec) {
    var matches=serviceLedgerCandidates(rec.date, rec.cost);
    for(var k=0;k<matches.length;k++){
      var e=matches[k];
      if(window.confirm('في مصروف صيانة موجود بالفعل: '+(e.note || 'بدون بيان')+' · '+fmt(e.amount)+' ج.م بتاريخ '+rec.date+'\nهل دي نفس الصيانة؟ موافق: ربط المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: متابعة البحث أو تسجيل صيانة مستقلة.')) return e;
    }
    return null;
  }

  function recordMaintenanceExpense(rec) {
    if(!(rec.cost>0)) return;
    var existing=findExistingServiceExpense(rec);
    if(existing) existing.carId=rec.id;
    else addCarExpense('service',rec.cost,rec.date,rec.what,rec.id);
  }

  function preventDuplicateManualService(date, amount, note, pay) {
    var matches=carOf().services.filter(function(s){
      return s.date===date && Math.round(s.cost*100)===Math.round(amount*100) &&
        serviceLinkedExpenses(s).some(function(e){return sameServicePayment(e,date,amount);});
    });
    for(var i=0;i<matches.length;i++){
      var s=matches[i], linked=serviceLinkedExpenses(s);
      if(linked.length!==1) continue;
      if(!window.confirm('الصيانة دي ممكن تكون متسجلة في العربية بالفعل: '+s.what+' · '+fmt(s.cost)+' ج.م بتاريخ '+s.date+'\nموافق: استخدام المصروف الموجود بدون إضافة تكلفة تانية. إلغاء: تسجيل مصروف مستقل.')) continue;
      var e=linked[0], oldNote=e.note, oldPay=e.pay, oldSourceDate=e.sourceDate;
      if(date!==e.date) e.sourceDate=date;
      if(note) e.note=note;
      e.pay=pay;
      if(!persist()){e.note=oldNote;e.pay=oldPay;e.sourceDate=oldSourceDate;return true;}
      resetForm(true); viewMonth=monthOf(e); renderAll(); toast('المصروف مربوط بالصيانة ومتحسب مرة واحدة ✓'); return true;
    }
    return false;
  }

  function addCarExpense(cat, amount, date, note, carId) {
    if (!(amount > 0)) return;
    state.expenses.push({
      id: uid(), amount: Math.round(amount * 100) / 100, cat: cat, note: note,
      date: date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: carId, created: Date.now()
    });
  }

  function dropCarExpense(carId) {
    state.expenses = state.expenses.filter(function (x) { return x.carId !== carId; });
  }

  function normalizeIncome(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var amount = Math.round(parseFloat(raw.amount) * 100) / 100;
    if (!isFinite(amount) || amount <= 0) return null;
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      amount: amount,
      label: INCOME_KINDS.indexOf(raw.label) >= 0 ? raw.label : INCOME_KINDS[0],
      note: typeof raw.note === 'string' ? raw.note.slice(0, 120) : '',
      date: isISO(raw.date) ? raw.date : todayISO(),
      created: typeof raw.created === 'number' ? raw.created : Date.now()
    };
  }

  function normalizeLimits(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (k) {
      if (!catById(k) || catById(k).id !== k) return;
      var v = Math.round(parseFloat(raw[k]) * 100) / 100;
      if (isFinite(v) && v > 0) out[k] = v;
    });
    return out;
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

  function incomeTotal(mk) {
    var t = 0;
    var arr = state.incomes || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].date.slice(0, 7) === mk) t += arr[i].amount;
    }
    return Math.round(t * 100) / 100;
  }

  // التخطيط محلي بالكامل: الحساب بيتعمل من السجل الحالي بدون أي اتصال بالبنك.
  // القيم بالسنت/القرش داخل الحساب لتفادي أخطاء التقريب.
  function computeMonthPlan(mk, today, expenses, incomes, recurring, goal) {
    if (mk !== today.slice(0, 7)) return null;
    var parts = mk.split('-');
    var dim = new Date(Number(parts[0]), Number(parts[1]), 0).getDate();
    var elapsed = Number(today.slice(8, 10));
    var daysLeft = dim - elapsed + 1;
    function cents(n) { return Math.max(0, Math.round(Number(n || 0) * 100)); }
    function add(a, b) { return a + cents(b); }
    function sameMonth(x) { return x && typeof x.date === 'string' && x.date.slice(0, 7) === mk; }
    var income = 0, futureIncome = 0, spent = 0, planned = 0, fixedDue = 0;
    var saved = 0, futureSaved = 0, flexible = 0, futureFlexible = 0, recordedRec = Object.create(null);
    (incomes || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.date <= today) income = add(income, x.amount);
      else futureIncome = add(futureIncome, x.amount);
    });
    (expenses || []).forEach(function (x) {
      if (!sameMonth(x)) return;
      if (x.rec) recordedRec[x.rec] = true;
      if (expenseActualDate(x) <= today) {
        spent = add(spent, x.amount);
        if (x.cat === 'saving') saved = add(saved, x.amount);
        else if (!x.rec) flexible = add(flexible, x.amount);
      } else {
        planned = add(planned, x.amount);
        if (x.cat === 'saving') futureSaved = add(futureSaved, x.amount);
        else if (!x.rec) futureFlexible = add(futureFlexible, x.amount);
      }
    });
    (recurring || []).forEach(function (r) {
      if (!r || r.on === false || (r.from && r.from > mk) || recordedRec[r.id]) return;
      // المتكرر اللي متسجلش في الشهر ده لسه التزام، حتى لو موعده عدّى.
      fixedDue = add(fixedDue, r.amount);
      if (r.cat === 'saving') futureSaved = add(futureSaved, r.amount);
    });
    var committed = planned + fixedDue;
    var saveReserve = Math.max(0, cents(goal) - saved - futureSaved);
    var available = income - spent - committed - saveReserve;
    var expected = spent + committed + saveReserve +
      Math.max(0, Math.round(flexible / Math.max(1, elapsed) * Math.max(0, dim - elapsed)) - futureFlexible);
    return {
      income: income / 100, futureIncome: futureIncome / 100,
      spent: spent / 100, planned: planned / 100, fixedDue: fixedDue / 100,
      committed: committed / 100, saveReserve: saveReserve / 100,
      available: available / 100, daysLeft: daysLeft,
      safeDaily: income > 0 ? Math.max(0, Math.floor(available / daysLeft)) / 100 : null,
      expected: expected / 100,
      expectedGap: income > 0 ? (income - expected) / 100 : null,
      flexible: flexible / 100, saved: saved / 100, futureSaved: futureSaved / 100
    };
  }

  function planForCurrentMonth() {
    return computeMonthPlan(viewMonth, todayISO(), state.expenses, state.incomes, state.recurring, goalAmount());
  }

  function renderBudgetPlan() {
    var slot = document.getElementById('budgetPlan');
    if (!slot) return;
    var plan = planForCurrentMonth();
    slot.hidden = !plan;
    if (!plan) return;
    var bad = plan.income > 0 && plan.available < 0;
    var money = function (n) { return fmt(n) + ' ج.م'; };
    var rows = [
      ['الدخل المسجل حتى اليوم', plan.income],
      ['المصروفات المسجلة', plan.spent],
      ['مصروفات والتزامات لسه مستحقة', plan.committed],
      ['المتبقي من هدف الادخار للحجز', plan.saveReserve]
    ];
    var summary = plan.safeDaily === null
      ? '<p class="bp-number">سجّل دخلك أولًا</p><p class="bp-caption">مش هنحسب حد الصرف قبل ما يبقى دخل الشهر مسجل.</p>'
      : '<p class="bp-number' + (bad ? ' bp-bad' : '') + '">' + money(plan.safeDaily) +
        ' <small>في اليوم</small></p>' +
        '<p class="bp-caption">' + (bad
          ? 'فيه عجز ' + money(-plan.available) + ' بعد حجز الالتزامات والادخار.'
          : 'متبقي للصرف ' + money(plan.available) + ' موزعة على ' + plan.daysLeft + ' يوم (شامل النهارده).') + '</p>';
    var detail = rows.map(function (r) {
      return '<div class="bp-row"><span>' + r[0] + '</span><b>' + money(r[1]) + '</b></div>';
    }).join('');
    var forecast = plan.income > 0
      ? '<p class="bp-caption' + (plan.expectedGap < 0 ? ' bp-bad' : '') + '">' +
        (plan.expectedGap < 0 ? 'على المعدل الحالي ممكن تتجاوز الدخل بـ ' + money(-plan.expectedGap)
         : 'على المعدل الحالي ممكن يتبقى ' + money(plan.expectedGap)) + '.</p>'
      : '';
    slot.innerHTML = '<div class="card-head"><h2>ميزانية الصرف اليومية</h2><span class="muted">💡 ' +
      monthName(viewMonth) + '</span></div>' + summary +
      '<div class="bp-forecast"><span>تقدير المصروفات والادخار لنهاية الشهر</span><b>' + money(plan.expected) + '</b></div>' + forecast +
      '<details class="bp-details"><summary>تفاصيل الحساب</summary>' + detail +
      (plan.futureIncome > 0 ? '<p class="hint">دخل مسجل بتاريخ بعد النهارده، مش محسوب كمتاح: ' + money(plan.futureIncome) + '.</p>' : '') +
      '<p class="hint">التقدير على أساس متوسط المصروفات غير المتكررة حتى اليوم، مع استبعاد المصروفات المستقبلية المسجلة من تكرار التقدير وحجز الالتزامات وهدف الادخار. الأرقام مبنية فقط على اللي سجّلته، ومش رصيد حسابك البنكي.</p></details>';
  }

  function renderIncome() {
    var mk = viewMonth;
    var monthList=(state.incomes||[]).filter(function(x){return x.date.slice(0,7)===mk;});
    var f=localFilterValues('inc');
    var list=(state.incomes||[]).filter(function(x){
      return localFilterDate(x.date,f,mk,false) && (!f.kind || x.label===f.kind) &&
        localFilterMatches(f.q,[x.label,x.note,x.date,x.amount,fmt(x.amount)]);
    }).sort(function(x,y){return x.date<y.date?1:(x.date>y.date?-1:0);});
    localFilterResult('inc',list.length+' نتيجة · '+fmt(localFilterSum(list,function(e){return e.amount;}))+' ج.م');
    var total = incomeTotal(mk);
    var spent = monthStats(mk).total;
    var left = Math.round((total - spent) * 100) / 100;
    if (el.incMonthLabel) el.incMonthLabel.textContent = monthName(mk);
    if (el.incMonthLabel2) el.incMonthLabel2.textContent = monthName(mk);
    if (el.incTotal) el.incTotal.textContent = fmt(total);
    if (el.incCount) el.incCount.textContent = String(monthList.length);
    if (el.incListCount) el.incListCount.textContent = list.length ? (list.length + ' دخل') : '';
    if (el.incLeft) {
      el.incLeft.textContent = total > 0 ? (fmt(left) + ' ج.م') : '-';
      el.incLeft.className = 'rp-big' + (left < 0 ? ' rp-up' : '');
    }
    if (el.incLeftLine) {
      el.incLeftLine.textContent = total > 0
        ? ('دخلك ' + fmt(total) + ' ج.م، وصرفت ' + fmt(spent) + ' ج.م في ' + monthName(mk) + '.')
        : ('لسه مفيش دخل مسجل في ' + monthName(mk) + '. سجّله فوق عشان تعرف فاضل معاك كام بعد المصروفات.');
    }
    if (el.incEmpty) {
      el.incEmpty.hidden = list.length > 0;
      el.incEmpty.textContent = f.active ? 'مفيش دخل مطابق للفلتر.' : 'مفيش دخل مسجل في ' + monthName(mk) + '. ضيف راتبك أو أي دخل الشهر ده.';
    }
    if (el.incList) {
      el.incList.innerHTML = list.map(function (x) {
        var sub = [labelDate(x.date), x.note].filter(Boolean).join(' · ');
        return '<li class="item" data-incid="' + esc(x.id) + '">' +
          '<span class="em">💵</span>' +
          '<span><span class="nm">' + esc(x.label) + '</span><br><span class="sub">' + esc(sub) + '</span></span>' +
          '<span class="amt inc-amt">' + fmt(x.amount) + '</span>' +
          '<button type="button" class="del" data-incdel="' + esc(x.id) + '" aria-label="حذف">✕</button>' +
          '</li>';
      }).join('');
    }
  }

  function catSpent(mk, cat) {
    var t = 0;
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (e.cat === cat && monthOf(e) === mk) t += e.amount;
    }
    return Math.round(t * 100) / 100;
  }

  function renderLimits() {
    if (!el.limitsSlot) return;
    var mk = viewMonth;
    var lim = state.limits || {};
    var ids = Object.keys(lim).filter(function (k) { return lim[k] > 0 && catById(k).id === k; });
    var head = '<div class="card-head"><h2>الحدود</h2><span class="muted">' + monthName(mk) + '</span></div>';
    var body = '';
    if (!ids.length) {
      body = '<p class="rp-line">مفيش حدود لسه. حدد حد شهري لأي تصنيف وأنا أنبهك أول ما تعديه.</p>';
    } else {
      ids.forEach(function (id) {
        var c = catById(id);
        var spent = catSpent(mk, id);
        var over = spent > lim[id];
        var pct = Math.min(100, Math.round(spent / lim[id] * 100));
        body += '<div class="lim-row' + (over ? ' over' : '') + '" data-limcat="' + id + '">' +
          '<div class="lim-top"><span>' + c.em + ' ' + esc(c.short || c.name) + '</span>' +
          '<span class="lim-num">' + fmt(spent) + ' من ' + fmt(lim[id]) + ' ج.م</span></div>' +
          '<div class="lim-bar"><span style="width:' + pct + '%"></span></div>' +
          (over ? '<div class="lim-over">عدّيت الحد بـ ' + fmt(Math.round((spent - lim[id]) * 100) / 100) + ' ج.م</div>' : '') +
          '</div>';
      });
    }
    el.limitsSlot.innerHTML = '<section class="card">' + head + body +
      '<button id="limitAddBtn" class="primary" type="button">حدد حد لتصنيف</button></section>';
    el.limitsSlot.hidden = false;
  }

  function renderSaving() {
    if (!el.savingSlot) return;
    var mk = viewMonth;
    var goal = goalAmount();
    var saved = savedIn(mk);
    var head = '<div class="card-head"><h2>الادخار</h2><span class="muted">' + monthName(mk) + '</span></div>';
    if (!goal) {
      el.savingSlot.innerHTML = '<section class="card">' + head +
        '<p class="rp-line muted">مفيش هدف ادخار لسه.</p>' +
        '<button id="goalSetBtn" class="ghost ghost-primary" type="button">حدد هدف الادخار</button></section>';
      el.savingSlot.hidden = false;
      return;
    }
    var pct = Math.max(0, Math.round(saved / goal * 100));
    var done = saved >= goal;
    var left = Math.round((goal - saved) * 100) / 100;
    el.savingSlot.innerHTML = '<section class="card">' + head +
      '<div class="bd-top"><b>' + fmt(saved) + ' ج.م · ' + Math.min(100, pct) + '%</b><span>' +
      (done ? 'الهدف اتغطى ✓' : 'فاضل ' + fmt(left) + ' ج.م') + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, Math.max(2, pct)) + '%"></i></div>' +
      '<div class="bd-top" style="margin-top:10px"><span>الهدف</span><span>' + fmt(goal) + ' ج.م</span></div>' +
      '<button id="goalEditBtn" class="ghost" type="button">عدّل الهدف</button></section>';
    el.savingSlot.hidden = false;
  }

  function renderRec() {
    if (!el.recList) return;
    var f=localFilterValues('rec');
    var list=(state.recurring||[]).filter(function(r){
      return (!f.kind || f.kind===(r.on===false?'off':'on')) && localFilterMatches(f.q,[catById(r.cat).name,r.note,r.amount,fmt(r.amount)]);
    });
    localFilterResult('rec',list.length+' نتيجة · '+fmt(localFilterSum(list,function(r){return r.amount;}))+' ج.م');
    if (!list.length) {
      el.recList.innerHTML = f.active ? '<p class="empty">مفيش مصروفات متكررة مطابقة.</p>' : '<p class="empty">مفيش حاجة متكررة. ضيف الأقساط والاشتراكات مرة واحدة وهتتسجل لوحدها كل شهر في يومها.</p>';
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
    var limAll = state.limits || {};
    el.catChips.innerHTML = CATS.map(function (c) {
      var L = limAll[c.id];
      var ratio = L > 0 ? catSpent(viewMonth, c.id) / L : 0;
      var cls = 'cat' + (ratio >= 1 ? ' over' : (ratio >= 0.85 ? ' near' : ''));
      return '<button type="button" class="' + cls + '" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === selectedCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
    el.payChips.innerHTML = PAYS.map(function (p) {
      return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' +
        (p === selectedPay ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  function renderTotals() {
    var mk = viewMonth, stat = monthStats(mk);
    var total = stat.total, count = stat.count, byCat = stat.byCat;
    el.monthTotal.textContent = fmt(total);
    el.monthLabel.textContent = monthName(mk);
    if (el.pillMonth) el.pillMonth.textContent = mk === thisMonth() ? 'الشهر ده' : monthName(mk);
    if (el.sumMonthLabel) el.sumMonthLabel.textContent = monthName(mk);
    if (el.sumMonthLabel2) el.sumMonthLabel2.textContent = monthName(mk);
    if (el.sumTotal2) el.sumTotal2.textContent = fmt(total);
    if (el.sumCount2) el.sumCount2.textContent = String(count);
    if (el.msTotal) el.msTotal.textContent = fmt(total);
    if (el.msCount) el.msCount.textContent = String(count);
    if (el.msLeft) {
      var incT = incomeTotal(mk);
      if (incT > 0) {
        var leftT = Math.round((incT - total) * 100) / 100;
        el.msLeft.hidden = false;
        el.msLeft.textContent = (leftT >= 0 ? 'فاضل معاك ' : 'زودت ') + fmt(Math.abs(leftT)) + ' ج.م من دخل ' + fmt(incT);
      } else {
        el.msLeft.hidden = true;
      }
    }
    el.statTotal.textContent = fmt(total) + ' ج.م';
    el.statCount.textContent = String(count);

    var topId = null, topVal = 0;
    for (var k in byCat) if (byCat[k] > topVal) { topVal = byCat[k]; topId = k; }
    el.statTop.textContent = topId ? catById(topId).name : '-';

    var selected=localFilterExpenses('sum',state.expenses);
    var selectedTotal=localFilterSum(selected,function(e){return e.amount;});
    var selectedCats=Object.create(null);
    selected.forEach(function(e){selectedCats[e.cat]=(selectedCats[e.cat]||0)+Math.round(e.amount*100);});
    localFilterResult('sum',selected.length+' نتيجة · '+fmt(selectedTotal)+' ج.م');
    var rows = CATS.map(function (c) {
      var v = (selectedCats[c.id] || 0)/100;
      return { c: c, v: v };
    }).filter(function (r) { return r.v > 0; })
      .sort(function (a, b) { return b.v - a.v; });

    if (!rows.length) {
      el.breakdown.innerHTML = localFilterValues('sum').active ? '<p class="empty">مفيش نتائج مطابقة للفلتر.</p>' : '<p class="empty">مفيش مصروفات في ' + esc(monthName(viewMonth)) + '.</p>';
      return;
    }
    el.breakdown.innerHTML = rows.map(function (r) {
      var pct = selectedTotal > 0 ? Math.round(r.v / selectedTotal * 100) : 0;
      return '<div class="bd"><div class="bd-top"><b>' + r.c.em + ' ' + esc(r.c.name) +
        '</b><span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div></div>';
    }).join('');
  }


  /* Local filters: read only, never persisted. */
  function localFilterText(value) {
    return String(value == null ? '' : value).toLowerCase().trim()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0640]/g,'')
      .replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));})
      .replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));});
  }
  function localFilterMatches(query, values) {
    var q=localFilterText(query), hay=localFilterText(values.join(' '));
    return !q || q.split(/\s+/).every(function(term){return hay.indexOf(term)>=0;});
  }
  function localFilterValues(prefix) {
    var f={};
    ['q','cat','pay','kind','from','to','min','max'].forEach(function(k){
      var node=document.getElementById('lf-'+prefix+'-'+k);
      f[k]=node ? String(node.value || '').trim() : '';
    });
    f.hasDates=Boolean(f.from || f.to);
    f.invalid=Boolean(f.from && f.to && f.from>f.to) ||
      (f.min!=='' && f.max!=='' && Number(f.min)>Number(f.max));
    f.active=Boolean(f.q || f.cat || f.pay || f.kind || f.hasDates || f.min!=='' || f.max!=='');
    return f;
  }
  function localFilterDate(date,f,month,allHistory) {
    if(f.invalid || !date) return false;
    if(f.hasDates) return (!f.from || date>=f.from) && (!f.to || date<=f.to);
    return allHistory || date.slice(0,7)===month;
  }
  function localFilterAmount(amount,f) {
    return !f.invalid && (f.min==='' || amount>=Number(f.min)) && (f.max==='' || amount<=Number(f.max));
  }
  function localFilterExpenses(prefix,items) {
    var f=localFilterValues(prefix);
    return items.filter(function(e){
      return localFilterDate(e.date,f,viewMonth,false) && localFilterAmount(e.amount,f) &&
        (!f.cat || e.cat===f.cat) && (!f.pay || e.pay===f.pay) &&
        localFilterMatches(f.q,[e.note,e.product,catById(e.cat).name,e.pay,e.date,expenseActualDate(e),e.amount,fmt(e.amount)]);
    });
  }
  function localFilterSum(rows,amount) {
    return rows.reduce(function(total,row){return total+Math.round((Number(amount(row))||0)*100);},0)/100;
  }
  function localFilterResult(prefix,text) {
    var node=document.getElementById('lf-'+prefix+'-result');
    if(node) node.textContent=localFilterValues(prefix).invalid ? 'راجع ترتيب التاريخ أو المبلغ من الأقل للأكبر.' : text;
  }
  var lastFilterPrices=null;
  function initializeLocalFilters() {
    function options(prefix,field,rows) {
      var node=document.getElementById('lf-'+prefix+'-'+field);
      if(!node) return;
      rows.forEach(function(row){
        var option=document.createElement('option');option.value=row[0];option.textContent=row[1];node.appendChild(option);
      });
    }
    options('exp','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('sum','cat',CATS.map(function(c){return [c.id,c.name];}));
    options('exp','pay',PAYS.map(function(p){return [p,p];}));
    options('inc','kind',INCOME_KINDS.map(function(k){return [k,k];}));
    function refresh(prefix) {
      if(prefix==='exp') renderList();
      else if(prefix==='inc') renderIncome();
      else if(prefix==='car') renderCarHistory(viewMonth);
      else if(prefix==='prod') renderProducts();
      else if(prefix==='sum') renderTotals();
      else if(prefix==='rec') renderRec();
      else if((prefix==='gold'||prefix==='fx') && lastFilterPrices) renderPrices(lastFilterPrices);
    }
    document.addEventListener('input',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='INPUT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('change',function(ev){
      var panel=ev.target.closest ? ev.target.closest('[data-local-filter]') : null;
      if(panel && ev.target.tagName==='SELECT') refresh(panel.getAttribute('data-local-filter'));
    });
    document.addEventListener('click',function(ev){
      var clear=ev.target.closest ? ev.target.closest('[data-clear-filter]') : null;
      if(!clear) return;
      var prefix=clear.getAttribute('data-clear-filter'), panel=clear.closest('[data-local-filter]');
      if(!panel) return;
      panel.querySelectorAll('input,select').forEach(function(node){node.value='';});
      refresh(prefix);
    });
  }

  function renderList() {
    var items=localFilterExpenses('exp',sorted()), f=localFilterValues('exp');
    localFilterResult('exp',items.length+' نتيجة · '+fmt(localFilterSum(items,function(e){return e.amount;}))+' ج.م');
    el.listCount.textContent = items.length ? items.length + ' مصروف' : '';
    el.empty.hidden = items.length > 0;
    el.empty.textContent = f.active ? 'مفيش مصروفات مطابقة للفلتر.' : viewMonth === thisMonth()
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
      localFilterResult('prod','0 نتيجة');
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

    var f=localFilterValues('prod');
    list=list.filter(function(p){return localFilterMatches(f.q,[p.name,p.spend,fmt(p.spend),p.unitOrder.join(' ')]);});
    localFilterResult('prod',list.length+' نتيجة · '+fmt(localFilterSum(list,function(p){return p.spend;}))+' ج.م');
    if(!list.length && el.prodEmpty){el.prodEmpty.hidden=false;el.prodEmpty.textContent='مفيش منتجات مطابقة للفلتر.';}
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

  function monthStats(mk, throughDate) {
    var out = { total: 0, count: 0, byCat: {} };
    for (var i = 0; i < state.expenses.length; i++) {
      var e = state.expenses[i];
      if (monthOf(e) !== mk || (throughDate && expenseActualDate(e) > throughDate)) continue;
      var cents = Math.round(e.amount * 100);
      out.total += cents; out.count++;
      out.byCat[e.cat] = (out.byCat[e.cat] || 0) + cents;
    }
    out.total /= 100;
    Object.keys(out.byCat).forEach(function(k) { out.byCat[k] /= 100; });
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


  /* ---------- monthly spending insights (local records, integer piastres) ---------- */
  function computeSpendingInsights(expenses, year, today) {
    var byMonth=Object.create(null), allCats=Object.create(null), total=0, count=0;
    var current=today.slice(0,7);
    function ranked(cats) {
      return Object.keys(cats).map(function(id){return {id:id,cents:cats[id]};})
        .sort(function(a,b){return b.cents-a.cents || a.id.localeCompare(b.id);});
    }
    (expenses||[]).forEach(function(e){
      if(!e || !isISO(e.date) || e.date.slice(0,4)!==year) return;
      var mk=monthOf(e), date=expenseActualDate(e), cents=Math.round(Number(e.amount)*100);
      if(mk>current || !isISO(date) || date>today || !isFinite(cents) || cents<=0) return;
      var cat=catById(e.cat).id===e.cat ? e.cat : 'other';
      if(!byMonth[mk]) byMonth[mk]={key:mk,cents:0,count:0,cats:Object.create(null)};
      var rec=byMonth[mk];
      rec.cents+=cents;rec.count++;rec.cats[cat]=(rec.cats[cat]||0)+cents;
      allCats[cat]=(allCats[cat]||0)+cents;total+=cents;count++;
    });
    var months=Object.keys(byMonth).sort().map(function(key){
      var m=byMonth[key], partial=key===current, days=partial?Number(today.slice(8,10)):daysInMonth(key);
      var top=ranked(m.cats)[0];
      return {key:key,total:m.cents/100,count:m.count,days:days,partial:partial,
        daily:days>0?Math.round(m.cents/days)/100:0,
        top:top?{id:top.id,amount:top.cents/100,share:Math.round(top.cents/m.cents*100)}:null};
    });
    var ended=months.filter(function(m){return !m.partial;});
    var endedCents=ended.reduce(function(sum,m){return sum+Math.round(m.total*100);},0);
    var rankedCats=ranked(allCats).map(function(c){return {id:c.id,amount:c.cents/100,
      share:total?Math.round(c.cents/total*100):0};});
    return {months:months, recordedMonths:months.length, endedMonths:ended.length, count:count,
      total:total/100, average:ended.length?Math.round(endedCents/ended.length)/100:null,
      averageAll:months.length?Math.round(total/months.length)/100:null,
      topCategories:rankedCats, highest:months.slice().sort(function(a,b){return b.total-a.total || a.key.localeCompare(b.key);})[0]||null};
  }

  function renderSpendingInsights() {
    var panel=document.getElementById('spendingInsights'), pick=document.getElementById('insightsYear'),
        body=document.getElementById('insightsBody');
    if(!panel || !pick || !body) return;
    var today=todayISO(), years=Object.create(null);
    years[today.slice(0,4)]=true;years[viewMonth.slice(0,4)]=true;
    state.expenses.forEach(function(e){if(isISO(e.date)) years[e.date.slice(0,4)]=true;});
    var keys=Object.keys(years).sort().reverse(), before=pick.value;
    if(pick.getAttribute('data-years')!==keys.join(',')){
      pick.innerHTML=keys.map(function(y){return '<option value="'+esc(y)+'">'+esc(y)+'</option>';}).join('');
      pick.setAttribute('data-years',keys.join(','));
      pick.value=keys.indexOf(before)>=0?before:viewMonth.slice(0,4);
    }
    var year=keys.indexOf(pick.value)>=0?pick.value:viewMonth.slice(0,4);
    var d=computeSpendingInsights(state.expenses,year,today);
    var money=function(n){return fmt(n)+' ج.م';};
    if(!d.months.length){
      body.innerHTML='<p class="empty">مفيش مصروفات مسجلة في سنة '+esc(year)+' لحد النهارده.</p>';
      return;
    }
    var top=d.topCategories[0], topCat=top?catById(top.id):null;
    var avg=d.average===null ? '—' : money(d.average);
    var avgHint=d.endedMonths?('على '+d.endedMonths+' شهر انتهوا وفيهم تسجيلات'):'لسه مفيش شهر انتهى وفيه تسجيلات';
    var topMarkup=topCat?esc(topCat.em+' '+topCat.name):'—';
    var html='<div class="si-kpis">'+
      '<article class="si-kpi"><span>متوسط الشهر</span><b>'+avg+'</b><small>'+avgHint+'</small></article>'+
      '<article class="si-kpi"><span>إجمالي الصرف المسجل</span><b>'+money(d.total)+'</b><small>'+d.recordedMonths+' شهر · '+d.count+' مصروف</small></article>'+
      '<article class="si-kpi si-top"><span>أكبر تصنيف في السنة المختارة</span><b>'+topMarkup+'</b><small>'+
        (top?money(top.amount)+' · '+top.share+'% من الإجمالي':'')+'</small></article></div>';
    html+='<p class="hint si-average">متوسط كل الشهور اللي فيها تسجيلات (شامل الشهر الحالي لحد اليوم): <b>'+money(d.averageAll)+'</b>.</p>';
    if(d.highest) html+='<p class="hint si-average">أعلى شهر مسجل: <b>'+esc(monthName(d.highest.key))+' · '+money(d.highest.total)+'</b>'+(d.highest.partial?' (لحد اليوم)':'')+'.</p>';
    html+='<h3 class="si-subtitle">مقارنة الشهور</h3><div class="si-months">';
    var peak=d.highest?d.highest.total:0;
    d.months.slice().reverse().forEach(function(m){
      var cat=m.top?catById(m.top.id):null, width=peak>0?Math.round(m.total/peak*100):0;
      html+='<article class="si-month'+(m.key===viewMonth?' si-selected':'')+'">'+
        '<div class="si-month-head"><b>'+esc(monthName(m.key))+(m.partial?' <small>لحد اليوم</small>':'')+
        '</b><strong>'+money(m.total)+'</strong></div>'+
        '<div class="si-track" aria-hidden="true"><i style="width:'+width+'%"></i></div>'+
        '<div class="si-month-info"><span>متوسط اليوم <b>'+money(m.daily)+'</b></span>'+
        '<span>أكبر تصنيف <b>'+(cat?esc(cat.em+' '+cat.name):'—')+'</b>'+
        (m.top?' · '+money(m.top.amount)+' ('+m.top.share+'%)':'')+'</span></div>'+
        '<small class="muted">'+m.count+' مصروف · '+m.days+' يوم في حساب المتوسط</small></article>';
    });
    html+='</div><h3 class="si-subtitle">أكبر 3 تصنيفات في السنة المختارة</h3><div class="si-cats">';
    d.topCategories.slice(0,3).forEach(function(c){
      var cat=catById(c.id);
      html+='<div class="si-cat"><span>'+esc(cat.em+' '+cat.name)+'</span><b>'+money(c.amount)+' · '+c.share+'%</b></div>';
    });
    html+='</div><details class="bp-details si-method"><summary>بيتحسب إزاي؟</summary><p class="hint">الحساب حسب الشهر اللي خصصته للمصروف في التطبيق. بنستبعد المصروفات اللي تاريخها الفعلي بعد النهارده، والشهور اللي مفيهاش تسجيلات مش بتتحسب كصفر. متوسط الشهور المنتهية مش شامل الشهر الحالي، ومتوسط اليوم على عدد أيام الشهر أو الأيام المنقضية إذا لسه شغال. كل تصنيفات المصروفات المسجلة داخلة في الحساب، بما فيها الأقساط والادخار، والنتيجة مستقلة عن فلاتر باقي الملخص.</p></details>';
    body.innerHTML=html;
  }

  function renderReport() {
    if (!el.reportBox) return;
    var mk = viewMonth;
    var now = monthStats(mk);
    var name = monthName(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - now.total) * 100) / 100;
    var prevKey = shiftMonth(mk, -1);
    var prev = monthStats(prevKey);
    var cards = [];

    /* 1) رأس: الشهر + الأرقام اللي بيبص عليها الأول */
    var h = '<section class="card sum-hdr">' +
      '<div class="sum-month">' + esc(name) + '</div>' +
      '<div class="sum-nums">' +
        '<div class="sum-cell"><span>صرفت</span><b>' + fmt(now.total) + '</b><i>ج.م</i></div>' +
        '<div class="sum-cell"><span>دخلك</span><b>' + (inc > 0 ? fmt(inc) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
        '<div class="sum-cell' + (inc > 0 ? (left < 0 ? ' neg' : ' pos') : '') + '"><span>الباقي معاك</span><b>' + (inc > 0 ? fmt(left) : '—') + '</b>' + (inc > 0 ? '<i>ج.م</i>' : '') + '</div>' +
      '</div>';
    if (prev.total > 0) {
      h += '<div class="sum-cmp">مقارنة بـ ' + esc(monthName(prevKey)) + ': ' +
        (now.total >= prev.total ? 'أكتر بـ ' + fmt(Math.round((now.total - prev.total) * 100) / 100)
                                 : 'أقل بـ ' + fmt(Math.round((prev.total - now.total) * 100) / 100)) + ' ج.م</div>';
    }
    h += '</section>';
    cards.push(h);

    /* 2) التصنيفات: من الأكبر للأصغر، مبلغ ونسبة وبار */
    var rows = Object.keys(now.byCat).map(function (id) { return { id: id, v: now.byCat[id] }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, y) { return y.v - x.v; });
    var catCard = '<section class="card"><div class="card-head"><h2>التصنيفات</h2>' +
      '<span class="muted">' + rows.length + ' تصنيف</span></div>';
    if (!rows.length) {
      catCard += '<p class="empty">مفيش مصروفات في ' + esc(name) + '.</p>';
    } else {
      catCard += '<div class="bd-list">' + rows.map(function (r) {
        var c = catById(r.id);
        var pct = now.total > 0 ? Math.round(r.v / now.total * 100) : 0;
        return '<div class="bd-row">' +
          '<div class="bd-top"><b>' + c.em + ' ' + esc(c.short || c.name) + '</b>' +
          '<span>' + fmt(r.v) + ' ج.م · ' + pct + '%</span></div>' +
          '<div class="bar"><i style="width:' + Math.max(2, pct) + '%"></i></div>' +
          '</div>';
      }).join('') + '</div>';
    }
    catCard += '</section>';
    cards.push(catCard);

    /* 3) العربية */
    var carSpend = carSpendInMonth(mk);
    var lf = latestFillSummary();
    if (carSpend.count > 0 || lf.completed) {
      var carCard = '<section class="card"><div class="card-head"><h2>العربية</h2>' +
        '<span class="muted">' + fmt(carSpend.total) + ' ج.م</span></div>';
      if (lf.completed) {
        var cons = Math.round(lf.completed.row.d.litres / lf.completed.dist.km * 100 * 10) / 10;
        carCard += '<div class="kv"><span>آخر تفويلة</span><b>' + esc(labelDate(lf.completed.row.exp.date)) + '</b></div>' +
          '<div class="kv"><span>الاستهلاك</span><b>' + cons + ' لتر/100كم</b></div>' +
          '<div class="kv"><span>تكلفة الكيلو</span><b>' + fmt(fillCpk(lf.completed.row.exp, lf.completed.dist)) + ' ج.م</b></div>';
      } else {
        carCard += '<p class="rp-line muted">لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.</p>';
      }
      carCard += '</section>';
      cards.push(carCard);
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

  function renderAll() { renderTotals(); renderBudgetPlan(); renderList(); renderMonths(); renderDateHint(); renderProducts(); renderProductSuggestions(); renderReport(); renderSpendingInsights(); renderRec(); renderSaving(); renderLimits(); renderIncome(); renderCar(); monthEndPrompt(); }

  function meDismissed() {
    try { return localStorage.getItem('masrofy_me_dismiss') || ''; } catch (e) { return ''; }
  }

  function monthEndPrompt() {
    var box = document.getElementById('monthEndPrompt');
    if (!box) return;
    var mk = shiftMonth(thisMonth(), -1);
    var n = 0;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].date.slice(0, 7) === mk) n++;
    if (!n || meDismissed() === mk) { box.hidden = true; return; }
    box.innerHTML = '<div class="mep-body"><b>شهر ' + esc(monthName(mk)) + ' خلص</b>' +
      '<span class="muted">' + n + ' مصروف مسجلين · تحب تصدّر تقريره؟</span></div>' +
      '<div class="mep-actions">' +
      '<button type="button" class="primary mep-go" data-mep="' + esc(mk) + '">صدّر تقرير ' + esc(monthName(mk)) + '</button>' +
      '<button type="button" class="ghost mep-no" data-mepno="' + esc(mk) + '">مش دلوقتي</button>' +
      '</div>';
    box.hidden = false;
  }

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
    catTouched = false;
    if (suggestTimer) clearTimeout(suggestTimer);
    hideCatSuggest();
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
          var prev=state.expenses[i];
          if (prev.date !== date) prev.sourceDate=date;
          else if (expenseActualDate(prev)!==prev.date) prev.sourceDate=expenseActualDate(prev);
          if (prev.cat === 'benzine' && selectedCat !== 'benzine') {
            var linkedFill=fillDetail(prev);
            if(linkedFill) carOf().fills=carOf().fills.filter(function(f){return f.id!==linkedFill.id;});
            prev.carId='';
          }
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
      var edited = state.expenses.filter(function (x) { return x.id === editingId; })[0];
      if (edited && edited.carId) {
        var cid2 = edited.carId;
        carOf().services.forEach(function (x) { if (x.id === cid2) { x.cost = edited.amount; x.date = expenseActualDate(edited); } });
      }
      persist();
      resetForm(false);
      var moved = monthOf(state.expenses.filter(function (x) { return x.id === editingId; })[0] || { date: date });
      viewMonth = moved;
      renderAll();
      toast('تم تعديل المصروف ✓');
      return;
    }

    if (selectedCat === 'service' && preventDuplicateManualService(date, amount, el.note.value.trim().slice(0,200), selectedPay)) return;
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
    var lim = (state.limits || {})[selectedCat];
    var spentNow = catSpent(savedMonth, selectedCat);
    if (lim > 0) {
      var cc = catById(selectedCat);
      var left = Math.round((lim - spentNow) * 100) / 100;
      if (spentNow > lim) {
        toast('⚠️ عدّيت حد ' + (cc.short || cc.name) + ' بـ ' + fmt(Math.abs(left)) + ' ج.م · الحد ' + fmt(lim), true);
        return;
      }
      if (spentNow >= lim * 0.85) {
        toast('⚠️ قربت من حد ' + (cc.short || cc.name) + ' · فاضل ' + fmt(left) + ' ج.م من ' + fmt(lim), true);
        return;
      }
    }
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
    var gone = null;
    for (var gi = 0; gi < state.expenses.length; gi++) if (state.expenses[gi].id === id) gone = state.expenses[gi];
    if (!recoveryRemove(function () {
      if (gone && (gone.carId || gone.cat === 'benzine')) {
        var cid = gone.carId || gone.id;
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== cid && x.id !== gone.id; });
        carOf().services = carOf().services.filter(function (x) { return x.id !== cid; });
      }
      state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    })) return;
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
    var payload = { app: 'masrofy', version: 2, exportedAt: new Date().toISOString(), expenses: sorted(), recurring: state.recurring || [], goal: state.goal || null, limits: state.limits || {}, incomes: state.incomes || [], car: carOf(), carSeeded: !!state.carSeeded };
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
      // Same ID belongs to an existing record; preserve the user's current edit.
      if (ids[n.id]) return;
      var k = contentKey(n);
      if (seen[k]) return;
      seen[k] = true;
      ids[n.id] = true;
      state.expenses.push(n);
      added++;
    });
    return added;
  }

  // استرجاع النسخة الكاملة يضيف السجلات الغير موجودة بالمعرّف، ولا يكتب فوق بيانات الجهاز.
  function mergeFullBackup(data) {
    if (!data || data.app !== 'masrofy' || data.version !== 2 || !Array.isArray(data.expenses) ||
        !Array.isArray(data.incomes) || !Array.isArray(data.recurring) || !data.car ||
        !Array.isArray(data.car.fills) || !Array.isArray(data.car.services) || !Array.isArray(data.car.readings)) {
      throw new Error('invalid full backup');
    }
    // طبع وتحقق من جميع السجلات قبل أي تعديل.
    var Expenses = data.expenses.map(normalize).filter(Boolean);
    var Incomes = data.incomes.map(normalizeIncome).filter(Boolean);
    var Recurring = data.recurring.map(normalizeRec).filter(Boolean);
    var Car = normalizeCar(data.car);
    var Goal = normalizeGoal(data.goal), Limits = normalizeLimits(data.limits);
    var added = 0;
    function mergeIds(to, from) {
      var ids = Object.create(null);
      to.forEach(function (x) { if (x.id) ids[x.id] = true; });
      from.forEach(function (x) { if (x.id && !ids[x.id]) { to.push(x); ids[x.id] = true; added++; } });
    }
    if (!state.incomes) state.incomes = [];
    if (!state.recurring) state.recurring = [];
    if (!state.limits) state.limits = {};
    mergeIds(state.expenses, Expenses);
    mergeIds(state.incomes, Incomes);
    mergeIds(state.recurring, Recurring);
    var car = carOf();
    mergeIds(car.fills, Car.fills); mergeIds(car.services, Car.services); mergeIds(car.readings, Car.readings);
    if (!state.goal && Goal) { state.goal = Goal; added++; }
    Object.keys(Limits).forEach(function (key) {
      if (!(state.limits[key] > 0)) { state.limits[key] = Limits[key]; added++; }
    });
    if (!(car.fuelRate > 0) && Car.fuelRate > 0) { car.fuelRate = Car.fuelRate; added++; }
    if (data.carSeeded) state.carSeeded = true;
    return added;
  }

  function importStatus(msg, isErr) {
    var status = document.getElementById('importStatus');
    if (status) { status.textContent = msg; status.setAttribute('data-error', isErr ? 'true' : 'false'); }
    toast(msg, isErr);
  }
  function applyImportedText(text) {
    var added = 0, full = false, before = JSON.stringify(state), saved = false;
    try {
        var trimmed = text.replace(/^\uFEFF/, '').trim();
        if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
          var data = JSON.parse(trimmed);
          if (data && data.app === 'masrofy' && data.version === 2) {
            if (!window.confirm('استرجاع النسخة الكاملة محليًا؟ هنضيف السجلات الناقصة بدون تغيير السجلات الموجودة.')) { importStatus('تم إلغاء الاستيراد'); return; }
            full = true; added = mergeFullBackup(data);
          } else {
            var arr = Array.isArray(data) ? data : (data && Array.isArray(data.expenses) ? data.expenses : []);
            added = mergeExpenses(arr);
          }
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

        if (!persist()) { state = JSON.parse(before); importStatus('تعذر الحفظ على جهازك. بياناتك القديمة لم تتغير.', true); return; }
        saved = true;
        renderAll();
        importStatus(added ? 'تم استيراد ' + added + (full ? ' بند ✓' : ' مصروف ✓') : 'مفيش حاجة جديدة في الملف — السجلات ممكن تكون موجودة بالفعل.', !added);
    } catch (err) {
      if (!saved) state = JSON.parse(before);
      importStatus(saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'الملف مش مقروء. بياناتك القديمة لم تتغير.', true);
    }
  }

  function onImportFile(file) {
    if (!file) { importStatus('لم يتم اختيار ملف', true); return; }
    importStatus('جاري قراءة الملف…');
    function done(text) {
      el.importFile.value = '';
      applyImportedText(String(text || ''));
    }
    function fail() { el.importFile.value = ''; importStatus('مش قادر أقرا الملف. جرّب تحفظه في Downloads أولاً.', true); }
    function readFallback() {
      try {
        var reader = new FileReader();
        reader.onload = function () { done(reader.result); };
        reader.onerror = fail;
        reader.onabort = fail;
        reader.readAsText(file, 'utf-8');
      } catch (e) { fail(); }
    }
    if (typeof file.text === 'function') {
      try { file.text().then(done, readFallback); } catch (e) { readFallback(); }
    } else readFallback();
  }

  // Private import links: payload stays in the URL fragment, never sent to the site server.
  // The user sees the count, month and total and must confirm before any local write.
  var linkImportBusy = false;
  function parseLinkPayload(data) {
    if (!data || data.v !== 1 || !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.m) ||
        !Array.isArray(data.r) || !data.r.length || data.r.length > 1000) throw Error('invalid link');
    return data.r.map(function(r) {
      if (!Array.isArray(r) || r.length !== 4 || !Number.isInteger(r[0]) || r[0] < 1 || r[0] > daysInMonth(data.m) ||
          !CATS.some(function(c) { return c.id === r[1]; }) || typeof r[2] !== 'number' || !isFinite(r[2]) ||
          r[2] <= 0 || r[2] > 1e9 || typeof r[3] !== 'string' || r[3].length > 200) throw Error('invalid row');
      return { date: data.m + '-' + pad(r[0]), cat: r[1], amount: Math.round(r[2] * 100) / 100, note: r[3], pay: PAYS[0] };
    });
  }
  function clearImportHash() {
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  }
  async function readImportLink() {
    var hash = location.hash || '';
    if (linkImportBusy || hash.indexOf('#import-v1=') !== 0) return;
    linkImportBusy = true;
    var before = null, saved = false;
    try {
      var encoded = hash.slice(11);
      if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > 40000) throw Error('invalid link');
      var binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
      var bytes = Uint8Array.from(binary, function(c) { return c.charCodeAt(0); });
      if (typeof DecompressionStream !== 'function') throw Error('unsupported browser');
      var reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
      var decoder = new TextDecoder(), contents = '', size = 0;
      for (;;) {
        var part = await reader.read();
        if (part.done) break;
        size += part.value.byteLength;
        if (size > 500000) { await reader.cancel(); throw Error('oversize link'); }
        contents += decoder.decode(part.value, { stream: true });
      }
      contents += decoder.decode();
      var data = JSON.parse(contents), list = parseLinkPayload(data);
      var total = list.reduce(function(sum, row) { return sum + row.amount; }, 0);
      if (!window.confirm('استيراد ' + list.length + ' مصروف إلى ' + monthName(data.m) + ' بإجمالي ' + fmt(total) + ' جنيه؟\nالبيانات هتتحفظ محلياً بدون حذف الموجود.')) {
        clearImportHash(); importStatus('تم إلغاء الاستيراد'); return;
      }
      before = JSON.stringify(state);
      var added = mergeExpenses(list);
      if (!persist()) {
        state = JSON.parse(before); clearImportHash(); importStatus('تعذر الحفظ على جهازك. افتح الرابط مرة أخرى.', true); return;
      }
      saved = true;
      clearImportHash();
      viewMonth = data.m;
      showTab('expenses');
      renderAll();
      var msg = added ? 'تم استيراد ' + added + ' مصروف ✓' : 'المصروفات موجودة بالفعل ✓';
      importStatus(msg);
      window.alert(msg);
    } catch (err) {
      if (before && !saved) state = JSON.parse(before);
      clearImportHash();
      var msg = saved ? 'تم الحفظ، حدّث الصفحة لعرض البيانات.' : 'تعذر قراءة رابط الاستيراد. جرّب Chrome حديث أو ملف JSON.';
      importStatus(msg, !saved);
      window.alert(msg);
    } finally { linkImportBusy = false; }
  }

  /* ---------- events ---------- */

  document.addEventListener('click', function (ev) {
    var go = ev.target.closest ? ev.target.closest('[data-mep]') : null;
    if (go) {
      var mk = go.getAttribute('data-mep');
      try { localStorage.setItem('masrofy_me_dismiss', mk); } catch (e) {}
      viewMonth = mk;
      renderAll();
      exportPdf();
      monthEndPrompt();
      return;
    }
    var no = ev.target.closest ? ev.target.closest('[data-mepno]') : null;
    if (no) {
      try { localStorage.setItem('masrofy_me_dismiss', no.getAttribute('data-mepno')); } catch (e) {}
      monthEndPrompt();
      return;
    }
    var s = ev.target.closest ? ev.target.closest('[data-suggestcat]') : null;
    if (!s) return;
    selectedCat = s.getAttribute('data-suggestcat');
    catTouched = true;
    hideCatSuggest();
    renderChips();
  });

  el.catChips.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cat]');
    if (!b) return;
    selectedCat = b.getAttribute('data-cat');
    catTouched = true;
    hideCatSuggest();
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
    lastFilterPrices=p;
    var g=p.gold, goldFilter=localFilterValues('gold');
    var rows=[
      ['عيار 24',g.g24,'ج.م / جرام','24k'],['عيار 21',g.g21,'ج.م / جرام','21k'],
      ['عيار 18',g.g18,'ج.م / جرام','18k'],['الجنيه الذهب',g.pound,'ج.م','pound'],
      ['الأونصة عالمي',g.ounce_usd,'$','ounce']
    ].filter(function(row){return row[1]&&localFilterMatches(goldFilter.q,[row[0],row[3]]);});
    localFilterResult('gold',rows.length+' نتيجة');
    el.goldRows.innerHTML=rows.map(function(row){return priceRow(row[0],fmt(row[1]),row[2]);}).join('');

    var fx = p.fx || {};
    var usd = fxDelta(p);
    var fxFilter = localFilterValues('fx');
    var currencyKeys=Object.keys(FX_NAMES).filter(function(k){return fx[k] && localFilterMatches(fxFilter.q,[FX_NAMES[k],k]);});
    localFilterResult('fx',currencyKeys.length+' نتيجة');
    el.fxRows.innerHTML = currencyKeys.map(function (k) {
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
    lastFilterPrices=null;localFilterResult('gold','');localFilterResult('fx','');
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

  var TABS = ['expenses', 'income', 'car', 'maps', 'gold', 'fx', 'products', 'summary'];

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

  // Quick actions keep the frequent tasks one tap away.
  document.addEventListener('click', function(ev) {
    var b = ev.target.closest ? ev.target.closest('[data-quick-view]') : null;
    if (!b) return;
    showTab(b.getAttribute('data-quick-view'));
    var target = document.getElementById(b.getAttribute('data-quick-target') || '');
    if (!target) return;
    requestAnimationFrame(function() {
      var less = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (target.scrollIntoView) target.scrollIntoView({behavior: less ? 'auto' : 'smooth', block:'start'});
    });
  });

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
      if (!recoveryRemove(function () {
        state.recurring = (state.recurring || []).filter(function (r) { return r.id !== id; });
      })) return;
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

  /* ---------- حدود التصنيفات ---------- */

  var limitCat = 'food';

  function renderLimitCats() {
    if (!el.limitCats) return;
    el.limitCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat" data-limcatpick="' + c.id + '" aria-pressed="' +
        (c.id === limitCat ? 'true' : 'false') + '" aria-label="' + esc(c.name) + '">' +
        '<span class="em">' + c.em + '</span>' + esc(c.short || c.name) + '</button>';
    }).join('');
  }

  function openLimitSheet(catId) {
    if (!el.limitSheet) return;
    var lim = state.limits || {};
    limitCat = (catId && catById(catId).id === catId) ? catId : (Object.keys(lim)[0] || 'food');
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
    el.limitSheet.hidden = false;
    setTimeout(function () { el.limitAmount.focus(); }, 60);
  }

  function closeLimitSheet() { if (el.limitSheet) el.limitSheet.hidden = true; }

  if (el.limitsSlot) el.limitsSlot.addEventListener('click', function (ev) {
    var add = ev.target.closest ? ev.target.closest('#limitAddBtn') : null;
    if (add) { openLimitSheet(''); return; }
    var row = ev.target.closest ? ev.target.closest('[data-limcat]') : null;
    if (row) openLimitSheet(row.getAttribute('data-limcat'));
  });
  if (el.limitCancel) el.limitCancel.addEventListener('click', closeLimitSheet);
  if (el.limitCats) el.limitCats.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-limcatpick]') : null;
    if (!b) return;
    limitCat = b.getAttribute('data-limcatpick');
    var lim = state.limits || {};
    el.limitAmount.value = lim[limitCat] ? String(lim[limitCat]) : '';
    if (el.limitClear) el.limitClear.hidden = !lim[limitCat];
    renderLimitCats();
  });
  if (el.limitSave) el.limitSave.addEventListener('click', function () {
    var amount = parseAmount(el.limitAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.limitAmount.focus(); return; }
    state.limits = state.limits || {};
    state.limits[limitCat] = Math.round(amount * 100) / 100;
    persist();
    closeLimitSheet();
    renderAll();
    var c = catById(limitCat);
    toast('اتحفظ حد ' + (c.short || c.name) + ' ✓');
  });
  if (el.limitClear) el.limitClear.addEventListener('click', function () {
    if (state.limits) delete state.limits[limitCat];
    persist();
    closeLimitSheet();
    renderAll();
    toast('اتمسح الحد');
  });

  /* ---------- كمّل تفويلة ---------- */

  var editingFillId = '';

  function openFillSheet(expId) {
    if (!el.fillSheet) return;
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === expId) exp = state.expenses[i];
    if (!exp) return;
    editingFillId = expId;
    var d = fillDetail(exp);
    el.fillTotal.value = String(exp.amount);
    el.fillPpl.value = String(d && d.ppl > 0 ? d.ppl : lastFuelPrice());
    el.fillLitres.value = d && d.litres > 0 ? String(Math.round(d.litres * 100) / 100) : '';
    if (d && !d.litresEstimated) el.fillLitres.dataset.touched='1';
    else delete el.fillLitres.dataset.touched;
    if (el.fillOdo) el.fillOdo.value = d && d.odo > 0 ? String(d.odo) : '';
    el.fillSheet.hidden = false;
    setTimeout(function () { el.fillTotal.focus(); }, 60);
  }

  function closeFillSheet() { if (el.fillSheet) el.fillSheet.hidden = true; }

  function fillCalcLitres() {
    var t = parseAmount(el.fillTotal.value);
    var p = parseAmount(el.fillPpl.value);
    if (t > 0 && p > 0 && el.fillLitres && !el.fillLitres.dataset.touched) {
      el.fillLitres.value = String(Math.round(t / p * 100) / 100);
    }
  }
  if (el.fillTotal) el.fillTotal.addEventListener('input', fillCalcLitres);
  if (el.fillPpl) el.fillPpl.addEventListener('input', fillCalcLitres);
  if (el.fillLitres) el.fillLitres.addEventListener('input', function () { el.fillLitres.dataset.touched = '1'; });
  if (el.fillCancel) el.fillCancel.addEventListener('click', closeFillSheet);
  if (el.fillSave) el.fillSave.addEventListener('click', function () {
    var exp = null;
    for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === editingFillId) exp = state.expenses[i];
    if (!exp) { closeFillSheet(); return; }
    var total = parseAmount(el.fillTotal.value);
    var ppl = parseAmount(el.fillPpl.value);
    var litresTyped = parseAmount(el.fillLitres.value);
    var litres = (el.fillLitres.dataset.touched && litresTyped > 0) ? litresTyped : (ppl > 0 ? total / ppl : 0);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.fillOdo ? el.fillOdo.value : '');
    if (!total || total <= 0) { toast('اكتب المدفوع', true); el.fillTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.fillPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب اللترات', true); el.fillLitres.focus(); return; }
    // قراءة العداد اختيارية؛ التقدير لن يتحول إلى قراءة فعلية.
    exp.amount = Math.round(total * 100) / 100;
    var det = fillDetail(exp);
    if (!det) { det = { id: exp.id }; carOf().fills.push(det); }
    exp.carId = det.id;
    det.expenseId = exp.id;
    det.date = expenseActualDate(exp);
    det.autoFromExpense = false;
    det.litresEstimated = !el.fillLitres.dataset.touched;
    det.litres = litres;
    det.ppl = Math.round(ppl * 100) / 100;
    det.total = Math.round(total * 100) / 100;
    det.odo = odo > 0 ? Math.round(odo) : 0;
    var rate = det.estimateRate >= 1 && det.estimateRate <= 50 ? det.estimateRate : fuelRateBasis().rate;
    det.estimateRate = rate;
    det.estimatedKm = fuelEstimate(total, ppl, rate, litres).km;
    persist();
    closeFillSheet();
    renderAll();
    toast('اتكملت التفويلة ✓');
  });

  /* ---------- الدخل ---------- */

  var incKind = INCOME_KINDS[0];

  function renderIncChips() {
    if (!el.incChips) return;
    el.incChips.innerHTML = INCOME_KINDS.map(function (k) {
      return '<button type="button" class="chip" data-inckind="' + esc(k) + '" aria-pressed="' +
        (k === incKind ? 'true' : 'false') + '">' + esc(k) + '</button>';
    }).join('');
  }

  if (el.incChips) el.incChips.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-inckind]') : null;
    if (!b) return;
    incKind = b.getAttribute('data-inckind');
    renderIncChips();
  });

  if (el.incSave) el.incSave.addEventListener('click', function () {
    var amount = parseAmount(el.incAmount.value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); el.incAmount.focus(); return; }
    var date = isISO(el.incDate.value) ? el.incDate.value : todayISO();
    state.incomes = state.incomes || [];
    state.incomes.push(normalizeIncome({
      id: uid(), amount: amount, label: incKind,
      note: el.incNote.value, date: date, created: Date.now()
    }));
    persist();
    el.incAmount.value = '';
    el.incNote.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجل دخل ' + fmt(amount) + ' ج.م ✓');
  });

  if (el.incList) el.incList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-incdel]') : null;
    if (!del) return;
    var id = del.getAttribute('data-incdel');
    if (!recoveryRemove(function () {
      state.incomes = (state.incomes || []).filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذف الدخل');
  });

  if (el.prevMonth4) el.prevMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth4) el.nextMonth4.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- تصدير PDF ---------- */

  function pdfHeader(ctx, W, PAD, title, sub) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 44px system-ui, Tahoma, Arial';
    ctx.fillText(title, W - PAD, PAD);
    ctx.fillStyle = '#647673';
    ctx.font = '400 28px system-ui, Tahoma, Arial';
    ctx.fillText(sub, W - PAD, PAD + 58);
  }

  function reportPages(mk) {
    var W = 1240, H = 1754, PAD = 70;
    var pages = [], ctx, y;
    function newPage() {
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      pages.push(cv);
      y = PAD + 20;
    }
    function need(h) { if (y + h > H - PAD) newPage(); }
    function line(str, size, weight, color, gap) {
      need(size + 16);
      ctx.font = (weight || '400') + ' ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = color || '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(str, W - PAD, y);
      y += size + (gap === undefined ? 12 : gap);
    }
    function pair(left, right, size, color, gap) {
      need(size + 18);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = color || '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + (gap === undefined ? 12 : gap);
    }
    function rule() { need(26); ctx.fillStyle = '#e3eae9'; ctx.fillRect(PAD, y, W - 2 * PAD, 2); y += 22; }
    function barRow(left, right, pct, size) {
      need(size + 34);
      ctx.font = '600 ' + size + 'px system-ui, Tahoma, Arial';
      ctx.fillStyle = '#0f1f1d';
      ctx.textAlign = 'right';
      ctx.fillText(left, W - PAD, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f766e';
      ctx.fillText(right, PAD, y);
      ctx.textAlign = 'right';
      y += size + 8;
      var bw = W - 2 * PAD;
      ctx.fillStyle = '#e9efee';
      ctx.fillRect(PAD, y, bw, 8);
      var w2 = Math.max(6, Math.round(bw * Math.min(100, Math.max(0, pct)) / 100));
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(W - PAD - w2, y, w2, 8);
      y += 8 + 14;
    }

    newPage();
    pdfHeader(ctx, W, PAD, 'A.S tools', 'تقرير ' + monthName(mk));
    y += 40;
    rule();

    var stats = monthStats(mk);
    var inc = incomeTotal(mk);
    var left = Math.round((inc - stats.total) * 100) / 100;

    line(monthName(mk), 40, '700', '#0f1f1d', 6);
    pair('صرفت', fmt(stats.total) + ' ج.م', 32, '#0f1f1d', 8);
    if (inc > 0) {
      pair('دخلك', fmt(inc) + ' ج.م', 28, '#0f766e', 8);
      pair('الباقي معاك', fmt(left) + ' ج.م', 28, left < 0 ? '#c0392b' : '#0f766e', 8);
    }
    var prevK = shiftMonth(mk, -1);
    var prevS = monthStats(prevK);
    if (prevS.total > 0) {
      line('مقارنة بـ ' + monthName(prevK) + ': ' +
        (stats.total >= prevS.total ? 'أكتر بـ ' + fmt(Math.round((stats.total - prevS.total) * 100) / 100)
                                    : 'أقل بـ ' + fmt(Math.round((prevS.total - stats.total) * 100) / 100)) + ' ج.م',
        22, '400', '#647673', 10);
    }
    rule();

    line('التصنيفات', 32, '700', '#0f1f1d', 12);
    var rows = CATS.map(function (c) { return { c: c, v: stats.byCat[c.id] || 0 }; })
      .filter(function (r) { return r.v > 0; })
      .sort(function (x, z) { return z.v - x.v; });
    if (!rows.length) {
      line('مفيش مصروفات في ' + monthName(mk) + '.', 24, '400', '#647673', 10);
    }
    rows.forEach(function (r) {
      var pct = stats.total > 0 ? Math.round(r.v / stats.total * 100) : 0;
      barRow(r.c.em + ' ' + r.c.name, fmt(r.v) + ' ج.م · ' + pct + '%', pct, 26);
    });
    rule();

    var spend = carSpendInMonth(mk);
    var lf2 = latestFillSummary();
    if (spend.count > 0 || lf2.completed) {
      line('العربية', 32, '700', '#0f1f1d', 12);
      pair('مصروف العربية الشهر ده', fmt(spend.total) + ' ج.م', 26);
      if (lf2.completed) {
        var cons2 = Math.round(lf2.completed.row.d.litres / lf2.completed.dist.km * 100 * 10) / 10;
        pair('آخر تفويلة · ' + labelDate(lf2.completed.row.exp.date), cons2 + ' لتر/100كم', 26);
        pair('تكلفة كيلو آخر تفويلة', fmt(fillCpk(lf2.completed.row.exp, lf2.completed.dist)) + ' ج.م/كم', 26);
      } else {
        line('لسه مفيش تفويلة اتقفلت بقراءة اللي بعدها.', 24, '400', '#647673', 10);
      }
      rule();
    }

    var goal2 = goalAmount();
    if (goal2 > 0) {
      var saved2 = savedIn(mk);
      var pctG = Math.min(100, Math.round(saved2 / goal2 * 100));
      line('الادخار', 32, '700', '#0f1f1d', 12);
      barRow('وفّرت ' + fmt(saved2) + ' ج.م من ' + fmt(goal2) + ' ج.م', pctG + '%', pctG, 26);
      rule();
    }

    var lim2 = state.limits || {};
    var limRows2 = Object.keys(lim2).filter(function (k) { return lim2[k] > 0 && catById(k).id === k; })
      .map(function (k) { var s = catSpent(mk, k); return { id: k, s: s, l: lim2[k], r: s / lim2[k] }; })
      .filter(function (x) { return x.r >= 0.85; })
      .sort(function (x, y) { return y.r - x.r; });
    if (limRows2.length) {
      line('الحدود', 32, '700', '#0f1f1d', 12);
      limRows2.forEach(function (x) {
        var c = catById(x.id);
        var rest = Math.round((x.l - x.s) * 100) / 100;
        pair(c.name + ' (الحد ' + fmt(x.l) + ')',
          rest >= 0 ? ('فاضل ' + fmt(rest) + ' ج.م') : ('عدّيت بـ ' + fmt(Math.abs(rest)) + ' ج.م'),
          25, rest >= 0 ? '#b45309' : '#c0392b');
      });
      rule();
    }

    need(40);
    y = H - PAD - 10;
    ctx.font = '400 20px system-ui, Tahoma, Arial';
    ctx.fillStyle = '#9aa9a6';
    ctx.textAlign = 'right';
    ctx.fillText('A.S tools · بياناتك على جهازك · الإصدار ' + VERSION, W - PAD, y);
    return pages;
  }

  function pdfFromJpegs(pages) {
    var W = 595.28, H = 841.89;
    var parts = [], offs = [], len = 0;
    function pushBytes(u8) { parts.push(u8); len += u8.length; }
    function pushStr(s) {
      var u = new Uint8Array(s.length);
      for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 0xff;
      pushBytes(u);
    }
    var objs = [];
    var n = pages.length;
    objs.push('<< /Type /Catalog /Pages 2 0 R >>');
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    objs.push('<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');

    pushStr('%PDF-1.4\n');
    addObj(1, objs[0]);
    addObj(2, objs[1]);
    function addObj(idx, dict, streamBytes) {
      offs[idx] = len;
      pushStr(idx + ' 0 obj\n' + dict + '\n');
      if (streamBytes) { pushStr('stream\n'); pushBytes(streamBytes); pushStr('\nendstream\n'); }
      pushStr('endobj\n');
    }
    var jpegBytes = pages.map(function (url) {
      var b64 = url.split(',')[1];
      var raw = atob(b64);
      var u = new Uint8Array(raw.length);
      for (var k = 0; k < raw.length; k++) u[k] = raw.charCodeAt(k);
      return u;
    });
    for (var p = 0; p < n; p++) {
      var pageId = 3 + p * 3, imgId = pageId + 1, cntId = pageId + 2;
      addObj(pageId, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + cntId + ' 0 R >>');
      addObj(imgId, '<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpegBytes[p].length + ' >>', jpegBytes[p]);
      var content = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
      addObj(cntId, '<< /Length ' + content.length + ' >>', (function (s) {
        var u = new Uint8Array(s.length);
        for (var i2 = 0; i2 < s.length; i2++) u[i2] = s.charCodeAt(i2) & 0xff;
        return u;
      })(content));
    }
    var xref = len;
    var total = 2 + n * 3;
    var x = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var o = 1; o <= total; o++) {
      var off = offs[o] || 0;
      var s2 = String(off);
      while (s2.length < 10) s2 = '0' + s2;
      x += s2 + ' 00000 n \n';
    }
    pushStr(x);
    pushStr('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(len);
    var pos = 0;
    parts.forEach(function (u) { out.set(u, pos); pos += u.length; });
    return new Blob([out], { type: 'application/pdf' });
  }

  function exportPdf() {
    try {
      var pages = reportPages(viewMonth).map(function (cv) { return cv.toDataURL('image/jpeg', 0.9); });
      var blob = pdfFromJpegs(pages);
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'masrofy-' + viewMonth + '.pdf';
      document.body.appendChild(link);
      link.click();
      setTimeout(function () { URL.revokeObjectURL(url); link.remove(); }, 4000);
      toast('اتصدّر التقرير ✓');
    } catch (e) {
      toast('مش قادر أعمل الـ PDF', true);
    }
  }

  if (el.pdfBtn) el.pdfBtn.addEventListener('click', exportPdf);

  /* ---------- استيراد PDF ---------- */

  var pdfRows = [];
  var pdfUnreadable = [];
  var pdfMonth = '';

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      s.onload = function () {
        try {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        } catch (e) {}
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { reject(new Error('cdn')); };
      document.head.appendChild(s);
    });
  }

  function pdfLinesFromText(items) {
    var groups = {};
    items.forEach(function (it) {
      if (!it.str || !it.str.trim()) return;
      var yy = Math.round((it.transform ? it.transform[5] : 0) / 4) * 4;
      if (!groups[yy]) groups[yy] = [];
      groups[yy].push({ x: it.transform ? it.transform[4] : 0, s: it.str });
    });
    return Object.keys(groups).map(Number).sort(function (p, q) { return q - p; }).map(function (yy) {
      return groups[yy].sort(function (p, q) { return p.x - q.x; })
        .map(function (o) { return o.s; }).join(' ').replace(/\s+/g, ' ').trim();
    }).filter(function (s) { return s.length > 1; });
  }

  function parseAmountToken(tok) {
    var s = String(tok).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[^0-9.,-]/g, '');
    if (!s) return 0;
    s = s.replace(/,/g, '');
    var v = parseFloat(s);
    return isFinite(v) ? Math.round(Math.abs(v) * 100) / 100 : 0;
  }

  function arLogical(seg) {
    var s = String(seg || '');
    try { s = s.normalize('NFKC'); } catch (e) {}
    var letters = s.replace(/[^\u0621-\u064A]/g, '');
    return letters.split('').reverse().join('');
  }

  function normAr(s) {
    return String(s || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function mapCategory(desc) {
    var d = normAr(desc);
    var flat = d.replace(/ /g, '');
    function has(w) { return flat.indexOf(normAr(w).replace(/ /g, '')) > -1; }
    if (has('وقود') || has('بنزين')) return 'benzine';
    if (has('فطار')) return 'workb';
    if (has('سداد بنك اهلي') || has('بنك اهلي')) return 'visa';
    if (has('جمعيه')) return 'gam3eya';
    if (has('سجاير') || has('سجائر')) return 'smoke';
    if (has('طلبات بيت') || has('كارفور') || has('مزارع دينا') || has('سعودي') || has('عيش')) return 'home';
    return 'other';
  }

  function noteTokens(s) {
    var n = normAr(s);
    return n.split(/[^\u0621-\u064A0-9a-z]+/).filter(function (w) { return w.length >= 3; });
  }

  function bestHistoryMatch(text) {
    var toks = noteTokens(text);
    if (!toks.length) return null;
    var best = null, bestScore = 0;
    var pool = state.expenses || [];
    for (var i = 0; i < pool.length; i++) {
      var e = pool[i];
      if (!e || !e.note) continue;
      var pt = noteTokens(e.note);
      if (!pt.length) continue;
      var hit = 0;
      for (var k = 0; k < toks.length; k++) { if (pt.indexOf(toks[k]) > -1) hit++; }
      if (!hit) continue;
      var score = hit / Math.min(toks.length, pt.length);
      if (score > bestScore + 0.0001 || (Math.abs(score - bestScore) < 0.0001 && best && e.date > best.date)) {
        bestScore = score; best = e;
      }
    }
    return bestScore >= 0.75 ? best : null;
  }

  function historyCat(text) {
    var m = bestHistoryMatch(text);
    return m ? m.cat : null;
  }

  var PDF_SKIP = ['رقمالتقرير', 'اسمالحساب', 'تاريخاصدار', 'المتبقي', 'مجموعالمقبوضات',
    'مجموعالمصروفات', 'تقريرللفترة', 'انشئتبواسطة', 'الرصيد', 'الشرح', 'التاريخ', 'عهدتي'];

  function parseLine(line) {
    var key = normAr(arLogical(line)).replace(/ /g, '');
    for (var s = 0; s < PDF_SKIP.length; s++) {
      if (key.indexOf(normAr(PDF_SKIP[s])) > -1) return null;
    }
    var dm = line.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
    if (dm) {
      var date = dm[3] + '-' + ('0' + dm[2]).slice(-2) + '-' + ('0' + dm[1]).slice(-2);
      var before = line.slice(0, line.indexOf(dm[0]));
      var after = line.slice(line.indexOf(dm[0]) + dm[0].length);
      var nums = (before.match(/-?\d[\d,]*(\.\d+)?/g) || []).map(function (t) { return parseAmountToken(t); });
      var signed = before.match(/-\s*\d[\d,]*(\.\d+)?/g) || [];
      var desc = arLogical(after) || arLogical(before) || '';
      desc = desc.slice(0, 80);
      if (nums.length >= 2) {
        var vals = nums.slice();
        if (signed.length && Math.abs(parseAmountToken(signed[0])) === vals[0]) vals = vals.slice(1);
        if (!desc) desc = 'مصروف من الملف';
        if (vals.length >= 2) {
          var sarf = vals[0], qabd = vals[1];
          if (sarf > 0) return { type: 'expense', date: date, amount: sarf, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
          if (qabd > 0) return { type: 'income', date: date, amount: qabd, desc: desc, cat: 'other', on: true };
          return null;
        }
        if (vals.length === 1 && vals[0] > 0) {
          if (!desc) desc = 'مصروف من الملف';
          return { type: 'expense', date: date, amount: vals[0], desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
        }
      }
    }
    return parseLineGeneric(line);
  }

  function parseLineGeneric(line) {
    var m = line.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/) ||
            line.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if (!m) return null;
    var date = '';
    if (m[1].length === 4) {
      date = m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    } else {
      var yy = m[3].length === 2 ? ('20' + m[3]) : m[3];
      date = yy + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
    }
    var rest = line.replace(m[0], ' ');
    var nums = rest.match(/-?\d[\d.,]*\d|-?\d/g) || [];
    var amount = 0, amtTok = '';
    for (var i = nums.length - 1; i >= 0; i--) {
      var v = parseAmountToken(nums[i]);
      if (v > 0) { amount = v; amtTok = nums[i]; break; }
    }
    if (!amount) return null;
    var desc = rest.replace(amtTok, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (!desc) desc = 'مصروف من الملف';
    return { type: 'expense', date: date, amount: amount, desc: desc, cat: historyCat(desc) || mapCategory(desc), on: true };
  }

  function renderPdfPreview() {
    if (!el.pdfPreview) return;
    if (!pdfRows.length && !pdfUnreadable.length) { el.pdfPreview.innerHTML = ''; return; }
    var html = '';
    if (pdfRows.length) {
      var months = {};
      months[viewMonth] = 1;
      pdfRows.forEach(function (r) { if (r.date) months[r.date.slice(0, 7)] = 1; });
      var keys = Object.keys(months).sort();
      var target = pdfMonth && months[pdfMonth] ? pdfMonth : viewMonth;
      html += '<div class="pdf-month"><label class="field-lbl" for="pdfMonthSel">هتتسجل في شهر</label>' +
        '<select id="pdfMonthSel">' + keys.map(function (k) {
          return '<option value="' + k + '"' + (k === target ? ' selected' : '') + '>' + esc(monthName(k)) + '</option>';
        }).join('') + '</select>' +
        '<p class="hint" style="margin:6px 0 0">تاريخ كل سطر زي ما هو في الملاحظة (مثال: 25-11)، والشهر اللي تختاره هنا هو اللي بيتحسب فيه.</p></div>';
      html += '<div class="pdf-tbl">';
      pdfRows.forEach(function (r, i) {
        html += '<div class="pdf-row' + (r.on ? '' : ' off') + '">' +
          '<input type="checkbox" data-pdfon="' + i + '"' + (r.on ? ' checked' : '') + ' aria-label="اختار">' +
          '<input type="text" class="pdf-date" data-pdfdate="' + i + '" value="' + esc(r.date) + '">' +
          '<input type="text" class="pdf-desc" data-pdfdesc="' + i + '" value="' + esc(r.desc) + '">' +
          '<input type="text" class="pdf-amt" data-pdfamt="' + i + '" value="' + r.amount + '">' +
          (r.type === 'income'
            ? '<span class="pdf-inc">دخل</span>'
            : '<select data-pdfcat="' + i + '">' + CATS.map(function (c) {
              return '<option value="' + c.id + '"' + (c.id === r.cat ? ' selected' : '') + '>' + esc(c.short || c.name) + '</option>';
            }).join('') + '</select>') +
          '</div>';
      });
      html += '</div>';
      html += '<button id="pdfImportBtn" class="primary" type="button">استورد المحدد (' + pdfRows.filter(function (r) { return r.on; }).length + ')</button>';
    }
    if (pdfUnreadable.length) {
      html += '<p class="hint" style="margin:10px 0 4px"><b>سطور مش قادر أقراها (' + pdfUnreadable.length + '):</b></p>';
      html += '<div class="pdf-bad">' + pdfUnreadable.slice(0, 40).map(function (s) { return '<div>' + esc(s) + '</div>'; }).join('') + '</div>';
    }
    el.pdfPreview.innerHTML = html;
  }

  function pdfRowFor(r, target) {
    var mk = target || viewMonth;
    if (!isISO(r.date) || r.date.slice(0, 7) === mk) return { date: r.date, note: r.desc };
    var p = r.date.split('-');
    var day = Math.min(parseInt(p[2], 10), daysInMonth(mk));
    return { date: mk + '-' + ('0' + day).slice(-2), note: p[2] + '-' + p[1] + ' ' + r.desc };
  }

  function pdfImport() {
    var added = 0, addedInc = 0, dup = 0;
    state.incomes = state.incomes || [];
    var target = pdfMonth || viewMonth;
    pdfRows.forEach(function (r) {
      if (!r.on) return;
      if (!r.amount || r.amount <= 0 || !isISO(r.date)) return;
      var placed = pdfRowFor(r, target);
      var amt = Math.round(r.amount * 100) / 100;
      if (r.type === 'income') {
        var dupInc = state.incomes.some(function (x) {
          return x.date === placed.date && Math.abs(x.amount - amt) < 0.01 && (x.note || '') === placed.note;
        });
        if (dupInc) { dup++; return; }
        state.incomes.push({
          id: uid(), amount: amt, label: 'أخرى', note: placed.note, date: placed.date, created: Date.now()
        });
        addedInc++;
        return;
      }
      var exists = state.expenses.some(function (e) {
        return e.date === placed.date && Math.abs(e.amount - amt) < 0.01 && (e.note || '') === placed.note;
      });
      if (exists) { dup++; return; }
      state.expenses.push({
        id: uid(), amount: amt, cat: r.cat,
        note: placed.note, date: placed.date, sourceDate: r.date, pay: PAYS[0], product: '', qty: null, unit: '', rec: '', carId: '', created: Date.now()
      });
      added++;
    });
    persist();
    renderAll();
    pdfRows = [];
    pdfUnreadable = [];
    renderPdfPreview();
    var bits = [];
    if (added) bits.push('اتسجل ' + added + ' مصروف');
    if (addedInc) bits.push(addedInc + ' دخل');
    if (!bits.length) bits.push('مفيش جديد');
    toast(bits.join(' · ') + (dup ? (' · ' + dup + ' كانوا موجودين') : '') + ' ✓');
  }

  if (el.pdfPreview) el.pdfPreview.addEventListener('click', function (ev) {
    if (ev.target && ev.target.id === 'pdfImportBtn') pdfImport();
  });
  if (el.pdfPreview) el.pdfPreview.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t || !t.getAttribute) return;
    var i;
    if (t.id === 'pdfMonthSel') { pdfMonth = t.value; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfon') !== null) { i = +t.getAttribute('data-pdfon'); pdfRows[i].on = t.checked; renderPdfPreview(); }
    else if (t.getAttribute('data-pdfcat') !== null) { i = +t.getAttribute('data-pdfcat'); pdfRows[i].cat = t.value; }
    else if (t.getAttribute('data-pdfdate') !== null) { i = +t.getAttribute('data-pdfdate'); pdfRows[i].date = t.value.trim(); }
    else if (t.getAttribute('data-pdfamt') !== null) { i = +t.getAttribute('data-pdfamt'); pdfRows[i].amount = parseAmountToken(t.value); }
    else if (t.getAttribute('data-pdfdesc') !== null) { i = +t.getAttribute('data-pdfdesc'); pdfRows[i].desc = t.value.trim().slice(0, 80); }
  });

  if (el.pdfPickBtn && el.pdfFile) {
    el.pdfPickBtn.addEventListener('click', function () { el.pdfFile.click(); });
    el.pdfFile.addEventListener('change', function () {
      var f = el.pdfFile.files && el.pdfFile.files[0];
      if (!f) return;
      pdfRows = []; pdfUnreadable = []; pdfMonth = viewMonth;
      renderPdfPreview();
      if (el.pdfNote) el.pdfNote.textContent = 'بقرأ الملف...';
      loadPdfJs().then(function (lib) {
        return f.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; });
      }).then(function (doc) {
        var chain = Promise.resolve();
        var lines = [];
        for (var p = 1; p <= doc.numPages; p++) {
          (function (pn) {
            chain = chain.then(function () {
              return doc.getPage(pn).then(function (pg) { return pg.getTextContent(); })
                .then(function (tc) { lines = lines.concat(pdfLinesFromText(tc.items)); });
            });
          })(p);
        }
        return chain.then(function () { return lines; });
      }).then(function (lines) {
        var textLen = lines.join(' ').length;
        if (textLen < 20) {
          if (el.pdfNote) el.pdfNote.textContent = 'الملف ده صور مش نص (سكان)، فمش قادر أقرأ منه حاجة. صوّر الشاشة أو هات نسخة PDF فيها نص.';
          return;
        }
        lines.forEach(function (ln) {
          var row = parseLine(ln);
          if (row) pdfRows.push(row);
          else if (/\d/.test(ln) && ln.length > 4) pdfUnreadable.push(ln);
        });
        if (el.pdfNote) {
          el.pdfNote.textContent = pdfRows.length
            ? ('لقيت ' + pdfRows.length + ' سطر ممكن يكونوا مصروفات. راجعهم وعدّل اللي تحبه قبل الاستيراد.')
            : 'مفيش سطور شكلها مصروفات في الملف.';
        }
        renderPdfPreview();
      }).catch(function (err) {
        if (el.pdfNote) el.pdfNote.textContent = (err && err.message === 'cdn')
          ? 'مش قادر أحمّل قارئ الـ PDF (محتاج نت أول مرة). جرّب تاني وانت متصل.'
          : 'حصلت مشكلة في قراءة الملف. جرّب ملف تاني.';
      });
    });
  }

  /* ---------- العربية ---------- */

  function cfCalcLitres() {
    var t = parseAmount(el.cfTotal.value);
    var p = parseAmount(el.cfPpl.value);
    if (el.cfLitres && !el.cfLitres.dataset.touched) {
      el.cfLitres.value = t > 0 && p > 0 ? String(Math.round(t / p * 100) / 100) : '';
    }
    renderFuelEstimate();
  }
  if (el.cfTotal) el.cfTotal.addEventListener('input', cfCalcLitres);
  if (el.cfPpl) el.cfPpl.addEventListener('input', cfCalcLitres);
  if (el.cfLitres) el.cfLitres.addEventListener('input', function () { el.cfLitres.dataset.touched = '1'; renderFuelEstimate(); });
  var rateSave = document.getElementById('fuelRateSave');
  if (rateSave) rateSave.addEventListener('click', function () {
    var input = document.getElementById('fuelRateInput');
    var value = parseAmount(input.value);
    if (input.value.trim() && !(value >= 1 && value <= 50)) { toast('اكتب استهلاك بين 1 و50 لتر/100 كم', true); return; }
    carOf().fuelRate = input.value.trim() ? value : 0;
    persist(); renderAll(); toast('تم حفظ متوسط الاستهلاك ✓');
  });

  if (el.cfSave) el.cfSave.addEventListener('click', function () {
    var total = parseAmount(el.cfTotal.value);
    var ppl = parseAmount(el.cfPpl.value);
    var litresTyped = parseAmount(el.cfLitres.value);
    var litres = (el.cfLitres.dataset.touched && litresTyped > 0) ? litresTyped : (total / ppl);
    litres = Math.round(litres * 10000) / 10000;
    var odo = parseAmount(el.cfOdo.value);
    if (!total || total <= 0) { toast('اكتب المبلغ المدفوع', true); el.cfTotal.focus(); return; }
    if (!ppl || ppl <= 0) { toast('اكتب سعر اللتر', true); el.cfPpl.focus(); return; }
    if (!litres || litres <= 0) { toast('اكتب عدد اللترات', true); el.cfLitres.focus(); return; }
    // قراءة العداد اختيارية في التفويلة السريعة.
    var date = isISO(el.cfDate.value) ? el.cfDate.value : todayISO();
    var rate = fuelRateBasis().rate;
    var rec = { id: uid(), date: date, litres: litres, ppl: ppl, total: total, odo: odo > 0 ? Math.round(odo) : 0, estimateRate: rate, estimatedKm: fuelEstimate(total, ppl, rate, litres).km, litresEstimated: !el.cfLitres.dataset.touched };
    carOf().fills.push(rec);
    addCarExpense('benzine', total, date, 'تفويلة ' + fmt(litres) + ' لتر', rec.id);
    persist();
    el.cfTotal.value = ''; el.cfLitres.value = ''; el.cfOdo.value = '';
    delete el.cfLitres.dataset.touched;
    el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
    delete el.cfTotal.dataset.touched;
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت التفويلة ✓');
  });

  var editingMaintenanceId = '';
  function resetMaintenanceForm() {
    editingMaintenanceId = '';
    el.csWhat.value = ''; el.csCost.value = ''; el.csOdo.value = ''; el.csDueKm.value = ''; el.csDueDate.value = '';
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = ''; el.csDate.value = todayISO();
    el.csSave.textContent = 'سجّل الصيانة';
    el.csCancel.hidden = true;
  }
  function openMaintenanceEdit(s) {
    editingMaintenanceId = s.id;
    el.csWhat.value = s.what; el.csCost.value = s.cost || '';
    el.csOdo.value = s.odo || ''; el.csDueKm.value = s.dueKm || '';
    el.csDueDate.value = s.dueDate || ''; el.csDate.value = s.date;
    el.csIntervalKm.value = ''; el.csIntervalMonths.value = '';
    el.csSave.textContent = 'احفظ التعديل';
    el.csCancel.hidden = false;
    el.csWhat.scrollIntoView({ block:'center',behavior:'smooth' });
    el.csWhat.focus();
  }
  if (el.csCancel) el.csCancel.addEventListener('click', resetMaintenanceForm);
  if (el.csSave) el.csSave.addEventListener('click', function () {
    var what = (el.csWhat.value || '').trim();
    var cost = parseAmount(el.csCost.value);
    var odo = parseAmount(el.csOdo.value);
    var dueKm = parseAmount(el.csDueKm.value);
    var intervalKm = parseAmount(el.csIntervalKm.value), months = parseAmount(el.csIntervalMonths.value);
    if (!what) { toast('اكتب عملت إيه في العربية', true); el.csWhat.focus(); return; }
    if (cost < 0 || odo < 0 || dueKm < 0 || intervalKm < 0 || months < 0 || months !== Math.round(months) || months > 120) {
      toast('راجع الأرقام والفاصل الدوري (الشهور من 1 إلى 120)', true); return;
    }
    var date = isISO(el.csDate.value) ? el.csDate.value : todayISO();
    var dueDate = isISO(el.csDueDate.value) ? el.csDueDate.value : '';
    if (!dueKm && intervalKm > 0) {
      if (!(odo > 0)) { toast('سجّل قراءة العداد لحساب موعد الصيانة بالكيلومتر', true); el.csOdo.focus(); return; }
      dueKm = odo + intervalKm;
    }
    if (!dueDate && months > 0) dueDate = maintenanceAddMonths(date, months);
    if (dueKm > 0 && odo > 0 && dueKm < odo || dueDate && dueDate < date) {
      toast('موعد الصيانة الجاية لازم يكون بعد الصيانة الحالية',true); return;
    }
    var rec = {
      id: editingMaintenanceId || uid(), date: date, what: what.slice(0, 80), cost: Math.round(cost * 100) / 100,
      odo: odo > 0 ? Math.round(odo) : 0,
      dueKm: dueKm > 0 ? Math.round(dueKm) : 0,
      dueDate: dueDate
    };
    var changed = Boolean(editingMaintenanceId);
    if (changed) {
      var idx = carOf().services.findIndex(function(x){ return x.id === rec.id; });
      if (idx < 0) { resetMaintenanceForm(); return; }
      var priorService=carOf().services[idx];
      carOf().services[idx] = rec;
      // Preserve the existing expense's budget month and manual note unless its real date changes.
      var linked = serviceLinkedExpenses(rec)[0];
      if (rec.cost > 0) {
        if (linked) {
          linked.amount = rec.cost;
          if (priorService.date !== rec.date) {linked.date=rec.date;linked.sourceDate=rec.date;}
          if (linked.note === priorService.what) linked.note=rec.what;
        } else recordMaintenanceExpense(rec);
      } else dropCarExpense(rec.id);
    } else {
      carOf().services.push(rec);
      recordMaintenanceExpense(rec);
    }
    persist();
    resetMaintenanceForm();
    viewMonth = date.slice(0, 7);
    renderAll();
    toast(changed ? 'تم تعديل الصيانة ✓' : 'اتسجلت الصيانة ✓');
  });

  if (el.carFillList) el.carFillList.addEventListener('click', function (ev) {
    var del = ev.target.closest ? ev.target.closest('[data-carfdel]') : null;
    if (del) {
      var id = del.getAttribute('data-carfdel');
      var expense=state.expenses.find(function(e){return e.id===id;});
      var det=expense && fillDetail(expense);
      if (!recoveryRemove(function () {
        carOf().fills = carOf().fills.filter(function (x) { return x.id !== id && (!det || x.id !== det.id); });
        state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
      })) return;
      if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
      renderAll();
      toast('اتحذفت التفويلة');
      return;
    }
    var row = ev.target.closest ? ev.target.closest('[data-fillid]') : null;
    if (row) openFillSheet(row.getAttribute('data-fillid'));
  });
  ['serviceDuplicateNotice','serviceDuplicateNoticeSummary'].forEach(function(id){
    var n=document.getElementById(id);
    if(n) n.addEventListener('click',function(){showTab('car');var box=document.getElementById('serviceDuplicateReview');if(box){box.open=true;box.scrollIntoView({block:'start',behavior:'smooth'});}});
  });
  var serviceDuplicateList=document.getElementById('serviceDuplicateList');
  if(serviceDuplicateList) serviceDuplicateList.addEventListener('click',function(ev){
    var b=ev.target.closest ? ev.target.closest('[data-service-merge]') : null;
    if(b) mergeServiceDuplicate(b.getAttribute('data-service-merge'),b.getAttribute('data-expense-merge'));
  });
  if (el.carSvcList) el.carSvcList.addEventListener('click', function (ev) {
    var edit = ev.target.closest ? ev.target.closest('[data-carsedit]') : null;
    if (edit) {
      var service = carOf().services.find(function (x) { return x.id === edit.getAttribute('data-carsedit'); });
      if (service) openMaintenanceEdit(service);
      return;
    }
    var b = ev.target.closest ? ev.target.closest('[data-carsdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carsdel');
    if (!recoveryRemove(function () {
      carOf().services = carOf().services.filter(function (x) { return x.id !== id; });
      dropCarExpense(id);
    })) return;
    if (editingMaintenanceId === id) resetMaintenanceForm();
    renderAll();
    toast('اتحذفت الصيانة');
  });
  if (el.crSave) el.crSave.addEventListener('click', function () {
    var odo = parseAmount(el.crOdo.value);
    if (!(odo > 0)) { toast('اكتب قراءة العداد', true); el.crOdo.focus(); return; }
    var date = isISO(el.crDate.value) ? el.crDate.value : todayISO();
    carOf().readings.push({ id: uid(), date: date, odo: Math.round(odo) });
    persist();
    el.crOdo.value = '';
    viewMonth = date.slice(0, 7);
    renderAll();
    toast('اتسجلت قراءة العداد ✓');
  });
  if (el.carReadList) el.carReadList.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-carrdel]') : null;
    if (!b) return;
    var id = b.getAttribute('data-carrdel');
    if (!recoveryRemove(function () {
      carOf().readings = carOf().readings.filter(function (x) { return x.id !== id; });
    })) return;
    renderAll();
    toast('اتحذفت القراءة');
  });

  if (el.prevMonth5) el.prevMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, -1)); });
  if (el.nextMonth5) el.nextMonth5.addEventListener('click', function () { setMonth(shiftMonth(viewMonth, 1)); });

  /* ---------- local recovery boot ---------- */
  if (window.MasrofyRecovery) {
    recoveryController = window.MasrofyRecovery.create({
      storage: localStorage,
      getState: function () { return state; },
      setState: function (s) { state = s; },
      sync: syncFuelExpenses,
      persist: persist,
      refresh: function () { renderAll(); recoveryDraw(); },
      notify: function (msg, err) {
        var status = document.getElementById('recoveryStatus');
        if (status) { status.textContent = msg; status.setAttribute('data-error', err ? 'true' : 'false'); }
        toast(msg, err);
      }
    });
    recoveryDraw = window.MasrofyRecovery.mount(recoveryController, document, function (msg) { return window.confirm(msg); });
  }

  /* ---------- boot ---------- */

  el.date.value = todayISO();
  if (el.incDate) el.incDate.value = todayISO();
  if (el.cfDate) el.cfDate.value = todayISO();
  if (el.cfPpl) el.cfPpl.value = String(FUEL_PRICE_DEFAULT);
  if (el.csDate) el.csDate.value = todayISO();
  if (el.crDate) el.crDate.value = todayISO();
  initializeLocalFilters();
  var insightsPick=document.getElementById('insightsYear');
  if(insightsPick) insightsPick.addEventListener('change',renderSpendingInsights);
  renderIncChips();
  renderChips();
  runRecurring();
  if (syncFuelExpenses()) persist();
  renderAll();
  loadPrices();

  el.note.addEventListener('input', autoGrow);
  el.note.addEventListener('input', function () {
    if (suggestTimer) clearTimeout(suggestTimer);
    suggestTimer = setTimeout(function () {
      if (catTouched || editingId) { hideCatSuggest(); return; }
      var m = bestHistoryMatch(el.note.value);
      if (!m || m.cat === selectedCat) { hideCatSuggest(); return; }
      var hint = document.getElementById('catSuggest');
      if (hint) {
        var c = catById(m.cat);
        hint.innerHTML = 'اقتراح من كلامك قبل كده: <button type="button" class="suggest-chip" data-suggestcat="' + esc(m.cat) + '">' + c.em + ' ' + esc(c.short || c.name) + '</button>';
        hint.hidden = false;
      }
    }, 220);
  });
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
  readImportLink();
  window.addEventListener('hashchange', readImportLink);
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
