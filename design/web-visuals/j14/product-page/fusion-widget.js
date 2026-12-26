(function(){
'use strict';

/* ── 1. Bilingual Dictionary ──────────────────────────────────────── */
const I18N = {
  en: {
    headerContext: 'J14 Product Experience',
    btnAudio: 'Beep',
    heroTitle: 'Measure with confidence.',
    heroSub: 'Operate the J14 step-by-step inside a real-scale 4.8 × 3.6 × 2.7 m room. See every shot become an exact spatial measurement.',
    heroMeta: '2D OCCLUDED INTERIOR · DEFAULT\n3D CUTAWAY & REAL FOOTAGE · LAZY',
    stageHeading: 'Measure the space',
    tab2D: 'Interior',
    tab3D: 'Cutaway',
    simNote: 'SIMULATED DIMENSIONS · NOT LIVE LASER OUTPUT',
    loading3D: 'Loading 3D architectural cutaway (12 KB)…',
    camIso: 'Isometric',
    camCorner: 'Corner POV',
    camPlan: 'High Plan',
    camSide: 'Side View',
    resultLabel: 'RESULT',
    btnReset: 'Reset',
    moveStart: 'Move start',
    deviceHeading: 'Virtual J14',
    devCapTitle: 'J14 actual key layout',
    devCapSub: 'Tap or hold the physical keys above.',
    assistDistTxt: '<strong>Tap</strong> measure · <strong>hold</strong> live MAX/MIN',
    assistModeTxt: '<strong>Tap</strong> next mode · <strong>hold</strong> rear/front datum',
    assistClrTxt: '<strong>Tap</strong> clear · <strong>hold</strong> power off/on',
    assistUnitTxt: '<strong>Tap</strong> add/sub · <strong>hold</strong> m · ft · in',
    cinemaTitle: 'See the actual J14 in use.',
    cinemaSub: 'Real unit footage loads strictly on demand (0 KB initial page cost). Opens cleanly in a focused modal player.',
    watchReal: 'Watch real operation',
    watchComm: 'Commercial 10s',
    modalReal: '01 · Real Operation + APP Sync (11s)',
    modalComm: '02 · Carpentry Commercial (10s)',
    lgDim: 'Captured dimension line',
    lgLaser: '635 nm aiming optical path',
    lgCalc: 'Calculated vertical / horizontal',
    lgArea: 'Occluded surface / volume',
    sp0k: 'Optical Accuracy',
    sp0d: 'Class II 635 nm (<1 mW), 0.1–3 s measuring time, 60 / 80 / 100 / 120 m SKUs.',
    sp1k: 'Body & Protection',
    sp1d: '≈150 g housing, electronic tilt sensor, 1100 mAh Type-C Li-ion (Y/YS) or 3 × AAA (D).',
    sp2k: 'Wi-Fi App & Compliance',
    sp2d: 'Syncs with GY-mfdmt app (YS). Factory ISO 9001:2015; Li-ion UN38.3 + MSDS.',
    sp3k: 'Factory & OEM Supply',
    sp3d: 'Shenzhen Kaiteng (since 2013, 2,600 m², 3 lines), 3-year warranty, laser logo OEM.',
    footerNote: 'Based on J14 Manual V1.1 & verified unit footage · Readings are simulated room examples.',
    tag2D: '2D · OCCLUDED INTERIOR',
    tag3D: '3D · INTERACTIVE CUTAWAY',
    distMeasure: 'DIST · Shoot leg',
    distAim: 'DIST · Aim laser',
    distLock: 'DIST · Lock reading',
    distRestart: 'DIST · New shot',
    distStopLive: 'DIST · Lock live',
    replay: '▶ Replay',
    stop: '■ Stop',
    datumRear: 'REAR (+115 mm)',
    datumFront: 'FRONT (0 mm)',
    unitCalc: 'calculated',
    unitDirect: 'direct',
    unitLive: 'live MAX/MIN',
    clip0Meta: 'CLIP 02 · 10s text-free Leica-grade carpentry & interior commercial',
    clip1Meta: 'CLIP 01 · 11s real handheld J14 paired live with GY-mfdmt smartphone app'
  },
  zh: {
    headerContext: 'J14 实景空间交互体验',
    btnAudio: '蜂鸣音',
    heroTitle: '每一次按测，都眼见为实。',
    heroSub: '在 4.8 × 3.6 × 2.7 m 真实比例房间内逐步操作 J14，观察每一次激光瞄准与锁存如何转化为准确空间读数。',
    heroMeta: '2D 家具遮挡实景 · 默认秒开\n3D 剖面与真机视频 · 按需加载',
    stageHeading: '空间实测视窗',
    tab2D: '实景 2D',
    tab3D: '3D 剖面',
    simNote: '模拟空间尺寸 · 非真实激光发射',
    loading3D: '正在按需加载 3D 建筑剖面引擎 (12 KB)…',
    camIso: '等轴测',
    camCorner: '拐角视角',
    camPlan: '高位俯视',
    camSide: '侧面立视',
    resultLabel: '计算结果',
    btnReset: '复位',
    moveStart: '移动起测点',
    deviceHeading: 'J14 虚拟真机',
    devCapTitle: 'J14 实体按键 1:1 布局',
    devCapSub: '直接点击或长按上方真机物理按键。',
    assistDistTxt: '<strong>短按</strong> 测量 · <strong>长按</strong> 连续 MAX/MIN',
    assistModeTxt: '<strong>短按</strong> 切换模式 · <strong>长按</strong> 前后基准',
    assistClrTxt: '<strong>短按</strong> 清除 · <strong>长按</strong> 开关机',
    assistUnitTxt: '<strong>短按</strong> 加减运算 · <strong>长按</strong> m · ft · in',
    cinemaTitle: '观看 J14 真机实拍操作。',
    cinemaSub: '视频严格按需加载（首屏 0 KB 流量），点击居中弹窗播放，不打乱当前页面视线。',
    watchReal: '观看真机实操 + APP',
    watchComm: '10 秒商业展示片',
    modalReal: '01 · 真机实操 + GY-mfdmt 同步 (11s)',
    modalComm: '02 · 木工与室内商业片 (10s)',
    lgDim: '已锁存尺寸线',
    lgLaser: '635 nm 激光瞄准光路',
    lgCalc: '自动解算垂直 / 水平边',
    lgArea: '家具遮挡面积 / 体积包络',
    sp0k: '光学精度',
    sp0d: 'Class II 635 nm (<1 mW)，0.1–3 s 测量时间，60 / 80 / 100 / 120 m 四档可选。',
    sp1k: '机身与防护',
    sp1d: '115 × 50 × 25 mm · 约 150 g，电子倾角，1100 mAh Type-C 锂电 (Y/YS) 或 3×AAA (D)。',
    sp2k: 'Wi-Fi 互联与合规',
    sp2d: 'KT-J14 热点直连 GY-mfdmt APP (YS)；工厂 ISO 9001:2015，锂电具备 UN38.3 + MSDS。',
    sp3k: '源头工厂与 OEM',
    sp3d: '深圳开腾通信（2013 年起，2,600 m² 厂房 3 条产线），3 年质保，10 台起激光镭雕定制。',
    footerNote: '依据 J14 说明书 V1.1 与真机实拍视频构建 · 空间读数为标准房间示意。',
    tag2D: '2D · 家具遮挡实景',
    tag3D: '3D · 建筑剖面空间',
    distMeasure: 'DIST · 发射测量',
    distAim: 'DIST · 激光瞄准',
    distLock: 'DIST · 锁存读数',
    distRestart: 'DIST · 重新测量',
    distStopLive: 'DIST · 锁存当前',
    replay: '▶ 自动演示',
    stop: '■ 停止',
    datumRear: '后基准 (+115 mm)',
    datumFront: '前基准 (0 mm)',
    unitCalc: '自动解算',
    unitDirect: '直测读数',
    unitLive: '连续极值追踪',
    clip0Meta: '片段 02 · 10 秒无字精剪木工与室内商业展示片 (16:9)',
    clip1Meta: '片段 01 · 11 秒真机实拍操作与 GY-mfdmt 手机 APP 同步实录'
  }
};

/* ── 2. Video Clip Manifest (Zero-KB initial; bundler injects dataSrc) ─ */
const VIDEO_CLIPS = [
  { id: 'comm', src: './videos/J14-10s.mp4', metaKey: 'clip0Meta' },
  { id: 'real', src: './videos/j14-real-operation.mp4', metaKey: 'clip1Meta' }
];

/* ── 3. True Left-to-Right & Perimeter 3D Room Geometry (4.8×3.6×2.7m) ─ */
const L = 4.8, W = 3.6, H = 2.7;
const A = [0,0,0], B = [L,0,0], C = [L,W,0], D = [0,W,0], E = [0,W,H], F = [L,W,H], G = [L,0,H];
const dist3 = (a, b) => Math.hypot(b[0]-a[0], b[1]-a[1], b[2]-a[2]);
const lerp3 = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];

// Perpendicular left-to-right reference anchors (crystal-clear open triangles in 2D & 3D!)
const PY_O = [0.22, 0.53, 1.05];
const PY_HI = [L, 0.53, H];      // ceiling on right wall (dz = +1.65 m)
const PY_UP = [L, 0.53, 1.85];   // upper wall point (dz = +0.80 m)
const PY_MID = [L, 0.53, 1.05];  // horizontal 90° point (dx = 4.58 m)
const PY_LOW = [L, 0.53, 0.00];  // floor corner (dz = -1.05 m)

const MODES = [
  {
    id: 'single', num: '01',
    shortEn: 'Distance', shortZh: '单次测距',
    titleEn: 'Single distance', titleZh: '单次直线测距',
    unitType: 'len', tilt: 0.0,
    icon: '<path d="M2 10H18M2 6v8M18 6v8" stroke="currentColor" stroke-width="1.6"/>',
    plan(st) {
      return [{ from: [st.offset, 0, 0.02], to: [L, 0, 0.02], labelEn: 'Distance', labelZh: '墙距' }];
    },
    calc(reads) { return reads[0]; },
    formula(reads, res, fmt, st) {
      if (st.lastArith) {
        const a = st.lastArith;
        const sym = a.op === 1 ? '+' : '−';
        return `${fmt(a.prev, 'len')} ${sym} ${fmt(a.cur, 'len')} = ${fmt(a.res, 'len')}`;
      }
      return `${st.datum === 'front' ? 'Front datum (−115 mm)' : 'Rear datum (+115 mm)'} · ${fmt(res, 'len')}`;
    }
  },
  {
    id: 'area', num: '02',
    shortEn: 'Area', shortZh: '面积测量',
    titleEn: 'Floor area', titleZh: '室内地面面积',
    unitType: 'area', tilt: 0.0,
    icon: '<rect x="3" y="4" width="14" height="12" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 4l14 12" stroke="currentColor" stroke-width="1" stroke-opacity="0.4"/>',
    plan() {
      return [
        { from: [0, 0, 0.02], to: [L, 0, 0.02], labelEn: 'Length', labelZh: '长度 L' },
        { from: [L, 0, 0.02], to: [L, W, 0.02], labelEn: 'Width', labelZh: '宽度 W' }
      ];
    },
    calc(r) { return r[0] * r[1]; },
    formula(r, res, fmt) { return `${fmt(r[0],'len')} × ${fmt(r[1],'len')} = ${fmt(res,'area')}`; }
  },
  {
    id: 'volume', num: '03',
    shortEn: 'Volume', shortZh: '体积测量',
    titleEn: 'Room volume', titleZh: '房间三维体积',
    unitType: 'vol', tilt: 0.0,
    icon: '<polygon points="10,2 18,6 18,14 10,18 2,14 2,6" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="2,6 10,10 18,6" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="10" y1="10" x2="10" y2="18" stroke="currentColor" stroke-width="1.3"/>',
    plan() {
      return [
        { from: [0, 0, 0.02], to: [L, 0, 0.02], labelEn: 'Length', labelZh: '长度 L' },
        { from: [L, 0, 0.02], to: [L, W, 0.02], labelEn: 'Width', labelZh: '宽度 W' },
        { from: [L, W, 0], to: [L, W, H], labelEn: 'Height', labelZh: '层高 H' }
      ];
    },
    calc(r) { return r[0] * r[1] * r[2]; },
    formula(r, res, fmt) { return `${fmt(r[0],'len')} × ${fmt(r[1],'len')} × ${fmt(r[2],'len')} = ${fmt(res,'vol')}`; }
  },
  {
    id: 'pyth1', num: '04',
    shortEn: 'Pyth. 1', shortZh: '单次勾股',
    titleEn: 'Indirect height · one triangle', titleZh: '单次勾股测高',
    unitType: 'len', tilt: 19.8,
    icon: '<polygon points="3,16 17,16 17,4" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="12.5" width="3.5" height="3.5" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    plan() {
      return [
        { from: PY_O, to: PY_HI, labelEn: 'Hypotenuse', labelZh: '斜边 c' },
        { from: PY_O, to: PY_MID, labelEn: 'Horizontal', labelZh: '水平边 b' }
      ];
    },
    calc(r) { return Math.sqrt(Math.max(0, r[0]*r[0] - r[1]*r[1])); },
    calcSeg: { from: PY_MID, to: PY_HI },
    triPoly: [PY_O, PY_MID, PY_HI],
    rightAngle: { corner: PY_MID, u: [-0.36, 0, 0], v: [0, 0, 0.36] },
    formula(r, res, fmt) { return `√(${fmt(r[0],'len',true)}² − ${fmt(r[1],'len',true)}²) = ${fmt(res,'len')}`; }
  },
  {
    id: 'pyth2a', num: '05',
    shortEn: 'Pyth. 2A', shortZh: '二次勾股加',
    titleEn: 'Indirect height · two triangles', titleZh: '二次勾股（相加全高）',
    unitType: 'len', tilt: 19.8,
    icon: '<polygon points="3,10 17,3 17,17" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.5"/>',
    plan() {
      return [
        { from: PY_O, to: PY_HI, labelEn: 'Upper slant', labelZh: '上斜边 a' },
        { from: PY_O, to: PY_MID, labelEn: 'Horizontal', labelZh: '水平边 b' },
        { from: PY_O, to: PY_LOW, labelEn: 'Lower slant', labelZh: '下斜边 c' }
      ];
    },
    calc(r) { return Math.sqrt(Math.max(0, r[0]*r[0] - r[1]*r[1])) + Math.sqrt(Math.max(0, r[2]*r[2] - r[1]*r[1])); },
    calcSeg: { from: PY_LOW, to: PY_HI },
    triPoly: [PY_O, PY_LOW, PY_HI],
    rightAngle: { corner: PY_MID, u: [-0.36, 0, 0], v: [0, 0, 0.36] },
    formula(r, res, fmt) { return `√(a²−b²) + √(c²−b²) = ${fmt(res,'len')}`; }
  },
  {
    id: 'pyth2b', num: '06',
    shortEn: 'Pyth. 2B', shortZh: '二次勾股减',
    titleEn: 'Indirect height · difference', titleZh: '二次勾股（局部相减）',
    unitType: 'len', tilt: 19.8,
    icon: '<polygon points="3,16 17,3 17,11" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3" y1="16" x2="17" y2="16" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.5"/>',
    plan() {
      return [
        { from: PY_O, to: PY_HI, labelEn: 'Upper slant', labelZh: '上斜边 a' },
        { from: PY_O, to: PY_MID, labelEn: 'Horizontal', labelZh: '水平边 b' },
        { from: PY_O, to: PY_UP, labelEn: 'Lower slant', labelZh: '中斜边 c' }
      ];
    },
    calc(r) { return Math.sqrt(Math.max(0, r[0]*r[0] - r[1]*r[1])) - Math.sqrt(Math.max(0, r[2]*r[2] - r[1]*r[1])); },
    calcSeg: { from: PY_UP, to: PY_HI },
    auxDrop: { from: PY_MID, to: PY_UP },
    triPoly: [PY_O, PY_UP, PY_HI],
    rightAngle: { corner: PY_MID, u: [-0.34, 0, 0], v: [0, 0, 0.34] },
    formula(r, res, fmt) { return `√(a²−b²) − √(c²−b²) = ${fmt(res,'len')}`; }
  },
  {
    id: 'autoh', num: '07',
    shortEn: 'Auto level', shortZh: '自动水平',
    titleEn: 'Automatic horizontal', titleZh: '自动水平（一键越障）',
    unitType: 'len', tilt: 19.8,
    icon: '<line x1="3" y1="15" x2="17" y2="5" stroke="currentColor" stroke-width="1.6"/><line x1="3" y1="15" x2="17" y2="15" stroke="currentColor" stroke-width="1.6"/><path d="M9.5,15 A6.5,6.5 0 0 0 8.5,11.2" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    plan() {
      return [{ from: PY_O, to: PY_HI, labelEn: 'Slant', labelZh: '斜距' }];
    },
    calc(r) { return r[0] * ((PY_HI[0] - PY_O[0]) / dist3(PY_O, PY_HI)); },
    calcSeg: { from: PY_O, to: PY_MID },
    auxSeg: { from: PY_MID, to: PY_HI, val: 1.650 },
    triPoly: [PY_O, PY_MID, PY_HI],
    rightAngle: { corner: PY_MID, u: [-0.34, 0, 0], v: [0, 0, 0.34] },
    formula(r, res, fmt) { return `${fmt(r[0],'len',true)} × cos(19.8°) = ${fmt(res,'len')}`; }
  },
  {
    id: 'autov', num: '08',
    shortEn: 'Auto vertical', shortZh: '自动垂直',
    titleEn: 'Automatic vertical', titleZh: '自动垂直（两枪测高）',
    unitType: 'len', tilt: 19.8,
    icon: '<line x1="3" y1="10" x2="16" y2="3" stroke="currentColor" stroke-width="1.5"/><line x1="3" y1="10" x2="16" y2="17" stroke="currentColor" stroke-width="1.5"/><line x1="16" y1="3" x2="16" y2="17" stroke="currentColor" stroke-width="1.8"/>',
    plan() {
      return [
        { from: PY_O, to: PY_HI, labelEn: 'Upper slant', labelZh: '仰测斜边' },
        { from: PY_O, to: PY_LOW, labelEn: 'Lower slant', labelZh: '俯测斜边' }
      ];
    },
    calc(r) {
      return r[0] * ((PY_HI[2] - PY_O[2]) / dist3(PY_O, PY_HI)) +
             r[1] * ((PY_O[2] - PY_LOW[2]) / dist3(PY_O, PY_LOW));
    },
    calcSeg: { from: PY_LOW, to: PY_HI },
    triPoly: [PY_O, PY_LOW, PY_HI],
    formula(r, res, fmt) { return `d₁·sin(19.8°) + d₂·sin(12.9°) = ${fmt(res,'len')}`; }
  }
];

/* ── 4. Shared Renderer-Independent State Machine ─────────────────── */
const state = {
  lang: 'en',
  view: '2d',
  modeIdx: 0,        // Starts cleanly on 01 Distance (READY) so user actually shoots step-by-step!
  reads: [],         // Captured readings in meters
  result: null,      // Computed final result in meters / m² / m³
  power: true,
  aim: false,
  busy: false,       // True during crisp 360 ms optical capture
  live: false,       // Continuous MAX/MIN tracking
  liveMax: 0,
  liveMin: 0,
  twoTap: false,     // false = snappy 1-tap shoot; true = authentic 2-tap aim→lock
  unit: 'm',         // 'm' | 'ft' | 'in'
  datum: 'rear',     // 'rear' (+115mm) | 'front' (0mm)
  offset: 0.0,       // Move start in meters (active on Distance / Live)
  arithOp: 0,        // 0 = none, 1 = ADD +, -1 = SUB -
  arithPrev: null,
  lastArithText: '',
  audioOn: false,
  replayToken: 0,
  replayActive: false,
  liveTimer: null,
  captureTimer: null,
  threeLoaded: false,
  threeLoading: false,
  camAz: 225,
  camEl: 32,
  clipIdx: 1
};

/* ── 5. DOM References ────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const stageVp = $('stageVp');
const layer2D = $('layer2D');
const layer3D = $('layer3D');
const scene3dSvg = $('scene3dSvg');
const svgFloor = $('svgFloor');
const svgSpace = $('svgSpace');
const svgLines = $('svgLines');
const svgMiniDevice = $('svgMiniDevice');
const svgLabels = $('svgLabels');
const vpTagMode = $('vpTagMode');
const vpTagView = $('vpTagView');
const lazyMask = $('lazyMask');
const camStrip = $('camStrip');
const camInfo = $('camInfo');
const modeGrid = $('modeGrid');
const readoutStatus = $('readoutStatus');
const readoutTitle = $('readoutTitle');
const readoutDesc = $('readoutDesc');
const stepChips = $('stepChips');
const readoutFormula = $('readoutFormula');
const resultVal = $('resultVal');
const resultUnit = $('resultUnit');
const distBtnText = $('distBtnText');
const replayBtnText = $('replayBtnText');
const btnReplay = $('btnReplay');
const startSlider = $('startSlider');
const startVal = $('startVal');
const moveStartWrap = $('moveStartWrap');
const datumLabel = $('datumLabel');
const lcdBacklight = $('lcdBacklight');
const lcdG = $('lcdG');
const hwDist = $('hwDist');
const videoModal = $('videoModal');
const modalVideo = $('modalVideo');
const modalMeta = $('modalMeta');
const payloadStatus = $('payloadStatus');

/* ── 6. Audio Piezo Beep ──────────────────────────────────────────── */
let audioCtx = null;
function beep(freq = 2850, dur = 0.05) {
  if (!state.audioOn || !state.power) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'square'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.03, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

/* ── 7. Unit Formatting & Physical Datum Reading ──────────────────── */
function fmtVal(meters, kind = 'len', numOnly = false) {
  let factor = 1, suffix = 'm';
  if (kind === 'unitOnly') {
    return state.unit === 'ft' ? 'ft' : (state.unit === 'in' ? 'in' : 'm');
  }
  if (state.unit === 'ft') {
    if (kind === 'len') { factor = 3.28084; suffix = 'ft'; }
    else if (kind === 'area') { factor = 10.76391; suffix = 'ft²'; }
    else if (kind === 'vol') { factor = 35.31467; suffix = 'ft³'; }
  } else if (state.unit === 'in') {
    if (kind === 'len') { factor = 39.37008; suffix = 'in'; }
    else if (kind === 'area') { factor = 10.76391; suffix = 'ft²'; }
    else if (kind === 'vol') { factor = 35.31467; suffix = 'ft³'; }
  } else {
    if (kind === 'area') suffix = 'm²';
    if (kind === 'vol') suffix = 'm³';
  }
  const v = meters * factor;
  const dec = (state.unit === 'in' && kind === 'len') ? 1 : (v >= 100 ? 2 : 3);
  if (numOnly) return v.toFixed(dec);
  return `${v.toFixed(dec)} ${suffix}`;
}

function legReading(leg) {
  const raw = dist3(leg.from, leg.to);
  // Real physical 115 mm body offset in Single Distance when switched to Front datum!
  const deduct = (state.modeIdx === 0 && state.datum === 'front') ? 0.115 : 0;
  return Math.max(0, raw - deduct);
}

/* ── 8. 1:1 Ice-Blue All-7-Segment LCD Renderer (Real Video Match) ── */
const SEG_MAP = {
  '0': [1,1,1,1,1,1,0], '1': [0,1,1,0,0,0,0], '2': [1,1,0,1,1,0,1],
  '3': [1,1,1,1,0,0,1], '4': [0,1,1,0,0,1,1], '5': [1,0,1,1,0,1,1],
  '6': [1,0,1,1,1,1,1], '7': [1,1,1,0,0,0,0], '8': [1,1,1,1,1,1,1],
  '9': [1,1,1,1,0,1,1], '-': [0,0,0,0,0,0,1], ' ': [0,0,0,0,0,0,0]
};
const SEG_P = [
  '4,0 22,0 18,5 8,5',
  '23,2 26,6 24,22 21,24 19,20 20,6',
  '21,26 24,28 22,44 19,47 17,43 18,29',
  '4,48 8,43 18,43 21,48',
  '2,28 5,26 6,29 5,43 2,46 0,43',
  '4,6 7,7 6,21 3,24 1,22 2,6',
  '5,24 8,21 18,21 21,24 18,27 8,27'
];

function drawSevenSegRow(str, rightX, topY, scale, showGhosts = true, slots = 4) {
  const clean = String(str).replace(/[^0-9.\- ]/g, '');
  const tokens = [];
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === '.') {
      if (tokens.length) tokens[tokens.length - 1].dot = true;
    } else {
      tokens.push({ ch: clean[i], dot: false });
    }
  }
  const nSlots = Math.max(slots, tokens.length);
  while (tokens.length < nSlots) tokens.unshift({ ch: ' ', dot: false });

  const pitch = 33 * scale;
  const startX = rightX - nSlots * pitch;
  let out = `<g transform="translate(${startX.toFixed(1)},${topY.toFixed(1)}) skewX(-6)">`;
  tokens.forEach((tk, idx) => {
    const mask = SEG_MAP[tk.ch] || SEG_MAP[' '];
    out += `<g transform="translate(${(idx * pitch).toFixed(1)},0) scale(${scale.toFixed(3)})">`;
    for (let s = 0; s < 7; s++) {
      const lit = mask[s] === 1;
      if (!lit && !showGhosts) continue;
      out += `<polygon points="${SEG_P[s]}" fill="#14233B" fill-opacity="${lit ? 0.92 : 0.055}"/>`;
    }
    if (tk.dot || showGhosts) {
      out += `<circle cx="28.5" cy="45.5" r="2.7" fill="#14233B" fill-opacity="${tk.dot ? 0.92 : 0.055}"/>`;
    }
    out += '</g>';
  });
  return out + '</g>';
}

function drawLcdUnit(uTxt, x, y, large = false) {
  const fs = large ? 32 : 23;
  if (uTxt.endsWith('²') || uTxt.endsWith('³')) {
    return `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${fs}" font-weight="700" fill="#14233B" fill-opacity="0.9">${uTxt.slice(0,-1)}<tspan dy="${large ? -13 : -9}" font-size="${large ? 20 : 14}">${uTxt.slice(-1)}</tspan></text>`;
  }
  return `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${fs}" font-weight="700" fill="#14233B" fill-opacity="0.9">${uTxt}</text>`;
}

function drawLcdModeIcon(modeId, stepIdx, complete) {
  const ink = '#14233B';
  const leg = i => (!complete && stepIdx === i)
    ? `stroke="${ink}" stroke-width="4.5" class="lcd-blink"`
    : `stroke="${ink}" stroke-width="2.5" stroke-opacity="0.86"`;

  if (modeId === 'single') return '';
  if (modeId === 'area') {
    return `<g transform="translate(90,262)">
      <rect x="0" y="0" width="56" height="44" fill="none" stroke="${ink}" stroke-opacity="0.28" stroke-width="2"/>
      <line x1="0" y1="44" x2="56" y2="44" ${leg(0)}/>
      <line x1="56" y1="0" x2="56" y2="44" ${leg(1)}/>
    </g>`;
  }
  if (modeId === 'volume') {
    return `<g transform="translate(86,255)">
      <polygon points="16,0 60,0 44,16 0,16" fill="none" stroke="${ink}" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="0" y1="16" x2="0" y2="54" stroke="${ink}" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="44" y1="16" x2="44" y2="54" stroke="${ink}" stroke-opacity="0.45" stroke-width="2.2"/>
      <line x1="0" y1="54" x2="44" y2="54" ${leg(0)}/>
      <line x1="44" y1="54" x2="60" y2="38" ${leg(1)}/>
      <line x1="60" y1="0" x2="60" y2="38" ${leg(2)}/>
    </g>`;
  }
  if (modeId === 'pyth1') {
    return `<g transform="translate(88,258)">
      <line x1="2" y1="50" x2="54" y2="4" ${leg(0)}/>
      <line x1="2" y1="50" x2="54" y2="50" ${leg(1)}/>
      <line x1="54" y1="4" x2="54" y2="50" stroke="${ink}" stroke-width="3" stroke-dasharray="5 4"/>
    </g>`;
  }
  if (modeId === 'pyth2a') {
    return `<g transform="translate(88,252)">
      <line x1="2" y1="30" x2="54" y2="2" ${leg(0)}/>
      <line x1="2" y1="30" x2="54" y2="30" ${leg(1)}/>
      <line x1="2" y1="30" x2="54" y2="58" ${leg(2)}/>
      <line x1="54" y1="2" x2="54" y2="58" stroke="${ink}" stroke-width="3" stroke-dasharray="5 4"/>
    </g>`;
  }
  if (modeId === 'pyth2b') {
    return `<g transform="translate(88,252)">
      <line x1="2" y1="58" x2="54" y2="2" ${leg(0)}/>
      <line x1="2" y1="58" x2="54" y2="58" ${leg(1)}/>
      <line x1="2" y1="58" x2="54" y2="30" ${leg(2)}/>
      <line x1="54" y1="2" x2="54" y2="30" stroke="${ink}" stroke-width="3.6" stroke-dasharray="5 3"/>
    </g>`;
  }
  if (modeId === 'autoh') {
    return `<g transform="translate(88,262)">
      <line x1="2" y1="44" x2="54" y2="6" ${leg(0)}/>
      <line x1="2" y1="44" x2="54" y2="44" stroke="${ink}" stroke-width="3.4"/>
      <path d="M22,44 A20,20 0 0 0 19,32" fill="none" stroke="${ink}" stroke-width="2.2"/>
    </g>`;
  }
  return `<g transform="translate(88,252)">
    <line x1="2" y1="30" x2="52" y2="4" ${leg(0)}/>
    <line x1="2" y1="30" x2="52" y2="56" ${leg(1)}/>
    <line x1="52" y1="4" x2="52" y2="56" stroke="${ink}" stroke-width="3.4"/>
  </g>`;
}

function renderRealLcd(m, legs, complete) {
  if (!state.power) {
    lcdBacklight.setAttribute('fill', 'url(#j14LcdOff)');
    lcdG.innerHTML = '';
    return;
  }
  lcdBacklight.setAttribute('fill', 'url(#j14LcdBg)');
  const ink = '#14233B';
  const laserLit = state.aim || state.busy || state.live;
  let s = '';

  // 1. Top-Left Rear/Front Datum Silhouette + Laser Emission Star
  s += `<g transform="translate(88,128)">`;
  if (laserLit) {
    s += `<g stroke="${ink}" stroke-width="2.6" stroke-linecap="round">
      <circle cx="14" cy="11" r="4.2" fill="${ink}" stroke="none"/>
      <line x1="14" y1="0" x2="14" y2="4"/><line x1="14" y1="18" x2="14" y2="22"/>
      <line x1="3" y1="11" x2="7" y2="11"/><line x1="21" y1="11" x2="25" y2="11"/>
      <line x1="6" y1="3" x2="9" y2="6"/><line x1="19" y1="16" x2="22" y2="19"/>
      <line x1="22" y1="3" x2="19" y2="6"/><line x1="6" y1="19" x2="9" y2="16"/>
    </g>`;
  }
  s += `<rect x="4" y="34" width="20" height="44" rx="2" fill="${ink}" fill-opacity="0.9"/>`;
  s += `<rect x="8" y="40" width="12" height="14" fill="#CBE0F4"/>`;
  if (state.datum === 'rear') {
    s += `<line x1="36" y1="78" x2="36" y2="14" stroke="${ink}" stroke-width="4.2"/>
      <polygon points="36,4 28,19 44,19" fill="${ink}"/>
      <line x1="4" y1="78" x2="42" y2="78" stroke="${ink}" stroke-width="3.5"/>`;
  } else {
    s += `<line x1="36" y1="34" x2="36" y2="10" stroke="${ink}" stroke-width="4.2"/>
      <polygon points="36,2 28,16 44,16" fill="${ink}"/>
      <line x1="4" y1="34" x2="42" y2="34" stroke="${ink}" stroke-width="3.5"/>`;
  }
  s += `</g>`;

  // 2. Speaker Icon
  s += `<g transform="translate(184,138)" fill="${ink}" stroke="${ink}" stroke-width="2.4">
    <polygon points="0,8 10,8 20,0 20,24 10,16 0,16" stroke="none"/>
    ${state.audioOn
      ? '<path d="M25,5 A10,10 0 0 1 25,19" fill="none"/><path d="M31,1 A16,16 0 0 1 31,23" fill="none"/>'
      : '<line x1="25" y1="6" x2="35" y2="18"/><line x1="35" y1="6" x2="25" y2="18"/>'}
  </g>`;

  // 3. 3-Bar Battery
  s += `<g transform="translate(234,139)">
    <rect x="0" y="0" width="52" height="24" rx="2" fill="none" stroke="${ink}" stroke-width="3"/>
    <rect x="52" y="6" width="6" height="12" fill="${ink}"/>
    <rect x="5" y="5" width="11" height="14" fill="${ink}"/>
    <rect x="20" y="5" width="11" height="14" fill="${ink}"/>
    <rect x="35" y="5" width="11" height="14" fill="${ink}"/>
  </g>`;

  // 4. Live 7-Segment Tilt Angle
  s += drawSevenSegRow(m.tilt.toFixed(1), 434, 134, 0.56, false, 3);
  s += `<circle cx="442" cy="139" r="3.4" fill="none" stroke="${ink}" stroke-width="2.4"/>`;

  // 5. Wi-Fi Signal Arcs
  s += `<g transform="translate(458,136)" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round">
    <path d="M0,7 A22,22 0 0 1 34,7"/>
    <path d="M6,14 A14,14 0 0 1 28,14"/>
    <circle cx="17" cy="22" r="2.8" fill="${ink}" stroke="none"/>
  </g>`;

  // Left Mode Wireframe Icon
  s += drawLcdModeIcon(m.id, state.reads.length, complete);

  const lenUnit = fmtVal(1, 'unitOnly');
  const resUnit = fmtVal(1, m.unitType === 'len' ? 'unitOnly' : m.unitType).split(' ').pop();

  if (state.live) {
    s += `<text x="176" y="252" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${ink}">MAX</text>`;
    s += drawSevenSegRow(fmtVal(state.liveMax, 'len', true), 454, 224, 1.08, false, 4);
    s += drawLcdUnit(lenUnit, 464, 276, false);

    s += `<text x="176" y="346" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${ink}">MIN</text>`;
    s += drawSevenSegRow(fmtVal(state.liveMin, 'len', true), 454, 318, 1.08, false, 4);
    s += drawLcdUnit(lenUnit, 464, 370, false);

    const cur = state.reads[0] != null ? state.reads[0] : legReading(legs[0]);
    s += drawSevenSegRow(fmtVal(cur, 'len', true), 446, 514, 1.88, true, 4);
    s += drawLcdUnit(lenUnit, 460, 604, true);
  } else {
    const rowY = [218, 308, 398];
    const maxHist = Math.min(3, legs.length);
    for (let r = 0; r < 3; r++) {
      if (state.arithOp && r === 0 && state.arithPrev !== null) {
        s += `<text x="176" y="252" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${ink}">${state.arithOp === 1 ? '+' : '−'}</text>`;
        s += drawSevenSegRow(fmtVal(state.arithPrev, 'len', true), 454, rowY[0], 1.12, false, 4);
        s += drawLcdUnit(lenUnit, 464, rowY[0] + 54, false);
      } else if (r < state.reads.length) {
        s += drawSevenSegRow(fmtVal(state.reads[r], 'len', true), 454, rowY[r], 1.12, false, 4);
        s += drawLcdUnit(lenUnit, 464, rowY[r] + 54, false);
      } else if (r < maxHist && !complete) {
        s += drawSevenSegRow('----', 454, rowY[r], 1.12, false, 4);
        s += drawLcdUnit(lenUnit, 464, rowY[r] + 54, false);
      }
    }

    if (complete && state.result !== null) {
      const numStr = fmtVal(state.result, m.unitType, true);
      const digits = numStr.replace('.', '').length;
      const sc = digits >= 6 ? 1.38 : (digits >= 5 ? 1.66 : 1.92);
      s += drawSevenSegRow(numStr, 444, 516, sc, true, Math.max(4, digits));
      s += drawLcdUnit(resUnit, 456, 606, true);
    } else if (state.reads.length > 0 && !state.aim && !state.busy) {
      const numStr = fmtVal(state.reads[state.reads.length - 1], 'len', true);
      const digits = numStr.replace('.', '').length;
      s += drawSevenSegRow(numStr, 444, 516, digits >= 5 ? 1.66 : 1.88, true, Math.max(4, digits));
      s += drawLcdUnit(lenUnit, 456, 606, true);
    } else {
      s += drawSevenSegRow('----', 444, 516, 1.88, true, 4);
      s += drawLcdUnit(lenUnit, 456, 606, true);
    }
  }
  lcdG.innerHTML = s;
}

/* ── 9. Unified 3D -> 2D Projection & Clean Sunlit Callouts ───────── */
function projectPt(p) {
  if (state.view === '3d' && state.threeLoaded && window.J143D) {
    return window.J143D.project(p);
  }
  return window.J14Photo.project(p);
}

function makeLightCallout(sx, sy, text, accent = '#2260AB', bold = false) {
  const fs = bold ? 12.5 : 11;
  const h = bold ? 25 : 21;
  const w = Math.max(bold ? 82 : 62, text.length * (fs * 0.62) + 18);
  const cx = Math.min(906 - w / 2, Math.max(14 + w / 2, sx));
  const cy = Math.min(548 - h / 2, Math.max(16 + h / 2, sy));
  const x0 = cx - w / 2, y0 = cy - h / 2;
  return `<g>
    <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${w.toFixed(1)}" height="${h}" fill="#FFFFFF" fill-opacity="0.94" stroke="#C7D2DE" stroke-width="1"/>
    <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="3" height="${h}" fill="${accent}"/>
    <text x="${(cx + 1.5).toFixed(1)}" y="${(cy + fs * 0.36).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${fs}" font-weight="${bold ? 700 : 600}" fill="${bold ? accent : '#1E1E1E'}">${text}</text>
  </g>`;
}

function drawMiniJ14(a, b, firing) {
  const pa = projectPt(a), pb = projectPt(b);
  const ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]) * 180 / Math.PI;
  return `<g transform="translate(${pa[0].toFixed(1)},${pa[1].toFixed(1)}) rotate(${ang.toFixed(1)})">
    <rect x="-2" y="-7" width="24" height="14" rx="2.5" fill="#2A2E34" stroke="#FFFFFF" stroke-width="1.2"/>
    <rect x="9" y="-4.5" width="10" height="9" rx="1" fill="#CBE0F4"/>
    <circle cx="4.5" cy="0" r="3.2" fill="#FF840C"/>
    ${firing ? '<circle cx="23.2" cy="0" r="2.1" fill="#E02424"/>' : ''}
  </g>`;
}

/* ── 10. Render Everything (Scene + Readout + Real Hardware LCD) ──── */
function renderAll() {
  const m = MODES[state.modeIdx];
  const legs = m.plan(state);
  const totalSteps = legs.length;
  const complete = state.result !== null && !state.live;
  const curStep = Math.min(state.reads.length, totalSteps - 1);
  const t = I18N[state.lang];

  if (state.view === '3d' && state.threeLoaded && window.J143D) {
    window.J143D.setView(state.camAz, state.camEl);
    scene3dSvg.innerHTML = window.J143D.markup();
    camInfo.textContent = `AZ ${Math.round(state.camAz)}° · EL ${Math.round(state.camEl)}° · ${state.lang === 'zh' ? '拖拽旋转视角' : 'Drag room to orbit'}`;
  }

  vpTagMode.textContent = `${m.num} / ${(state.lang === 'zh' ? m.shortZh : m.shortEn).toUpperCase()}`;
  vpTagView.textContent = state.view === '3d' ? t.tag3D : t.tag2D;
  datumLabel.textContent = state.datum === 'rear' ? t.datumRear : t.datumFront;

  // Move start ONLY enabled on Single Distance (physically honest!)
  const canMove = state.modeIdx === 0;
  startSlider.disabled = !canMove;
  moveStartWrap.classList.toggle('disabled', !canMove);
  startVal.textContent = `${state.offset.toFixed(2)} m`;

  hwDist.classList.toggle('cue', state.power && !complete && !state.live && !state.busy);

  renderRealLcd(m, legs, complete);

  svgFloor.innerHTML = '';
  svgSpace.innerHTML = '';
  svgLines.innerHTML = '';
  svgMiniDevice.innerHTML = '';
  svgLabels.innerHTML = '';

  if (!state.power) {
    readoutStatus.textContent = state.lang === 'zh' ? '已关机 · 长按 DIST 或 CLR/OFF 开机' : 'POWERED OFF · HOLD DIST OR CLR/OFF';
    readoutTitle.textContent = state.lang === 'zh' ? 'J14 已关机' : 'J14 Powered Off';
    readoutDesc.textContent = state.lang === 'zh' ? '长按右侧真机 CLR/OFF 或 DIST 键即可重新开机。' : 'Hold DIST or CLR/OFF on the virtual J14 to wake.';
    stepChips.innerHTML = '';
    readoutFormula.textContent = '';
    resultVal.textContent = 'OFF';
    resultUnit.textContent = '';
    distBtnText.textContent = state.lang === 'zh' ? '长按开机' : 'Power On';
    return;
  }

  const polyStr = pts => pts.map(p => projectPt(p).map(n => n.toFixed(1)).join(',')).join(' ');
  let floorHtml = '', spaceHtml = '', lineHtml = '', labelHtml = '';

  // A. Furniture-Occluded Floor Wash + 0.6 m Grid (Area / Volume complete)
  if ((m.id === 'area' || m.id === 'volume') && complete) {
    const maskAttr = state.view === '2d' ? ' mask="url(#floorOccMask)"' : '';
    let grid = '';
    for (let x = 0.6; x < L; x += 0.6) {
      const p1 = projectPt([x, 0, 0]), p2 = projectPt([x, W, 0]);
      grid += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#2260AB" stroke-opacity="0.22" stroke-width="0.9"/>`;
    }
    for (let y = 0.6; y < W; y += 0.6) {
      const p1 = projectPt([0, y, 0]), p2 = projectPt([L, y, 0]);
      grid += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#2260AB" stroke-opacity="0.22" stroke-width="0.9"/>`;
    }
    floorHtml += `<g${maskAttr}>
      <polygon points="${polyStr([A, B, C, D])}" fill="url(#floorWash)" stroke="#2260AB" stroke-width="1.5" stroke-opacity="0.75"/>
      ${grid}
    </g>`;
  }

  // B. Volume 3D Glass Prism (Aligned to true room corners!)
  if (m.id === 'volume' && complete) {
    const c0 = [0,0,H], c1 = G, c2 = F, c3 = E;
    spaceHtml += `
      <polygon points="${polyStr([D, C, F, E])}" fill="url(#prismWash)" stroke="#2260AB" stroke-opacity="0.34" stroke-width="1"/>
      <polygon points="${polyStr([B, C, F, G])}" fill="#2260AB" fill-opacity="0.06" stroke="#2260AB" stroke-opacity="0.34" stroke-width="1"/>
      <polygon points="${polyStr([c0, c1, c2, c3])}" fill="#78A8D8" fill-opacity="0.06" stroke="#2260AB" stroke-width="1.3" stroke-dasharray="6 4" stroke-opacity="0.72"/>
    `;
    [[A,c0],[B,c1],[D,c3]].forEach(([a,b]) => {
      const pa = projectPt(a), pb = projectPt(b);
      spaceHtml += `<line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}" stroke="#2260AB" stroke-width="1.15" stroke-dasharray="5 4" stroke-opacity="0.52"/>`;
    });
  }

  // C. Wide Left-to-Right Pythagorean / Tilt Plane & Right-Angle Square
  if (m.triPoly && complete) {
    spaceHtml += `<polygon points="${polyStr(m.triPoly)}" fill="#2260AB" fill-opacity="0.12" stroke="#2260AB" stroke-opacity="0.35" stroke-width="1"/>`;
  }
  if (m.rightAngle && (complete || state.reads.length >= 2)) {
    const c = m.rightAngle.corner, u = m.rightAngle.u, v = m.rightAngle.v;
    const p1 = [c[0]+u[0], c[1]+u[1], c[2]+u[2]];
    const p2 = [c[0]+u[0]+v[0], c[1]+u[1]+v[1], c[2]+u[2]+v[2]];
    const p3 = [c[0]+v[0], c[1]+v[1], c[2]+v[2]];
    spaceHtml += `<polyline points="${polyStr([p1, p2, p3])}" fill="none" stroke="#FF840C" stroke-width="1.8"/>`;
  }
  if (m.auxSeg && complete) {
    const pa = projectPt(m.auxSeg.from), pb = projectPt(m.auxSeg.to);
    spaceHtml += `<line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}" stroke="#2260AB" stroke-width="1.4" stroke-dasharray="5 4" stroke-opacity="0.72"/>`;
    labelHtml += makeLightCallout(pb[0] + 46, (pa[1] + pb[1]) / 2, fmtVal(m.auxSeg.val, 'len'), '#2260AB', false);
  }
  if (m.auxDrop && complete) {
    const pa = projectPt(m.auxDrop.from), pb = projectPt(m.auxDrop.to);
    spaceHtml += `<line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}" stroke="#FF840C" stroke-width="1.4" stroke-dasharray="4 4" stroke-opacity="0.72"/>`;
  }

  // D. Captured Legs, Active 635 nm Optical Beam, & Next Pending Guide
  for (let i = 0; i < totalSteps; i++) {
    const leg = legs[i];
    const isCaptured = i < state.reads.length;
    const isActiveLaser = (i === curStep) && (state.aim || state.busy || state.live);
    const isPendingGuide = !isCaptured && !isActiveLaser && i === curStep;
    if (!isCaptured && !isActiveLaser && !isPendingGuide) continue;

    // Physical Rear (+115mm) vs Front (0mm) start point shift on Distance!
    const refStart = (state.modeIdx === 0 && state.datum === 'front')
      ? lerp3(leg.from, leg.to, Math.min(0.115 / dist3(leg.from, leg.to), 1))
      : leg.from;
    const pa = projectPt(refStart), pb = projectPt(leg.to);

    if (isActiveLaser) {
      // Realistic razor-thin 635 nm crimson laser + pinpoint diffuse wall dot (NO cartoon particles!)
      const emitStart = (state.modeIdx === 0 && state.datum === 'rear')
        ? lerp3(leg.from, leg.to, Math.min(0.115 / dist3(leg.from, leg.to), 1))
        : refStart;
      const pe = projectPt(emitStart);
      lineHtml += `
        <line x1="${pe[0].toFixed(1)}" y1="${pe[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}"
          stroke="#D92020" stroke-width="1.45" stroke-opacity="0.94" ${state.aim && !state.busy && !state.live ? 'stroke-dasharray="7 5"' : ''} filter="url(#laserSoft)"/>
        <circle cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" r="7.2" fill="#E02424" fill-opacity="0.34" filter="url(#spotDiffuse)"/>
        <circle cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" r="2.6" fill="#FF3B30" stroke="#FFFFFF" stroke-width="0.9"/>
      `;
      if (state.live || state.busy) {
        const valNow = state.live ? (state.reads[0] || legReading(leg)) : legReading(leg);
        labelHtml += makeLightCallout((pa[0]+pb[0])/2, (pa[1]+pb[1])/2 - 20, fmtVal(valNow, 'len'), '#D92020', false);
      }
    } else if (isCaptured) {
      lineHtml += `
        <line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}"
          stroke="#2260AB" stroke-width="2.1" stroke-linecap="square"/>
        <circle cx="${pa[0].toFixed(1)}" cy="${pa[1].toFixed(1)}" r="3.0" fill="#FFFFFF" stroke="#2260AB" stroke-width="1.5"/>
        <circle cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" r="3.2" fill="#2260AB" stroke="#FFFFFF" stroke-width="1.2"/>
      `;
      // Collision-free label positioning across 2D & 3D
      let lx = (pa[0] + pb[0]) / 2;
      let ly = (pa[1] + pb[1]) / 2 - 17;
      if (m.id === 'volume' && i === 2) {
        lx = state.view === '2d' ? (pb[0] + 48) : (pb[0] - 54);
        ly = (pa[1] + pb[1]) / 2;
      } else if (m.id === 'area' && i === 1 || m.id === 'volume' && i === 1) {
        lx += 22; ly -= 6;
      } else if (m.id === 'pyth2a' || m.id === 'pyth2b' || m.id === 'pyth1' || m.id === 'autov') {
        const f = i === 0 ? 0.56 : (i === 1 ? 0.44 : 0.54);
        lx = pa[0] + (pb[0] - pa[0]) * f;
        ly = pa[1] + (pb[1] - pa[1]) * f + (i === 0 ? -16 : (i === 1 ? 15 : 18));
      }
      labelHtml += makeLightCallout(lx, ly, fmtVal(state.reads[i], 'len'), '#2260AB', false);
    } else if (isPendingGuide) {
      lineHtml += `
        <line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}"
          stroke="#2260AB" stroke-width="1.5" stroke-dasharray="6 5" stroke-opacity="0.7"/>
        <circle cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" r="3.4" fill="none" stroke="#2260AB" stroke-width="1.5"/>
      `;
    }
  }

  // E. Calculated Vertical / Horizontal Result Vector (Engineering Orange)
  if (m.calcSeg && complete) {
    const pa = projectPt(m.calcSeg.from), pb = projectPt(m.calcSeg.to);
    lineHtml += `
      <line x1="${pa[0].toFixed(1)}" y1="${pa[1].toFixed(1)}" x2="${pb[0].toFixed(1)}" y2="${pb[1].toFixed(1)}"
        stroke="#FF840C" stroke-width="3.2" stroke-linecap="square"/>
      <circle cx="${pa[0].toFixed(1)}" cy="${pa[1].toFixed(1)}" r="3.2" fill="#FF840C" stroke="#FFFFFF" stroke-width="1"/>
      <circle cx="${pb[0].toFixed(1)}" cy="${pb[1].toFixed(1)}" r="3.2" fill="#FF840C" stroke="#FFFFFF" stroke-width="1"/>
    `;
    const mx = (pa[0] + pb[0]) / 2 + (m.id === 'autoh' ? 0 : 50);
    const my = (pa[1] + pb[1]) / 2 + (m.id === 'autoh' ? 22 : 0);
    labelHtml += makeLightCallout(mx, my, fmtVal(state.result, 'len'), '#FF840C', true);
  }

  // Center Area / Volume Architectural Tag
  if ((m.id === 'area' || m.id === 'volume') && complete) {
    const anchor = m.id === 'area' ? [2.35, 1.85, 0.05] : [2.15, 1.95, 1.50];
    const p = projectPt(anchor);
    labelHtml += makeLightCallout(p[0], p[1], fmtVal(state.result, m.unitType), '#2260AB', true);
  }

  // F. Miniature J14 Physically Anchored at Current Step's Origin Point!
  const activeLeg = legs[curStep];
  svgMiniDevice.innerHTML = drawMiniJ14(activeLeg.from, activeLeg.to, state.aim || state.busy || state.live);

  svgFloor.innerHTML = floorHtml;
  svgSpace.innerHTML = spaceHtml;
  svgLines.innerHTML = lineHtml;
  svgLabels.innerHTML = labelHtml;

  // G. Update Quiet Readout Console
  const stepDisp = Math.min(state.reads.length + 1, totalSteps);
  const legName = state.lang === 'zh' ? activeLeg.labelZh : activeLeg.labelEn;

  readoutTitle.textContent = state.lang === 'zh' ? m.titleZh : m.titleEn;

  if (state.live) {
    readoutStatus.textContent = state.lang === 'zh' ? '连续追踪 · 实时 MAX / MIN' : 'CONTINUOUS · LIVE MAX / MIN';
    readoutDesc.textContent = state.lang === 'zh' ? '拖动「移动起测点」可实时观测极值变化，短按 DIST 锁存。' : 'Drag Move start to sweep distance live. Tap DIST or CLR to lock.';
    readoutFormula.textContent = `MAX ${fmtVal(state.liveMax, 'len')} · MIN ${fmtVal(state.liveMin, 'len')}`;
    resultVal.textContent = fmtVal(state.reads[0] || legReading(legs[0]), 'len', true);
    resultUnit.textContent = `${fmtVal(1, 'unitOnly')} · ${t.unitLive}`;
  } else if (complete) {
    readoutStatus.textContent = state.lang === 'zh' ? `已完成 · ${totalSteps} / ${totalSteps}` : `COMPLETE · ${totalSteps} OF ${totalSteps}`;
    readoutDesc.textContent = state.lang === 'zh' ? '计算完成。可按 CLR 重新测量，或点击上方切换其他模式。' : 'Calculation complete. Tap CLR to restart or choose another mode.';
    readoutFormula.textContent = m.formula(state.reads, state.result, fmtVal, state);
    resultVal.textContent = fmtVal(state.result, m.unitType, true);
    const u = fmtVal(1, m.unitType === 'len' ? 'unitOnly' : m.unitType).split(' ').pop();
    resultUnit.textContent = `${u} · ${totalSteps > 1 || m.calcSeg ? t.unitCalc : t.unitDirect}`;
  } else {
    readoutStatus.textContent = state.busy
      ? (state.lang === 'zh' ? `正在采集 · 第 ${stepDisp} / ${totalSteps} 步` : `CAPTURING · ${stepDisp} OF ${totalSteps}`)
      : state.aim
        ? (state.lang === 'zh' ? `激光瞄准 · 第 ${stepDisp} / ${totalSteps} 步` : `AIMING · ${stepDisp} OF ${totalSteps}`)
        : (state.lang === 'zh' ? `准备就绪 · 第 ${stepDisp} / ${totalSteps} 步` : `READY · ${stepDisp} OF ${totalSteps}`);

    if (state.arithOp && state.arithPrev !== null) {
      readoutDesc.textContent = state.lang === 'zh'
        ? `已开启${state.arithOp === 1 ? '累加 (+)' : '相减 (−)'}，基准值 ${fmtVal(state.arithPrev,'len')}。移动起测点后再按 DIST。`
        : `${state.arithOp === 1 ? 'ADD (+)' : 'SUB (−)'} queued from ${fmtVal(state.arithPrev,'len')}. Adjust Move start and tap DIST.`;
    } else if (state.aim) {
      readoutDesc.textContent = state.lang === 'zh' ? `635 nm 激光已对准「${legName}」，再按 DIST 锁存读数。` : `635 nm laser active on ${legName.toLowerCase()}. Tap DIST again to lock.`;
    } else {
      readoutDesc.textContent = state.lang === 'zh'
        ? `按右侧真机橙色 DIST 键采集「${legName}」(${stepDisp}/${totalSteps})，或点击自动演示。`
        : `Tap orange DIST on the J14 to capture ${legName.toLowerCase()} (${stepDisp}/${totalSteps}), or tap Replay.`;
    }
    readoutFormula.textContent = '';
    if (state.reads.length > 0) {
      resultVal.textContent = fmtVal(state.reads[state.reads.length - 1], 'len', true);
      resultUnit.textContent = `${fmtVal(1, 'unitOnly')} · ${state.reads.length}/${totalSteps}`;
    } else {
      resultVal.textContent = '—';
      resultUnit.textContent = fmtVal(1, m.unitType === 'len' ? 'unitOnly' : m.unitType).split(' ').pop();
    }
  }

  stepChips.innerHTML = legs.map((leg, i) => {
    const done = i < state.reads.length;
    const cur = !complete && i === state.reads.length;
    const lbl = state.lang === 'zh' ? leg.labelZh : leg.labelEn;
    return `<span class="step-chip${done ? ' done' : (cur ? ' current' : '')}">0${i+1} ${lbl} ${done ? fmtVal(state.reads[i], 'len') : '—'}</span>`;
  }).join('');

  if (state.live) distBtnText.textContent = t.distStopLive;
  else if (complete) distBtnText.textContent = t.distRestart;
  else if (state.twoTap) distBtnText.textContent = state.aim ? t.distLock : t.distAim;
  else distBtnText.textContent = t.distMeasure;
}

/* ── 11. Hardware State Machine Actions ───────────────────────────── */
function stopAsync() {
  state.replayToken++;
  state.replayActive = false;
  btnReplay.classList.remove('running');
  replayBtnText.textContent = I18N[state.lang].replay;
  clearTimeout(state.captureTimer);
  clearInterval(state.liveTimer);
  state.liveTimer = null;
  state.busy = false;
}

function clearMode(keepPower = true) {
  stopAsync();
  state.reads = [];
  state.result = null;
  state.aim = false;
  state.live = false;
  state.arithOp = 0;
  state.arithPrev = null;
  state.lastArith = null;
  if (!keepPower) state.power = false;
  renderAll();
}

function selectMode(idx) {
  state.modeIdx = (idx + MODES.length) % MODES.length;
  state.power = true;
  state.offset = 0;
  startSlider.value = 0;
  document.querySelectorAll('.mode-item').forEach((b, i) => {
    b.classList.toggle('active', i === state.modeIdx);
    b.setAttribute('aria-selected', String(i === state.modeIdx));
  });
  clearMode(true);
}

function captureCurrentLeg() {
  if (state.busy || !state.power) return;
  const m = MODES[state.modeIdx];
  const legs = m.plan(state);
  if (state.reads.length >= legs.length) {
    clearMode(true);
    return;
  }
  state.busy = true;
  state.aim = true;
  beep(2650, 0.045);
  renderAll();

  const idx = state.reads.length;
  const val = legReading(legs[idx]);
  state.captureTimer = setTimeout(() => {
    state.reads.push(val);
    state.busy = false;
    state.aim = false;
    if (state.reads.length >= legs.length) {
      let res = m.calc(state.reads);
      if (state.modeIdx === 0 && state.arithOp && state.arithPrev !== null) {
        const prev = state.arithPrev;
        const op = state.arithOp;
        res = Math.max(0, prev + op * res);
        state.lastArith = { prev, cur: val, op, res };
        state.arithOp = 0;
        state.arithPrev = null;
      }
      state.result = res;
      beep(3300, 0.075);
    } else {
      beep(2850, 0.05);
    }
    renderAll();
  }, 360);
}

function handleDist(isLong = false) {
  if (!state.power) {
    if (isLong || true) { state.power = true; beep(3100, 0.07); clearMode(true); }
    return;
  }
  if (state.busy) return;

  if (isLong) {
    // Authentic Continuous MAX/MIN tracking in Distance mode!
    if (state.modeIdx !== 0) selectMode(0);
    stopAsync();
    state.live = true;
    state.aim = true;
    const v0 = legReading(MODES[0].plan(state)[0]);
    state.reads = [v0];
    state.liveMax = v0;
    state.liveMin = v0;
    state.result = v0;
    beep(3200, 0.08);
    let dir = 1;
    state.liveTimer = setInterval(() => {
      state.offset = Number((state.offset + dir * 0.10).toFixed(2));
      if (state.offset >= 2.20) { state.offset = 2.20; dir = -1; }
      if (state.offset <= 0.00) { state.offset = 0.00; dir = 1; }
      startSlider.value = state.offset;
      const cur = legReading(MODES[0].plan(state)[0]);
      state.reads = [cur];
      state.liveMax = Math.max(state.liveMax, cur);
      state.liveMin = Math.min(state.liveMin, cur);
      state.result = cur;
      renderAll();
    }, 140);
    renderAll();
    return;
  }

  if (state.live) {
    stopAsync();
    state.live = false;
    state.aim = false;
    beep(2450, 0.055);
    renderAll();
    return;
  }

  const legs = MODES[state.modeIdx].plan(state);
  if (state.reads.length >= legs.length) {
    clearMode(true);
    if (!state.twoTap) captureCurrentLeg();
    else { state.aim = true; beep(2200, 0.04); renderAll(); }
    return;
  }

  if (state.twoTap && !state.aim) {
    state.aim = true;
    beep(2200, 0.04);
    renderAll();
  } else {
    captureCurrentLeg();
  }
}

function handleMode(isLong = false) {
  if (!state.power) return;
  if (isLong) {
    state.datum = state.datum === 'rear' ? 'front' : 'rear';
    beep(3000, 0.065);
    clearMode(true);
  } else {
    beep(2600, 0.045);
    selectMode(state.modeIdx + 1);
  }
}

function handleClr(isLong = false) {
  if (isLong) {
    if (state.power) { beep(1500, 0.08); clearMode(false); }
    else { state.power = true; beep(3100, 0.07); clearMode(true); }
    return;
  }
  if (!state.power) return;
  beep(1900, 0.045);
  clearMode(true);
}

function handleUnit(isLong = false) {
  if (!state.power) return;
  if (isLong || state.modeIdx !== 0 || state.result === null) {
    const order = ['m', 'ft', 'in'];
    state.unit = order[(order.indexOf(state.unit) + 1) % order.length];
    beep(2500, 0.045);
    renderAll();
  } else {
    // Authentic Single-Distance Add (+) / Subtract (−) workflow!
    state.arithPrev = state.result;
    state.arithOp = state.arithOp === 1 ? -1 : 1;
    state.reads = [];
    state.result = null;
    state.aim = false;
    state.lastArithText = '';
    beep(2700, 0.05);
    renderAll();
  }
}

async function toggleReplay() {
  if (!state.power) state.power = true;
  if (state.replayActive) {
    stopAsync();
    renderAll();
    return;
  }
  clearMode(true);
  state.replayActive = true;
  const tok = ++state.replayToken;
  btnReplay.classList.add('running');
  replayBtnText.textContent = I18N[state.lang].stop;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const legs = MODES[state.modeIdx].plan(state);

  for (let i = 0; i < legs.length; i++) {
    if (tok !== state.replayToken) return;
    captureCurrentLeg();
    await sleep(820);
  }
  if (tok === state.replayToken) {
    state.replayActive = false;
    btnReplay.classList.remove('running');
    replayBtnText.textContent = I18N[state.lang].replay;
  }
}

/* ── 12. True Lazy 3D Loader & View Switcher ──────────────────────── */
function ensure3DLoaded(cb) {
  if (window.J143D) { state.threeLoaded = true; cb(); return; }
  if (typeof window.__LOAD_J14_3D__ === 'function') {
    window.__LOAD_J14_3D__();
    if (window.J143D) {
      state.threeLoaded = true;
      payloadStatus.textContent = state.lang === 'zh'
        ? '已按需启动 3D 剖面引擎 (+12 KB) · 视频仍未加载'
        : '3D CUTAWAY INITIALIZED ON DEMAND (+12 KB) · VIDEO STILL DEFERRED';
      cb();
      return;
    }
  }
  if (state.threeLoading) return;
  state.threeLoading = true;
  lazyMask.classList.add('show');
  const script = document.createElement('script');
  script.src = window.__J14_SCENE3D_SRC__ || '../fusion/scene3d.js';
  script.onload = () => {
    state.threeLoaded = true;
    state.threeLoading = false;
    lazyMask.classList.remove('show');
    payloadStatus.textContent = state.lang === 'zh'
      ? '已按需加载 3D 剖面引擎 (+12 KB) · 视频仍未加载'
      : '3D CUTAWAY LOADED ON DEMAND (+12 KB) · VIDEO STILL DEFERRED';
    cb();
  };
  script.onerror = () => {
    state.threeLoading = false;
    lazyMask.classList.remove('show');
    switchView('2d');
  };
  document.body.appendChild(script);
}

function switchView(v) {
  state.view = v;
  document.querySelectorAll('.seg-btn').forEach(b => {
    const on = b.dataset.view === v;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  if (v === '2d') {
    layer2D.style.display = '';
    layer3D.style.display = 'none';
    camStrip.classList.remove('show');
    renderAll();
  } else {
    layer2D.style.display = 'none';
    layer3D.style.display = '';
    camStrip.classList.add('show');
    ensure3DLoaded(() => renderAll());
  }
}

/* ── 13. On-Demand Centered Modal Video Player ────────────────────── */
function openVideoModal(clipIdx) {
  state.clipIdx = clipIdx;
  const clip = VIDEO_CLIPS[clipIdx];
  const srcUrl = clip.dataSrc || clip.src;

  $('modalTabReal').classList.toggle('active', clipIdx === 1);
  $('modalTabComm').classList.toggle('active', clipIdx === 0);
  modalMeta.textContent = I18N[state.lang][clip.metaKey];

  if (modalVideo.getAttribute('data-clip') !== String(clipIdx)) {
    modalVideo.src = srcUrl;
    modalVideo.setAttribute('data-clip', String(clipIdx));
    modalVideo.load();
  }
  if (!videoModal.open) videoModal.showModal();
  modalVideo.play().catch(() => {});
  payloadStatus.textContent = state.lang === 'zh'
    ? `已按需载入实拍视频片段 0${clipIdx === 1 ? 1 : 2}`
    : `REAL VIDEO CLIP LOADED ON DEMAND`;
}

/* ── 14. Direct 1-Finger Drag (3D Orbit + Distance Start Drag) ────── */
let drag = null;
stageVp.addEventListener('pointerdown', e => {
  if (!state.power) return;
  if (state.view === '3d' && state.threeLoaded) {
    drag = { type: '3d', sx: e.clientX, sy: e.clientY, az0: state.camAz, el0: state.camEl };
    stageVp.setPointerCapture(e.pointerId);
    document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
  }
});

stageVp.addEventListener('pointermove', e => {
  if (!drag || drag.type !== '3d') return;
  state.camAz = (drag.az0 - (e.clientX - drag.sx) * 0.48 + 360) % 360;
  state.camEl = Math.min(56, Math.max(18, drag.el0 + (e.clientY - drag.sy) * 0.28));
  renderAll();
});

const endDrag = () => { drag = null; };
stageVp.addEventListener('pointerup', endDrag);
stageVp.addEventListener('pointercancel', endDrag);

/* ── 15. Bind Physical Keys (Short Tap + Long Press) ──────────────── */
function bindHold(el, fn, ms = 680) {
  let timer = null, held = false, down = false;
  el.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    e.preventDefault();
    down = true; held = false;
    el.classList.add('pressed');
    timer = setTimeout(() => { if (down) { held = true; fn(true); } }, ms);
  });
  const release = (fireShort) => {
    if (!down) return;
    down = false;
    clearTimeout(timer);
    el.classList.remove('pressed');
    if (fireShort && !held) fn(false);
  };
  el.addEventListener('pointerup', () => release(true));
  el.addEventListener('pointerleave', () => release(false));
  el.addEventListener('pointercancel', () => release(false));
  el.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      e.preventDefault();
      fn(e.shiftKey);
    }
  });
}

/* ── 16. Language & Init ──────────────────────────────────────────── */
function applyLang() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  (document.getElementById('fusionWidget') || document).querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (!t[k]) return;
    if (k.startsWith('assist')) el.innerHTML = t[k];
    else if (k === 'heroMeta') el.innerHTML = t[k].replace('\n', '<br>');
    else el.textContent = t[k];
  });
  if ($('btnLang')) $('btnLang').textContent = state.lang === 'en' ? '中文' : 'EN';
  $('tapModeText').textContent = state.twoTap
    ? (state.lang === 'zh' ? '两按瞄准' : '2-Tap Aim')
    : (state.lang === 'zh' ? '一键即测' : '1-Tap');
  replayBtnText.textContent = state.replayActive ? t.stop : t.replay;
  modalMeta.textContent = t[VIDEO_CLIPS[state.clipIdx].metaKey];
  document.querySelectorAll('.mode-item .m-txt').forEach((el, i) => {
    el.textContent = state.lang === 'zh' ? MODES[i].shortZh : MODES[i].shortEn;
  });
  renderAll();
}

function init() {
  modeGrid.innerHTML = MODES.map((m, i) => `
    <button type="button" role="tab" class="mode-item${i === state.modeIdx ? ' active' : ''}" data-mode="${i}" aria-selected="${i === state.modeIdx}">
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">${m.icon}</svg>
      <span class="m-txt">${m.shortEn}</span>
    </button>
  `).join('');

  modeGrid.addEventListener('click', e => {
    const b = e.target.closest('.mode-item');
    if (!b) return;
    beep(2600, 0.045);
    selectMode(Number(b.dataset.mode));
  });

  document.querySelectorAll('.seg-btn').forEach(b => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });

  const PRESETS = {
    iso: { az: 225, el: 32 }, corner: { az: 204, el: 19 },
    plan: { az: 225, el: 56 }, side: { az: 268, el: 20 }
  };
  document.querySelectorAll('.cam-btn').forEach(b => {
    b.addEventListener('click', () => {
      const p = PRESETS[b.dataset.cam];
      if (!p) return;
      state.camAz = p.az; state.camEl = p.el;
      document.querySelectorAll('.cam-btn').forEach(x => x.classList.toggle('active', x === b));
      renderAll();
    });
  });

  bindHold($('hwDist'), handleDist, 700);
  bindHold($('assistDist'), handleDist, 700);
  bindHold($('btnDistAction'), handleDist, 700);
  bindHold($('hwMode'), handleMode, 680);
  bindHold($('assistMode'), handleMode, 680);
  bindHold($('hwClr'), handleClr, 680);
  bindHold($('assistClr'), handleClr, 680);
  bindHold($('hwUnit'), handleUnit, 680);
  bindHold($('assistUnit'), handleUnit, 680);

  btnReplay.addEventListener('click', toggleReplay);
  $('btnReset').addEventListener('click', () => {
    state.power = true;
    state.offset = 0; startSlider.value = 0;
    beep(2000, 0.045);
    clearMode(true);
  });

  startSlider.addEventListener('input', () => {
    if (state.modeIdx !== 0) return;
    state.offset = Number(startSlider.value);
    if (state.live) {
      clearInterval(state.liveTimer); state.liveTimer = null;
      const cur = legReading(MODES[0].plan(state)[0]);
      state.reads = [cur];
      state.liveMax = Math.max(state.liveMax, cur);
      state.liveMin = Math.min(state.liveMin, cur);
      state.result = cur;
    } else {
      state.reads = [];
      state.result = null;
      state.lastArithText = '';
    }
    renderAll();
  });

  $('btnAudio').addEventListener('click', () => {
    state.audioOn = !state.audioOn;
    $('btnAudio').classList.toggle('active', state.audioOn);
    $('btnAudio').setAttribute('aria-pressed', String(state.audioOn));
    $('audioWaves').style.display = state.audioOn ? '' : 'none';
    $('audioMute1').style.display = state.audioOn ? 'none' : '';
    $('audioMute2').style.display = state.audioOn ? 'none' : '';
    if (state.audioOn) beep(2900, 0.055);
    renderAll();
  });

  $('btnTapMode').addEventListener('click', () => {
    state.twoTap = !state.twoTap;
    $('btnTapMode').classList.toggle('active', state.twoTap);
    $('btnTapMode').setAttribute('aria-pressed', String(state.twoTap));
    state.aim = false;
    applyLang();
  });

  if ($('btnLang')) {
    $('btnLang').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      applyLang();
    });
  }

  // Modal Video Controls
  $('btnWatchReal').addEventListener('click', () => openVideoModal(1));
  $('btnWatchComm').addEventListener('click', () => openVideoModal(0));
  $('modalTabReal').addEventListener('click', () => openVideoModal(1));
  $('modalTabComm').addEventListener('click', () => openVideoModal(0));
  $('btnCloseModal').addEventListener('click', () => videoModal.close());
  videoModal.addEventListener('close', () => modalVideo.pause());
  videoModal.addEventListener('click', e => { if (e.target === videoModal) videoModal.close(); });

  applyLang();
}

window.__J14_FUSION_CLIPS__ = VIDEO_CLIPS;
window.__J14_FUSION_API__ = { selectMode, switchView, handleDist, handleMode, handleClr, handleUnit, openVideoModal, setLang: (l) => { state.lang = l === 'zh' ? 'zh' : 'en'; applyLang(); } };

init();
})();
