(function () {
  'use strict';

  var G = window.GYCalc;
  var SITE = 'https://www.iguangyan.com';
  var MAIL = 'liaoanping8@gmail.com';
  var WA = '8618922841050';

  var DICT = {
    en: {
      'app.tagline': 'Free fiber optic calculators by GUANGYAN',
      'tab.linkloss': 'Link loss budget',
      'tab.pon': 'PON power budget',
      'tab.otdr': 'OTDR dead zone',
      'tab.selector': 'Which instrument?',
      'f.project': 'Project / link name',
      'f.projectPh': 'e.g. FTTH cluster A - OLT to cabinet 3',
      'f.tech': 'Prepared by',
      'f.date': 'Date',
      'f.fiber': 'Fiber type',
      'f.fiberCustom': 'Custom attenuation',
      'f.wl': 'Wavelength',
      'f.customAtt': 'Attenuation (dB/km)',
      'f.len': 'Fiber length (km)',
      'f.conn': 'Mated connectors',
      'f.connLoss': 'Loss each (dB)',
      'f.splice': 'Splices',
      'f.spliceLoss': 'Loss each (dB)',
      'f.patch': 'Patch panels / adapters',
      'f.patchLoss': 'Loss each (dB)',
      'f.split': 'Splitter',
      'f.splitCustom': 'Splitter loss (dB, optional)',
      'f.none': 'None',
      'f.miscLabel': 'Other loss (label + dB)',
      'f.miscLabelPh': 'e.g. mux / demux',
      'f.add': 'Add',
      'f.remove': 'Remove',
      'f.margin': 'Margin (dB)',
      'f.budget': 'Budget (dB, optional)',
      'f.measured': 'Measured (dB, optional)',
      'f.ponType': 'PON type',
      'f.ponClass': 'Loss class',
      'f.budgetMax': 'Class max budget (dB)',
      'f.budgetMaxHint': 'XGS-PON classes vary by vendor. Enter the budget from your OLT/ONU datasheet.',
      'f.topology': 'Splitter topology',
      'f.single': 'Single stage (one splitter)',
      'f.cascade': 'Cascaded (two stages)',
      'f.ratioA': 'First stage',
      'f.ratioB': 'Second stage',
      'f.pulse': 'Pulse width',
      'f.custom': 'Custom',
      'f.pulseCustom': 'Pulse width (ns)',
      'f.n': 'Group index of refraction',
      'f.maxDz': 'Target max dead zone (m)',
      'f.website': 'Visit iguangyan.com',
      'f.contact': 'Contact',
      'f.sources': 'Planning defaults follow ITU-T G.652/G.657 attenuation, typical PLC splitter insertion loss and commonly published GPON loss classes. Always confirm against the datasheet of the parts you install. These calculators are an engineering aid, not a substitute for the OLT/ONU vendor link budget tool.',
      'btn.calc': 'Calculate',
      'btn.reset': 'Reset',
      'btn.print': 'Print / save as PDF',
      'btn.copy': 'Copy summary',
      'r.total': 'Total budgeted loss',
      'r.subtotal': 'Installed loss',
      'r.margin': 'Engineering margin',
      'r.remaining': 'Margin left',
      'r.maxDist': 'Max fiber length on this budget',
      'r.measured': 'Measured loss',
      'r.delta': 'Measured vs budget',
      'r.breakdown': 'Loss breakdown',
      'r.item': 'Item',
      'r.loss': 'Loss (dB)',
      'r.note': 'Basis',
      'r.advice': 'What this means',
      'r.reco': 'Measure this link with',
      'r.quote': 'Get a quote',
      'r.quoteText': 'Ask for a quote',
      'r.printNote': 'Printable project report',
      'r.pass': 'Fits the budget',
      'r.fail': 'Over budget',
      'r.unknown': 'Enter a budget to get a verdict',
      'r.noQuote': 'Planning values only - no verdict without a budget.',
      'r.splitLoss': 'Splitter insertion loss',
      'r.theoretical': 'Theoretical split loss',
      'r.effectiveRatio': 'Effective split ratio',
      'r.maxRatio': 'Largest split ratio that still fits',
      'r.classBudget': 'Class budget',
      'o.deadZone': 'Event dead zone',
      'o.resolution': 'Resolvable event spacing',
      'o.launch': 'Minimum launch fibre length',
      'o.maxPulse': 'Max pulse width for target dead zone',
      'o.explain': 'A dead zone hides events close to the instrument. With this pulse width you cannot see anything in the first section of the trace, so fit a launch cable at least this long before the first real event.',
      's.lead': 'Pick the job. We map it to the GUANGYAN models that cover it.',
      's.pick': 'Recommended instruments',
      's.viewCat': 'View category',
      's.viewModel': 'View specs',
      's.moq': 'MOQ 1 piece retail, 10 pieces OEM. Factory-direct, Shenzhen since 2013.'
    },
    zh: {
      'app.tagline': '光衍 GUANGYAN 免费光纤计算器',
      'tab.linkloss': '链路损耗预算',
      'tab.pon': 'PON 光功率预算',
      'tab.otdr': 'OTDR 盲区',
      'tab.selector': '该用哪台仪器',
      'f.project': '项目 / 链路名称',
      'f.projectPh': '例如：FTTH A 片区 - OLT 至 3 号箱',
      'f.tech': '编制人',
      'f.date': '日期',
      'f.fiber': '光纤类型',
      'f.fiberCustom': '自定义衰减',
      'f.wl': '波长',
      'f.customAtt': '衰减 (dB/km)',
      'f.len': '光纤长度 (km)',
      'f.conn': '连接器（已插接）',
      'f.connLoss': '单个损耗 (dB)',
      'f.splice': '熔接点',
      'f.spliceLoss': '单个损耗 (dB)',
      'f.patch': '配线架 / 适配器',
      'f.patchLoss': '单个损耗 (dB)',
      'f.split': '分光器',
      'f.splitCustom': '分光器损耗 (dB，可选)',
      'f.none': '无',
      'f.miscLabel': '其他损耗（名称 + dB）',
      'f.miscLabelPh': '例如：波分复用器',
      'f.add': '添加',
      'f.remove': '删除',
      'f.margin': '工程余量 (dB)',
      'f.budget': '系统预算 (dB，可选)',
      'f.measured': '实测值 (dB，可选)',
      'f.ponType': 'PON 类型',
      'f.ponClass': '光功率等级',
      'f.budgetMax': '等级最大预算 (dB)',
      'f.budgetMaxHint': 'XGS-PON 等级因厂商而异，请按 OLT/ONU 规格书填入。',
      'f.topology': '分光结构',
      'f.single': '一级分光（单个分光器）',
      'f.cascade': '二级级联（两级分光）',
      'f.ratioA': '第一级',
      'f.ratioB': '第二级',
      'f.pulse': '脉冲宽度',
      'f.custom': '自定义',
      'f.pulseCustom': '脉冲宽度 (ns)',
      'f.n': '群折射率',
      'f.maxDz': '目标最大盲区 (m)',
      'f.website': '访问 iguangyan.com',
      'f.contact': '联系我们',
      'f.sources': '计算默认值依据 ITU-T G.652/G.657 衰减、PLC 分光器典型插入损耗与业界常用 GPON 光功率等级。请始终以实际所用器件规格书为准。本工具为工程辅助计算，不能替代 OLT/ONU 厂商的链路预算工具。',
      'btn.calc': '开始计算',
      'btn.reset': '重置',
      'btn.print': '打印 / 存为 PDF',
      'btn.copy': '复制摘要',
      'r.total': '预算总损耗',
      'r.subtotal': '器件损耗合计',
      'r.margin': '工程余量',
      'r.remaining': '剩余余量',
      'r.maxDist': '该预算下的最大光纤长度',
      'r.measured': '实测损耗',
      'r.delta': '实测与预算差值',
      'r.breakdown': '损耗明细',
      'r.item': '项目',
      'r.loss': '损耗 (dB)',
      'r.note': '计算依据',
      'r.advice': '结论',
      'r.reco': '用这些仪器验证这条链路',
      'r.quote': '获取报价',
      'r.quoteText': '咨询报价',
      'r.printNote': '可打印项目报告',
      'r.pass': '在预算之内',
      'r.fail': '超出预算',
      'r.unknown': '填写预算后可给出结论',
      'r.noQuote': '仅计算规划值，未填预算时不给结论。',
      'r.splitLoss': '分光器插入损耗',
      'r.theoretical': '理论分光损耗',
      'r.effectiveRatio': '等效分光比',
      'r.maxRatio': '仍能通过的大分光比',
      'r.classBudget': '等级预算',
      'o.deadZone': '事件盲区',
      'o.resolution': '可分辨事件间距',
      'o.launch': '最小尾纤长度',
      'o.maxPulse': '达到目标盲区的最大脉宽',
      'o.explain': '盲区会遮蔽靠近仪器的事件。使用该脉宽时，曲线起始段完全看不到，因此应接上不短于该长度的尾纤，再接第一个真实事件。',
      's.lead': '先选作业场景，我给出对应的光衍型号。',
      's.pick': '推荐仪器',
      's.viewCat': '查看该品类',
      's.viewModel': '查看规格',
      's.moq': '零售 1 台起订，OEM 10 台起订。深圳工厂直供，2013 年至今。'
    }
  };

  var PRODUCTS = {
    opm: {
      url: SITE + '/products/opm',
      name: 'Optical Power Meters',
      desc: '850-1625 nm, +/-5% accuracy',
      models: [
        { slug: 'g7-optical-power-meter', name: 'G7 optical power meter' },
        { slug: 'g11-optical-power-meter', name: 'G11 optical power meter' }
      ]
    },
    ponopm: {
      url: SITE + '/products/pon-opm',
      name: 'PON Optical Power Meters',
      desc: 'Pass-through measurement for GPON / EPON / XGS-PON',
      models: [
        { slug: 'p1-pon-optical-power-meter', name: 'P1 PON optical power meter' },
        { slug: 'p2-pon-optical-power-meter', name: 'P2 PON optical power meter' }
      ]
    },
    lightsource: {
      url: SITE + '/products/light-source',
      name: 'Stabilized Light Sources',
      desc: '1310 / 1550 nm sources for insertion-loss testing',
      models: [
        { slug: 'w1-stabilized-light-source', name: 'W1 stabilized light source' },
        { slug: 'w2-stabilized-light-source', name: 'W2 stabilized light source' }
      ]
    },
    otdr: {
      url: SITE + '/products/otdr',
      name: 'OTDR',
      desc: 'Fiber length, faults and event location',
      models: [{ slug: 'otdr-ot', name: 'OTDR OT' }]
    },
    vfl: {
      url: SITE + '/products/vfl',
      name: 'Visual Fault Locators',
      desc: 'Red / green laser fault locators for break and bend detection',
      models: [{ slug: 'b3-visual-fault-locator', name: 'B3 visual fault locator' }]
    },
    splicer: {
      url: SITE + '/products/fusion-splicer',
      name: 'Fiber Optic Fusion Splicers',
      desc: '6-motor core-alignment, 6-8 s splicing, integrated OPM + VFL',
      models: [
        { slug: 'k5-fiber-optic-fusion-splicer', name: 'K5 fiber optic fusion splicer' },
        { slug: 'k6-k6a-fiber-optic-fusion-splicer', name: 'K6-K6A fiber optic fusion splicer' }
      ]
    },
    multimeter: {
      url: SITE + '/products/multimeter',
      name: 'All-in-One Fiber Multimeters',
      desc: 'OPM + VFL + network test in one handheld',
      models: [{ slug: 'y3-all-in-one-fiber-multimeter', name: 'Y3 all-in-one fiber multimeter' }]
    },
    cleaver: {
      url: SITE + '/products/cleaver',
      name: 'Fiber Optic Cleavers',
      desc: 'Tungsten-steel, 0.5 deg cutting angle',
      models: [{ slug: 'q1-fiber-optic-cleaver', name: 'Q1 fiber optic cleaver' }]
    },
    identifier: {
      url: SITE + '/products/fiber-identifier',
      name: 'Optical Fiber Identifiers',
      desc: 'Live-fiber identification with direction and frequency detection',
      models: [{ slug: 'optical-fiber-identifier-s2', name: 'S2 optical fiber identifier' }]
    },
    networktester: {
      url: SITE + '/products/network-tester',
      name: 'Network Testers',
      desc: 'Cable tracing, wire-map and PoE live testing',
      models: [{ slug: 'x1-network-tester', name: 'X1 network tester' }]
    },
    rangefinder: {
      url: SITE + '/products/laser-rangefinder',
      name: 'Laser Range Finders',
      desc: 'Handheld +/-2 mm site distance meters',
      models: [{ slug: 'j1-laser-range-finder', name: 'J1 laser range finder' }]
    },
    transceiver: {
      url: SITE + '/products/transceiver',
      name: 'Fiber Optic Transceivers',
      desc: 'RJ45 copper to SC fiber, up to 1000 Mbps',
      models: [{ slug: 'fiber-optic-transceiver-sfq', name: 'SFQ fiber optic transceiver' }]
    }
  };

  var TASKS = [
    { id: 'ponaccept', cat: ['ponopm', 'opm'],
      title: 'Accept or commission a PON / FTTH build',
      titleZh: '验收或交付 PON / FTTH 工程',
      desc: 'Measure received optical power at the ONT side against the class budget.',
      descZh: '测量 ONT 侧接收光功率，核对光功率等级预算。' },
    { id: 'insertion', cat: ['lightsource', 'opm'],
      title: 'Measure insertion loss and return loss at two wavelengths',
      titleZh: '测量双波长插入损耗与回波损耗',
      desc: 'Pair a stabilized source with a power meter for a bidirectional loss test.',
      descZh: '稳定光源配合光功率计，做双向损耗测试。' },
    { id: 'break', cat: ['otdr'],
      title: 'Locate a break, splice event or connector fault along the cable',
      titleZh: '定位电缆中的断点、熔接事件或连接器故障',
      desc: 'Event location and distance measurement on a deployed span.',
      descZh: '在已敷设段落上定位事件并测量距离。' },
    { id: 'bend', cat: ['vfl'],
      title: 'Find a break, sharp bend or tight loop in a fiber',
      titleZh: '查找光纤断点、急弯或过小的弯曲半径',
      desc: 'Visual fault location, also used to check bend radius after re-routing.',
      descZh: '可视化故障定位，改道后也用来检查弯曲半径。' },
    { id: 'identify', cat: ['identifier'],
      title: 'Identify which fiber is which in a live bundle',
      titleZh: '在带电光缆中识别具体是哪一根纤',
      desc: 'Direction and frequency detection on live fibers.',
      descZh: '带电纤芯的方向与频率检测。' },
    { id: 'splice', cat: ['splicer', 'cleaver'],
      title: 'Prepare and splice fiber on site or on a production line',
      titleZh: '现场或生产线上的光纤准备与熔接',
      desc: 'Core-alignment splicing plus the cleaver needed to prep the ends.',
      descZh: '芯对准熔接，以及端面准备所需的切割刀。' },
    { id: 'fieldkit', cat: ['multimeter', 'vfl', 'opm'],
      title: 'One handheld for a mixed field job',
      titleZh: '一台手持设备应对混合现场作业',
      desc: 'Power meter, visual fault locator and network test in one body.',
      descZh: '光功率计、可视化故障定位与网络测试三合一。' },
    { id: 'lan', cat: ['networktester'],
      title: 'Test copper LAN cabling and PoE at the wall',
      titleZh: '在墙面插座处测试铜缆布线与 PoE',
      desc: 'Wire map, cable tracing and live PoE voltage.',
      descZh: '线序图、寻线与带电 PoE 电压检测。' },
    { id: 'distance', cat: ['rangefinder'],
      title: 'Measure a site distance over ground or from a tower',
      titleZh: '测量地面或塔上的实际距离',
      desc: 'Laser distance measurement. Not an optical fiber instrument.',
      descZh: '激光测距，非光纤测试仪器。' },
    { id: 'media', cat: ['transceiver'],
      title: 'Bridge copper and fiber at the cabinet',
      titleZh: '在机柜处桥接铜缆与光纤',
      desc: 'RJ45 to SC media conversion for single-port links.',
      descZh: 'RJ45 与 SC 光纤媒体转换，适合单端口链路。' }
  ];

  function tkTitle(tk) {
    if (lang === 'zh' && tk.titleZh) { return tk.titleZh; }
    return tk.title;
  }

  function tkDesc(tk) {
    if (lang === 'zh' && tk.descZh) { return tk.descZh; }
    return tk.desc;
  }

  var lang = 'en';
  var currentTab = 'linkloss';
  var miscItems = [];
  var selectedTask = 'ponaccept';
  var pendingPonClass = '';

  function t(key) {
    if (DICT[lang] && DICT[lang][key]) { return DICT[lang][key]; }
    if (DICT.en[key]) { return DICT.en[key]; }
    return key;
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;')
      .split(String.fromCharCode(34)).join('&quot;').split(String.fromCharCode(39)).join('&#39;');
  }

  function byId(id) { return document.getElementById(id); }
  function val(id) { var el = byId(id); return el ? el.value : ''; }
  function numv(id) { return G.num(val(id), 0); }
  function hasVal(id) { var v = val(id); return v !== '' && v !== null && v !== undefined; }
  function setText(sel, text) {
    var nodes = document.querySelectorAll(sel);
    for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = text; }
  }

  function applyLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      els[i].textContent = t(key);
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phs.length; j++) {
      phs[j].placeholder = t(phs[j].getAttribute('data-i18n-ph'));
    }
    byId('lang-en').setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    byId('lang-zh').setAttribute('aria-pressed', lang === 'zh' ? 'true' : 'false');
    buildTaskList();
    render();
  }

  function setTab(name) {
    currentTab = name;
    var tabs = document.querySelectorAll('nav.tabs button');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === name;
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    ['linkloss', 'pon', 'otdr', 'selector'].forEach(function (p) {
      var panel = byId('panel-' + p);
      if (panel) { panel.hidden = (p !== name); }
    });
    render();
  }

  function renderTable(items, extraRows) {
    var rows = '';
    var labels = {
      fiber: 'Fiber attenuation', connector: 'Mated connectors', splice: 'Splices',
      patch: 'Patch panels / adapters', splitter: 'Splitter', misc: 'Other'
    };
    var i;
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      var name = it.label ? it.label : (labels[it.key] || it.key);
      rows += '<tr><td>' + esc(name) + (it.note ? '<div class="note">' + esc(it.note) + '</div>' : '') +
        '</td><td class="num">' + G.round(it.db, 2).toFixed(2) + '</td></tr>';
    }
    var ex = extraRows || [];
    for (i = 0; i < ex.length; i++) {
      rows += '<tr class="' + (ex[i].total ? 'total' : '') + '"><td>' + esc(ex[i].label) +
        '</td><td class="num">' + ex[i].value + '</td></tr>';
    }
    return '<table class="calc"><thead><tr><th>' + esc(t('r.item')) + '</th><th class="num">' +
      esc(t('r.loss')) + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function verdictBadge(verdict, total) {
    var cls = 'unknown', label = t('r.unknown');
    if (verdict === 'pass') { cls = 'pass'; label = t('r.pass'); }
    if (verdict === 'fail') { cls = 'fail'; label = t('r.fail'); }
    return '<span class="badge ' + cls + '">' + esc(label) + '</span>' +
      '<span class="big">' + total.toFixed(2) + ' <small>dB</small></span>';
  }

  function prodCards(cats) {
    var html = '<div class="prodgrid">';
    for (var i = 0; i < cats.length; i++) {
      var p = PRODUCTS[cats[i]];
      if (!p) { continue; }
      var models = '';
      for (var m = 0; m < p.models.length; m++) {
        models += '<div><a href="' + SITE + '/products/' + modelUrl(cats[i], p.models[m].slug) + '">' +
          esc(p.models[m].name) + '</a> <span class="note">- ' + esc(t('s.viewModel')) + '</span></div>';
      }
      html += '<div class="prod"><div class="pn">' + esc(p.name) + '</div>' +
        '<div class="pc">' + esc(p.desc) + '</div>' +
        '<div style="margin-top:6px">' + models + '</div>' +
        '<div style="margin-top:6px"><a href="' + p.url + '">' + esc(t('s.viewCat')) + ' &rarr;</a></div></div>';
    }
    return html + '</div>';
  }

  function modelUrl(cat, slug) {
    var paths = {
      opm: 'opm', ponopm: 'pon-opm', lightsource: 'light-source', otdr: 'otdr', vfl: 'vfl',
      splicer: 'fusion-splicer', multimeter: 'multimeter', cleaver: 'cleaver',
      identifier: 'fiber-identifier', networktester: 'network-tester',
      rangefinder: 'laser-rangefinder', transceiver: 'transceiver'
    };
    return paths[cat] + '/' + slug;
  }

  function quoteBlock(cats, context) {
    var lines = [];
    for (var i = 0; i < cats.length; i++) {
      var p = PRODUCTS[cats[i]];
      if (!p) { continue; }
      lines.push(p.name + ': ' + p.models.map(function (m) { return m.name; }).join(', '));
    }
    var body = 'Hello GUANGYAN,' + String.fromCharCode(10) + String.fromCharCode(10) +
      'I used the fiber calculators on iguangyan.com. Please quote:' + String.fromCharCode(10) +
      lines.map(function (l) { return '- ' + l; }).join(String.fromCharCode(10)) +
      (context ? String.fromCharCode(10) + String.fromCharCode(10) + 'Context: ' + context : '') +
      String.fromCharCode(10) + String.fromCharCode(10) + 'Requirements (MOQ, destination, deadline):' +
      String.fromCharCode(10) + String.fromCharCode(10) + 'Thanks.';
    var mailto = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Quote request - ' + lines.join(' / ')) +
      '&body=' + encodeURIComponent(body);
    var wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(
      'Hello GUANGYAN, I used your fiber calculators and would like a quote for: ' + lines.join(' / '));
    return '<div class="cta">' +
      '<a class="btn-link" href="' + mailto + '">' + esc(t('r.quoteText')) + ' (email)</a>' +
      '<a class="btn-link alt" href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="btn-link alt" href="' + SITE + '/contact">' + esc(t('f.contact')) + '</a></div>' +
      '<div class="note" style="margin-top:8px">' + esc(t('s.moq')) + '</div>';
  }

  function actionBar(summaryText) {
    return '<div class="rowbtns no-print">' +
      '<button type="button" class="btn green" id="r-copy">' + esc(t('btn.copy')) + '</button>' +
      '<button type="button" class="btn ghost" id="r-print">' + esc(t('btn.print')) + '</button>' +
      '</div>';
  }

  function bindResultActions(summaryText) {
    var cp = byId('r-copy');
    var pr = byId('r-print');
    if (cp) {
      cp.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summaryText);
        }
        cp.textContent = t('btn.copy') + ' OK';
        window.setTimeout(function () { cp.textContent = t('btn.copy'); }, 1800);
      });
    }
    if (pr) { pr.addEventListener('click', function () { window.print(); }); }
  }

  function head(title) {
    return '<div class="card"><h3 style="margin-top:0">' + esc(title) + '</h3>';
  }

  function renderLinkLoss() {
    var input = {
      fiberType: val('ll-fiber'),
      customAtten: val('ll-atten'),
      wavelength: G.num(val('ll-wl'), 1310),
      lengthKm: numv('ll-len'),
      connectors: numv('ll-conn'),
      connectorLossDb: numv('ll-connloss'),
      splices: numv('ll-splice'),
      spliceLossDb: numv('ll-spliceloss'),
      patches: numv('ll-patch'),
      patchLossDb: numv('ll-patchloss'),
      splitterRatio: G.num(val('ll-split'), 0),
      splitterLossDb: val('ll-splitcustom'),
      misc: miscItems,
      marginDb: numv('ll-margin'),
      budgetDb: val('ll-budget'),
      measuredDb: val('ll-measured')
    };
    var r = G.computeLinkLoss(input);
    var project = val('ll-project');
    var tech = val('ll-tech');
    var date = val('ll-date');

    var extra = [
      { label: t('r.subtotal'), value: r.subtotal.toFixed(2) },
      { label: t('r.margin'), value: r.margin.toFixed(2) },
      { label: t('r.total'), value: r.total.toFixed(2), total: true }
    ];

    var kpis = '<div class="kpis">' +
      kpi(t('r.remaining'), r.remaining === null ? '-' : r.remaining.toFixed(2) + ' dB',
        r.remaining === null ? '' : (r.remaining >= 0 ? 'pos' : 'neg')) +
      kpi(t('r.maxDist'), r.maxDistanceKm === null ? '-' : r.maxDistanceKm.toFixed(2) + ' km', '') +
      kpi(t('r.measured'), r.measured === null ? '-' : r.measured.toFixed(2) + ' dB', '') +
      kpi(t('r.delta'), r.measuredDelta === null ? '-' : r.measuredDelta.toFixed(2) + ' dB',
        r.measuredDelta === null ? '' : (r.measuredDelta <= 0 ? 'pos' : 'neg')) +
      '</div>';

    var advice = '';
    if (r.verdict === 'fail') {
      advice = '<div class="callout warn"><strong>' + esc(t('r.fail')) + '.</strong> ' +
        esc(t('r.advice')) + ': ' + esc(String(Math.abs(r.remaining))) + ' dB over the budget. ' +
        esc('Shorten the span, move to a higher loss class, or replace the splitter stage.') + '</div>';
    } else if (r.verdict === 'pass') {
      advice = '<div class="callout good"><strong>' + esc(t('r.pass')) + '.</strong> ' +
        esc(r.remaining.toFixed(2)) + ' dB of margin left on this budget.</div>';
    } else {
      advice = '<div class="callout">' + esc(t('r.noQuote')) + '</div>';
    }

    var html = head(project || t('tab.linkloss'));
    html += '<div class="verdict">' + verdictBadge(r.verdict, r.total) + '</div>';
    html += kpis;
    html += '<h3>' + esc(t('r.breakdown')) + '</h3>';
    html += renderTable(r.items, extra);
    html += '<h3>' + esc(t('r.advice')) + '</h3>' + advice;
    html += '<h3>' + esc(t('r.reco')) + '</h3>' + prodCards(['opm', 'lightsource', 'otdr']);
    html += '<h3>' + esc(t('r.quote')) + '</h3>' + quoteBlock(['opm', 'lightsource', 'otdr'],
      project ? project + ' - budget ' + (r.budget === null ? 'n/a' : r.budget + ' dB') : '');
    html += '<div class="note" style="margin-top:10px">' + esc(t('f.sources')) + '</div>';
    if (tech || date) {
      html += '<div class="note" style="margin-top:6px">' + esc(tech) + ' - ' + esc(date) + '</div>';
    }
    html += '</div>';

    var summary = 'Link loss budget - ' + (project || 'untitled') + String.fromCharCode(10) +
      'Fiber ' + (G.fiberLabel(input.fiberType) || input.fiberType) + ' @ ' + input.wavelength + ' nm, ' +
      input.lengthKm + ' km' + String.fromCharCode(10) +
      'Installed loss ' + r.subtotal.toFixed(2) + ' dB, margin ' + r.margin.toFixed(2) + ' dB, total ' +
      r.total.toFixed(2) + ' dB' +
      (r.budget === null ? '' : ', budget ' + r.budget + ' dB, margin left ' + r.remaining.toFixed(2) + ' dB') +
      String.fromCharCode(10) + 'Fiber attenuation used: ' + r.attenuation + ' dB/km';

    return { html: html, summary: summary };
  }

  function kpi(k, v, cls) {
    return '<div class="kpi"><div class="k">' + esc(k) + '</div><div class="v ' + (cls || '') + '">' + esc(v) + '</div></div>';
  }

  function renderPon() {
    var input = {
      ponType: val('pon-type'),
      ponClass: val('pon-class'),
      budgetMaxDb: val('pon-budgetmax'),
      cascade: val('pon-topo') === 'cascade',
      cascadeRatioA: G.num(val('pon-ratioa'), 0),
      cascadeRatioB: G.num(val('pon-ratiob'), 0),
      splitRatio: G.num(val('pon-ratio'), 8),
      fiberType: val('pon-fiber'),
      customAtten: '',
      wavelength: G.num(val('pon-wl'), 1310),
      lengthKm: numv('pon-len'),
      connectors: numv('pon-conn'),
      connectorLossDb: numv('pon-connloss'),
      splices: numv('pon-splice'),
      spliceLossDb: numv('pon-spliceloss'),
      patches: 0,
      patchLossDb: 0.3,
      misc: [],
      marginDb: numv('pon-margin')
    };
    var r = G.computePonBudget(input);

    var extra = [
      { label: t('r.subtotal'), value: r.subtotal.toFixed(2) },
      { label: t('r.margin'), value: r.margin.toFixed(2) },
      { label: t('r.total'), value: r.total.toFixed(2), total: true }
    ];

    var kpis = '<div class="kpis">' +
      kpi(t('r.effectiveRatio'), '1x' + r.effectiveRatio, '') +
      kpi(t('r.splitLoss'), r.splitterInsertionLoss.toFixed(2) + ' dB', '') +
      kpi(t('r.classBudget'), r.budgetMax === null ? '-' : r.budgetMax + ' dB', '') +
      kpi(t('r.remaining'), r.remaining === null ? '-' : r.remaining.toFixed(2) + ' dB',
        r.remaining === null ? '' : (r.remaining >= 0 ? 'pos' : 'neg')) +
      kpi(t('r.maxDist'), r.maxDistanceKm === null ? '-' : r.maxDistanceKm.toFixed(2) + ' km', '') +
      kpi(t('r.maxRatio'), r.maxFittingRatio ? '1x' + r.maxFittingRatio : '-', '') +
      '</div>';

    var advice = '';
    if (r.verdict === 'fail') {
      advice = '<div class="callout warn"><strong>' + esc(t('r.fail')) + '.</strong> ' +
        esc(String(Math.abs(r.remaining))) + ' dB over the class budget at 1x' + r.effectiveRatio +
        '. Drop to 1x' + (r.maxFittingRatio || '?') + ', shorten the feeder, or move to a higher class port.</div>';
    } else if (r.verdict === 'pass') {
      advice = '<div class="callout good"><strong>' + esc(t('r.pass')) + '.</strong> ' +
        esc(r.remaining.toFixed(2)) + ' dB of class budget left at 1x' + r.effectiveRatio + '.' +
        (r.maxFittingRatio && r.maxFittingRatio > r.effectiveRatio
          ? ' A 1x' + r.maxFittingRatio + ' split would still fit on this design.'
          : '') + '</div>';
    } else {
      advice = '<div class="callout">' + esc(t('r.noQuote')) + '</div>';
    }

    var html = head(t('tab.pon'));
    html += '<div class="verdict">' + verdictBadge(r.verdict, r.total) + '</div>';
    html += kpis;
    html += '<h3>' + esc(t('r.breakdown')) + '</h3>';
    html += renderTable(r.items, extra);
    html += '<div class="note">Theoretical split loss at 1x' + r.effectiveRatio + ': ' +
      r.theoreticalSplitLoss.toFixed(2) + ' dB. Actual insertion loss depends on the splitter datasheet.</div>';
    html += '<h3>' + esc(t('r.advice')) + '</h3>' + advice;
    html += '<h3>' + esc(t('r.reco')) + '</h3>' + prodCards(['ponopm', 'opm']);
    html += '<h3>' + esc(t('r.quote')) + '</h3>' + quoteBlock(['ponopm', 'opm'],
      'PON ' + val('pon-type') + ' 1x' + r.effectiveRatio + ', class budget ' + (r.budgetMax === null ? 'n/a' : r.budgetMax + ' dB'));
    html += '<div class="note" style="margin-top:10px">' + esc(t('f.sources')) + '</div>';
    html += '</div>';

    var summary = 'PON power budget - ' + val('pon-type') + ' 1x' + r.effectiveRatio + String.fromCharCode(10) +
      'Splitter insertion loss ' + r.splitterInsertionLoss.toFixed(2) + ' dB (theoretical ' +
      r.theoreticalSplitLoss.toFixed(2) + ' dB)' + String.fromCharCode(10) +
      'Total ' + r.total.toFixed(2) + ' dB' +
      (r.budgetMax === null ? '' : ', class budget ' + r.budgetMax + ' dB, margin left ' + r.remaining.toFixed(2) + ' dB');

    return { html: html, summary: summary };
  }

  function renderOtdr() {
    var pulseSel = val('otdr-pulse');
    var pulse = pulseSel === 'custom' ? G.num(val('otdr-pulsecustom'), 100) : G.num(pulseSel, 100);
    var r = G.computeOtdrDeadZone({
      pulseWidthNs: pulse,
      indexOfRefraction: numv('otdr-n')
    });
    var maxPulse = G.maxPulseForDeadZone({
      indexOfRefraction: numv('otdr-n'),
      maxDeadZoneM: numv('otdr-maxdz')
    });

    var kpis = '<div class="kpis">' +
      kpi(t('o.deadZone'), r.deadZoneM + ' m', '') +
      kpi(t('o.resolution'), r.resolutionM + ' m', '') +
      kpi(t('o.launch'), r.launchFiberM + ' m', '') +
      kpi(t('o.maxPulse'), maxPulse + ' ns', '') +
      '</div>';

    var html = head(t('tab.otdr'));
    html += '<div class="verdict"><span class="badge pass">' + esc(pulse + ' ns pulse') + '</span>' +
      '<span class="big">' + r.deadZoneM + ' <small>m dead zone</small></span></div>';
    html += kpis;
    html += '<div class="callout">' + esc(t('o.explain')) + '</div>';
    html += '<h3>' + esc(t('r.reco')) + '</h3>' + prodCards(['otdr', 'lightsource']);
    html += '<h3>' + esc(t('r.quote')) + '</h3>' + quoteBlock(['otdr', 'lightsource'],
      'OTDR pulse width ' + pulse + ' ns, target dead zone ' + val('otdr-maxdz') + ' m');
    html += '<div class="note" style="margin-top:10px">Dead zone estimated from pulse width and group index: ' +
      'distance = pulse width x speed of light in fiber / 2. Group index ' + r.indexOfRefraction +
      ' gives ' + r.speedOfLightInFiber + ' m/s in fiber.</div>';
    html += '</div>';

    var summary = 'OTDR dead zone - ' + pulse + ' ns pulse, group index ' + r.indexOfRefraction +
      String.fromCharCode(10) + 'Event dead zone ' + r.deadZoneM + ' m, resolvable spacing ' + r.resolutionM +
      ' m, minimum launch fibre ' + r.launchFiberM + ' m';

    return { html: html, summary: summary };
  }

  function buildTaskList() {
    var box = byId('task-list');
    if (!box) { return; }
    var html = '';
    for (var i = 0; i < TASKS.length; i++) {
      var tk = TASKS[i];
      html += '<div class="task' + (tk.id === selectedTask ? ' sel' : '') + '" data-task="' + tk.id + '">' +
        '<div><div class="tn">' + esc(tkTitle(tk)) + '</div><div class="td">' + esc(tkDesc(tk)) + '</div></div></div>';
    }
    box.innerHTML = html;
    var nodes = box.querySelectorAll('.task');
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].addEventListener('click', function (e) {
        var id = e.currentTarget.getAttribute('data-task');
        selectedTask = id;
        buildTaskList();
        render();
      });
    }
  }

  function renderSelector() {
    var tk = null;
    for (var i = 0; i < TASKS.length; i++) { if (TASKS[i].id === selectedTask) { tk = TASKS[i]; } }
    if (!tk) { tk = TASKS[0]; }
    var html = head(tkTitle(tk));
    html += '<div class="note" style="margin-bottom:10px">' + esc(tkDesc(tk)) + '</div>';
    html += prodCards(tk.cat);
    html += '<h3>' + esc(t('r.quote')) + '</h3>' + quoteBlock(tk.cat, tkTitle(tk));
    html += '</div>';
    var summary = 'Instrument recommendation - ' + tkTitle(tk) + String.fromCharCode(10) +
      tk.cat.map(function (c) { return PRODUCTS[c].name + ': ' + PRODUCTS[c].models.map(function (m) { return m.name; }).join(', '); }).join(String.fromCharCode(10));
    return { html: html, summary: summary };
  }

  function render() {
    var box = byId('results');
    if (!box) { return; }
    var out;
    if (currentTab === 'linkloss') { out = renderLinkLoss(); }
    else if (currentTab === 'pon') { out = renderPon(); }
    else if (currentTab === 'otdr') { out = renderOtdr(); }
    else { out = renderSelector(); }
    box.innerHTML = out.html + actionBar(out.summary);
    bindResultActions(out.summary);
    save();
  }

  function save() {
    try {
      var ids = ['ll-project', 'll-tech', 'll-date', 'll-fiber', 'll-wl', 'll-atten', 'll-len',
        'll-conn', 'll-connloss', 'll-splice', 'll-spliceloss', 'll-patch', 'll-patchloss',
        'll-split', 'll-splitcustom', 'll-margin', 'll-budget', 'll-measured',
        'pon-type', 'pon-class', 'pon-budgetmax', 'pon-topo', 'pon-ratio', 'pon-ratioa', 'pon-ratiob',
        'pon-fiber', 'pon-wl', 'pon-len', 'pon-conn', 'pon-connloss', 'pon-splice', 'pon-spliceloss', 'pon-margin',
        'otdr-pulse', 'otdr-pulsecustom', 'otdr-n', 'otdr-maxdz'];
      var data = { lang: lang, misc: miscItems, selectedTask: selectedTask };
      for (var i = 0; i < ids.length; i++) {
        var el = byId(ids[i]);
        if (el) { data[ids[i]] = el.value; }
      }
      window.localStorage.setItem('gytk-v1', JSON.stringify(data));
    } catch (e) { /* storage may be unavailable */ }
  }

  function restore() {
    try {
      var raw = window.localStorage.getItem('gytk-v1');
      if (!raw) { return; }
      var data = JSON.parse(raw);
      if (data.lang) { lang = data.lang; }
      if (data.misc && data.misc.length) { miscItems = data.misc; }
      if (data.selectedTask) { selectedTask = data.selectedTask; }
      if (data['pon-class']) { pendingPonClass = data['pon-class']; }
      for (var key in data) {
        if (!Object.prototype.hasOwnProperty.call(data, key)) { continue; }
        if (key === 'lang' || key === 'misc' || key === 'selectedTask') { continue; }
        var el = byId(key);
        if (el && typeof data[key] === 'string') { el.value = data[key]; }
      }
    } catch (e) { /* ignore */ }
  }

  function refreshPonClasses() {
    var type = val('pon-type');
    var sel = byId('pon-class');
    var wrap = byId('pon-budget-wrap');
    var list = G.PON_CLASSES[type] || [];
    var current = sel.value || pendingPonClass || '';
    sel.innerHTML = '';
    if (list.length) {
      wrap.hidden = true;
      for (var i = 0; i < list.length; i++) {
        var opt = document.createElement('option');
        opt.value = list[i].id;
        opt.textContent = list[i].label + ' (' + list[i].min + '-' + list[i].max + ' dB)';
        sel.appendChild(opt);
      }
      var found = false;
      for (var k = 0; k < list.length; k++) { if (list[k].id === current) { found = true; } }
      if (found) {
        sel.value = current;
      } else {
        var fallback = 'cplus';
        var hasFallback = false;
        for (var m = 0; m < list.length; m++) { if (list[m].id === fallback) { hasFallback = true; } }
        sel.value = hasFallback ? fallback : list[0].id;
      }
      pendingPonClass = sel.value;
    } else {
      wrap.hidden = false;
      var opt2 = document.createElement('option');
      opt2.value = '';
      opt2.textContent = 'Manual budget';
      sel.appendChild(opt2);
    }
  }

  function syncVisibility() {
    var custom = val('ll-fiber') === 'custom';
    byId('ll-atten-wrap').hidden = !custom;
    var customPulse = val('otdr-pulse') === 'custom';
    byId('otdr-pulse-wrap').hidden = !customPulse;
    var cascade = val('pon-topo') === 'cascade';
    byId('pon-cascade-wrap').hidden = !cascade;
    byId('pon-cascade-a-wrap').hidden = !cascade;
    byId('pon-ratio-wrap').hidden = cascade;
  }

  function renderMiscList() {
    var box = byId('ll-misc-list');
    if (!box) { return; }
    var html = '';
    for (var i = 0; i < miscItems.length; i++) {
      html += '<div class="note" style="display:flex;gap:8px;align-items:center;margin:4px 0">' +
        '<span>' + esc(miscItems[i].label) + ' = ' + esc(miscItems[i].db) + ' dB</span>' +
        '<button type="button" class="btn ghost" style="padding:2px 8px;font-size:12px" data-misc="' + i + '">' +
        esc(t('f.remove')) + '</button></div>';
    }
    box.innerHTML = html;
    var btns = box.querySelectorAll('[data-misc]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function (e) {
        var idx = parseInt(e.currentTarget.getAttribute('data-misc'), 10);
        miscItems.splice(idx, 1);
        renderMiscList();
        render();
      });
    }
  }

  function init() {
    restore();
    refreshPonClasses();
    syncVisibility();
    renderMiscList();

    var tabs = document.querySelectorAll('nav.tabs button');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (e) {
        setTab(e.currentTarget.getAttribute('data-tab'));
      });
    }

    byId('lang-en').addEventListener('click', function () { lang = 'en'; applyLang(); });
    byId('lang-zh').addEventListener('click', function () { lang = 'zh'; applyLang(); });

    byId('ll-calc').addEventListener('click', function () { render(); });
    byId('ll-reset').addEventListener('click', function () {
      miscItems = [];
      renderMiscList();
      window.localStorage.removeItem('gytk-v1');
      window.location.reload();
    });

    byId('ll-misc-add').addEventListener('click', function () {
      var label = val('ll-misc-label');
      var db = val('ll-misc-db');
      if (label === '' && db === '') { return; }
      miscItems.push({ label: label, db: G.num(db, 0) });
      byId('ll-misc-label').value = '';
      byId('ll-misc-db').value = '';
      renderMiscList();
      render();
    });

    byId('pon-calc').addEventListener('click', function () { render(); });
    byId('pon-reset').addEventListener('click', function () {
      window.localStorage.removeItem('gytk-v1');
      window.location.reload();
    });

    byId('otdr-calc').addEventListener('click', function () { render(); });
    byId('otdr-reset').addEventListener('click', function () {
      window.localStorage.removeItem('gytk-v1');
      window.location.reload();
    });

    var changing = ['ll-fiber', 'll-wl', 'otdr-pulse', 'pon-type', 'pon-topo'];
    for (var c = 0; c < changing.length; c++) {
      byId(changing[c]).addEventListener('change', function (e) {
        if (e.currentTarget.id === 'pon-type') { refreshPonClasses(); }
        syncVisibility();
        render();
      });
    }

    var auto = ['ll-len', 'll-conn', 'll-connloss', 'll-splice', 'll-spliceloss', 'll-patch',
      'll-patchloss', 'll-split', 'll-splitcustom', 'll-margin', 'll-budget', 'll-measured',
      'pon-len', 'pon-conn', 'pon-connloss', 'pon-splice', 'pon-spliceloss', 'pon-margin',
      'pon-ratio', 'pon-ratioa', 'pon-ratiob', 'otdr-pulsecustom', 'otdr-n', 'otdr-maxdz'];
    for (var a = 0; a < auto.length; a++) {
      byId(auto[a]).addEventListener('change', function () { render(); });
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1') {
      document.body.classList.add('embed');
      var tabButtons = document.querySelectorAll('nav.tabs button');
      for (var q = 0; q < tabButtons.length; q++) {
        if (tabButtons[q].getAttribute('data-tab') !== 'linkloss') { tabButtons[q].hidden = true; }
      }
      var foot = document.querySelector('footer.bot');
      if (foot) { foot.hidden = true; }
      setTab('linkloss');
    }

    applyLang();
    setTab(currentTab);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
