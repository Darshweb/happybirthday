"use strict";
/* ================= CONFIG — EDIT HERE ================= */
const CONFIG = {
  // Birthday girl's name
  name: "Urvi",
  // UPDATED Automatic Lock: 8 Dec 2026, 10:10 PM IST (full preview stays open until 10:10 PM)
  lockAt: "2026-12-08T22:10:00+05:30",
  // Birthday: 17 Dec 2026, 12:00 AM midnight IST
  target: "2026-12-17T00:00:00+05:30",
  // Background music file (with gentle Web Audio fallback if file is absent)
  music: "assets/birthday-music.mp3",
  // Original photograph with Tiger (featured memory)
  featuredPhoto: {
    id: "featured-urvi-tiger",
    src: "assets/1000088172.jpg",
    title: "Urvi & Tiger 💜🐾",
    cap: "Someone has a favourite human... and Tiger knows exactly who that is! A heartwarming snapshot of pure happiness."
  },
  // All project photographs (original + 6 newly added photos) with automatic folder discovery
  photoLibrary: {
    original: {
      id: "featured-urvi-tiger",
      file: "1000088172.jpg",
      title: "Urvi & Tiger 💜🐾",
      cap: "Someone has a favourite human... and Tiger knows exactly who that is! A heartwarming snapshot of pure happiness.",
      isFeatured: true,
      fallbackKey: "urviHoodieTiger"
    },
    urviHoodieTiger: {
      id: "seed-wa0017",
      file: "IMG-20261208-WA0017.jpg",
      title: "Urvi & Tiger — Purple & Blue Vibes 💜💙",
      cap: "Matching her favourite deep-purple and light-blue colours right beside her favourite furry best friend, Tiger! 🐾✨",
      isFeatured: true
    },
    urviSmile: {
      id: "seed-wa0002",
      file: "IMG-20261208-WA0002.jpg",
      title: "Brightest Birthday Smiles ✨💜",
      cap: "Pure warmth, genuine laughter, and the sweetest energy — keep smiling just like this always, Urvi! 🎂💙",
      isFeatured: false
    },
    tigerCloseup: {
      id: "seed-wa0014",
      file: "IMG-20261208-WA0014.jpg",
      title: "Tiger's Happiest Close-Up 🐶",
      cap: "Look at that adorable face! Tiger is all smiles and ready to celebrate Urvi's special day! 🐾💜",
      isFeatured: false
    },
    tigerRug: {
      id: "seed-wa0011",
      file: "IMG-20261208-WA0011.jpg",
      title: "Good Boy Tiger 🐾💙",
      cap: "Sitting so politely and waiting to send Urvi a thousand birthday tail wags! ✨",
      isFeatured: false
    },
    tigerCar: {
      id: "seed-wa0010",
      file: "IMG-20261208-WA0010.jpg",
      title: "Co-Pilot Tiger On A Ride 🚗🐶",
      cap: "Cozy blanket, window view, and maximum cuteness — Tiger taking charge of the car ride! 💜",
      isFeatured: false
    },
    pawShake: {
      id: "seed-wa0020",
      file: "IMG-20261208-WA0020.jpg",
      title: "Gentle Paw Shake 🐾✨",
      cap: "A sweet paw-shake hello and pure animal-lover kindness that always warms the heart! 💜🐶",
      isFeatured: false
    }
  },
  // Legacy photoCandidates preserved for backward compatibility
  photoCandidates: [
    "assets/1000088172.jpg",
    "1000088172.jpg",
    "./1000088172.jpg",
    "assets/1000088172.JPG",
    "1000088172.JPG",
    "assets/IMG-20261208-WA0017.jpg",
    "IMG-20261208-WA0017.jpg"
  ],
  // Original photos array updated with all 6 new photos preserved for compatibility
  photos: [
    { src: "assets/1000088172.jpg", cap: "Urvi with Tiger 🐾💜" },
    { src: "assets/IMG-20261208-WA0017.jpg", cap: "Urvi & Tiger — Purple & Blue Vibes 💜💙" },
    { src: "assets/IMG-20261208-WA0002.jpg", cap: "Brightest Birthday Smiles ✨💜" },
    { src: "assets/IMG-20261208-WA0014.jpg", cap: "Tiger's Happiest Close-Up 🐶" },
    { src: "assets/IMG-20261208-WA0011.jpg", cap: "Good Boy Tiger 🐾💙" },
    { src: "assets/IMG-20261208-WA0010.jpg", cap: "Co-Pilot Tiger On A Ride 🚗🐶" },
    { src: "assets/IMG-20261208-WA0020.jpg", cap: "Gentle Paw Shake 🐾✨" }
  ],
  // Heartfelt, natural, sister-like birthday messages for Urvi
  messages: [
    ["🎂", "A Special Birthday Wish", "Happy Birthday, Urvi! May your 17th of December sparkle with laughter, warmth, your favourite purple and light-blue vibes, and every little thing that makes your heart genuinely happy."],
    ["🌟", "Appreciating You, Urvi", "Having you as my class sister is something I truly appreciate. You bring such a calm, positive, and welcoming energy to class, and your kindness never goes unnoticed."],
    ["😊", "Never Lose That Smile", "Keep smiling just the way you do, Urvi—even on the tiring or hectic days. Your cheerfulness quietly brightens the room for everyone lucky enough to be around you."],
    ["🚀", "Success & Happiness", "I wish you tremendous success in every goal you chase, peaceful days, proud milestones, and the kind of lasting happiness that stays with you in every chapter ahead."],
    ["💜", "How Special You Are", "Sometimes people forget how meaningful their presence is. So here is a birthday reminder: you matter deeply, you deserve all good things, and you are truly one of a kind."],
    ["💌", "Your Emotional Letter", "I wrote a longer, heartfelt birthday letter just for you, Urvi. Tap 'OPEN YOUR SPECIAL LETTER 💌' right below to read every word."]
  ],
  // Complete heartfelt emotional letter for Urvi (class sister, non-romantic)
  letter: "Dear Urvi,\n\nHappy Birthday! 🎂💜💙\n\nToday is 17 December—your day—and I wanted to build something memorable just to celebrate you and say thank you for being such a wonderful class sister.\n\nNot everyone realizes how much a genuinely kind, warm-hearted person can make everyday life better, yet you do that effortlessly. Having a class sister like you makes ordinary days feel lighter, friendlier, and much more meaningful.\n\nAs you begin this new year of your life, my sincerest wish for you is that happiness finds you in both the big achievements and the quiet everyday moments. May your hard work always open the right doors, may your health stay strong, and may your mind always feel peaceful and proud of how far you have come.\n\nNever forget how special you are—not just today, on your birthday, but on every single day of the year. Keep your big heart, keep your bright smile, and always stay true to the wonderful person you are.\n\nOf course, I hope Tiger gives you the happiest birthday welcome too 🐾🐶—and I truly hope your day is overflowing with celebration, laughter, and unlimited chicken! 🍗✨\n\nWishing you the very happiest, brightest, most unforgettable birthday, Urvi.\n\nWith lots of warmth, gratitude, and respect,\nYour class brother 💜",
  // Seven birthday wishes for Urvi
  wishes: [
    ["😄", "Happiness", "May every single morning greet you with peace of mind and a genuine reason to smile, Urvi."],
    ["💪", "Good Health", "May you always stay healthy, energetic, strong, and full of vibrant life."],
    ["🏆", "Success", "May every effort you put into your dreams turn into proud achievements and well-earned success."],
    ["🌈", "New Opportunities", "May exciting new paths, inspiring experiences, and wonderful opportunities find their way to you."],
    ["📷", "Beautiful Memories", "May this year fill your days with unforgettable moments worth keeping on your Memory Wall forever."],
    ["✨", "Endless Smiles", "May laughter follow you wherever you go—at home, in class, and everywhere in between."],
    ["🌠", "A Wonderful Future", "May the road ahead be painted in deep purple, sky blue, and dreams brighter than you can imagine."]
  ]
};
/* ====================================================== */

const $ = (s, r = document) => r.querySelector(s);
const LOCK_TIME = Date.parse(CONFIG.lockAt);
const TARGET = Date.parse(CONFIG.target);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

const CELEBRATED_KEY = "urvi_bday_celebrated_2026";
const MEM_SEEDED_KEY = "urvi_memory_wall_seeded_v2";

/* ---------- Cached frequently accessed DOM elements ---------- */
const DOM = {
  bootScreen: $("#bootScreen"),
  bootStepLabel: $("#bootStepLabel"),
  bootStepDetail: $("#bootStepDetail"),
  bootStageTag: $("#bootStageTag"),
  bootPercent: $("#bootPercent"),
  bootBarFill: $("#bootBarFill"),
  bootSteps: $("#bootSteps"),
  bootChips: $("#bootChips"),
  fps: $("#fps"),
  pl: $("#pl"),
  mu: $("#mu"),
  intro: $("#intro"),
  introH: $("#introH"),
  main: $("#main"),
  heroH: $("#heroH"),
  countSub: $("#countSub"),
  bday: $("#bday"),
  bl: $("#bl"),
  lockScreen: $("#lockScreen"),
  lockProgressBar: $("#lockProgressBar"),
  midnightStage: $("#midnightStage"),
  toast: $("#toast"),
  lb: $("#lb"),
  lbImg: $("#lb img"),
  lbTitle: $("#lbTitle"),
  lbCap: $("#lb p"),
  lbDate: $("#lbDate"),
  lt: $("#lt"),
  ltBox: $("#ltBox"),
  gallery: $("#gallery"),
  memEmpty: $("#memEmptyState"),
  memCountBadge: $("#memCountBadge"),
  memAddModal: $("#memAddModal"),
  memEditModal: $("#memEditModal"),
  cdEls: {
    cd: $("#cd"), ch: $("#ch"), cm: $("#cm"), cs: $("#cs"),
    lcd: $("#lcd"), lch: $("#lch"), lcm: $("#lcm"), lcs: $("#lcs")
  }
};

/* ---------- Utility helpers ---------- */
function withTimeout(promise, ms, fallbackValue) {
  return new Promise(resolve => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) { settled = true; resolve(fallbackValue); }
    }, ms);
    Promise.resolve(promise).then(val => {
      if (!settled) { settled = true; clearTimeout(timer); resolve(val); }
    }).catch(() => {
      if (!settled) { settled = true; clearTimeout(timer); resolve(fallbackValue); }
    });
  });
}

function yieldPaint() {
  return new Promise(resolve => {
    if (document.hidden) { setTimeout(resolve, 16); return; }
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    const t = setTimeout(finish, 70);
    requestAnimationFrame(() => { clearTimeout(t); finish(); });
  });
}

/* ---------- REAL HARDWARE SCANNER & SAMSUNG GALAXY A16 5G 90Hz ENGINE CONFIG ---------- */
const DEVICE_PROFILE = {
  cores: null,
  memoryGB: null,
  screenW: 0,
  screenH: 0,
  viewportW: 0,
  viewportH: 0,
  dpr: 1,
  isSamsungA16: false,
  isAndroidHighHz: false,
  reducedMotion: reduce,
  visibilityState: document.visibilityState || "visible",
  webgl: { available: false, version: 0, maxTextureSize: 0, maxRenderbufferSize: 0, renderer: null, vendor: null, isSoftwareRenderer: false },
  canvas2dMs: 0,
  rafAvgMs: 11.11,
  rafEstHz: 90,
  capabilities: { indexedDB: false, audioContext: false, intersectionObserver: false, createImageBitmap: false, pointerFine: false, touch: false },
  score: 76,
  tier: "high"
};

const PERF_CONFIG = {
  targetFps: 90,          // Targets 70–90 FPS (native VSync on 90Hz screens like Samsung Galaxy A16 5G)
  nativeVsyncMode: false, // True when display Hz is already inside 70–96 Hz (avoids VSync beat-skipping)
  optLevel: 0,            // 0..3 smooth DPR/glass optimization without removing any animation
  maxDpr: 1.5,
  dprScale: 1,
  spriteScale: 1,
  poolPrewarm: 480,
  lastAdjustAt: 0,
  lowFpsStreak: 0,
  highFpsStreak: 0
};

function detectDeviceHardware() {
  const nav = navigator || {};
  const ua = nav.userAgent || "";
  DEVICE_PROFILE.cores = (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency > 0) ? nav.hardwareConcurrency : null;
  DEVICE_PROFILE.memoryGB = (typeof nav.deviceMemory === "number" && nav.deviceMemory > 0) ? nav.deviceMemory : null;
  DEVICE_PROFILE.screenW = (window.screen && screen.width) || window.innerWidth || 0;
  DEVICE_PROFILE.screenH = (window.screen && screen.height) || window.innerHeight || 0;
  DEVICE_PROFILE.viewportW = window.innerWidth || 0;
  DEVICE_PROFILE.viewportH = window.innerHeight || 0;
  DEVICE_PROFILE.dpr = Math.max(1, window.devicePixelRatio || 1);
  DEVICE_PROFILE.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  DEVICE_PROFILE.visibilityState = document.visibilityState || "visible";

  // Detect Samsung Galaxy A16 5G (SM-A166B/E/M/P/U/0) or equivalent FHD+ 90Hz Android OLED profile
  const uaA16 = /SM-A166|Galaxy A16/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const physW = Math.round(Math.min(DEVICE_PROFILE.screenW, DEVICE_PROFILE.screenH) * DEVICE_PROFILE.dpr);
  const physH = Math.round(Math.max(DEVICE_PROFILE.screenW, DEVICE_PROFILE.screenH) * DEVICE_PROFILE.dpr);
  const matchesA16Geometry = isAndroid && physW >= 1040 && physW <= 1120 && physH >= 2240 && physH <= 2420;
  DEVICE_PROFILE.isSamsungA16 = uaA16 || matchesA16Geometry;
  DEVICE_PROFILE.isAndroidHighHz = isAndroid;

  if (DEVICE_PROFILE.isSamsungA16) {
    document.documentElement.classList.add("device-a16");
  }

  DEVICE_PROFILE.capabilities = {
    indexedDB: "indexedDB" in window,
    audioContext: !!(window.AudioContext || window.webkitAudioContext),
    intersectionObserver: "IntersectionObserver" in window,
    createImageBitmap: typeof createImageBitmap === "function",
    pointerFine: matchMedia("(hover: hover) and (pointer: fine)").matches,
    touch: ("ontouchstart" in window) || (nav.maxTouchPoints > 0)
  };
  return DEVICE_PROFILE;
}

function probeWebGLCapabilities() {
  const info = { available: false, version: 0, maxTextureSize: 0, maxRenderbufferSize: 0, renderer: null, vendor: null, isSoftwareRenderer: false };
  try {
    const testCanvas = document.createElement("canvas");
    testCanvas.width = 64;
    testCanvas.height = 64;
    const opts = { alpha: true, antialias: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false };
    let gl = testCanvas.getContext("webgl2", opts);
    if (gl) {
      info.available = true;
      info.version = 2;
    } else {
      gl = testCanvas.getContext("webgl", opts) || testCanvas.getContext("experimental-webgl", opts);
      if (gl) {
        info.available = true;
        info.version = 1;
      }
    }
    if (gl) {
      info.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0;
      info.maxRenderbufferSize = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || 0;
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      if (dbg) {
        const rend = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
        const vend = gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL);
        if (typeof rend === "string" && rend.trim()) info.renderer = rend.trim();
        if (typeof vend === "string" && vend.trim()) info.vendor = vend.trim();
      }
      const combined = ((info.renderer || "") + " " + (info.vendor || "")).toLowerCase();
      info.isSoftwareRenderer = /swiftshader|llvmpipe|softpipe|software|basic render driver|mesa offscreen/.test(combined);
      const loseExt = gl.getExtension("WEBGL_lose_context");
      if (loseExt) loseExt.loseContext();
    }
  } catch (e) {}
  DEVICE_PROFILE.webgl = info;
  return info;
}

function benchmarkCanvas2D() {
  const start = performance.now();
  try {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d", { alpha: true });
    if (g) {
      const grad = g.createRadialGradient(128, 128, 8, 128, 128, 120);
      grad.addColorStop(0, "rgba(143,220,255,0.8)");
      grad.addColorStop(0.5, "rgba(124,58,237,0.5)");
      grad.addColorStop(1, "rgba(124,58,237,0)");
      for (let i = 0; i < 65; i++) {
        g.globalAlpha = 0.25 + (i % 5) * 0.14;
        g.fillStyle = i % 3 === 0 ? grad : COLS[i % COLS.length];
        g.beginPath();
        g.arc((i * 37) % 256, (i * 53) % 256, 4 + (i % 14), 0, 6.283);
        g.fill();
      }
      for (let i = 0; i < 45; i++) {
        g.setTransform(1, 0, 0, 1, (i * 41) % 256, (i * 29) % 256);
        g.fillStyle = COLS[i % COLS.length];
        g.fillRect(-5, -2.5, 10, 5);
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
  } catch (e) {}
  const elapsed = Math.max(0.1, performance.now() - start);
  DEVICE_PROFILE.canvas2dMs = Number(elapsed.toFixed(2));
  return DEVICE_PROFILE.canvas2dMs;
}

function measureInitialFrameTiming() {
  return new Promise(resolve => {
    if (document.hidden || typeof requestAnimationFrame !== "function") {
      resolve({ avgMs: 11.11, estHz: 90 });
      return;
    }
    const samples = [];
    let prev = 0;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(guard);
      if (!samples.length) {
        DEVICE_PROFILE.rafAvgMs = 16.67;
        DEVICE_PROFILE.rafEstHz = 60;
        resolve({ avgMs: 16.67, estHz: 60 });
        return;
      }
      samples.sort((a, b) => a - b);
      const mid = samples[Math.floor(samples.length / 2)];
      const hz = Math.min(240, Math.max(30, Math.round(1000 / Math.max(4, mid))));
      DEVICE_PROFILE.rafAvgMs = Number(mid.toFixed(2));
      DEVICE_PROFILE.rafEstHz = hz;
      resolve({ avgMs: DEVICE_PROFILE.rafAvgMs, estHz: hz });
    };
    const guard = setTimeout(finish, 340);
    function step(ts) {
      if (done) return;
      if (prev) {
        const dt = ts - prev;
        if (dt > 2 && dt < 120) samples.push(dt);
      }
      prev = ts;
      if (samples.length >= 10) finish();
      else requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function computeOptimizationProfile() {
  let score = 70;
  if (DEVICE_PROFILE.cores !== null) {
    if (DEVICE_PROFILE.cores >= 8) score += 16;
    else if (DEVICE_PROFILE.cores >= 6) score += 10;
    else if (DEVICE_PROFILE.cores >= 4) score += 4;
    else score -= 14;
  }
  if (DEVICE_PROFILE.memoryGB !== null) {
    if (DEVICE_PROFILE.memoryGB >= 8) score += 12;
    else if (DEVICE_PROFILE.memoryGB >= 6) score += 8;
    else if (DEVICE_PROFILE.memoryGB >= 4) score += 4;
    else score -= 12;
  }
  if (DEVICE_PROFILE.webgl.available) {
    score += DEVICE_PROFILE.webgl.version === 2 ? 10 : 5;
    if (DEVICE_PROFILE.webgl.isSoftwareRenderer) score -= 24;
    if (DEVICE_PROFILE.webgl.maxTextureSize >= 8192) score += 5;
  } else {
    score -= 12;
  }
  if (DEVICE_PROFILE.canvas2dMs <= 4) score += 12;
  else if (DEVICE_PROFILE.canvas2dMs <= 10) score += 4;
  else if (DEVICE_PROFILE.canvas2dMs > 22) score -= 16;

  score = Math.max(15, Math.min(100, Math.round(score)));
  DEVICE_PROFILE.score = score;

  // Native VSync lock on 70–96Hz displays (such as Samsung Galaxy A16 5G 90Hz OLED) prevents VSync stutter!
  const hz = DEVICE_PROFILE.rafEstHz;
  PERF_CONFIG.nativeVsyncMode = (hz >= 55 && hz <= 96);
  PERF_CONFIG.targetFps = hz >= 70 ? 90 : 90;

  // Samsung Galaxy A16 5G dedicated 90 Hz Mali GPU fill-rate optimization:
  // Keeps 100% of particles, fireworks, confetti, and full photo resolution while avoiding 3x DPR particle overdraw
  if (DEVICE_PROFILE.isSamsungA16) {
    DEVICE_PROFILE.tier = "a16-90hz";
    PERF_CONFIG.optLevel = 0;
    PERF_CONFIG.maxDpr = 1.35;
    PERF_CONFIG.dprScale = 1.0;
    PERF_CONFIG.spriteScale = 1.0;
    PERF_CONFIG.poolPrewarm = 480;
  } else if (DEVICE_PROFILE.capabilities.touch && DEVICE_PROFILE.dpr >= 2.2) {
    DEVICE_PROFILE.tier = "mobile-highfps";
    PERF_CONFIG.optLevel = 0;
    PERF_CONFIG.maxDpr = 1.4;
    PERF_CONFIG.dprScale = 1.0;
    PERF_CONFIG.spriteScale = 1.0;
    PERF_CONFIG.poolPrewarm = 440;
  } else if (score >= 82) {
    DEVICE_PROFILE.tier = "high";
    PERF_CONFIG.optLevel = 0;
    PERF_CONFIG.maxDpr = (DEVICE_PROFILE.viewportW * DEVICE_PROFILE.viewportH > 2400000) ? 1.5 : 1.85;
    PERF_CONFIG.dprScale = 1.0;
    PERF_CONFIG.spriteScale = 1.0;
    PERF_CONFIG.poolPrewarm = 520;
  } else if (score >= 58) {
    DEVICE_PROFILE.tier = "balanced";
    PERF_CONFIG.optLevel = 0;
    PERF_CONFIG.maxDpr = 1.5;
    PERF_CONFIG.dprScale = 0.94;
    PERF_CONFIG.spriteScale = 1.0;
    PERF_CONFIG.poolPrewarm = 420;
  } else {
    DEVICE_PROFILE.tier = "efficient";
    PERF_CONFIG.optLevel = 1;
    PERF_CONFIG.maxDpr = 1.2;
    PERF_CONFIG.dprScale = 0.85;
    PERF_CONFIG.spriteScale = 0.9;
    PERF_CONFIG.poolPrewarm = 320;
  }
  applyOptimizationLevel(PERF_CONFIG.optLevel, false);
  return PERF_CONFIG;
}

function applyOptimizationLevel(level, resizeCanvasNow) {
  const clamped = Math.max(0, Math.min(3, level));
  PERF_CONFIG.optLevel = clamped;
  const body = document.body;
  body.classList.remove("perf-opt-1", "perf-opt-2", "perf-opt-3");
  if (clamped > 0) body.classList.add("perf-opt-" + clamped);

  const scaleTable = [1.0, 0.9, 0.82, 0.75];
  PERF_CONFIG.dprScale = Math.max(0.72, scaleTable[clamped]);

  if (resizeCanvasNow && W > 0 && H > 0) {
    applyCanvasResolution();
  }
}

/* ---------- Boot Screen Progress UI Controller ---------- */
const BOOT_STEPS_TEXT = {
  1: { title: "STEP 1 — ANALYSING YOUR DEVICE", detail: "Inspecting available CPU, memory, display, and browser capabilities..." },
  2: { title: "STEP 2 — TESTING GRAPHICS PERFORMANCE", detail: "Probing WebGL support, Canvas 2D throughput, and display refresh rate..." },
  3: { title: "STEP 3 — OPTIMISING ANIMATION ENGINE", detail: "Configuring the 70–90 FPS scheduler, LUTs, and zero-GC particle pools..." },
  4: { title: "STEP 4 — PREPARING VISUAL EFFECTS", detail: "Building particle sprite atlases, Urvi & Tiger photo gallery, and layers..." },
  5: { title: "STEP 5 — FINALISING EXPERIENCE", detail: "Verifying timeline state and launching Urvi's birthday celebration..." }
};

let bootProgressValue = 0;
function updateBootUI(stepNum, pct, detailOverride) {
  bootProgressValue = Math.max(bootProgressValue, Math.min(100, Math.round(pct)));
  const meta = BOOT_STEPS_TEXT[stepNum] || BOOT_STEPS_TEXT[1];
  if (DOM.bootStepLabel) DOM.bootStepLabel.textContent = meta.title;
  if (DOM.bootStepDetail) DOM.bootStepDetail.textContent = detailOverride || meta.detail;
  if (DOM.bootStageTag) DOM.bootStageTag.textContent = `Stage ${stepNum} of 5`;
  if (DOM.bootPercent) DOM.bootPercent.textContent = bootProgressValue + "%";
  if (DOM.bootBarFill) DOM.bootBarFill.style.width = bootProgressValue + "%";

  if (DOM.bootSteps) {
    DOM.bootSteps.querySelectorAll("li").forEach(li => {
      const s = Number(li.dataset.step);
      li.classList.toggle("done", s < stepNum || bootProgressValue === 100);
      li.classList.toggle("active", s === stepNum && bootProgressValue < 100);
      const badge = $("i", li);
      if (badge) badge.textContent = (s < stepNum || bootProgressValue === 100) ? "✓" : String(s);
    });
  }
}

function addBootChip(text) {
  if (!DOM.bootChips || !text) return;
  const span = document.createElement("span");
  span.className = "boot-chip";
  span.textContent = text;
  DOM.bootChips.append(span);
}

/* ---------- Resilient Multi-Photo Path Resolver (Original + All 6 New Photos) ---------- */
const RESOLVED_PHOTOS = {};
const PHOTO_PROMISES = {};
let resolvedUrviPhotoSrc = CONFIG.featuredPhoto.src;

function buildCandidatesForFile(filename) {
  const base = filename.replace(/\.[^/.]+$/, "");
  const extMatch = filename.match(/\.[^/.]+$/);
  const ext = extMatch ? extMatch[0] : ".jpg";
  const extUp = ext.toUpperCase();
  const extLow = ext.toLowerCase();
  const list = [
    "assets/" + filename,
    filename,
    "./" + filename,
    "images/" + filename,
    "img/" + filename,
    "photos/" + filename,
    "Assets/" + filename
  ];
  if (extLow !== extUp) {
    list.push("assets/" + base + extUp, base + extUp);
  }
  if (extLow === ".jpg") {
    list.push("assets/" + base + ".jpeg", base + ".jpeg");
  }
  return list;
}

function resolvePhotoByKey(key) {
  if (RESOLVED_PHOTOS[key]) return Promise.resolve(RESOLVED_PHOTOS[key]);
  if (PHOTO_PROMISES[key]) return PHOTO_PROMISES[key];

  const entry = CONFIG.photoLibrary[key];
  if (!entry) return Promise.resolve(CONFIG.featuredPhoto.src);

  const candidates = buildCandidatesForFile(entry.file);
  PHOTO_PROMISES[key] = new Promise(resolve => {
    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) {
        if (entry.fallbackKey && entry.fallbackKey !== key) {
          resolvePhotoByKey(entry.fallbackKey).then(fbUrl => {
            RESOLVED_PHOTOS[key] = fbUrl;
            applyResolvedKeyToDom(key, fbUrl);
            resolve(fbUrl);
          });
        } else {
          const def = "assets/" + entry.file;
          RESOLVED_PHOTOS[key] = def;
          resolve(def);
        }
        return;
      }
      const url = candidates[idx++];
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0) {
          RESOLVED_PHOTOS[key] = url;
          applyResolvedKeyToDom(key, url);
          resolve(url);
        } else {
          tryNext();
        }
      };
      probe.onerror = tryNext;
      probe.src = url;
    }
    tryNext();
  });
  return PHOTO_PROMISES[key];
}

function applyResolvedKeyToDom(key, url) {
  if (key === "original") {
    resolvedUrviPhotoSrc = url;
    CONFIG.featuredPhoto.src = url;
  }
  document.querySelectorAll(`img[data-photo-key="${key}"]`).forEach(im => {
    if (im.dataset.resolvedSrc !== url) {
      im.dataset.resolvedSrc = url;
      im.src = url;
    }
    if (im.complete && im.naturalWidth > 0) im.classList.add("loaded");
  });
  const entry = CONFIG.photoLibrary[key];
  if (entry) {
    const tileImg = document.querySelector(`#gallery figure[data-id="${entry.id}"] img`);
    if (tileImg && !tileImg.dataset.isBlob) {
      tileImg.src = url;
      tileImg.closest("figure")?.classList.remove("empty");
    }
  }
}

function resolveAllProjectPhotos() {
  const keys = Object.keys(CONFIG.photoLibrary);
  return Promise.all(keys.map(k => resolvePhotoByKey(k)));
}

/* Preserved legacy helper */
function resolveUrviPhotoPath() {
  return resolvePhotoByKey("original");
}

function attachPhotoLoad(im) {
  if (!im || im.dataset.photoBound) return;
  im.dataset.photoBound = "1";
  const ok = () => {
    im.classList.add("loaded");
    im.closest("figure")?.classList.remove("empty");
  };
  const onErr = () => {
    const key = im.dataset.photoKey || (im.classList.contains("urvi-photo") ? "original" : null);
    if (key) {
      resolvePhotoByKey(key).then(url => {
        if (url && im.getAttribute("src") !== url) im.src = url;
      });
    }
  };
  if (im.complete && im.naturalWidth > 0) ok();
  else if (im.complete && im.naturalWidth === 0) onErr();
  im.addEventListener("load", ok);
  im.addEventListener("error", onErr);
}

/* ---------- Toast helper ---------- */
let toastTimer = 0;
function showToast(msg, ms = 3200) {
  const el = DOM.toast;
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}

/* ---------- Audio (synth sfx + optional music file + gentle fallback melody) ---------- */
let ac, muted = false, synthBgmTimer = 0, synthBgmPlaying = false;
function tone(f, d, w = 0, type = "sine", v = .08) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume().catch(() => {});
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + w;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(ac.destination);
    o.start(t); o.stop(t + d);
  } catch (e) {}
}
const sfx = {
  open: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .4, i * .1)),
  gift: () => [392, 523, 659, 784, 1047, 1318].forEach((f, i) => tone(f, .5, i * .11, "triangle", .09)),
  blow: () => { for (let i = 0; i < 6; i++) tone(300 - i * 30, .12, i * .05, "sawtooth", .03); },
  party: () => [523, 523, 587, 523, 698, 659, 523, 523, 587, 523, 784, 698].forEach((f, i) => tone(f, .35, i * .26, "triangle", .085))
};

const music = new Audio(CONFIG.music);
music.loop = true;
music.volume = .5;
let musicFileFailed = false;
music.addEventListener("error", () => { musicFileFailed = true; });

const BGM_NOTES = [
  [392, .35], [392, .35], [440, .6], [392, .6], [523, .6], [494, 1.0],
  [392, .35], [392, .35], [440, .6], [392, .6], [587, .6], [523, 1.0],
  [392, .35], [392, .35], [784, .6], [659, .6], [523, .6], [494, .6], [440, .9],
  [698, .35], [698, .35], [659, .6], [523, .6], [587, .6], [523, 1.1]
];
let bgmStep = 0;
function startSynthBgm() {
  if (synthBgmPlaying) return;
  synthBgmPlaying = true;
  DOM.pl.textContent = "⏸️";
  const next = () => {
    if (!synthBgmPlaying) return;
    if (!document.hidden && !muted) {
      const [freq, dur] = BGM_NOTES[bgmStep % BGM_NOTES.length];
      tone(freq, dur * .9, 0, "sine", .045);
      tone(freq / 2, dur * .9, 0, "triangle", .02);
      bgmStep++;
      synthBgmTimer = setTimeout(next, dur * 680);
    } else {
      synthBgmTimer = setTimeout(next, 500);
    }
  };
  next();
}
function stopSynthBgm() {
  synthBgmPlaying = false;
  clearTimeout(synthBgmTimer);
}
function playMusic() {
  if (musicFileFailed) { startSynthBgm(); return; }
  music.play().then(() => {
    stopSynthBgm();
    DOM.pl.textContent = "⏸️";
  }).catch(() => {
    startSynthBgm();
  });
}
function pauseAllMusic() {
  music.pause();
  stopSynthBgm();
  DOM.pl.textContent = "🎵";
}
DOM.pl.onclick = () => {
  if (music.paused && !synthBgmPlaying) playMusic();
  else pauseAllMusic();
};
DOM.mu.onclick = () => {
  muted = !muted;
  music.muted = muted;
  DOM.mu.textContent = muted ? "🔇" : "🔊";
};

/* ---------- ULTRA-FAST 70–90 FPS PARTICLE ENGINE (Precomputed Trig LUT + Zero-Save Transforms + Sprite Atlas) ---------- */
const cv = $("#bg");
const cx = cv.getContext("2d", { alpha: true, desynchronized: true }) || cv.getContext("2d", { alpha: true });
const FPS_CAP = 90, INTERVAL = 1000 / FPS_CAP; // ~11.11ms target (70–90 FPS)
const COLS = ["#8fdcff", "#c4a6ff", "#ffffff", "#7c3aed", "#4fb8ff", "#ff9ee0", "#a78bfa", "#bae6fd"];

/* Precomputed 1024-entry Sin/Cos Lookup Table (eliminates hundreds of Math.sin calls every 11ms frame) */
const LUT_SIZE = 1024, LUT_MASK = LUT_SIZE - 1, RAD_TO_LUT = LUT_SIZE / 6.28318530718;
const SIN_LUT = new Float32Array(LUT_SIZE);
const COS_LUT = new Float32Array(LUT_SIZE);
for (let i = 0; i < LUT_SIZE; i++) {
  const a = (i / LUT_SIZE) * 6.28318530718;
  SIN_LUT[i] = Math.sin(a);
  COS_LUT[i] = Math.cos(a);
}
const fastSin = rad => SIN_LUT[(rad * RAD_TO_LUT) & LUT_MASK];
const fastCos = rad => COS_LUT[(rad * RAD_TO_LUT) & LUT_MASK];

let W = 0, H = 0, lastResizeW = 0, lastResizeH = 0, curEffDpr = 1;
let bgp = [], fx = [], fxPool = [], trails = [], trailPool = [];
let bgBuckets = { bokeh: [], dust: [], star: [], sparkle: [], heart: [], diamond: [] };
let last = 0, raf = 0, frames = 0, fpsT = 0, lastReportedFps = -1;
let workTimeAccum = 0, workFrames = 0;
let ptrX = 0, ptrY = 0, curPtrX = 0, curPtrY = 0;
let spritesReady = false;

const SPRITES = { bokeh: {}, heart: {}, star: {}, sparkle: {}, dust: {}, diamond: {} };
function makeSprite(size, paintFn) {
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  const g = c.getContext("2d");
  paintFn(g, size / 2, size);
  return c;
}
function buildSpriteCache() {
  const sc = PERF_CONFIG.spriteScale || 1;
  const szBokeh = Math.round(64 * sc);
  const szHeart = Math.round(36 * sc);
  const szStar = Math.round(24 * sc);
  const szSparkle = Math.round(32 * sc);
  const szDust = Math.round(16 * sc);
  const szDiamond = Math.round(24 * sc);

  for (let i = 0; i < COLS.length; i++) {
    const col = COLS[i];
    SPRITES.bokeh[col] = makeSprite(szBokeh, (g, mid) => {
      const grad = g.createRadialGradient(mid, mid, 2, mid, mid, mid - 2);
      grad.addColorStop(0, col);
      grad.addColorStop(0.72, col);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.beginPath(); g.arc(mid, mid, mid - 2, 0, 6.283); g.fill();
    });
    SPRITES.heart[col] = makeSprite(szHeart, (g, mid) => {
      const s = 10 * sc, off = 4 * sc;
      g.fillStyle = col;
      g.beginPath(); g.moveTo(mid, mid - off + s * .3);
      g.bezierCurveTo(mid, mid - off - s * .2, mid - s, mid - off - s * .2, mid - s, mid - off + s * .35);
      g.bezierCurveTo(mid - s, mid - off + s * .9, mid, mid - off + s * 1.1, mid, mid - off + s * 1.4);
      g.bezierCurveTo(mid, mid - off + s * 1.1, mid + s, mid - off + s * .9, mid + s, mid - off + s * .35);
      g.bezierCurveTo(mid + s, mid - off - s * .2, mid, mid - off - s * .2, mid, mid - off + s * .3);
      g.fill();
    });
    SPRITES.star[col] = makeSprite(szStar, (g, mid, full) => {
      const pad = Math.max(1, Math.round(2 * sc));
      const th = Math.max(1.5, 2 * sc);
      g.fillStyle = col;
      g.fillRect(pad, mid - th * .5, full - pad * 2, th);
      g.fillRect(mid - th * .5, pad, th, full - pad * 2);
    });
    SPRITES.sparkle[col] = makeSprite(szSparkle, (g, mid) => {
      const r = 13 * sc;
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(mid, mid - r); g.lineTo(mid + r * .28, mid - r * .28);
      g.lineTo(mid + r, mid); g.lineTo(mid + r * .28, mid + r * .28);
      g.lineTo(mid, mid + r); g.lineTo(mid - r * .28, mid + r * .28);
      g.lineTo(mid - r, mid); g.lineTo(mid - r * .28, mid - r * .28);
      g.closePath(); g.fill();
    });
    SPRITES.dust[col] = makeSprite(szDust, (g, mid) => {
      g.fillStyle = col;
      g.beginPath(); g.arc(mid, mid, Math.max(2, 5 * sc), 0, 6.283); g.fill();
    });
    SPRITES.diamond[col] = makeSprite(szDiamond, (g, mid) => {
      g.strokeStyle = col;
      g.lineWidth = 1.6;
      g.translate(mid, mid);
      g.rotate(0.7854);
      g.strokeRect(-6 * sc, -6 * sc, 12 * sc, 12 * sc);
    });
  }
  spritesReady = true;
}

function prewarmObjectPools() {
  const targetFx = PERF_CONFIG.poolPrewarm || 480;
  while (fxPool.length < targetFx) {
    fxPool.push({ k: "", x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, g: 0, dr: 1, rot: 0, vr: 0, s: 1, c: "#fff", life: 0, max: 1, ch: "" });
  }
  while (trailPool.length < 10) {
    trailPool.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, c: "#fff" });
  }
}

/* Preserved helper for compatibility */
function heart(x, y, s) {
  cx.beginPath(); cx.moveTo(x, y + s * .3);
  cx.bezierCurveTo(x, y - s * .2, x - s, y - s * .2, x - s, y + s * .35);
  cx.bezierCurveTo(x - s, y + s * .9, x, y + s * 1.1, x, y + s * 1.4);
  cx.bezierCurveTo(x, y + s * 1.1, x + s, y + s * .9, x + s, y + s * .35);
  cx.bezierCurveTo(x + s, y - s * .2, x, y - s * .2, x, y + s * .3);
  cx.fill();
}

function allocFx(k, x, y, vx, vy, g, dr, rot, vr, s, c, life, max, ch) {
  let f;
  if (fx.length >= 960) {
    f = fx[0];
    fx[0] = fx[fx.length - 1];
    fx.pop();
  } else {
    f = fxPool.length ? fxPool.pop() : {};
  }
  f.k = k; f.x = x; f.y = y; f.px = x; f.py = y;
  f.vx = vx; f.vy = vy; f.g = g; f.dr = dr;
  f.rot = rot; f.vr = vr; f.s = s; f.c = c;
  f.life = life; f.max = max; f.ch = ch || "";
  fx.push(f);
}

function applyCanvasResolution() {
  const rawDpr = Math.min(devicePixelRatio || 1, PERF_CONFIG.maxDpr || 1.5);
  curEffDpr = Math.max(0.75, rawDpr * (PERF_CONFIG.dprScale || 1));
  const nextW = Math.max(1, Math.round(W * curEffDpr));
  const nextH = Math.max(1, Math.round(H * curEffDpr));
  if (cv.width !== nextW || cv.height !== nextH) {
    cv.width = nextW;
    cv.height = nextH;
  }
  cx.setTransform(curEffDpr, 0, 0, curEffDpr, 0, 0);
}

function rebuildBgBuckets() {
  bgBuckets.bokeh.length = 0;
  bgBuckets.dust.length = 0;
  bgBuckets.star.length = 0;
  bgBuckets.sparkle.length = 0;
  bgBuckets.heart.length = 0;
  bgBuckets.diamond.length = 0;
  for (let i = 0, len = bgp.length; i < len; i++) {
    const p = bgp[i];
    if (bgBuckets[p.k]) bgBuckets[p.k].push(p);
  }
}

function resize(force) {
  const nw = innerWidth, nh = innerHeight;
  if (!force && nw === lastResizeW && Math.abs(nh - lastResizeH) < 110) return;
  lastResizeW = nw; lastResizeH = nh;
  W = nw; H = nh;
  applyCanvasResolution();

  if (!spritesReady) buildSpriteCache();

  const density = reduce ? 44 : Math.min(340, Math.max(135, Math.floor(W * H / 4200)));
  if (bgp.length === density) {
    for (let i = 0; i < bgp.length; i++) {
      if (bgp[i].x > W) bgp[i].x = rand(0, W);
      if (bgp[i].y > H) bgp[i].y = rand(0, H);
    }
    return;
  }
  bgp = Array.from({ length: density }, () => {
    const k = pick(["star", "star", "star", "heart", "bokeh", "dust", "dust", "diamond", "sparkle"]);
    const z = rand(.25, 1.1);
    const col = pick(COLS);
    return {
      k,
      x: rand(0, W),
      y: rand(0, H),
      z,
      r: k === "bokeh" ? rand(10, 34) * z : (k === "diamond" ? rand(3.2, 7.2) * z : rand(1.4, 5.5) * z),
      vy: -rand(5, 26) * z,
      vx: rand(-8, 8) * z,
      ph: rand(0, 6.283),
      rot: rand(0, 6.283),
      vr: rand(-1.2, 1.2),
      c: col,
      spr: SPRITES[k][col]
    };
  });
  rebuildBgBuckets();
}

function spawnShootingStar() {
  const fromLeft = Math.random() > .5;
  const tr = trailPool.length ? trailPool.pop() : {};
  tr.x = fromLeft ? rand(0, W * .4) : rand(W * .6, W);
  tr.y = rand(0, H * .35);
  tr.vx = (fromLeft ? 1 : -1) * rand(280, 480);
  tr.vy = rand(120, 260);
  tr.life = rand(.65, 1.15);
  tr.max = 1.15;
  tr.c = pick(["#8fdcff", "#d8b4fe", "#ffffff"]);
  trails.push(tr);
}

function update(dt, t) {
  const pLerp = dt * 4 > 1 ? 1 : dt * 4;
  curPtrX += (ptrX - curPtrX) * pLerp;
  curPtrY += (ptrY - curPtrY) * pLerp;

  if (!reduce && trails.length < 4 && Math.random() < dt * .75) spawnShootingStar();

  const tSinBase = t * 0.0006667;
  for (let i = 0, len = bgp.length; i < len; i++) {
    const p = bgp[i];
    p.x += (p.vx + fastSin(tSinBase + p.ph) * 10 * p.z) * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    if (p.y < -48) { p.y = H + 48; p.x = rand(0, W); }
    if (p.x < -48) p.x = W + 48;
    else if (p.x > W + 48) p.x = -48;
  }

  for (let i = trails.length - 1; i >= 0; i--) {
    const tr = trails[i];
    tr.x += tr.vx * dt;
    tr.y += tr.vy * dt;
    tr.life -= dt;
    if (tr.life <= 0) {
      if (trailPool.length < 14) trailPool.push(tr);
      trails[i] = trails[trails.length - 1];
      trails.pop();
    }
  }

  const tRib = t * 0.004545;
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.px = f.x; f.py = f.y;
    f.vy += f.g * dt;
    f.vx *= f.dr;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.rot += f.vr * dt;
    f.life -= dt;
    if (f.k === "ribbon") f.x += fastSin(tRib + f.rot) * 45 * dt;
    if (f.life <= 0 || f.y > H + 80) {
      if (fxPool.length < 1100) fxPool.push(f);
      fx[i] = fx[fx.length - 1];
      fx.pop();
    }
  }
}

function draw(t) {
  const dpr = curEffDpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, W, H);
  const tTw = t * 0.001818;
  const parX = curPtrX * 22;
  const parY = curPtrY * 18;

  // Batched sprite rendering using LUT twinkle
  let list = bgBuckets.bokeh;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .08 + .09 * tw;
    const d = p.r * 2;
    cx.drawImage(p.spr, p.x + parX * p.z - p.r, p.y + parY * p.z - p.r, d, d);
  }
  list = bgBuckets.dust;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .24 + .34 * tw;
    const sz = p.r * 1.9;
    cx.drawImage(p.spr, p.x + parX * p.z - sz * .5, p.y + parY * p.z - sz * .5, sz, sz);
  }
  list = bgBuckets.star;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .3 + .7 * tw;
    const sz = p.r * 2.4;
    cx.drawImage(p.spr, p.x + parX * p.z - sz * .5, p.y + parY * p.z - sz * .5, sz, sz);
  }
  list = bgBuckets.sparkle;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .35 + .65 * tw;
    const sz = p.r * (2.3 + .7 * tw);
    cx.drawImage(p.spr, p.x + parX * p.z - sz * .5, p.y + parY * p.z - sz * .5, sz, sz);
  }
  list = bgBuckets.heart;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .32 + .36 * tw;
    const sz = p.r * 3.8;
    cx.drawImage(p.spr, p.x + parX * p.z - sz * .5, p.y + parY * p.z - sz * .5, sz, sz);
  }
  list = bgBuckets.diamond;
  for (let i = 0, len = list.length; i < len; i++) {
    const p = list[i];
    const tw = .5 + .5 * fastSin(tTw + p.ph);
    cx.globalAlpha = .22 + .35 * tw;
    const sz = p.r * 2.5;
    const px = p.x + parX * p.z, py = p.y + parY * p.z;
    const co = fastCos(p.rot) * dpr, si = fastSin(p.rot) * dpr;
    cx.setTransform(co, si, -si, co, px * dpr, py * dpr);
    cx.drawImage(p.spr, -sz * .5, -sz * .5, sz, sz);
  }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);

  for (let i = 0, len = trails.length; i < len; i++) {
    const tr = trails[i];
    const a = tr.life / tr.max;
    cx.globalAlpha = a > 0 ? a * .85 : 0;
    cx.strokeStyle = tr.c;
    cx.lineWidth = 2.2;
    cx.beginPath();
    cx.moveTo(tr.x, tr.y);
    cx.lineTo(tr.x - tr.vx * .14, tr.y - tr.vy * .14);
    cx.stroke();
    cx.fillStyle = "#fff";
    cx.beginPath(); cx.arc(tr.x, tr.y, 2.5, 0, 6.283); cx.fill();
  }

  let curFontSize = -1, lastFill = "", lastStroke = "", lastLineW = -1, dirtyMatrix = false;
  for (let i = 0, len = fx.length; i < len; i++) {
    const f = fx[i];
    const alpha = f.life / f.max * 1.5;
    cx.globalAlpha = alpha > 1 ? 1 : (alpha < 0 ? 0 : alpha);
    const k = f.k;
    if (k === "conf") {
      if (f.c !== lastFill) { cx.fillStyle = f.c; lastFill = f.c; }
      const co = fastCos(f.rot) * dpr, si = fastSin(f.rot) * dpr;
      const flip = fastCos(f.rot * 2);
      cx.setTransform(co, si, -si * flip, co * flip, f.x * dpr, f.y * dpr);
      cx.fillRect(-f.s, -f.s * .5, f.s * 2, f.s);
      dirtyMatrix = true;
    } else if (k === "ribbon") {
      if (f.c !== lastFill) { cx.fillStyle = f.c; lastFill = f.c; }
      const co = fastCos(f.rot) * dpr, si = fastSin(f.rot) * dpr;
      cx.setTransform(co, si, -si, co, f.x * dpr, f.y * dpr);
      cx.fillRect(-f.s * .35, -f.s * 1.4, f.s * .7, f.s * 2.8);
      dirtyMatrix = true;
    } else {
      if (dirtyMatrix) { cx.setTransform(dpr, 0, 0, dpr, 0, 0); dirtyMatrix = false; }
      if (k === "spark") {
        if (f.c !== lastStroke) { cx.strokeStyle = f.c; lastStroke = f.c; }
        const lw = f.s || 2;
        if (lw !== lastLineW) { cx.lineWidth = lw; lastLineW = lw; }
        cx.beginPath(); cx.moveTo(f.px, f.py); cx.lineTo(f.x, f.y); cx.stroke();
      } else if (k === "ring") {
        const prog = 1 - f.life / f.max;
        if (f.c !== lastStroke) { cx.strokeStyle = f.c; lastStroke = f.c; }
        const lw = 2.5 * (1 - prog);
        cx.lineWidth = lw; lastLineW = lw;
        cx.beginPath(); cx.arc(f.x, f.y, f.s * prog, 0, 6.283); cx.stroke();
      } else if (k === "rise") {
        if (f.c !== lastFill) { cx.fillStyle = f.c; lastFill = f.c; }
        cx.beginPath(); cx.arc(f.x, f.y, 2.4, 0, 6.283); cx.fill();
      } else {
        const fs = Math.round(f.s);
        if (fs !== curFontSize) {
          cx.font = fs + "px serif";
          cx.textAlign = "center";
          curFontSize = fs;
        }
        cx.fillText(f.ch, f.x, f.y);
      }
    }
  }
  if (dirtyMatrix) cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.globalAlpha = 1;
}

/* Continuous post-startup adaptive performance monitor targeting 70–90 FPS (gradual, zero removed animations) */
function evaluateAdaptivePerformance(measuredFps, avgWorkMs, nowTs) {
  if (document.hidden || reduce) return;
  if (nowTs - PERF_CONFIG.lastAdjustAt < 7000) return;

  const targetFloor = DEVICE_PROFILE.rafEstHz >= 75 ? 70 : Math.min(54, DEVICE_PROFILE.rafEstHz - 5);
  const recoveryMark = DEVICE_PROFILE.rafEstHz >= 75 ? 82 : Math.min(58, DEVICE_PROFILE.rafEstHz - 2);

  if (measuredFps < targetFloor || avgWorkMs > 9.5) {
    PERF_CONFIG.lowFpsStreak++;
    PERF_CONFIG.highFpsStreak = 0;
    if (PERF_CONFIG.lowFpsStreak >= 3 && PERF_CONFIG.optLevel < 3) {
      PERF_CONFIG.lowFpsStreak = 0;
      PERF_CONFIG.lastAdjustAt = nowTs;
      applyOptimizationLevel(PERF_CONFIG.optLevel + 1, true);
    }
  } else if (measuredFps >= recoveryMark && avgWorkMs < 5.5) {
    PERF_CONFIG.highFpsStreak++;
    PERF_CONFIG.lowFpsStreak = 0;
    if (PERF_CONFIG.highFpsStreak >= 6 && PERF_CONFIG.optLevel > 0) {
      PERF_CONFIG.highFpsStreak = 0;
      PERF_CONFIG.lastAdjustAt = nowTs;
      applyOptimizationLevel(PERF_CONFIG.optLevel - 1, true);
    }
  } else {
    PERF_CONFIG.lowFpsStreak = 0;
    PERF_CONFIG.highFpsStreak = 0;
  }
}

function loop(t) {
  raf = requestAnimationFrame(loop);
  const el = t - last;
  // On 60–96Hz displays (including Samsung A16 5G 90Hz), render in clean native VSync lock;
  // On 120Hz/144Hz/240Hz displays, cap smoothly at 90 FPS (~11.11ms)
  if (!PERF_CONFIG.nativeVsyncMode && el < INTERVAL - 0.8) return;
  last = PERF_CONFIG.nativeVsyncMode ? t : (t - Math.min(Math.max(0, el - INTERVAL), INTERVAL));

  const workStart = performance.now();
  update(Math.min(el > 0 ? el : 11.11, 100) * 0.001, t);
  draw(t);
  workTimeAccum += (performance.now() - workStart);
  workFrames++;

  frames++;
  const fpsElapsed = t - fpsT;
  if (fpsElapsed >= 1000) {
    const actualFps = Math.round(frames * 1000 / fpsElapsed);
    const avgWork = workFrames ? (workTimeAccum / workFrames) : 0;
    if (actualFps !== lastReportedFps) {
      lastReportedFps = actualFps;
      DOM.fps.textContent = "FPS: " + actualFps;
    }
    evaluateAdaptivePerformance(actualFps, avgWork, t);
    frames = 0;
    workTimeAccum = 0;
    workFrames = 0;
    fpsT = t;
  }
}

function startLoop() {
  if (raf) return;
  last = fpsT = performance.now();
  frames = 0;
  workTimeAccum = 0;
  workFrames = 0;
  raf = requestAnimationFrame(loop);
}
function stopLoop() {
  if (!raf) return;
  cancelAnimationFrame(raf);
  raf = 0;
}

let resizeTimer = 0;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => resize(false), 120);
}, { passive: true });
addEventListener("orientationchange", () => setTimeout(() => resize(true), 180), { passive: true });
addEventListener("pointermove", e => {
  if (e.pointerType === "touch") return;
  ptrX = (e.clientX / Math.max(1, W) - .5) * 2;
  ptrY = (e.clientY / Math.max(1, H) - .5) * 2;
}, { passive: true });

/* ---------- Celebration & Particle Effects (Pooled) ---------- */
function confetti(x = W / 2, y = H / 3, n = 150) {
  const cap = reduce ? Math.min(40, n) : n;
  for (let i = 0; i < cap; i++) {
    const a = rand(0, 6.283), s = rand(150, 680);
    allocFx("conf", x, y, Math.cos(a) * s, Math.sin(a) * s - 260, 500, .97, rand(0, 6), rand(-9, 9), rand(4, 9), pick(COLS), rand(2.5, 4.8), 4.8);
  }
}
function ribbons(n = 36) {
  const cap = reduce ? 10 : n;
  for (let i = 0; i < cap; i++) {
    allocFx("ribbon", rand(0, W), -rand(10, 180), rand(-30, 30), rand(90, 210), 12, 1, rand(0, 6.283), rand(-4, 4), rand(6, 11), pick(COLS), rand(3.5, 6), 6);
  }
}
function firework(x = rand(W * .15, W * .85), y = rand(H * .12, H * .48)) {
  const c = pick(COLS), c2 = pick(COLS);
  allocFx("ring", x, y, 0, 0, 0, 1, 0, 0, rand(70, 140), c, .65, .65);
  const sparks = reduce ? 36 : 96;
  for (let i = 0; i < sparks; i++) {
    const a = i / sparks * 6.283, s = rand(110, 410) * (i % 2 ? 1 : .58);
    allocFx("spark", x, y, Math.cos(a) * s, Math.sin(a) * s, 165, .96, 0, 0, i % 4 === 0 ? 2.8 : 2, i % 3 ? c : c2, rand(1.0, 2.0), 2.0);
  }
  tone(rand(220, 440), .28, 0, "square", .02);
}
function emoji(x, y, ch, n = 12) {
  const cap = reduce ? Math.min(5, n) : n;
  for (let i = 0; i < cap; i++) {
    allocFx("emo", x, y, rand(-170, 170), rand(-390, -130), 220, .98, 0, 0, rand(20, 34), "#fff", rand(1.6, 2.7), 2.7, ch);
  }
}
function balloons(n = 16) {
  const cap = reduce ? 6 : n;
  for (let i = 0; i < cap; i++) {
    allocFx("emo", rand(0, W), H + 40, rand(-22, 22), -rand(95, 200), 0, 1, 0, 0, rand(30, 52), "#fff", 9.2, 9.2, pick(["🎈", "💜", "💙", "✨", "🎉"]));
  }
}
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- Typing letter ---------- */
let typeTok = 0;
function typeText(el, text, speed = 28) {
  const tok = ++typeTok;
  el.textContent = "";
  let i = 0;
  (function step() {
    if (tok !== typeTok) return;
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, speed);
  })();
}

/* ---------- Build content ("Urvi's Birthday Is Here!") ---------- */
const name = CONFIG.name;
let contentBuilt = false;
function buildBirthdayContent() {
  if (contentBuilt) return;
  contentBuilt = true;

  const words = (name + "'s Birthday Is Here!").split(" ");
  DOM.introH.innerHTML = words.map((w, i) => `<span style="animation-delay:${.18 + i * .14}s">${w}</span>`).join(" ");
  DOM.heroH.textContent = name + "'s Birthday Is Here!";
  DOM.bl.textContent = CONFIG.letter;

  const cardsFrag = document.createDocumentFragment();
  CONFIG.messages.forEach((m, i) => {
    const c = document.createElement("div");
    c.className = "card";
    c.setAttribute("role", "button");
    c.setAttribute("tabindex", "0");
    c.innerHTML = `<div class="ci"><div class="fa glass"><i>${m[0]}</i><span>${m[1]}</span><small>Tap to flip</small></div><div class="bk glass">${m[2]}</div></div>`;
    const toggleCard = () => { c.classList.toggle("f"); tone(660 + i * 40, .2); };
    c.onclick = toggleCard;
    c.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCard(); } };
    cardsFrag.append(c);
  });
  $("#cards").append(cardsFrag);

  const wishesFrag = document.createDocumentFragment();
  CONFIG.wishes.forEach(w => {
    const d = document.createElement("div");
    d.className = "glass wc rev";
    d.innerHTML = `<i>${w[0]}</i><h4>${w[1]}</h4><p>${w[2]}</p>`;
    wishesFrag.append(d);
  });
  $("#wishes").append(wishesFrag);

  // Lightbox support for Hero duo & Tiger album showcase photos
  document.querySelectorAll(".mini-frame, .tiger-snap").forEach(fig => {
    fig.onclick = () => {
      const im = $("img", fig);
      const src = (im && (im.currentSrc || im.src)) || "";
      if (src) openLightbox(src, fig.dataset.title || "", fig.dataset.cap || "", "");
    };
  });

  document.querySelectorAll("img.photo").forEach(attachPhotoLoad);
  document.querySelectorAll(".rev").forEach(el => io.observe(el));
  document.querySelectorAll(".tilt").forEach(bindTilt);
}

/* ---------- Reveal on scroll + 3D tilt (Desktop hover + touch-safe) ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .08 });

const hasFinePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
function bindTilt(el) {
  if (!hasFinePointer || el.dataset.tiltBound) return;
  el.dataset.tiltBound = "1";
  let tiltRaf = 0, lastE = null;
  el.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    lastE = e;
    if (tiltRaf) return;
    tiltRaf = requestAnimationFrame(() => {
      tiltRaf = 0;
      if (!lastE) return;
      const r = el.getBoundingClientRect();
      const x = (lastE.clientX - r.left) / r.width - .5;
      const y = (lastE.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg) scale(1.03)`;
    });
  }, { passive: true });
  el.addEventListener("pointerleave", () => {
    lastE = null;
    if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
    el.style.transform = "";
  }, { passive: true });
}

/* ---------- Lightbox ---------- */
function openLightbox(src, title, caption, dateStr) {
  DOM.lbImg.src = src;
  DOM.lbImg.alt = title || caption || "Urvi memory";
  DOM.lbTitle.textContent = title || "";
  DOM.lbCap.textContent = caption || "";
  DOM.lbDate.textContent = dateStr ? "Saved on " + dateStr : "";
  DOM.lb.classList.add("show");
}
function closeLightbox() { DOM.lb.classList.remove("show"); }
DOM.lb.onclick = e => { if (e.target.id === "lb" || e.target.id === "lbClose") closeLightbox(); };
$("#lbClose").onclick = closeLightbox;

/* ---------- Intro ---------- */
$("#openBtn").onclick = e => {
  sfx.open(); playMusic();
  DOM.intro.classList.add("go");
  DOM.main.classList.add("on");
  confetti(e.clientX || W / 2, e.clientY || H / 2, 120);
  balloons(10);
  ribbons(18);
  setTimeout(() => { if (DOM.intro) DOM.intro.classList.add("hidden"); }, 1200);
};

/* ---------- Interactions ---------- */
let petClicks = 0;
$("#pet").onclick = e => {
  petClicks++;
  const [x, y] = center(e.currentTarget);
  emoji(x, y, "🐾", 10); emoji(x, y, "💜", 10); emoji(x, y, "🐶", 5);
  tone(880, .15); tone(1100, .2, .12);
  $("#petCount").textContent = petClicks === 1
    ? "Tiger wagged his tail! (1 happy hug sent 🐾)"
    : `Tiger is glowing with joy! (${petClicks} birthday hugs sent 🐾💜)`;
};

const CHICKEN_QUIPS = [
  "Certified rule of 17 December: Extra leg pieces are strictly mandatory for Urvi! 😋",
  "Breaking news: Birthday calories officially do not exist today! 🍗✨",
  "Chef's special for Urvi: Unlimited crispy, spicy, delicious chicken! 🔥🍗",
  "One does not simply stop at one serving on Urvi's birthday! 😄🍗",
  "Official birthday forecast: 100% chance of happiness and unlimited chicken! 💜🍗"
];
let chickenServes = 0;
function serveChicken(x, y, amount) {
  chickenServes++;
  emoji(x, y, "🍗", amount);
  emoji(x, y, "✨", 6);
  tone(440 + (chickenServes % 5) * 45, .18, 0, "triangle");
  $("#chickenQuip").textContent = CHICKEN_QUIPS[chickenServes % CHICKEN_QUIPS.length];
  $("#chickenCount").textContent = `Plates served to Urvi: ${chickenServes} 🍗`;
}
$("#chBtn").onclick = e => { const [x, y] = center(e.currentTarget); serveChicken(x, y, 16); };
$("#chick").onclick = e => {
  const [cxp, cyp] = e.clientX ? [e.clientX, e.clientY] : center(e.currentTarget);
  serveChicken(cxp, cyp, 8);
};
$("#chick").onkeydown = e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const [x, y] = center(e.currentTarget); serveChicken(x, y, 8); }
};

$("#letterBtn").onclick = () => {
  DOM.lt.classList.add("show");
  typeText(DOM.ltBox, CONFIG.letter, 24);
};
function closeLetterModal() { DOM.lt.classList.remove("show"); typeTok++; }
DOM.lt.onclick = e => { if (e.target.id === "lt") closeLetterModal(); };
$("#ltClose").onclick = closeLetterModal;

let blown = false;
function blowCandles() {
  if (blown) return;
  blown = true;
  $("#cake").classList.add("out");
  sfx.blow();
  setTimeout(() => {
    confetti(W / 2, H / 2, 200);
    balloons(12);
    ribbons(20);
    $("#cakeMsg").textContent = "Your wish is on its way, Urvi! Happy Birthday! 🎂💜";
    $("#relight").classList.remove("hidden");
  }, 480);
  $("#blow").textContent = "Wish made! ✨";
}
$("#blow").onclick = blowCandles;
$("#cake").onclick = blowCandles;
$("#cake").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blowCandles(); } };
$("#relight").onclick = () => {
  blown = false;
  $("#cake").classList.remove("out");
  $("#blow").textContent = "Blow out the candles 💨";
  $("#relight").classList.add("hidden");
  $("#cakeMsg").textContent = "Candles relit — make another sweet wish, Urvi! ✨";
  tone(720, .2, 0, "sine");
};

let opened = false;
function openGiftBox() {
  if (opened) return;
  opened = true;
  const g = $("#gift");
  g.classList.add("shake");
  tone(330, .14, 0, "triangle", .05);
  setTimeout(() => {
    g.classList.remove("shake");
    g.classList.add("open");
    $(".gift-stage").classList.add("opened");
    sfx.gift();
  }, 680);
  setTimeout(() => {
    const [x, y] = center(g);
    confetti(x, y - 60, 190);
    emoji(x, y - 60, "✨", 14);
    emoji(x, y - 60, "💜", 10);
    $("#giftMsg").textContent = "Surprise unlocked! You are appreciated more than you know, Urvi. Happy Birthday! 💜";
    $("#giftRevealCard").classList.remove("hidden");
  }, 1420);
}
$("#gift").onclick = openGiftBox;
$("#gift").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGiftBox(); } };

$("#finalFireworksBtn").onclick = () => {
  sfx.party();
  confetti(W / 2, H / 3, 220);
  balloons(12);
  ribbons(24);
  for (let i = 0; i < 6; i++) setTimeout(firework, i * 340);
};

/* ---------- INTERACTIVE MEMORY WALL (IndexedDB Persistence + All 7 Curated Photos Seeded) ---------- */
const DB_NAME = "UrviMemoryWallDB";
const DB_VERSION = 1;
const STORE_NAME = "memories";
const VALID_MIME = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 18 * 1024 * 1024;

let memDbPromise = null;
let memInitialized = false;
let memObjectUrls = [];
let memCache = [];
let pendingUploadFiles = [];
let editingMemoryId = null;
let pendingReplaceBlob = null;
let pendingReplacePreviewUrl = null;

function openMemoryDB() {
  if (memDbPromise) return memDbPromise;
  memDbPromise = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is not supported in this browser."));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Could not open local memory storage."));
  });
  return memDbPromise;
}

function dbGetAllMemories() {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  }));
}

function dbPutMemory(record) {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error || new Error("Failed to save memory."));
    tx.onabort = () => reject(tx.error || new Error("Storage quota exceeded or write aborted."));
  }));
}

function dbDeleteMemory(id) {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  }));
}

function clearMemoryObjectUrls() {
  for (let i = 0; i < memObjectUrls.length; i++) {
    try { URL.revokeObjectURL(memObjectUrls[i]); } catch (e) {}
  }
  memObjectUrls = [];
}

function formatMemDate(ts) {
  try {
    return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  } catch (e) { return ""; }
}

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

function buildSeededMemoryRecords() {
  const keys = Object.keys(CONFIG.photoLibrary);
  const baseTs = Date.now();
  return keys.map((key, idx) => {
    const entry = CONFIG.photoLibrary[key];
    return {
      id: entry.id,
      photoKey: key,
      title: entry.title,
      caption: entry.cap,
      defaultSrc: RESOLVED_PHOTOS[key] || ("assets/" + entry.file),
      blob: null,
      isFeatured: Boolean(entry.isFeatured),
      createdAt: baseTs - idx * 1000,
      updatedAt: baseTs - idx * 1000
    };
  });
}

function renderMemoryWall(memories) {
  clearMemoryObjectUrls();
  memCache = memories.slice().sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  const grid = DOM.gallery;
  const emptyBox = DOM.memEmpty;
  const badge = DOM.memCountBadge;
  grid.innerHTML = "";

  badge.textContent = memCache.length === 1
    ? "1 Cherished Memory 💜"
    : `${memCache.length} Cherished Memories 💜`;

  if (memCache.length === 0) {
    emptyBox.classList.remove("hidden");
    return;
  }
  emptyBox.classList.add("hidden");

  const frag = document.createDocumentFragment();
  memCache.forEach(mem => {
    const isBlob = mem.blob instanceof Blob;
    let imgSrc = mem.defaultSrc || "";
    if (!isBlob && mem.photoKey && RESOLVED_PHOTOS[mem.photoKey]) {
      imgSrc = RESOLVED_PHOTOS[mem.photoKey];
    } else if (!isBlob && mem.isFeatured && mem.id === CONFIG.featuredPhoto.id) {
      imgSrc = resolvedUrviPhotoSrc;
    }
    if (isBlob) {
      imgSrc = URL.createObjectURL(mem.blob);
      memObjectUrls.push(imgSrc);
    }

    const fig = document.createElement("figure");
    fig.className = "tile tilt rev in";
    fig.dataset.id = mem.id;
    fig.dataset.src = imgSrc;
    const safeTitle = escapeHtml(mem.title || "Sweet Memory");
    const safeCap = escapeHtml(mem.caption || "");

    fig.innerHTML = `
      ${mem.isFeatured ? '<span class="mem-badge">⭐ Featured</span>' : ""}
      <div class="mem-actions">
        <button type="button" class="mem-icon-btn edit-mem-btn" title="Edit title, caption or replace photo" aria-label="Edit memory">✏️</button>
        <button type="button" class="mem-icon-btn del-mem-btn" title="Delete memory" aria-label="Delete memory">🗑️</button>
      </div>
      <img class="photo" ${mem.photoKey && !isBlob ? `data-photo-key="${mem.photoKey}"` : ""} loading="${mem.isFeatured ? "eager" : "lazy"}" decoding="async" alt="${safeTitle}" src="${imgSrc}" width="300" height="400">
      <figcaption>
        <span class="mem-cap-title">${safeTitle}</span>
        <span class="mem-cap-text">${safeCap || "Tap to view full memory 💜"}</span>
      </figcaption>
    `;

    const im = $("img", fig);
    if (isBlob) im.dataset.isBlob = "1";
    attachPhotoLoad(im);
    bindTilt(fig);
    frag.append(fig);
  });
  grid.append(frag);
}

DOM.gallery.addEventListener("click", e => {
  const fig = e.target.closest("figure.tile");
  if (!fig) return;
  const id = fig.dataset.id;
  const mem = memCache.find(m => m.id === id);
  if (!mem) return;
  const imgEl = $("img", fig);
  const currentSrc = (imgEl && imgEl.currentSrc) || (imgEl && imgEl.src) || fig.dataset.src || "";

  if (e.target.closest(".edit-mem-btn")) {
    e.stopPropagation();
    openEditMemoryModal(id, currentSrc);
    return;
  }
  if (e.target.closest(".del-mem-btn")) {
    e.stopPropagation();
    confirmDeleteMemory(id, mem.title);
    return;
  }
  if (!fig.classList.contains("empty")) {
    openLightbox(currentSrc, mem.title, mem.caption, formatMemDate(mem.createdAt));
  }
});

async function initMemoryWall() {
  if (memInitialized) return;
  memInitialized = true;
  await withTimeout(resolveAllProjectPhotos(), 1800, null);
  try {
    let items = await withTimeout(dbGetAllMemories(), 2000, null);
    if (items === null) throw new Error("Timed out reading local memory database.");

    const seededV2 = localStorage.getItem(MEM_SEEDED_KEY) === "1";
    const existingIds = new Set(items.map(m => m.id));
    if (!seededV2) {
      // Seed original + all 6 new photos without disturbing any custom photos Urvi already uploaded
      const defaults = buildSeededMemoryRecords();
      for (let i = 0; i < defaults.length; i++) {
        if (!existingIds.has(defaults[i].id)) {
          await dbPutMemory(defaults[i]);
          items.push(defaults[i]);
        }
      }
      localStorage.setItem(MEM_SEEDED_KEY, "1");
    } else {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it.blob && it.photoKey && RESOLVED_PHOTOS[it.photoKey] && it.defaultSrc !== RESOLVED_PHOTOS[it.photoKey]) {
          it.defaultSrc = RESOLVED_PHOTOS[it.photoKey];
          dbPutMemory(it).catch(() => {});
        }
      }
    }
    renderMemoryWall(items);
  } catch (err) {
    renderMemoryWall(buildSeededMemoryRecords());
  }
}

/* --- Add Memory Modal --- */
function clearPendingUploads() {
  pendingUploadFiles.forEach(item => {
    try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
  });
  pendingUploadFiles = [];
  $("#memPreviewList").innerHTML = "";
  $("#memFileInput").value = "";
  $("#memTitleInput").value = "";
  $("#memCaptionInput").value = "";
  $("#memAddError").classList.add("hidden");
  $("#memSingleMeta").classList.remove("hidden");
}

function openAddMemoryModal() {
  clearPendingUploads();
  DOM.memAddModal.classList.add("show");
}
function closeAddMemoryModal() {
  DOM.memAddModal.classList.remove("show");
  clearPendingUploads();
}

function validateImageFile(file) {
  const extOk = /\.(jpe?g|png|webp)$/i.test(file.name || "");
  if (!VALID_MIME.includes(file.type) && !extOk) {
    return `"${file.name}" is not a supported image format. Please use JPG, JPEG, PNG, or WEBP.`;
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `"${file.name}" is very large (over 18 MB). Please pick a slightly smaller image.`;
  }
  return null;
}

function renderUploadPreviews() {
  const list = $("#memPreviewList");
  list.innerHTML = "";
  const multi = pendingUploadFiles.length > 1;
  $("#memSingleMeta").classList.toggle("hidden", multi);

  const frag = document.createDocumentFragment();
  pendingUploadFiles.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "mem-preview-item";
    div.innerHTML = `
      <button type="button" class="mem-preview-remove" aria-label="Remove photo">✕</button>
      <img src="${item.previewUrl}" alt="Preview">
      ${multi ? `<input type="text" class="multi-title" maxlength="80" placeholder="Title..." value="${escapeHtml(item.title)}"><input type="text" class="multi-cap" maxlength="200" placeholder="Caption..." value="${escapeHtml(item.caption)}">` : ""}
    `;
    $(".mem-preview-remove", div).onclick = () => {
      try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
      pendingUploadFiles.splice(idx, 1);
      renderUploadPreviews();
    };
    if (multi) {
      $(".multi-title", div).oninput = e => { item.title = e.target.value; };
      $(".multi-cap", div).oninput = e => { item.caption = e.target.value; };
    }
    frag.append(div);
  });
  list.append(frag);
}

function handleSelectedUploadFiles(fileList) {
  const errEl = $("#memAddError");
  errEl.classList.add("hidden");
  const errors = [];
  Array.from(fileList || []).forEach(file => {
    const err = validateImageFile(file);
    if (err) { errors.push(err); return; }
    const baseName = (file.name || "Sweet Memory").replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
    pendingUploadFiles.push({
      file,
      previewUrl: URL.createObjectURL(file),
      title: baseName || "Birthday Memory",
      caption: ""
    });
  });
  if (errors.length) {
    errEl.textContent = errors[0];
    errEl.classList.remove("hidden");
  }
  if (pendingUploadFiles.length === 1 && !$("#memTitleInput").value.trim()) {
    $("#memTitleInput").value = pendingUploadFiles[0].title;
  }
  renderUploadPreviews();
}

$("#addMemoryBtn").onclick = openAddMemoryModal;
$("#addFirstMemoryBtn").onclick = openAddMemoryModal;
$("#memAddClose").onclick = closeAddMemoryModal;
$("#memAddCancel").onclick = closeAddMemoryModal;
DOM.memAddModal.onclick = e => { if (e.target.id === "memAddModal") closeAddMemoryModal(); };
$("#memFileInput").onchange = e => { handleSelectedUploadFiles(e.target.files); e.target.value = ""; };

const dz = $("#memDropzone");
dz.addEventListener("dragover", e => { e.preventDefault(); dz.classList.add("dragover"); });
dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
dz.addEventListener("drop", e => {
  e.preventDefault();
  dz.classList.remove("dragover");
  handleSelectedUploadFiles(e.dataTransfer.files);
});

$("#memSaveBtn").onclick = async () => {
  const errEl = $("#memAddError");
  errEl.classList.add("hidden");
  if (!pendingUploadFiles.length) {
    errEl.textContent = "Please choose at least one photograph to add to your Memory Wall.";
    errEl.classList.remove("hidden");
    return;
  }
  const btn = $("#memSaveBtn");
  btn.disabled = true;
  btn.textContent = "Saving... ✨";
  try {
    const single = pendingUploadFiles.length === 1;
    const now = Date.now();
    for (let i = 0; i < pendingUploadFiles.length; i++) {
      const item = pendingUploadFiles[i];
      const title = single
        ? ($("#memTitleInput").value.trim() || item.title || "Birthday Memory 💜")
        : (item.title.trim() || "Birthday Memory 💜");
      const caption = single
        ? $("#memCaptionInput").value.trim()
        : item.caption.trim();
      const record = {
        id: "mem-" + now + "-" + Math.random().toString(36).slice(2, 8) + "-" + i,
        title,
        caption,
        blob: item.file,
        defaultSrc: null,
        isFeatured: false,
        createdAt: now + i,
        updatedAt: now + i
      };
      await dbPutMemory(record);
    }
    localStorage.setItem(MEM_SEEDED_KEY, "1");
    const updated = await dbGetAllMemories();
    renderMemoryWall(updated);
    closeAddMemoryModal();
    confetti(W / 2, H / 2, 90);
    tone(784, .22); tone(1047, .28, .12);
    showToast("Memory saved to Urvi's Memory Wall! 💜📸");
  } catch (err) {
    errEl.textContent = "Could not save photo — your browser's local storage may be full or restricted. Try a smaller image.";
    errEl.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "Save Memory 💜";
  }
};

/* --- Edit / Replace / Delete Memory Modal --- */
function cleanupEditPreview() {
  if (pendingReplacePreviewUrl) {
    try { URL.revokeObjectURL(pendingReplacePreviewUrl); } catch (e) {}
    pendingReplacePreviewUrl = null;
  }
  pendingReplaceBlob = null;
  $("#memReplaceInput").value = "";
  $("#memEditError").classList.add("hidden");
}

function openEditMemoryModal(id, currentSrc) {
  const mem = memCache.find(m => m.id === id);
  if (!mem) return;
  cleanupEditPreview();
  editingMemoryId = id;
  $("#memEditPreview").src = currentSrc || mem.defaultSrc || resolvedUrviPhotoSrc;
  $("#memEditTitle").value = mem.title || "";
  $("#memEditCaption").value = mem.caption || "";
  DOM.memEditModal.classList.add("show");
}

function closeEditMemoryModal() {
  DOM.memEditModal.classList.remove("show");
  editingMemoryId = null;
  cleanupEditPreview();
}

$("#memReplaceInput").onchange = e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const errEl = $("#memEditError");
  errEl.classList.add("hidden");
  const err = validateImageFile(file);
  if (err) {
    errEl.textContent = err;
    errEl.classList.remove("hidden");
    return;
  }
  if (pendingReplacePreviewUrl) {
    try { URL.revokeObjectURL(pendingReplacePreviewUrl); } catch (ex) {}
  }
  pendingReplaceBlob = file;
  pendingReplacePreviewUrl = URL.createObjectURL(file);
  $("#memEditPreview").src = pendingReplacePreviewUrl;
};

$("#memEditSaveBtn").onclick = async () => {
  const mem = memCache.find(m => m.id === editingMemoryId);
  if (!mem) return;
  const errEl = $("#memEditError");
  errEl.classList.add("hidden");
  const btn = $("#memEditSaveBtn");
  btn.disabled = true;
  btn.textContent = "Saving...";
  try {
    const updatedRecord = {
      ...mem,
      title: $("#memEditTitle").value.trim() || "Birthday Memory 💜",
      caption: $("#memEditCaption").value.trim(),
      blob: pendingReplaceBlob ? pendingReplaceBlob : mem.blob,
      defaultSrc: pendingReplaceBlob ? null : mem.defaultSrc,
      updatedAt: Date.now()
    };
    await dbPutMemory(updatedRecord);
    const items = await dbGetAllMemories();
    renderMemoryWall(items);
    closeEditMemoryModal();
    tone(880, .2);
    showToast("Memory updated! ✨");
  } catch (err) {
    errEl.textContent = "Unable to save changes — storage may be full or unavailable.";
    errEl.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "Save Changes ✨";
  }
};

async function confirmDeleteMemory(id, title) {
  const label = title ? `"${title}"` : "this memory";
  if (!confirm(`Remove ${label} from Urvi's Memory Wall?`)) return;
  try {
    await dbDeleteMemory(id);
    localStorage.setItem(MEM_SEEDED_KEY, "1");
    const items = await dbGetAllMemories();
    renderMemoryWall(items);
    if (editingMemoryId === id) closeEditMemoryModal();
    showToast("Memory removed from Memory Wall.");
  } catch (err) {
    showToast("Could not delete memory. Please try again.");
  }
}

$("#memDeleteBtn").onclick = () => {
  const mem = memCache.find(m => m.id === editingMemoryId);
  if (mem) confirmDeleteMemory(mem.id, mem.title);
};
$("#memEditClose").onclick = closeEditMemoryModal;
$("#memEditCancel").onclick = closeEditMemoryModal;
DOM.memEditModal.onclick = e => { if (e.target.id === "memEditModal") closeEditMemoryModal(); };
window.addEventListener("beforeunload", clearMemoryObjectUrls);

/* ---------- THREE-STATE SYSTEM + EXACT IST COUNTDOWN (Locks at 8 Dec 2026 10:10 PM IST) ---------- */
let bootComplete = false;
let currentSiteState = null;
let celebrated = false;
let celebrationInterval = 0;
let lastProgressPct = "";
const last4 = {};
const popToggle = {};

function getSiteState(nowMs) {
  if (nowMs < LOCK_TIME) return "PREVIEW";
  if (nowMs < TARGET) return "LOCKED";
  return "BIRTHDAY";
}

function setN(id, v) {
  const el = DOM.cdEls[id];
  if (!el) return;
  const s = String(v).padStart(2, "0");
  if (last4[id] !== s) {
    last4[id] = s;
    el.textContent = s;
    popToggle[id] = !popToggle[id];
    el.classList.toggle("pop-a", popToggle[id]);
    el.classList.toggle("pop-b", !popToggle[id]);
  }
}

function closeAllModals() {
  closeLightbox();
  closeLetterModal();
  if (DOM.memAddModal.classList.contains("show")) closeAddMemoryModal();
  if (DOM.memEditModal.classList.contains("show")) closeEditMemoryModal();
}

function applySiteState(nextState, fromState) {
  if (currentSiteState === nextState) return;
  currentSiteState = nextState;

  const html = document.documentElement;
  const body = document.body;
  const lockEl = DOM.lockScreen;

  html.classList.remove("state-preview", "state-locked", "state-birthday");
  body.classList.remove("state-preview", "state-locked", "state-birthday");

  if (nextState === "PREVIEW") {
    html.classList.add("state-preview");
    body.classList.add("state-preview");
    lockEl.setAttribute("aria-hidden", "true");
    lockEl.classList.remove("lock-enter", "lock-exit");
    DOM.heroH.textContent = name + "'s Birthday Is Here!";
    initMemoryWall();
  } else if (nextState === "LOCKED") {
    closeAllModals();
    clearInterval(celebrationInterval);
    DOM.midnightStage.classList.remove("show", "leave");
    DOM.midnightStage.setAttribute("aria-hidden", "true");
    body.classList.remove("birthday");
    html.classList.add("state-locked");
    body.classList.add("state-locked");
    lockEl.setAttribute("aria-hidden", "false");
    lockEl.classList.remove("lock-exit");
    if (fromState === "PREVIEW" && bootComplete) {
      lockEl.classList.add("lock-enter");
    }
  } else if (nextState === "BIRTHDAY") {
    html.classList.add("state-birthday");
    body.classList.add("state-birthday", "birthday");
    DOM.heroH.textContent = name + "'s Birthday Is Here! 🎂💜";
    DOM.countSub.textContent = "It's 17 December — Happy Birthday, Urvi! 🎉💜";
    DOM.intro.classList.add("hidden");
    DOM.main.classList.add("on");
    initMemoryWall();

    if (fromState === "LOCKED" && bootComplete) {
      lockEl.classList.add("lock-exit");
      setTimeout(() => {
        lockEl.classList.remove("lock-exit", "lock-enter");
        lockEl.setAttribute("aria-hidden", "true");
      }, 1150);
    } else {
      lockEl.setAttribute("aria-hidden", "true");
      lockEl.classList.remove("lock-enter", "lock-exit");
    }

    const alreadyDone = localStorage.getItem(CELEBRATED_KEY) === "1";
    const arrivedLate = (Date.now() - TARGET > 15000) && fromState !== "LOCKED";
    celebrate(alreadyDone || arrivedLate);
  }
}

function dismissMidnightStage() {
  const stage = DOM.midnightStage;
  if (!stage.classList.contains("show")) return;
  stage.classList.add("leave");
  setTimeout(() => {
    stage.classList.remove("show", "leave");
    stage.setAttribute("aria-hidden", "true");
    DOM.bday.scrollIntoView({ behavior: "smooth" });
  }, 900);
}
$("#enterBdayBtn").onclick = dismissMidnightStage;

function launchCelebrationVisuals(showStage) {
  sfx.party();
  confetti(W / 2, H / 2, 320);
  balloons(22);
  ribbons(44);
  for (let k = 0; k < 3; k++) setTimeout(() => firework(), k * 220);

  if (showStage) {
    const stage = DOM.midnightStage;
    stage.setAttribute("aria-hidden", "false");
    stage.classList.remove("leave");
    stage.classList.add("show");
  }

  clearInterval(celebrationInterval);
  let n = 0;
  celebrationInterval = setInterval(() => {
    if (document.hidden) return;
    firework();
    if (n % 4 === 0) confetti(rand(W * .2, W * .8), rand(H * .15, H * .45), 90);
    if (++n > 22) clearInterval(celebrationInterval);
  }, 450);
}

function celebrate(instant) {
  if (celebrated) return;
  celebrated = true;
  document.body.classList.add("birthday");
  try { localStorage.setItem(CELEBRATED_KEY, "1"); } catch (e) {}

  if (instant) {
    DOM.bl.textContent = CONFIG.letter;
    return;
  }
  typeText(DOM.bl, CONFIG.letter, 32);
  launchCelebrationVisuals(true);
}

function tick() {
  const now = Date.now();
  const prevState = currentSiteState;
  const state = getSiteState(now);
  if (state !== prevState) {
    applySiteState(state, prevState);
  }

  const diff = Math.max(0, TARGET - now);
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor(s % 86400 / 3600);
  const mins = Math.floor(s % 3600 / 60);
  const secs = s % 60;

  if (state === "LOCKED") {
    setN("lcd", days); setN("lch", hours); setN("lcm", mins); setN("lcs", secs);
    if (DOM.lockProgressBar && TARGET > LOCK_TIME) {
      const pct = Math.max(2, Math.min(100, ((now - LOCK_TIME) / (TARGET - LOCK_TIME)) * 100)).toFixed(2) + "%";
      if (pct !== lastProgressPct) {
        lastProgressPct = pct;
        DOM.lockProgressBar.style.width = pct;
      }
    }
  } else {
    setN("cd", days); setN("ch", hours); setN("cm", mins); setN("cs", secs);
  }

  if (bootComplete && diff === 0 && !celebrated && state === "BIRTHDAY") {
    celebrate(Date.now() - TARGET > 15000);
  }
}

$("#preview").onclick = () => {
  document.body.classList.add("birthday");
  launchCelebrationVisuals(true);
  typeText(DOM.bl, CONFIG.letter, 22);
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (DOM.midnightStage.classList.contains("show")) dismissMidnightStage();
    else closeAllModals();
  }
});

document.addEventListener("visibilitychange", () => {
  DEVICE_PROFILE.visibilityState = document.visibilityState || "visible";
  if (document.hidden) {
    document.documentElement.classList.add("tab-hidden");
    stopLoop();
  } else {
    document.documentElement.classList.remove("tab-hidden");
    if (bootComplete) startLoop();
    tick();
  }
});
window.addEventListener("focus", tick, { passive: true });
window.addEventListener("pageshow", tick, { passive: true });

/* ---------- REAL HARDWARE-SCANNING STARTUP SEQUENCE ---------- */
function finishBootTransition() {
  if (bootComplete) return;
  bootComplete = true;

  // Re-check exact timestamp right before revealing website
  tick();

  document.documentElement.classList.remove("state-booting");
  document.body.classList.remove("state-booting");

  if (DOM.bootScreen) {
    DOM.bootScreen.classList.add("boot-exit");
    setTimeout(() => {
      DOM.bootScreen.classList.add("hidden");
      DOM.bootScreen.classList.remove("boot-exit");
    }, 720);
  }
}

async function runSmartStartup() {
  const failsafe = setTimeout(() => {
    if (!bootComplete) {
      if (!contentBuilt) buildBirthdayContent();
      if (!spritesReady) buildSpriteCache();
      resize(true);
      startLoop();
      updateBootUI(5, 100, "Ready to celebrate!");
      finishBootTransition();
    }
  }, 5500);

  try {
    // STEP 1 — ANALYSING YOUR DEVICE (0% -> 20%)
    updateBootUI(1, 6);
    await yieldPaint();
    detectDeviceHardware();
    if (DEVICE_PROFILE.isSamsungA16) addBootChip("Samsung A16 5G 90Hz Mode");
    if (DEVICE_PROFILE.cores !== null) addBootChip(`CPU: ${DEVICE_PROFILE.cores} threads`);
    if (DEVICE_PROFILE.memoryGB !== null) addBootChip(`RAM: ${DEVICE_PROFILE.memoryGB} GB`);
    addBootChip(`Display: ${DEVICE_PROFILE.screenW}×${DEVICE_PROFILE.screenH} @ ${DEVICE_PROFILE.dpr.toFixed(1)}×`);
    updateBootUI(1, 20, "Device & display profile detected.");
    await yieldPaint();

    // STEP 2 — TESTING GRAPHICS PERFORMANCE (20% -> 45%)
    updateBootUI(2, 26);
    await yieldPaint();
    const glInfo = probeWebGLCapabilities();
    addBootChip(glInfo.available ? `WebGL${glInfo.version}` : "Canvas 2D");
    const c2dMs = benchmarkCanvas2D();
    updateBootUI(2, 36, `Canvas 2D test: ${c2dMs} ms. Measuring display refresh rate...`);
    await yieldPaint();

    await withTimeout(measureInitialFrameTiming(), 400, { avgMs: 11.11, estHz: 90 });
    addBootChip(`Refresh: ~${DEVICE_PROFILE.rafEstHz} Hz`);
    updateBootUI(2, 45, `Detected ~${DEVICE_PROFILE.rafEstHz} Hz display cadence.`);

    // STEP 3 — OPTIMISING ANIMATION ENGINE (45% -> 66%)
    updateBootUI(3, 54);
    await yieldPaint();
    computeOptimizationProfile();
    addBootChip(PERF_CONFIG.nativeVsyncMode ? "Target: 70–90 FPS (VSync)" : "Target: 90 FPS Cap");
    prewarmObjectPools();
    updateBootUI(3, 66, "High-FPS engine, trig LUT & object pools configured.");
    await yieldPaint();

    // STEP 4 — PREPARING VISUAL EFFECTS (66% -> 88%)
    updateBootUI(4, 74);
    await yieldPaint();
    buildSpriteCache();
    resize(true);
    buildBirthdayContent();
    updateBootUI(4, 82, "Sprite atlas & interactive sections ready. Loading photographs...");
    await yieldPaint();

    // Respect LOCKED mode privacy: only load photos & Memory Wall outside LOCKED state
    if (getSiteState(Date.now()) !== "LOCKED") {
      await withTimeout(Promise.all([resolveAllProjectPhotos(), initMemoryWall()]), 1800, null);
    }
    updateBootUI(4, 88, "All visual effects & photos prepared.");

    // STEP 5 — FINALISING EXPERIENCE (88% -> 100%)
    updateBootUI(5, 94);
    await yieldPaint();

    startLoop();
    tick();
    setInterval(tick, 250);

    updateBootUI(5, 100, "Everything is ready — launching Urvi's celebration! 💜");
    await yieldPaint();
  } catch (err) {
    if (!contentBuilt) buildBirthdayContent();
    if (!spritesReady) buildSpriteCache();
    resize(true);
    startLoop();
    tick();
    setInterval(tick, 250);
    updateBootUI(5, 100, "Ready to launch! 💜");
  } finally {
    clearTimeout(failsafe);
    finishBootTransition();
  }
}

runSmartStartup();
