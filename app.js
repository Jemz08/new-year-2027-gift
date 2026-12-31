/* ==========================================================================
   New Year 2027 Keepsake — Interactive Logic, Warm Ambient Vinyl Synth,
   Personalization Engine & Self-Contained Gift Export
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "ny2027_keepsake_state_v4";

  const DEFAULT_DATA = {
    introTitle: "Happy New Year,\nMy Baby",
    introBody:
      "Before the clock turns to 2027, pause here for a minute. Fifty months together has taught me that the best parts of any year aren't the big dates on a calendar—they're the quiet check-ins, the shared songs, and knowing I always have you in my corner.\n\nI made this little corner of the internet just for you, Baby—a place to keep our favorite moments from 2026 and carry us gently into what's next.",
    hubSubtitle: "nothing new, still you.",
    wrappedSubtitle: "A little recap & stats of 2026",
    stats: [
      { key: "together", label: "BEEN TOGETHER FOR", value: "50 months" },
      { key: "memory", label: "BEST CORE MEMORY TOGETHER", value: "Our 4th Anniversary" },
      { key: "phrase", label: "PHRASE OF THE YEAR", value: "“I love you, Baby”" },
      { key: "show", label: "SINCE DAY ONE", value: "Oct 26, 2022" }
    ],
    soundtrack: [
      { artist: "Kolohe Kai", track: "First True Love", image: "assets/album-1.jpg" },
      { artist: "Christina Perri", track: "Jar of Hearts", image: "assets/album-2.jpg" },
      { artist: "Eagles", track: "Love Will Keep Us Alive", image: "assets/album-3.jpg" }
    ],
    highlightsSubtitle: "our favorites & your moments across 2026",
    highlights: [
      {
        image: "assets/couple/beach_night.jpg",
        pos: "center 42%",
        caption: "Salt air, warm lights in the palms, and nowhere else I'd rather stand."
      },
      {
        image: "assets/couple/sept_golden.jpg",
        pos: "center 46%",
        caption: "Golden hour really doesn't stand a chance when it hits your side of the car."
      },
      {
        image: "assets/couple/gal_1.jpg",
        pos: "center 52%",
        caption: "Two pairs of footsteps, one rhythm—walking side by side is still my favorite view."
      },
      {
        image: "assets/couple/aug_cafe.jpg",
        pos: "center 26%",
        caption: "Caught mid-laugh under an open sky—still my favorite sound in the world."
      },
      {
        image: "assets/couple/gal_6.jpg",
        pos: "center 28%",
        caption: "Warm string lights, flowers in your arms, and a night I still replay in my head."
      },
      {
        image: "assets/couple/oct_blush.jpg",
        pos: "center 28%",
        caption: "Effortless even on an ordinary afternoon—somehow you make every frame look planned."
      },
      {
        image: "assets/couple/gal_4.jpg",
        pos: "center 28%",
        caption: "Nothing beats the quiet nights where it's just your laugh and an arm around you."
      },
      {
        image: "assets/couple/nyc_lights.jpg",
        pos: "center 28%",
        caption: "December lights all down the street, yet my eyes went straight to you."
      }
    ],
    bucketSubtitle: "Our shared goals this New Year",
    bucket: [
      { text: "Have a picnic with homemade food", status: "none" },
      { text: "Take a spontaneous weekend trip", status: "none" },
      { text: "Cook dinner together from scratch", status: "none" },
      { text: "Recreate our very first date", status: "none" },
      { text: "Thrift outfits for each other", status: "none" },
      { text: "Hike and watch the sunrise together", status: "none" },
      { text: "Travel somewhere new together", status: "none" },
      { text: "Attend a live concert together", status: "none" },
      { text: "Sneak out for a late-night drive", status: "none" },
      { text: "Dine at a candlelit restaurant", status: "none" }
    ],
    song: {
      title: "Say You Won't Let Go",
      artist: "James Arthur",
      cover: "assets/couple/gal_1.jpg",
      youtubeUrl: "https://www.youtube.com/watch?v=0yW7w8F2TVA"
    },
    letterHeading: "Happy New Year, My Baby",
    letterBody:
      "Another year is closing, Loraine, and all I keep thinking about is how steady and real you've made these fifty months feel. Watching you step into new places, chase new sights, and still make space for us every single day reminds me why I chose you—and why I keep choosing you without hesitation.\n\nThank you for the patience on tired nights, the warmth in every message, and the way you turn ordinary weeks into something I look forward to. Even when miles or busy schedules get in the way, you have a way of feeling right beside me.\n\nHere's to 2027, Baby: more songs played on repeat, more stamps on our bucket list, more unplanned laughs, and a year that treats you as kindly as you treat everyone around you. Whatever comes next, my hand is in yours—and I'm not letting go.",
    letterClosing: "Always yours,",
    letterSignature: "Love, James",
    visited: []
  };

  /* -------------------- State Load / Save -------------------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    if (window.__EMBEDDED_KEEPSAKE_DATA__) {
      return Object.assign(deepClone(DEFAULT_DATA), deepClone(window.__EMBEDDED_KEEPSAKE_DATA__));
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return Object.assign(deepClone(DEFAULT_DATA), parsed);
    } catch {
      return deepClone(DEFAULT_DATA);
    }
  }

  let state = loadState();
  let currentScene = "cover";
  let currentSlide = 0;
  let typewriterTimer = null;
  let typewriterCompleteFn = null;

  function saveState() {
    if (window.__EXPORTED_GIFT_MODE__) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors if user uploads huge images
    }
  }

  /* -------------------- DOM Refs -------------------- */
  const stage = document.getElementById("stage");
  const letterSlotWrap = document.getElementById("letterSlotWrap");
  const cardDepthStage = document.getElementById("cardDepthStage");
  const cardShadowWrap = document.getElementById("cardShadowWrap");
  const keepsakeCard = document.getElementById("keepsakeCard");
  const ambientCanvas = document.getElementById("ambientCanvas");
  const sparkCanvas = document.getElementById("sparkCanvas");
  const tileGrid = document.getElementById("tileGrid");
  const externalBackWrap = document.getElementById("externalBackWrap");
  const backToHubBtn = document.getElementById("backToHubBtn");
  const utilityBar = document.getElementById("utilityBar");
  const replayBtn = document.getElementById("replayBtn");
  const openEditorBtn = document.getElementById("openEditorBtn");

  const introTitleEl = document.getElementById("introTitle");
  const introTypewriterEl = document.getElementById("introTypewriter");
  const hubSubtitleEl = document.getElementById("hubSubtitle");
  const hubProgressEl = document.getElementById("hubProgress");
  const wrappedSubtitleEl = document.getElementById("wrappedSubtitle");
  const wrappedStatsEl = document.getElementById("wrappedStats");
  const soundtrackGridEl = document.getElementById("soundtrackGrid");

  const highlightsSubtitleEl = document.getElementById("highlightsSubtitle");
  const polaroidFrameEl = document.getElementById("polaroidFrame");
  const polaroidDeckEl = document.getElementById("polaroidDeck");
  const highlightImgEl = document.getElementById("highlightImg");
  const highlightCaptionEl = document.getElementById("highlightCaption");
  const filmIndexEl = document.getElementById("filmIndex");
  const carouselDotsEl = document.getElementById("carouselDots");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");

  const bucketSubtitleEl = document.getElementById("bucketSubtitle");
  const bucketTallyEl = document.getElementById("bucketTally");
  const bucketListEl = document.getElementById("bucketList");
  const bucketAddForm = document.getElementById("bucketAddForm");
  const bucketNewInput = document.getElementById("bucketNewInput");

  const letterHeadingEl = document.getElementById("letterHeading");
  const letterProseEl = document.getElementById("letterProse");
  const letterClosingEl = document.getElementById("letterClosing");
  const letterSignatureEl = document.getElementById("letterSignature");

  const vinylPlayerEl = document.getElementById("vinylPlayer");
  const vinylPlayBtn = document.getElementById("vinylPlayBtn");
  const vinylCoverImg = document.getElementById("vinylCoverImg");
  const vinylLabelImg = document.getElementById("vinylLabelImg");
  const vinylTrackTitle = document.getElementById("vinylTrackTitle");
  const vinylTrackArtist = document.getElementById("vinylTrackArtist");
  const vinylStatusEl = document.getElementById("vinylStatus");
  const vinylYtLink = document.getElementById("vinylYtLink");
  const ytEmbedShell = document.getElementById("ytEmbedShell");

  /* -------------------- Subtle Tactile Audio Engine -------------------- */
  // Pure Web Audio API warm Rhodes / music-box chord progression + subtle vinyl texture
  class WarmVinylSynth {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.masterGain = null;
      this.crackleNode = null;
      this.step = 0;

      // Dreamy romantic jazz-ballad progression (Dmaj9 -> Bm9 -> Gmaj9 -> A13sus4)
      this.chords = [
        [293.66, 369.99, 440.0, 554.37, 659.25], // Dmaj9
        [246.94, 329.63, 369.99, 440.0, 554.37], // Bm9
        [196.0, 293.66, 369.99, 440.0, 493.88],  // Gmaj9
        [220.0, 329.63, 392.0, 493.88, 554.37]   // A13sus4
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;

        // Warm tape low-pass filter
        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = "lowpass";
        this.filter.frequency.value = 1450;
        this.filter.Q.value = 0.7;

        this.masterGain.connect(this.filter);
        this.filter.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return true;
    }

    playPaperTick() {
      if (!this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);
      g.gain.setValueAtTime(0.035, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }

    // Warm celesta harmonic chime unique to each 2-0-2-7 tile (Dmaj7 arpeggio)
    playTileChime(index = 0) {
      if (!this.ensureContext()) return;
      const notes = [587.33, 739.99, 880.0, 1108.73]; // D5, F#5, A5, C#6
      const freq = notes[index % notes.length];
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const shimmer = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const shimmerGain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      shimmer.type = "triangle";
      shimmer.frequency.setValueAtTime(freq * 2, now);
      shimmerGain.gain.value = 0.09;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.09, now + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      osc.connect(env);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(env);
      env.connect(this.filter);

      osc.start(now);
      shimmer.start(now);
      osc.stop(now + 1.0);
      shimmer.stop(now + 1.0);
    }

    startCrackle() {
      if (!this.ctx || this.crackleNode) return;
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const r = Math.random();
        data[i] = r > 0.9985 ? (Math.random() * 2 - 1) * 0.22 : (Math.random() * 2 - 1) * 0.006;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.value = 2600;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.09;

      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.masterGain);
      src.start();
      this.crackleNode = src;
    }

    stopCrackle() {
      if (this.crackleNode) {
        try {
          this.crackleNode.stop();
        } catch {}
        this.crackleNode.disconnect();
        this.crackleNode = null;
      }
    }

    triggerChord() {
      if (!this.isPlaying || !this.ctx) return;
      const chord = this.chords[this.step % this.chords.length];
      this.step += 1;
      const now = this.ctx.currentTime;

      // Arpeggiate softly like warm Rhodes keys
      chord.forEach((freq, idx) => {
        const start = now + idx * 0.14;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const env = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(freq * 2, start);

        const overtoneGain = this.ctx.createGain();
        overtoneGain.gain.value = 0.12;

        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.085, start + 0.08);
        env.gain.exponentialRampToValueAtTime(0.018, start + 1.8);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 3.6);

        osc.connect(env);
        overtone.connect(overtoneGain);
        overtoneGain.connect(env);
        env.connect(this.masterGain);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + 3.7);
        overtone.stop(start + 3.7);
      });
    }

    start() {
      if (!this.ensureContext()) return;
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.75, now, 0.25);
      this.startCrackle();
      this.triggerChord();
      this.timer = setInterval(() => this.triggerChord(), 3400);
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.15);
      }
      setTimeout(() => {
        if (!this.isPlaying) this.stopCrackle();
      }, 450);
    }
  }

  const vinylSynth = new WarmVinylSynth();
  let isVinylPlaying = false;
  let isNavigating = false;

  /* -------------------- Animated Candlelit Bokeh & Spark Canvas -------------------- */
  class AmbientAtmosphere {
    constructor(canvas, fgCanvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.fgCanvas = fgCanvas;
      this.fgCtx = fgCanvas ? fgCanvas.getContext("2d") : null;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.pointerX = 0;
      this.pointerY = 0;
      this.smoothPX = 0;
      this.smoothPY = 0;
      this.bokeh = [];
      this.motes = [];
      this.sparks = [];
      this.rockets = [];
      this.fwParticles = [];
      this.fwFlashes = [];
      this.nextFireworkIn = 0.7;
      this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!this.ctx) return;
      this.resize();
      this.seed();
      window.addEventListener("resize", () => this.resize());
      window.addEventListener(
        "pointermove",
        (e) => {
          this.pointerX = (e.clientX / Math.max(1, this.w) - 0.5) * 2;
          this.pointerY = (e.clientY / Math.max(1, this.h) - 0.5) * 2;
        },
        { passive: true }
      );

      this.lastTime = performance.now();
      if (this.reduced) {
        this.draw(0);
      } else {
        // Launch an opening celebratory pair of champagne fireworks
        setTimeout(() => this.launchFirework(this.w * 0.22, this.h * 0.22), 550);
        setTimeout(() => this.launchFirework(this.w * 0.78, this.h * 0.18), 1150);
        requestAnimationFrame((t) => this.loop(t));
      }
    }

    launchFirework(targetX = null, targetY = null) {
      if (!this.ctx || this.reduced) return;
      const sideBias = Math.random() < 0.5
        ? this.w * (0.08 + Math.random() * 0.24)
        : this.w * (0.68 + Math.random() * 0.24);
      const tx = targetX !== null ? targetX : (Math.random() < 0.75 ? sideBias : this.w * (0.2 + Math.random() * 0.6));
      const ty = targetY !== null ? targetY : this.h * (0.12 + Math.random() * 0.34);
      const startX = tx + (Math.random() - 0.5) * 70;
      const startY = this.h + 12;
      const flightTime = 0.75 + Math.random() * 0.38;

      // Refined champagne gold, ivory, rose gold, and warm crimson-amber palettes
      const palettes = [
        ["247, 218, 162", "235, 184, 108", "255, 244, 218"], // Champagne Gold
        ["255, 178, 200", "242, 128, 164", "255, 232, 238"], // Rose Gold
        ["248, 198, 146", "224, 114, 116", "255, 236, 206"], // Warm Candlelit Amber
        ["255, 234, 194", "218, 166, 104", "255, 250, 240"]  // Ivory Starlight
      ];
      const palette = palettes[Math.floor(Math.random() * palettes.length)];

      this.rockets.push({
        x: startX,
        y: startY,
        startX,
        startY,
        tx,
        ty,
        age: 0,
        duration: flightTime,
        palette,
        trail: []
      });
    }

    explodeFirework(x, y, palette) {
      const style = Math.random() < 0.55 ? "willow" : "peony";
      const count = style === "willow" ? 56 : 68;
      const baseSpeed = style === "willow" ? 115 : 145;

      // Warm sky-glow flash behind clouds
      this.fwFlashes.push({
        x,
        y,
        r: 135 + Math.random() * 75,
        color: palette[0],
        life: 1
      });

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const ringMix = style === "peony" && i % 3 === 0 ? 0.56 : 1;
        const speed = (baseSpeed * (0.58 + Math.random() * 0.54)) * ringMix;
        const color = palette[i % palette.length];
        this.fwParticles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: style === "willow" ? 64 : 48,
          drag: style === "willow" ? 0.962 : 0.955,
          life: 1,
          decay: style === "willow" ? 0.42 + Math.random() * 0.24 : 0.58 + Math.random() * 0.28,
          size: 1.2 + Math.random() * 1.4,
          color,
          twinkle: Math.random() > 0.45,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.fgCanvas && this.fgCtx) {
        this.fgCanvas.width = Math.floor(this.w * this.dpr);
        this.fgCanvas.height = Math.floor(this.h * this.dpr);
        this.fgCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      }
    }

    seed() {
      this.bokeh = Array.from({ length: 7 }, (_, i) => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: 70 + Math.random() * 110,
        vx: (Math.random() - 0.5) * 7,
        vy: -3 - Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        warmth: i % 2 === 0 ? "212, 165, 102" : "186, 86, 92",
        alpha: 0.045 + Math.random() * 0.055,
        depth: 0.25 + Math.random() * 0.45
      }));

      this.motes = Array.from({ length: 34 }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: 0.8 + Math.random() * 1.9,
        vy: -6 - Math.random() * 14,
        swayAmp: 6 + Math.random() * 18,
        swayFreq: 0.35 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.42,
        isStar: Math.random() > 0.76,
        depth: 0.5 + Math.random() * 0.9
      }));
    }

    spawnSparkBurst(x, y, count = 16) {
      if (!this.ctx || this.reduced) return;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.38;
        const speed = 55 + Math.random() * 135;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          r: 1.1 + Math.random() * 2.1,
          life: 1,
          decay: 1.1 + Math.random() * 0.85,
          isStar: i % 3 === 0
        });
      }
    }

    loop(now) {
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.draw(dt, now / 1000);
      requestAnimationFrame((t) => this.loop(t));
    }

    drawFourPointStar(ctx, x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(244, 218, 174, ${alpha})`;
      ctx.beginPath();
      const inner = size * 0.24;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? size : inner;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    draw(dt, t = 0) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      this.smoothPX += (this.pointerX - this.smoothPX) * Math.min(1, dt * 3.5);
      this.smoothPY += (this.pointerY - this.smoothPY) * Math.min(1, dt * 3.5);

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      // 1. Soft candlelit depth bokeh
      for (const b of this.bokeh) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -b.r) b.y = this.h + b.r;
        if (b.x < -b.r) b.x = this.w + b.r;
        if (b.x > this.w + b.r) b.x = -b.r;

        const px = b.x - this.smoothPX * 16 * b.depth;
        const py = b.y - this.smoothPY * 12 * b.depth;
        const pulse = 0.78 + 0.22 * Math.sin(t * 0.7 + b.phase);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, b.r);
        grad.addColorStop(0, `rgba(${b.warmth}, ${(b.alpha * pulse).toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${b.warmth}, ${(b.alpha * 0.35 * pulse).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${b.warmth}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Drifting champagne gold motes & subtle starlight glints
      for (const m of this.motes) {
        m.y += m.vy * dt;
        if (m.y < -16) {
          m.y = this.h + 16;
          m.x = Math.random() * this.w;
        }
        const sway = Math.sin(t * m.swayFreq + m.phase) * m.swayAmp;
        const px = m.x + sway - this.smoothPX * 24 * m.depth;
        const py = m.y - this.smoothPY * 18 * m.depth;
        const twinkle = 0.52 + 0.48 * Math.sin(t * 1.9 + m.phase);
        const alpha = m.alpha * twinkle;

        if (m.isStar) {
          this.drawFourPointStar(ctx, px, py, m.r * 2.5, alpha);
        } else {
          ctx.fillStyle = `rgba(238, 205, 152, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2b. Refined New Year's Eve Fireworks blasting softly in the background sky
      if (!this.reduced) {
        this.nextFireworkIn -= dt;
        if (this.nextFireworkIn <= 0) {
          this.launchFirework();
          if (Math.random() < 0.32) {
            setTimeout(() => this.launchFirework(), 260 + Math.random() * 240);
          }
          this.nextFireworkIn = 2.2 + Math.random() * 2.1;
        }

        // Sky glow flashes
        for (let i = this.fwFlashes.length - 1; i >= 0; i--) {
          const fl = this.fwFlashes[i];
          fl.life -= dt * 1.45;
          if (fl.life <= 0) {
            this.fwFlashes.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r);
          grad.addColorStop(0, `rgba(${fl.color}, ${(0.22 * fl.life * fl.life).toFixed(4)})`);
          grad.addColorStop(1, `rgba(${fl.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Ascending rockets
        for (let i = this.rockets.length - 1; i >= 0; i--) {
          const r = this.rockets[i];
          r.age += dt;
          const u = Math.min(1, r.age / r.duration);
          const easeU = 1 - Math.pow(1 - u, 2.2);
          r.x = r.startX + (r.tx - r.startX) * easeU;
          r.y = r.startY + (r.ty - r.startY) * easeU;
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();

          if (r.trail.length > 1) {
            for (let j = 1; j < r.trail.length; j++) {
              const a = (j / r.trail.length) * 0.55;
              ctx.strokeStyle = `rgba(${r.palette[0]}, ${a.toFixed(3)})`;
              ctx.lineWidth = (j / r.trail.length) * 1.8;
              ctx.beginPath();
              ctx.moveTo(r.trail[j - 1].x, r.trail[j - 1].y);
              ctx.lineTo(r.trail[j].x, r.trail[j].y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(255, 246, 224, 0.85)`;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if (u >= 1) {
            this.explodeFirework(r.x, r.y, r.palette);
            this.rockets.splice(i, 1);
          }
        }

        // Bursting firework embers with graceful gravity trails
        const dragPow = dt * 60;
        for (let i = this.fwParticles.length - 1; i >= 0; i--) {
          const fp = this.fwParticles[i];
          fp.px = fp.x;
          fp.py = fp.y;
          const d = Math.pow(fp.drag, dragPow);
          fp.vx *= d;
          fp.vy = fp.vy * d + fp.gravity * dt;
          fp.x += fp.vx * dt;
          fp.y += fp.vy * dt;
          fp.life -= fp.decay * dt;

          if (fp.life <= 0) {
            this.fwParticles.splice(i, 1);
            continue;
          }

          const flick = fp.twinkle ? 0.58 + 0.42 * Math.sin(t * 22 + fp.phase) : 1;
          const alpha = Math.max(0, fp.life * fp.life * 0.88 * flick);

          ctx.strokeStyle = `rgba(${fp.color}, ${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, fp.size * fp.life);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fp.px, fp.py);
          ctx.lineTo(fp.x, fp.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 248, 234, ${(alpha * 0.9).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(fp.x, fp.y, fp.size * 0.55 * fp.life, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // 3. Tactile foreground sparkler bursts from clicks
      const sCtx = this.fgCtx || ctx;
      if (this.fgCtx) {
        sCtx.clearRect(0, 0, this.w, this.h);
      }
      if (this.sparks.length) {
        sCtx.save();
        sCtx.globalCompositeOperation = "lighter";
        for (let i = this.sparks.length - 1; i >= 0; i--) {
          const sp = this.sparks[i];
          sp.vx *= Math.pow(0.18, dt);
          sp.vy = sp.vy * Math.pow(0.22, dt) + 28 * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.life -= sp.decay * dt;

          if (sp.life <= 0) {
            this.sparks.splice(i, 1);
            continue;
          }

          const alpha = Math.max(0, sp.life * sp.life);
          if (sp.isStar) {
            this.drawFourPointStar(sCtx, sp.x, sp.y, sp.r * 2.9 * (0.6 + sp.life * 0.6), alpha);
          } else {
            sCtx.fillStyle = `rgba(246, 224, 178, ${alpha.toFixed(3)})`;
            sCtx.beginPath();
            sCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
            sCtx.fill();
          }
        }
        sCtx.restore();
      }
    }
  }

  const atmosphere = new AmbientAtmosphere(ambientCanvas, sparkCanvas);

  /* -------------------- Subtle 3D Card Depth & Paper Sheen -------------------- */
  function initCardDepthMotion() {
    if (!cardDepthStage || !keepsakeCard) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetRX = 0;
    let targetRY = 0;
    let curRX = 0;
    let curRY = 0;

    keepsakeCard.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const rect = keepsakeCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        targetRY = (nx - 0.5) * 4.2;
        targetRX = (0.5 - ny) * 3.4;
        keepsakeCard.style.setProperty("--card-mx", `${(nx * 100).toFixed(1)}%`);
        keepsakeCard.style.setProperty("--card-my", `${(ny * 100).toFixed(1)}%`);
      },
      { passive: true }
    );

    keepsakeCard.addEventListener("pointerleave", () => {
      targetRX = 0;
      targetRY = 0;
      keepsakeCard.style.setProperty("--card-mx", "50%");
      keepsakeCard.style.setProperty("--card-my", "22%");
    });

    function tickTilt() {
      curRX += (targetRX - curRX) * 0.09;
      curRY += (targetRY - curRY) * 0.09;
      if (Math.abs(curRX) > 0.01 || Math.abs(curRY) > 0.01) {
        cardDepthStage.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg)`;
      } else {
        cardDepthStage.style.transform = "";
      }
      requestAnimationFrame(tickTilt);
    }
    requestAnimationFrame(tickTilt);
  }

  /* -------------------- Interactive 2027 Tiles (Tilt, Sheen & Click Ceremony) -------------------- */
  function initGiftTiles() {
    if (!tileGrid) return;
    const tiles = Array.from(tileGrid.querySelectorAll(".gift-tile"));

    tiles.forEach((tile) => {
      tile.addEventListener(
        "pointermove",
        (e) => {
          const rect = tile.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width;
          const ny = (e.clientY - rect.top) / rect.height;
          tile.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
          tile.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
          if (e.pointerType !== "touch") {
            const ry = (nx - 0.5) * 14;
            const rx = (0.5 - ny) * 14;
            tile.style.setProperty("--tx", `${rx.toFixed(1)}deg`);
            tile.style.setProperty("--ty", `${ry.toFixed(1)}deg`);
          }
        },
        { passive: true }
      );

      tile.addEventListener("pointerleave", () => {
        tile.style.setProperty("--tx", "0deg");
        tile.style.setProperty("--ty", "0deg");
      });
    });
  }

  function triggerGiftTileCeremony(tile, event) {
    if (isNavigating) return;
    isNavigating = true;

    const target = tile.dataset.goto;
    const chimeIdx = Number(tile.dataset.chime || 0);
    const rect = tile.getBoundingClientRect();

    // Ripple position inside tile
    const tapX = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const tapY = event.clientY ? event.clientY - rect.top : rect.height / 2;
    const globalX = event.clientX || rect.left + rect.width / 2;
    const globalY = event.clientY || rect.top + rect.height / 2;

    const ripple = document.createElement("span");
    ripple.className = "tile-ripple";
    ripple.style.left = `${tapX}px`;
    ripple.style.top = `${tapY}px`;
    tile.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);

    // Musical harmonic chime + warm gold sparkler burst
    try {
      vinylSynth.playTileChime(chimeIdx);
    } catch {}
    atmosphere.spawnSparkBurst(globalX, globalY, 18);

    // Activate selected tile & softly recede siblings
    const siblings = tileGrid ? Array.from(tileGrid.querySelectorAll(".gift-tile")) : [];
    siblings.forEach((other) => {
      if (other === tile) {
        other.classList.add("is-activating");
      } else {
        other.classList.add("is-receding");
      }
    });

    setTimeout(() => {
      navigateTo(target, { silent: true });
      setTimeout(() => {
        siblings.forEach((el) => el.classList.remove("is-activating", "is-receding"));
        isNavigating = false;
      }, 260);
    }, 340);
  }

  function parseYoutubeId(url) {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  function stopVinylPlayback() {
    isVinylPlaying = false;
    vinylPlayerEl.classList.remove("is-playing");
    vinylSynth.stop();
    ytEmbedShell.innerHTML = "";
    ytEmbedShell.hidden = true;
    vinylStatusEl.textContent = "Tap sleeve to spin";
    window.FlowerFinale?.syncMusicPill(false, state.song.title);
  }

  function toggleVinylPlayback() {
    if (isVinylPlaying) {
      stopVinylPlayback();
      return;
    }

    isVinylPlaying = true;
    vinylPlayerEl.classList.add("is-playing");

    const ytId = parseYoutubeId(state.song.youtubeUrl);
    if (ytId) {
      vinylStatusEl.textContent = `Now spinning · ${state.song.artist}`;
      ytEmbedShell.hidden = false;
      ytEmbedShell.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen title="Embedded song"></iframe>`;
    } else {
      vinylStatusEl.textContent = "Now spinning · Warm vinyl melody";
      vinylSynth.start();
    }
    window.FlowerFinale?.syncMusicPill(true, state.song.title);
  }

  // Expose hooks for the 117-language blooming flower finale
  window.__KEEPSAKE_SPARK_BURST__ = (x, y, n) => atmosphere.spawnSparkBurst(x, y, n);
  window.__KEEPSAKE_TOGGLE_MUSIC__ = () => toggleVinylPlayback();
  window.__KEEPSAKE_GET_MUSIC_STATE__ = () => ({
    playing: isVinylPlaying,
    title: state.song.title
  });

  /* -------------------- Scene Transitions -------------------- */
  function setSlotVisible(show) {
    letterSlotWrap.classList.toggle("is-hidden", !show);
    stage.classList.toggle("is-slotted", show);
  }

  function runPrintAnimation() {
    cardShadowWrap.classList.remove("is-printing");
    void cardShadowWrap.offsetWidth;
    cardShadowWrap.classList.add("is-printing");
  }

  function navigateTo(nextScene, { print = false, silent = false } = {}) {
    if (!silent) {
      try {
        vinylSynth.playPaperTick();
      } catch {}
    }

    // Stop music when leaving letter
    if (currentScene === "letter" && nextScene !== "letter" && isVinylPlaying) {
      stopVinylPlayback();
    }

    // Track visited gifts
    if (["wrapped", "highlights", "bucket", "letter"].includes(nextScene)) {
      if (!state.visited.includes(nextScene)) {
        state.visited.push(nextScene);
        saveState();
      }
    }

    const doSwap = () => {
      const prevHeight = keepsakeCard ? keepsakeCard.offsetHeight : 0;

      document.querySelectorAll(".scene").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.scene === nextScene);
      });

      currentScene = nextScene;

      const slotted = nextScene === "cover" || nextScene === "intro";
      setSlotVisible(slotted);

      const isSubChapter = ["wrapped", "highlights", "bucket", "letter"].includes(nextScene);
      externalBackWrap.hidden = !isSubChapter;

      if (nextScene === "hub") {
        updateHubProgress();
      } else if (nextScene === "intro") {
        startIntroTypewriter();
      } else if (nextScene === "highlights") {
        renderSlide(currentSlide, false);
      } else if (nextScene === "letter") {
        renderLetter();
      }

      // Smoothly interpolate card height between scenes
      if (keepsakeCard && prevHeight > 0 && !print) {
        const nextHeight = keepsakeCard.offsetHeight;
        if (Math.abs(nextHeight - prevHeight) > 8) {
          keepsakeCard.animate(
            [{ height: `${prevHeight}px` }, { height: `${nextHeight}px` }],
            { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        }
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (print) {
      doSwap();
      runPrintAnimation();
    } else {
      cardShadowWrap.classList.add("is-switching");
      setTimeout(() => {
        doSwap();
        requestAnimationFrame(() => {
          cardShadowWrap.classList.remove("is-switching");
        });
      }, 230);
    }
  }

  /* -------------------- Typewriter for Intro -------------------- */
  function clearTypewriter() {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
    typewriterCompleteFn = null;
  }

  function renderIntroFull() {
    clearTypewriter();
    const paragraphs = state.introBody
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    introTypewriterEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  function startIntroTypewriter() {
    clearTypewriter();
    const paragraphs = state.introBody
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      renderIntroFull();
      return;
    }

    introTypewriterEl.innerHTML = "";
    let pIndex = 0;
    let cIndex = 0;
    let currentP = null;
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";

    typewriterCompleteFn = renderIntroFull;

    function tick() {
      if (pIndex >= paragraphs.length) {
        cursor.remove();
        typewriterCompleteFn = null;
        return;
      }

      if (!currentP) {
        currentP = document.createElement("p");
        introTypewriterEl.appendChild(currentP);
      }

      const text = paragraphs[pIndex];
      cIndex += 1;
      currentP.textContent = text.slice(0, cIndex);
      currentP.appendChild(cursor);

      if (cIndex >= text.length) {
        pIndex += 1;
        cIndex = 0;
        currentP = null;
        typewriterTimer = setTimeout(tick, 320);
      } else {
        const ch = text[cIndex - 1];
        const delay = ch === "." || ch === "," || ch === "!" ? 58 : 22;
        typewriterTimer = setTimeout(tick, delay);
      }
    }

    typewriterTimer = setTimeout(tick, 220);
  }

  /* -------------------- Render All Views -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderIntroHeader() {
    introTitleEl.innerHTML = escapeHtml(state.introTitle).replace(/\n/g, "<br />");
  }

  function updateHubProgress() {
    hubSubtitleEl.textContent = state.hubSubtitle;
    document.querySelectorAll(".gift-tile").forEach((tile) => {
      const key = tile.dataset.gift;
      tile.classList.toggle("is-visited", state.visited.includes(key));
    });

    const count = state.visited.length;
    if (count === 0) {
      hubProgressEl.textContent = "Four small keepsakes waiting for you";
    } else if (count < 4) {
      hubProgressEl.textContent = `${count} of 4 keepsakes opened`;
    } else {
      hubProgressEl.textContent = "All four keepsakes opened · Happy 2027";
    }
  }

  function renderWrapped() {
    wrappedSubtitleEl.textContent = state.wrappedSubtitle;
    wrappedStatsEl.innerHTML = state.stats
      .map(
        (s) => `
        <div class="stat-card">
          <div class="stat-label">${escapeHtml(s.label)}</div>
          <div class="stat-value-box">${escapeHtml(s.value)}</div>
        </div>
      `
      )
      .join("");

    soundtrackGridEl.innerHTML = state.soundtrack
      .map(
        (item) => `
        <div class="album-card">
          <div class="album-art">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.artist)}" loading="lazy" />
          </div>
          <div class="album-artist">${escapeHtml(item.artist)}</div>
          <div class="album-song">${escapeHtml(item.track)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderSlide(index, animate = true) {
    highlightsSubtitleEl.textContent = state.highlightsSubtitle;
    const total = state.highlights.length;
    if (!total) return;
    currentSlide = ((index % total) + total) % total;
    const item = state.highlights[currentSlide];

    const apply = () => {
      highlightImgEl.src = item.image;
      highlightImgEl.style.objectPosition = item.pos || "center 24%";
      highlightImgEl.alt = item.caption || "Favorite memory";
      highlightCaptionEl.textContent = item.caption;
      filmIndexEl.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      renderCarouselDots();
    };

    if (animate) {
      polaroidFrameEl.classList.add("is-sliding");
      setTimeout(() => {
        apply();
        polaroidFrameEl.classList.remove("is-sliding");
      }, 150);
    } else {
      apply();
    }
  }

  function renderCarouselDots() {
    carouselDotsEl.innerHTML = state.highlights
      .map(
        (_, i) => `
        <button
          class="carousel-dot ${i === currentSlide ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${i === currentSlide}"
          aria-label="Photo ${i + 1}"
          data-slide="${i}"
        ></button>
      `
      )
      .join("");
  }

  function renderBucket() {
    bucketSubtitleEl.textContent = state.bucketSubtitle;
    const doneCount = state.bucket.filter((b) => b.status === "done").length;
    bucketTallyEl.textContent = `${doneCount} of ${state.bucket.length} claimed`;

    bucketListEl.innerHTML = state.bucket
      .map((item, idx) => {
        const cls =
          item.status === "done"
            ? "is-done"
            : item.status === "skipped"
            ? "is-skipped"
            : "";
        return `
          <li class="bucket-item ${cls}" style="animation-delay: ${Math.min(idx * 0.04, 0.36)}s">
            <span class="bucket-text">${escapeHtml(item.text)}</span>
            <div class="bucket-actions">
              <button class="bucket-btn check" type="button" data-bucket-idx="${idx}" data-action="done" aria-label="Mark done">✓</button>
              <button class="bucket-btn skip" type="button" data-bucket-idx="${idx}" data-action="skipped" aria-label="Skip goal">×</button>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function renderLetter() {
    letterHeadingEl.textContent = state.letterHeading;
    vinylCoverImg.src = state.song.cover;
    vinylLabelImg.src = state.song.cover;
    vinylTrackTitle.textContent = state.song.title;
    vinylTrackArtist.textContent = state.song.artist;

    if (state.song.youtubeUrl && parseYoutubeId(state.song.youtubeUrl)) {
      vinylYtLink.href = state.song.youtubeUrl;
      vinylYtLink.hidden = false;
    } else {
      vinylYtLink.hidden = true;
    }

    const paragraphs = state.letterBody
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    letterProseEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    letterClosingEl.textContent = state.letterClosing;
    letterSignatureEl.textContent = state.letterSignature;
  }

  function renderAll() {
    renderIntroHeader();
    if (currentScene === "intro") renderIntroFull();
    updateHubProgress();
    renderWrapped();
    renderSlide(currentSlide, false);
    renderBucket();
    renderLetter();
    // Preload all highlight photos so slide transitions are instantaneous
    state.highlights.forEach((h) => {
      if (h.image) {
        const pre = new Image();
        pre.src = h.image;
      }
    });
  }

  /* -------------------- Event Listeners -------------------- */
  document.addEventListener("click", (e) => {
    const giftTile = e.target.closest(".gift-tile[data-goto]");
    if (giftTile) {
      triggerGiftTileCeremony(giftTile, e);
      return;
    }

    const gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) {
      const target = gotoBtn.dataset.goto;
      const rect = gotoBtn.getBoundingClientRect();
      atmosphere.spawnSparkBurst(
        e.clientX || rect.left + rect.width / 2,
        e.clientY || rect.top + rect.height / 2,
        12
      );
      navigateTo(target, { print: target === "cover" });
      return;
    }

    const dotBtn = e.target.closest("[data-slide]");
    if (dotBtn) {
      renderSlide(Number(dotBtn.dataset.slide), true);
      return;
    }

    const bucketBtn = e.target.closest("[data-bucket-idx]");
    if (bucketBtn) {
      const idx = Number(bucketBtn.dataset.bucketIdx);
      const action = bucketBtn.dataset.action;
      if (state.bucket[idx]) {
        state.bucket[idx].status = state.bucket[idx].status === action ? "none" : action;
        saveState();
        renderBucket();
        try {
          vinylSynth.playPaperTick();
        } catch {}
      }
    }
  });

  backToHubBtn.addEventListener("click", () => navigateTo("hub"));
  replayBtn.addEventListener("click", () => navigateTo("cover", { print: true }));

  introTypewriterEl.addEventListener("click", () => {
    if (typewriterCompleteFn) typewriterCompleteFn();
  });

  prevSlideBtn.addEventListener("click", () => renderSlide(currentSlide - 1, true));
  nextSlideBtn.addEventListener("click", () => renderSlide(currentSlide + 1, true));

  // Swipe support for Highlights polaroid deck
  let touchStartX = 0;
  polaroidDeckEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );
  polaroidDeckEl.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 36) {
        renderSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1, true);
      }
    },
    { passive: true }
  );

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (editorDrawer && !editorDrawer.hidden) {
      if (e.key === "Escape") closeEditor();
      return;
    }
    if (currentScene === "highlights") {
      if (e.key === "ArrowLeft") renderSlide(currentSlide - 1, true);
      if (e.key === "ArrowRight") renderSlide(currentSlide + 1, true);
    }
    if (e.key === "Escape" && ["wrapped", "highlights", "bucket", "letter"].includes(currentScene)) {
      navigateTo("hub");
    }
  });

  bucketAddForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = bucketNewInput.value.trim();
    if (!text) return;
    state.bucket.push({ text, status: "none" });
    bucketNewInput.value = "";
    saveState();
    renderBucket();
  });

  vinylPlayBtn.addEventListener("click", toggleVinylPlayback);

  const openFinaleBtn = document.getElementById("openFinaleBtn");
  openFinaleBtn?.addEventListener("click", (e) => {
    const rect = openFinaleBtn.getBoundingClientRect();
    atmosphere.spawnSparkBurst(
      e.clientX || rect.left + rect.width / 2,
      e.clientY || rect.top + rect.height / 2,
      20
    );
    try {
      vinylSynth.playTileChime(3);
    } catch {}
    window.FlowerFinale?.open();
  });

  // Tap dark background outside card to launch a New Year firework right there
  stage?.addEventListener("click", (e) => {
    if (e.target === stage) {
      atmosphere.launchFirework(e.clientX, Math.min(e.clientY, window.innerHeight * 0.45));
    }
  });

  /* -------------------- Personalize Drawer -------------------- */
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const editorDrawer = document.getElementById("editorDrawer");
  const closeEditorBtn = document.getElementById("closeEditorBtn");
  const resetDataBtn = document.getElementById("resetDataBtn");
  const exportHtmlBtn = document.getElementById("exportHtmlBtn");

  const edIntroTitle = document.getElementById("edIntroTitle");
  const edIntroBody = document.getElementById("edIntroBody");
  const edHubSubtitle = document.getElementById("edHubSubtitle");
  const edStatTogether = document.getElementById("edStatTogether");
  const edStatMemory = document.getElementById("edStatMemory");
  const edStatPhrase = document.getElementById("edStatPhrase");
  const edStatShow = document.getElementById("edStatShow");
  const edSoundtrackList = document.getElementById("edSoundtrackList");
  const edHighlightsList = document.getElementById("edHighlightsList");
  const edBucketLines = document.getElementById("edBucketLines");
  const edSongTitle = document.getElementById("edSongTitle");
  const edSongArtist = document.getElementById("edSongArtist");
  const edYoutubeUrl = document.getElementById("edYoutubeUrl");
  const edLetterHeading = document.getElementById("edLetterHeading");
  const edLetterBody = document.getElementById("edLetterBody");
  const edLetterClosing = document.getElementById("edLetterClosing");
  const edLetterSignature = document.getElementById("edLetterSignature");

  function compressImageFile(file, maxSize = 720, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let { width, height } = img;
          const scale = Math.min(1, maxSize / Math.max(width, height));
          width = Math.round(width * scale);
          height = Math.round(height * scale);
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function populateEditor() {
    edIntroTitle.value = state.introTitle;
    edIntroBody.value = state.introBody;
    edHubSubtitle.value = state.hubSubtitle;
    edStatTogether.value = state.stats[0].value;
    edStatMemory.value = state.stats[1].value;
    edStatPhrase.value = state.stats[2].value;
    edStatShow.value = state.stats[3].value;

    edSongTitle.value = state.song.title;
    edSongArtist.value = state.song.artist;
    edYoutubeUrl.value = state.song.youtubeUrl || "";
    edBucketLines.value = state.bucket.map((b) => b.text).join("\n");
    edLetterHeading.value = state.letterHeading;
    edLetterBody.value = state.letterBody;
    edLetterClosing.value = state.letterClosing;
    edLetterSignature.value = state.letterSignature;

    edSoundtrackList.innerHTML = state.soundtrack
      .map(
        (item, idx) => `
        <div class="editor-photo-row">
          <img class="editor-photo-thumb" src="${escapeHtml(item.image)}" alt="" />
          <div class="editor-photo-fields">
            <input type="text" data-ed-st-artist="${idx}" value="${escapeHtml(item.artist)}" placeholder="Artist" />
            <input type="text" data-ed-st-track="${idx}" value="${escapeHtml(item.track)}" placeholder="Track" />
            <label class="editor-file-label">
              Change cover art
              <input type="file" accept="image/*" data-ed-st-file="${idx}" />
            </label>
          </div>
        </div>
      `
      )
      .join("");

    edHighlightsList.innerHTML = state.highlights
      .map(
        (item, idx) => `
        <div class="editor-photo-row">
          <img class="editor-photo-thumb" src="${escapeHtml(item.image)}" alt="" />
          <div class="editor-photo-fields">
            <input type="text" data-ed-hl-caption="${idx}" value="${escapeHtml(item.caption)}" placeholder="Memory caption" />
            <label class="editor-file-label">
              Upload your photo
              <input type="file" accept="image/*" data-ed-hl-file="${idx}" />
            </label>
          </div>
        </div>
      `
      )
      .join("");
  }

  function openEditor() {
    if (!editorDrawer || !drawerBackdrop) return;
    populateEditor();
    drawerBackdrop.hidden = false;
    editorDrawer.hidden = false;
  }

  function closeEditor() {
    if (!editorDrawer || !drawerBackdrop) return;
    drawerBackdrop.hidden = true;
    editorDrawer.hidden = true;
  }

  if (openEditorBtn && editorDrawer && drawerBackdrop) {
    openEditorBtn.addEventListener("click", openEditor);
    closeEditorBtn.addEventListener("click", closeEditor);
    drawerBackdrop.addEventListener("click", closeEditor);

    // Live sync inputs -> state
    function bindInput(el, updater) {
      el.addEventListener("input", () => {
        updater(el.value);
        saveState();
        renderAll();
      });
    }

    bindInput(edIntroTitle, (v) => (state.introTitle = v));
    bindInput(edIntroBody, (v) => (state.introBody = v));
    bindInput(edHubSubtitle, (v) => (state.hubSubtitle = v));
    bindInput(edStatTogether, (v) => (state.stats[0].value = v));
    bindInput(edStatMemory, (v) => (state.stats[1].value = v));
    bindInput(edStatPhrase, (v) => (state.stats[2].value = v));
    bindInput(edStatShow, (v) => (state.stats[3].value = v));
    bindInput(edBucketLines, (v) => {
      const existing = new Map(state.bucket.map((b) => [b.text, b.status]));
      state.bucket = v
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((text) => ({ text, status: existing.get(text) || "none" }));
    });
    bindInput(edSongTitle, (v) => (state.song.title = v));
    bindInput(edSongArtist, (v) => (state.song.artist = v));
    bindInput(edYoutubeUrl, (v) => (state.song.youtubeUrl = v.trim()));
    bindInput(edLetterHeading, (v) => (state.letterHeading = v));
    bindInput(edLetterBody, (v) => (state.letterBody = v));
    bindInput(edLetterClosing, (v) => (state.letterClosing = v));
    bindInput(edLetterSignature, (v) => (state.letterSignature = v));

    editorDrawer.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.edStArtist !== undefined) {
        state.soundtrack[Number(t.dataset.edStArtist)].artist = t.value;
        saveState();
        renderWrapped();
      } else if (t.dataset.edStTrack !== undefined) {
        state.soundtrack[Number(t.dataset.edStTrack)].track = t.value;
        saveState();
        renderWrapped();
      } else if (t.dataset.edHlCaption !== undefined) {
        state.highlights[Number(t.dataset.edHlCaption)].caption = t.value;
        saveState();
        renderSlide(currentSlide, false);
      }
    });

    editorDrawer.addEventListener("change", async (e) => {
      const t = e.target;
      if (!t.files || !t.files[0]) return;
      try {
        const dataUrl = await compressImageFile(t.files[0], 720, 0.84);
        if (t.dataset.edStFile !== undefined) {
          state.soundtrack[Number(t.dataset.edStFile)].image = dataUrl;
          saveState();
          renderWrapped();
          populateEditor();
        } else if (t.dataset.edHlFile !== undefined) {
          state.highlights[Number(t.dataset.edHlFile)].image = dataUrl;
          saveState();
          renderSlide(currentSlide, false);
          populateEditor();
        }
      } catch {
        alert("Could not load that image. Please try another photo.");
      }
    });

    resetDataBtn.addEventListener("click", () => {
      if (!confirm("Reset all text, photos, and bucket list items back to defaults?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = deepClone(DEFAULT_DATA);
      renderAll();
      populateEditor();
    });
  }

  /* -------------------- Self-Contained Single-File Gift Export -------------------- */
  async function imageToDataUrl(src) {
    if (!src || src.startsWith("data:")) return src;
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const max = 720;
          const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
          canvas.width = Math.round(img.naturalWidth * scale);
          canvas.height = Math.round(img.naturalHeight * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch {
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    });
  }

  exportHtmlBtn?.addEventListener("click", async () => {
    exportHtmlBtn.disabled = true;
    exportHtmlBtn.textContent = "Bundling…";
    try {
      const [cssText, finaleJsText, jsText] = await Promise.all([
        fetch("styles.css").then((r) => r.text()),
        fetch("flower-finale.js").then((r) => r.text()),
        fetch("app.js").then((r) => r.text())
      ]);

      const exportData = deepClone(state);
      exportData.visited = [];
      exportData.song.cover = await imageToDataUrl(exportData.song.cover);
      for (const item of exportData.soundtrack) {
        item.image = await imageToDataUrl(item.image);
      }
      for (const item of exportData.highlights) {
        item.image = await imageToDataUrl(item.image);
      }

      const cloneDoc = document.documentElement.cloneNode(true);
      cloneDoc.querySelector("#drawerBackdrop")?.remove();
      cloneDoc.querySelector("#editorDrawer")?.remove();
      cloneDoc.querySelector("#openEditorBtn")?.remove();

      const linkCss = cloneDoc.querySelector('link[href="styles.css"]');
      if (linkCss) {
        const styleEl = document.createElement("style");
        styleEl.textContent = cssText;
        linkCss.replaceWith(styleEl);
      }

      const scriptFinale = cloneDoc.querySelector('script[src="flower-finale.js"]');
      if (scriptFinale) {
        const inlineFinale = document.createElement("script");
        inlineFinale.textContent = finaleJsText;
        scriptFinale.replaceWith(inlineFinale);
      }

      const scriptJs = cloneDoc.querySelector('script[src="app.js"]');
      if (scriptJs) {
        const dataScript = document.createElement("script");
        dataScript.textContent =
          `window.__EXPORTED_GIFT_MODE__ = true;\n` +
          `window.__EMBEDDED_KEEPSAKE_DATA__ = ${JSON.stringify(exportData).replace(/</g, "\\u003c")};`;
        const inlineScript = document.createElement("script");
        inlineScript.textContent = jsText;
        scriptJs.replaceWith(dataScript, inlineScript);
      }

      const htmlString = "<!DOCTYPE html>\n" + cloneDoc.outerHTML;
      const blob = new Blob([htmlString], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "happy-new-year-2027-gift.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      alert("Export works best when opened via the local preview server (http://localhost:8080).");
    } finally {
      exportHtmlBtn.disabled = false;
      exportHtmlBtn.textContent = "Export Gift HTML";
    }
  });

  /* -------------------- Init -------------------- */
  if (window.__EXPORTED_GIFT_MODE__ || new URLSearchParams(location.search).get("gift") === "1") {
    openEditorBtn?.remove();
  }

  renderAll();
  initCardDepthMotion();
  initGiftTiles();
  setSlotVisible(true);
  runPrintAnimation();
})();
