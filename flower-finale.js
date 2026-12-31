/* ==========================================================================
   The Finale — "I made you a small thing."
   Hold-the-Seed Ritual -> 117-Language 3D Blooming Text Flower
   ========================================================================== */

(() => {
  "use strict";

  // Authentic 117 ways to say "I love you" across the world's languages
  const LOVE_117 = [
    "I love you", "Gihigugma tika", "Mahal kita", "Iniibig kita", "Palangga ta ka",
    "Te amo", "Te quiero", "Je t'aime", "Ti amo", "Ich liebe dich",
    "Eu te amo", "사랑해", "사랑해요", "愛してる", "大好きだよ",
    "我爱你", "我愛你", "أحبك", "Я тебя люблю", "Σ' αγαπώ",
    "Seni seviyorum", "Anh yêu em", "ฉันรักคุณ", "Ik hou van jou", "Jeg elsker deg",
    "Jag älskar dig", "Jeg elsker dig", "Rakastan sinua", "Kocham cię", "Miluji tě",
    "Ľúbim ťa", "Szeretlek", "Te iubesc", "Обичам те", "Volim te",
    "Ljubim te", "Te dua", "Я тебе кохаю", "Я цябе кахаю", "Es mīlu tevi",
    "Aš tave myliu", "Ma armastan sind", "Ég elska þig", "T'estimo", "Maite zaitut",
    "Quérote", "Tá grá agam duit", "Rwy'n dy garu di", "Tha gaol agam ort", "Inħobbok",
    "Aku cinta kamu", "Saya cintakan awak", "Kulo tresno sampeyan", "Abdi bogoh ka anjeun", "Ngiyakuthanda",
    "Ke a go rata", "Ndiyakuthanda", "Nakupenda", "Mo nifẹ rẹ", "A hụrụ m gị n'anya",
    "Ina son ka", "Efwedde", "Ndagukunda", "Ndakukunda", "Ndinokuda",
    "Mwen renmen ou", "Mi stimabo", "Aloha wau iā ʻoe", "Aroha ahau ki a koe", "Ou te alofa ia te oe",
    "Ofa atu", "Au domoni iko", "मैं तुमसे प्यार करता हूँ", "আমি তোমায় ভালোবাসি", "நான் உன்னை காதலிக்கிறேன்",
    "నేను నిన్ను ప్రేమిస్తున్నాను", "मी तुझ्यावर प्रेम करतो", "मैं तने प्यार करूं छू", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
    "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", "म तिमीलाई माया गर्छु", "මම ඔයාට ආදරෙයි", "میں تم سے پیار کرتا ہوں", "دوستت دارم",
    "زه تا سره مینه لرم", "Ez ji te hez dikim", "אני אוהב אותך", "Ես քեզ սիրում եմ", "მიყვარხარ",
    "Mən səni sevirəm", "Мен сені жақсы көремін", "Men seni sevaman", "Мен сени сүйөм", "Би чамд хайртай",
    "ချစ်တယ်", "ខ្ញុំស្រឡាញ់អ្នក", "ຂ້ອຍຮັກເຈົ້າ", "Ay-ayaten ka", "Kaluguran daka",
    "Inaro taka", "Namumutan ta ka", "Higugmaon ko ikaw", "Gihigugma ko ikaw", "T'aimi",
    "Mi amas vin", "Te amo semper", "Ti tengu caru", "T'voglio bene", "Ech hunn dech gär",
    "Ik hâld fan dy", "Ek is lief vir jou", "Waad ku jeclahay", "እወድሃለሁ", "T'stim",
    "Kuv hlub koj", "S'agapo"
  ];

  const overlay = document.getElementById("finaleOverlay");
  const actIntro = document.getElementById("finaleActIntro");
  const actSeed = document.getElementById("finaleActSeed");
  const actHere = document.getElementById("finaleActHere");
  const actBloom = document.getElementById("finaleActBloom");

  const nextToSeedBtn = document.getElementById("finaleToSeedBtn");
  const seedHoldBtn = document.getElementById("seedHoldBtn");
  const seedRingProgress = document.getElementById("seedRingProgress");
  const seedHintEl = document.getElementById("seedHint");
  const seedOrbEl = document.getElementById("seedOrb");

  const flowerCanvas = document.getElementById("flowerCanvas");
  const bloomCaptionEl = document.getElementById("bloomCaption");
  const finaleCloseBtn = document.getElementById("finaleCloseBtn");
  const finaleReplayBtn = document.getElementById("finaleReplayBtn");
  const finaleMusicBtn = document.getElementById("finaleMusicBtn");
  const finaleMusicLabel = document.getElementById("finaleMusicLabel");

  if (!overlay || !flowerCanvas) return;

  const RING_CIRCUMFERENCE = 2 * Math.PI * 66; // r = 66
  if (seedRingProgress) {
    seedRingProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    seedRingProgress.style.strokeDashoffset = `${RING_CIRCUMFERENCE}`;
  }

  let isOpen = false;
  let currentAct = "intro";

  // Seed hold state
  let holdProgress = 0;
  let isHolding = false;
  let holdDone = false;
  let holdLastTs = 0;
  let holdRaf = null;
  let lastHapticStage = -1;
  const HOLD_DURATION_MS = 2400;

  // Bloom 3D canvas state
  let bloomRaf = null;
  let bloomStartTime = 0;
  let particles = [];
  let floatingPetals = [];
  let spriteCache = { rose: [], blush: [], white: [], stem: [] };
  let spritesBuilt = false;
  let rotY = 0;
  let dragRotY = 0;
  let dragVelY = 0;
  let isDragging = false;
  let dragStartX = 0;

  function setAct(act) {
    currentAct = act;
    [
      [actIntro, "intro"],
      [actSeed, "seed"],
      [actHere, "here"],
      [actBloom, "bloom"]
    ].forEach(([el, name]) => {
      if (!el) return;
      el.classList.toggle("is-active", name === act);
    });
    if (finaleReplayBtn) {
      finaleReplayBtn.hidden = act !== "bloom";
    }
  }

  /* -------------------- Pre-rendered Glowing Phrase Sprites -------------------- */
  function buildPhraseSprites() {
    if (spritesBuilt) return;
    spritesBuilt = true;

    const palettes = {
      rose: ["#ff6b98", "#f74d83", "#ff88ab", "#e63e76"],
      blush: ["#ff9fba", "#ffb7cc", "#f57fa4", "#ffd0de"],
      white: ["#ffe9f0", "#fff5f8", "#ffd4e2"],
      stem: ["#52c48c", "#3ea876", "#74d9a6", "#2f8f63"]
    };

    const makeGroup = (colors, sampleList, fontSize) => {
      return sampleList.map((text, idx) => {
        const c = document.createElement("canvas");
        const ctx = c.getContext("2d");
        const color = colors[idx % colors.length];
        const font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
        ctx.font = font;
        const m = ctx.measureText(text);
        const w = Math.ceil(m.width + 18);
        const h = Math.ceil(fontSize * 1.7 + 8);
        c.width = w;
        c.height = h;
        ctx.font = font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = color;
        ctx.shadowBlur = 7;
        ctx.fillStyle = color;
        ctx.fillText(text, w / 2, h / 2);
        return { canvas: c, w, h };
      });
    };

    // Sample across all 117 languages for rich multilingual texture
    spriteCache.rose = makeGroup(palettes.rose, LOVE_117.slice(0, 42), 11);
    spriteCache.blush = makeGroup(palettes.blush, LOVE_117.slice(36, 78), 10.5);
    spriteCache.white = makeGroup(palettes.white, LOVE_117.slice(72, 117), 10);
    spriteCache.stem = makeGroup(palettes.stem, LOVE_117.slice(0, 26), 9.5);
  }

  /* -------------------- 3D Botanical Carnation / Rose Geometry -------------------- */
  function createFlowerParticles(w, h) {
    buildPhraseSprites();
    particles = [];
    floatingPetals = [];

    const scale = Math.min(w, h) * 0.00245;
    const headCenterY = -62 * scale;

    // 1. Curved botanical stem + 2 leaves + calyx (~190 calligraphic particles)
    const stemCount = 120;
    for (let i = 0; i < stemCount; i++) {
      const t = i / (stemCount - 1); // 0 = calyx, 1 = bottom tip
      const y = headCenterY + 52 * scale + t * 185 * scale;
      const curveX = Math.sin(t * 2.2) * 10 * scale + (Math.random() - 0.5) * 6.5 * scale;
      const curveZ = (Math.random() - 0.5) * 8 * scale;
      const sprite = spriteCache.stem[i % spriteCache.stem.length];
      particles.push({
        kind: "stem",
        startX: (Math.random() < 0.5 ? -1 : 1) * (w * 0.55 + Math.random() * w * 0.45),
        startY: y + (Math.random() - 0.5) * 90,
        budX: curveX * 0.85,
        budY: y,
        budZ: curveZ,
        tx: curveX,
        ty: y,
        tz: curveZ,
        sprite,
        size: 0.42 + Math.random() * 0.24,
        delay: 0.1 + t * 0.45,
        alpha: 0.72 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Two slender rose leaves off the stem
    const leaves = [
      { dir: -1, anchorY: headCenterY + 132 * scale, angle: -0.58 },
      { dir: 1, anchorY: headCenterY + 162 * scale, angle: 0.48 }
    ];
    leaves.forEach((leaf) => {
      for (let i = 0; i < 42; i++) {
        const u = Math.random();
        const v = (Math.random() - 0.5) * 2;
        const leafLen = 68 * scale;
        const leafWid = Math.sin(u * Math.PI) * 18 * scale;
        const lx = leaf.dir * (u * leafLen);
        const ly = leaf.anchorY - u * 22 * scale + v * leafWid * 0.55 + Math.sin(u * Math.PI) * 6 * scale;
        const lz = v * leafWid * 0.35 + (Math.random() - 0.5) * 6 * scale;
        const sprite = spriteCache.stem[(i * 3) % spriteCache.stem.length];
        particles.push({
          kind: "leaf",
          startX: leaf.dir * (w * 0.55 + Math.random() * w * 0.4),
          startY: ly + (Math.random() - 0.5) * 60,
          budX: lx * 0.25,
          budY: leaf.anchorY + 8 * scale,
          budZ: lz * 0.25,
          tx: lx,
          ty: ly,
          tz: lz,
          sprite,
          size: 0.38 + Math.random() * 0.22,
          delay: 0.35 + u * 0.4,
          alpha: 0.65 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2
        });
      }
    });

    // 2. Layered 3D Ruffled Carnation / Peony Blossom (7 concentric whorls, ~760 text particles)
    const layers = [
      { count: 70,  rMin: 8,  rMax: 32,  ruffle: 5,  yOff: -12, cup: 30, budR: 16, group: "white" },
      { count: 95,  rMin: 24, rMax: 54,  ruffle: 6,  yOff: -8,  cup: 28, budR: 25, group: "blush" },
      { count: 115, rMin: 40, rMax: 76,  ruffle: 7,  yOff: -2,  cup: 24, budR: 32, group: "rose"  },
      { count: 125, rMin: 56, rMax: 96,  ruffle: 8,  yOff: 6,   cup: 20, budR: 38, group: "blush" },
      { count: 130, rMin: 72, rMax: 114, ruffle: 9,  yOff: 15,  cup: 14, budR: 43, group: "rose"  },
      { count: 120, rMin: 86, rMax: 128, ruffle: 10, yOff: 24,  cup: 8,  budR: 46, group: "rose"  },
      { count: 105, rMin: 96, rMax: 138, ruffle: 11, yOff: 33,  cup: -2, budR: 48, group: "blush" }
    ];

    layers.forEach((L, layerIdx) => {
      const sprites = spriteCache[L.group];
      for (let i = 0; i < L.count; i++) {
        const u = (i + Math.random() * 0.65) / L.count;
        const theta = u * Math.PI * 2 * (1 + layerIdx * 0.15) + layerIdx * 0.7;
        const radialMix = Math.pow(Math.random(), 0.62);
        const ripple = 1 + 0.18 * Math.sin(theta * L.ruffle + layerIdx * 1.4) + 0.08 * Math.cos(theta * (L.ruffle * 2 - 1));
        const openR = (L.rMin + (L.rMax - L.rMin) * radialMix) * ripple * scale;

        // Full bloom 3D coordinates (lush dome with ruffled lace rim)
        const domeY = Math.pow(radialMix, 1.35) * (24 - L.cup) * scale;
        const ruffleY = Math.sin(theta * L.ruffle + layerIdx) * 9 * radialMix * scale;
        const tx = Math.cos(theta) * openR;
        const tz = Math.sin(theta) * openR;
        const ty = headCenterY + L.yOff * scale + domeY + ruffleY - (1 - radialMix) * 18 * scale;

        // Closed tulip-bud coordinates (before blossoming open!)
        const budRadius = (L.budR * (0.45 + radialMix * 0.55)) * scale;
        const budHeight = headCenterY + 34 * scale - radialMix * 84 * scale + (layerIdx - 3) * 3.5 * scale;
        const budX = Math.cos(theta) * budRadius;
        const budZ = Math.sin(theta) * budRadius;

        const isOuterEdge = radialMix > 0.72;
        const sprite = isOuterEdge && Math.random() > 0.45
          ? spriteCache.white[(i + layerIdx * 7) % spriteCache.white.length]
          : sprites[(i + layerIdx * 11) % sprites.length];

        particles.push({
          kind: "petal",
          layer: layerIdx,
          startX: (Math.random() < 0.5 ? -1 : 1) * (w * 0.55 + Math.random() * w * 0.55),
          startY: budHeight + (Math.random() - 0.5) * 130,
          budX,
          budY: budHeight,
          budZ,
          tx,
          ty,
          tz,
          sprite,
          size: (0.42 + radialMix * 0.28) * (isOuterEdge ? 1.08 : 0.94),
          delay: Math.random() * 0.55,
          bloomDelay: layerIdx * 0.085,
          alpha: 0.48 + radialMix * 0.48,
          phase: Math.random() * Math.PI * 2
        });
      }
    });

    // 3. Gently drifting ambient petals & soft rose-heart flecks
    for (let i = 0; i < 24; i++) {
      floatingPetals.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: -10 - Math.random() * 18,
        vx: (Math.random() - 0.5) * 14,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 1.1,
        size: 3.5 + Math.random() * 5.5,
        isHeart: i % 3 === 0,
        alpha: 0.22 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function easeOutCubic(x) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
  }

  function easeInOutQuart(x) {
    const t = Math.max(0, Math.min(1, x));
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function drawMiniHeart(ctx, x, y, s, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgba(255, 168, 198, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.55, -s, 0, -s * 0.38);
    ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.3, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawFloatingPetal(ctx, x, y, s, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgba(255, 152, 186, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.9, s * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function startBloomCanvas() {
    if (bloomRaf) cancelAnimationFrame(bloomRaf);
    const ctx = flowerCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      flowerCanvas.width = Math.floor(w * dpr);
      flowerCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createFlowerParticles(w, h);
    };
    resize();

    bloomStartTime = performance.now();
    rotY = 0;
    dragRotY = 0;
    dragVelY = 0;
    if (bloomCaptionEl) bloomCaptionEl.classList.remove("is-visible");

    let captionShown = false;
    let lastTs = bloomStartTime;

    const frame = (now) => {
      if (!isOpen || currentAct !== "bloom") return;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const elapsed = (now - bloomStartTime) / 1000;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.49;

      ctx.clearRect(0, 0, w, h);

      // Subtle rose-plum aura behind the blooming flower
      const bloomGlow = Math.min(1, elapsed / 3.5);
      const aura = ctx.createRadialGradient(cx, cy - h * 0.06, 10, cx, cy - h * 0.04, Math.min(w, h) * 0.44);
      aura.addColorStop(0, `rgba(218, 66, 122, ${(0.22 * bloomGlow).toFixed(3)})`);
      aura.addColorStop(0.5, `rgba(116, 22, 58, ${(0.12 * bloomGlow).toFixed(3)})`);
      aura.addColorStop(1, "rgba(24, 4, 12, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Gentle 3D rotation + interactive finger spin inertia
      if (!isDragging) {
        dragRotY += dragVelY * dt;
        dragVelY *= Math.pow(0.08, dt);
      }
      rotY = Math.sin(elapsed * 0.42) * 0.32 + dragRotY;
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const tiltX = 0.24 + 0.06 * Math.sin(elapsed * 0.35);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      // Project & depth-sort flower particles
      const fov = 520;
      const projected = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Phase 1: Horizontal language-streak convergence into upright bud
        const gatherT = easeOutCubic((elapsed - p.delay) / 1.9);

        // Phase 2: Bud blossoming gracefully open into lush 3D carnation
        const openStart = 2.05 + (p.bloomDelay || 0);
        const openT = easeInOutQuart((elapsed - openStart) / 2.75);

        // Organic breathing once bloomed
        const breathe = openT > 0.2 ? Math.sin(elapsed * 1.4 + p.phase) * 2.2 * openT : 0;

        // 3D position interpolated bud -> full bloom
        const lx = p.budX + (p.tx - p.budX) * openT;
        const ly = p.budY + (p.ty - p.budY) * openT + breathe;
        const lz = p.budZ + (p.tz - p.budZ) * openT;

        // Rotate in 3D
        const rx = lx * cosR - lz * sinR;
        const rz1 = lx * sinR + lz * cosR;
        const ry = ly * cosX - rz1 * sinX;
        const rz = ly * sinX + rz1 * cosX;

        const persp = fov / (fov + rz + 170);
        const targetScreenX = cx + rx * persp;
        const targetScreenY = cy + ry * persp;

        // Blend from streaming horizontal startX -> targetScreenX
        const sx = p.startX + (targetScreenX - p.startX) * gatherT;
        const sy = p.startY + (targetScreenY - p.startY) * gatherT;

        projected.push({
          p,
          sx,
          sy,
          rz,
          persp,
          gatherT,
          openT
        });
      }

      // Painter's depth sort (back to front)
      projected.sort((a, b) => b.rz - a.rz);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const { p, sx, sy, persp, gatherT, openT } = item;
        if (gatherT <= 0.01) continue;

        // During convergence (gatherT < 0.92), draw glowing horizontal language streak!
        if (gatherT < 0.93) {
          const streakAlpha = (1 - gatherT) * 0.55;
          const dir = p.startX > sx ? 1 : -1;
          const streakLen = (1 - gatherT) * 78;
          ctx.strokeStyle =
            p.kind === "stem" || p.kind === "leaf"
              ? `rgba(110, 224, 165, ${streakAlpha.toFixed(3)})`
              : `rgba(255, 142, 182, ${streakAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + dir * streakLen, sy);
          ctx.stroke();
        }

        const depthFade = Math.max(0.28, Math.min(1, (persp - 0.52) * 2.1));
        const alpha = p.alpha * Math.min(1, gatherT * 1.4) * depthFade * (0.72 + openT * 0.28);
        const s = p.size * persp * (0.78 + openT * 0.32);

        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        const dw = p.sprite.w * s;
        const dh = p.sprite.h * s;
        ctx.drawImage(p.sprite.canvas, sx - dw * 0.5, sy - dh * 0.5, dw, dh);
      }

      ctx.restore();

      // Ambient floating petals & rose hearts
      const petalVisibility = Math.min(1, Math.max(0, (elapsed - 1.2) / 2.2));
      if (petalVisibility > 0) {
        for (const fp of floatingPetals) {
          fp.y += fp.vy * dt;
          fp.x += (fp.vx + Math.sin(elapsed * 0.9 + fp.phase) * 10) * dt;
          fp.rot += fp.vrot * dt;
          if (fp.y < -20) {
            fp.y = h + 20;
            fp.x = Math.random() * w;
          }
          const a = fp.alpha * petalVisibility;
          if (fp.isHeart) {
            drawMiniHeart(ctx, fp.x, fp.y, fp.size, fp.rot, a);
          } else {
            drawFloatingPetal(ctx, fp.x, fp.y, fp.size, fp.rot, a);
          }
        }
      }

      if (!captionShown && elapsed > 4.2) {
        captionShown = true;
        if (bloomCaptionEl) bloomCaptionEl.classList.add("is-visible");
      }

      bloomRaf = requestAnimationFrame(frame);
    };

    bloomRaf = requestAnimationFrame(frame);
  }

  /* -------------------- Hold-the-Seed Ritual -------------------- */
  function updateSeedVisuals() {
    if (seedRingProgress) {
      seedRingProgress.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - holdProgress)}`;
    }
    if (seedOrbEl) {
      const scale = 1 + holdProgress * 0.24;
      seedOrbEl.style.transform = `scale(${scale.toFixed(3)})`;
      seedOrbEl.style.setProperty("--seed-glow", holdProgress.toFixed(3));
    }
  }

  function resetSeed() {
    holdProgress = 0;
    isHolding = false;
    holdDone = false;
    lastHapticStage = -1;
    if (holdRaf) cancelAnimationFrame(holdRaf);
    updateSeedVisuals();
    if (seedHintEl) {
      seedHintEl.textContent = "Press and hold. Don't let go until something happens.";
    }
  }

  function tickHold(now) {
    if (!isOpen || currentAct !== "seed" || holdDone) return;
    const dt = Math.min(now - holdLastTs, 60);
    holdLastTs = now;

    if (isHolding) {
      holdProgress = Math.min(1, holdProgress + dt / HOLD_DURATION_MS);

      const stage = Math.floor(holdProgress * 4);
      if (stage > lastHapticStage) {
        lastHapticStage = stage;
        if (navigator.vibrate) {
          try {
            navigator.vibrate(14 + stage * 6);
          } catch {}
        }
      }

      if (seedHintEl) {
        if (holdProgress < 0.34) seedHintEl.textContent = "Keep holding…";
        else if (holdProgress < 0.7) seedHintEl.textContent = "Something is happening…";
        else seedHintEl.textContent = "Almost. Don't let go.";
      }

      if (holdProgress >= 1) {
        holdDone = true;
        isHolding = false;
        if (navigator.vibrate) {
          try {
            navigator.vibrate([25, 45, 40]);
          } catch {}
        }
        // Trigger rose-gold burst on global spark canvas if exposed
        if (window.__KEEPSAKE_SPARK_BURST__ && seedHoldBtn) {
          const r = seedHoldBtn.getBoundingClientRect();
          window.__KEEPSAKE_SPARK_BURST__(r.left + r.width / 2, r.top + r.height / 2, 26);
        }
        revealFlowerSequence();
        return;
      }
    } else if (holdProgress > 0) {
      holdProgress = Math.max(0, holdProgress - dt / 650);
    }

    updateSeedVisuals();
    if (isHolding || holdProgress > 0) {
      holdRaf = requestAnimationFrame(tickHold);
    }
  }

  function revealFlowerSequence() {
    setAct("here");
    setTimeout(() => {
      if (!isOpen) return;
      setAct("bloom");
      startBloomCanvas();
    }, 1350);
  }

  if (seedHoldBtn) {
    const startHold = (e) => {
      if (holdDone) return;
      e.preventDefault();
      isHolding = true;
      holdLastTs = performance.now();
      seedHoldBtn.classList.add("is-holding");
      if (navigator.vibrate) {
        try {
          navigator.vibrate(12);
        } catch {}
      }
      holdRaf = requestAnimationFrame(tickHold);
    };

    const endHold = () => {
      if (!isHolding) return;
      isHolding = false;
      seedHoldBtn.classList.remove("is-holding");
      if (!holdDone && holdProgress > 0.08 && holdProgress < 1 && seedHintEl) {
        seedHintEl.textContent = "Once more. A little longer.";
      }
      holdLastTs = performance.now();
      holdRaf = requestAnimationFrame(tickHold);
    };

    seedHoldBtn.addEventListener("pointerdown", startHold);
    seedHoldBtn.addEventListener("pointerup", endHold);
    seedHoldBtn.addEventListener("pointerleave", endHold);
    seedHoldBtn.addEventListener("pointercancel", endHold);
    seedHoldBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  // Interactive 3D drag-rotation on the bloomed flower canvas
  flowerCanvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragVelY = 0;
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragStartX = e.clientX;
    dragRotY += dx * 0.008;
    dragVelY = dx * 0.16;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  /* -------------------- Navigation & Music Sync -------------------- */
  nextToSeedBtn?.addEventListener("click", () => {
    resetSeed();
    setAct("seed");
  });

  finaleReplayBtn?.addEventListener("click", () => {
    resetSeed();
    setAct("seed");
  });

  finaleCloseBtn?.addEventListener("click", close);

  finaleMusicBtn?.addEventListener("click", () => {
    if (window.__KEEPSAKE_TOGGLE_MUSIC__) {
      window.__KEEPSAKE_TOGGLE_MUSIC__();
    }
  });

  function syncMusicPill(playing, title) {
    if (!finaleMusicBtn || !finaleMusicLabel) return;
    finaleMusicBtn.classList.toggle("is-playing", playing);
    finaleMusicLabel.textContent = playing ? `Playing · ${title}` : `Play · ${title}`;
  }

  function open() {
    isOpen = true;
    resetSeed();
    setAct("intro");
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-open"));
    document.body.style.overflow = "hidden";
    if (window.__KEEPSAKE_GET_MUSIC_STATE__) {
      const st = window.__KEEPSAKE_GET_MUSIC_STATE__();
      syncMusicPill(st.playing, st.title);
    }
  }

  function close() {
    isOpen = false;
    if (bloomRaf) cancelAnimationFrame(bloomRaf);
    if (holdRaf) cancelAnimationFrame(holdRaf);
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!isOpen) overlay.hidden = true;
    }, 420);
  }

  window.FlowerFinale = {
    open,
    close,
    syncMusicPill
  };
})();
