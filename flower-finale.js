/* ==========================================================================
   The Finale — "I made you a small thing."
   Hold-the-Seed Ritual -> Exact 3D WebGL Tulip-to-Full-Bloom 117-Language Flower
   - Phase 1 (0.0s–3.6s): 117-language horizontal streams converge into closed upright tulip bud + rising emerald stem
   - Phase 2 (2.8s–4.8s): Two veined emerald-mint leaves unfurl cleanly from the stem
   - Phase 3 (4.5s–8.8s): Outer-to-inner sculpted 3D text-lace tulip petals peel back into a lush full-bloom rose/carnation while smoothly rotating 360°
   - Phase 4 (8.6s–11.5s): Camera gracefully pulls back, revealing reflection, floating blush hearts, and "I love you."
   ========================================================================== */

(() => {
  "use strict";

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
  const flowerFxCanvas = document.getElementById("flowerFxCanvas");
  const bloomCaptionEl = document.getElementById("bloomCaption");
  const watchAgainBtn = document.getElementById("watchAgainBtn");
  const finaleCloseBtn = document.getElementById("finaleCloseBtn");
  const finaleReplayBtn = document.getElementById("finaleReplayBtn");
  const finaleMusicBtn = document.getElementById("finaleMusicBtn");
  const finaleMusicLabel = document.getElementById("finaleMusicLabel");

  if (!overlay || !flowerCanvas) return;

  const RING_CIRCUMFERENCE = 2 * Math.PI * 66;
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
  const HOLD_DURATION_MS = 2300;

  // Bloom animation state
  let bloomRaf = null;
  let bloomStartTime = 0;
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

  /* ==================== PROCEDURAL CALLIGRAPHY TEXTURES ==================== */
  // 1. Woven 117-language glowing pink lace petal texture (512x512)
  function createPetalLaceTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Soft translucent silk wash inside petal
    const wash = ctx.createLinearGradient(0, 512, 0, 0);
    wash.addColorStop(0.0, "rgba(182, 34, 86, 0.28)");
    wash.addColorStop(0.45, "rgba(242, 88, 142, 0.22)");
    wash.addColorStop(0.85, "rgba(255, 168, 200, 0.28)");
    wash.addColorStop(1.0, "rgba(255, 224, 236, 0.42)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 512, 512);

    // Fine vertical silk veins
    ctx.save();
    for (let i = -9; i <= 9; i++) {
      ctx.beginPath();
      ctx.moveTo(256 + i * 7, 512);
      ctx.quadraticCurveTo(256 + i * 19, 240, 256 + i * 28, 8);
      ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 190, 214, 0.16)" : "rgba(240, 90, 146, 0.12)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();

    // Dense woven calligraphy rows of "I love you" in all 117 languages
    ctx.save();
    let idx = 0;
    for (let y = 18; y < 504; y += 13) {
      const topness = 1 - y / 512; // 1 at top ruffled rim, 0 at base
      const fontSize = 11.5 + (y % 3) * 1.1;
      ctx.font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      let x = -18 + ((y * 17) % 45);
      while (x < 530) {
        const phrase = LOVE_117[idx % LOVE_117.length];
        idx++;
        const bright = topness > 0.72 || idx % 5 === 0;
        ctx.fillStyle = bright
          ? `rgba(255, 216, 230, ${(0.62 + topness * 0.32).toFixed(2)})`
          : `rgba(255, 122, 168, ${(0.52 + topness * 0.34).toFixed(2)})`;
        ctx.fillText(phrase, x, y);
        x += ctx.measureText(phrase).width + 9;
      }
    }
    ctx.restore();

    // Delicate scalloped luminous lace rim at the top edge
    ctx.save();
    ctx.strokeStyle = "rgba(255, 230, 240, 0.72)";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "rgba(255, 150, 190, 0.9)";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let x = 24; x <= 488; x += 4) {
      const u = (x - 256) / 232;
      const arch = 24 + u * u * 36 + Math.sin(x * 0.095) * 4.5;
      if (x === 24) ctx.moveTo(x, arch);
      else ctx.lineTo(x, arch);
    }
    ctx.stroke();
    ctx.restore();

    // Apply smooth botanical petal alpha mask so edges are crisp and velvety
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.moveTo(256, 510);
    ctx.bezierCurveTo(155, 465, 28, 300, 30, 138);
    ctx.bezierCurveTo(32, 42, 145, 16, 256, 20);
    ctx.bezierCurveTo(367, 16, 480, 42, 482, 138);
    ctx.bezierCurveTo(484, 300, 357, 465, 256, 510);
    ctx.closePath();
    ctx.fillStyle = "#fff";
    ctx.fill();

    return c;
  }

  // 2. Sculpted emerald-teal veined leaf texture with fine calligraphy weave (256x512)
  function createLeafVeinTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Translucent emerald-teal wash
    const grad = ctx.createLinearGradient(0, 512, 0, 0);
    grad.addColorStop(0, "rgba(38, 122, 92, 0.45)");
    grad.addColorStop(0.6, "rgba(64, 174, 132, 0.35)");
    grad.addColorStop(1, "rgba(138, 232, 192, 0.42)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Woven multilingual calligraphy inside leaf
    ctx.font = 'italic 500 11px "Cormorant Garamond", Georgia, serif';
    let idx = 0;
    for (let y = 26; y < 495; y += 14) {
      let x = 14;
      while (x < 245) {
        const phrase = LOVE_117[idx % LOVE_117.length];
        idx += 3;
        ctx.fillStyle = "rgba(142, 236, 196, 0.56)";
        ctx.fillText(phrase, x, y);
        x += ctx.measureText(phrase).width + 8;
      }
    }

    // Crisp botanical midrib & diagonal veins (exact wireframe leaf look from the video!)
    ctx.strokeStyle = "rgba(168, 248, 212, 0.85)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(128, 505);
    ctx.lineTo(128, 18);
    ctx.stroke();

    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(148, 238, 200, 0.72)";
    for (let i = 1; i <= 11; i++) {
      const y = 480 - i * 38;
      const span = Math.sin((i / 12) * Math.PI) * 108;
      ctx.beginPath();
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 - span * 0.5, y - 16, 128 - span, y - 40);
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 + span * 0.5, y - 16, 128 + span, y - 40);
      ctx.stroke();
    }

    // Crisp pointed leaf outline
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "rgba(178, 250, 218, 0.85)";
    ctx.beginPath();
    ctx.moveTo(128, 506);
    ctx.bezierCurveTo(22, 390, 14, 175, 128, 12);
    ctx.bezierCurveTo(242, 175, 234, 390, 128, 506);
    ctx.stroke();

    // Mask to leaf shape
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.moveTo(128, 508);
    ctx.bezierCurveTo(20, 390, 12, 175, 128, 10);
    ctx.bezierCurveTo(244, 175, 236, 390, 128, 508);
    ctx.closePath();
    ctx.fillStyle = "#fff";
    ctx.fill();

    return c;
  }

  /* ==================== WEBGL 3D TULIP-TO-BLOOM ENGINE ==================== */
  class WebGLTulipBloom {
    constructor(canvas) {
      this.canvas = canvas;
      this.gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true
      });
      this.ready = false;
      if (!this.gl) return;
      this.init();
    }

    compileShader(type, src) {
      const gl = this.gl;
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    makeTexture(sourceCanvas) {
      const gl = this.gl;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      return tex;
    }

    init() {
      const gl = this.gl;

      // Petal shader: smoothly morphs EVERY petal from upright closed tulip goblet -> lush wide-open bloom
      const petalVS = `
        attribute vec2 aUV;          // u in [0,1], v in [0,1]
        attribute vec4 aMeta;        // x=azimuth, y=whorl(0=inner..1=outer), z=phase, w=scale
        uniform mat4 uProj;
        uniform float uRotY;
        uniform float uTiltX;
        uniform float uCamZ;
        uniform float uCamY;
        uniform float uBloom;        // 0 = closed tulip, 1 = full bloom
        uniform float uForm;         // 0..1 formation opacity/scale
        uniform float uTime;
        uniform float uMirror;       // 1.0 = normal, -1.0 = soft floor reflection
        varying vec2 vUV;
        varying float vWhorl;
        varying float vRim;

        float smooth01(float e0, float e1, float x) {
          float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }

        void main() {
          vUV = aUV;
          float u = aUV.x * 2.0 - 1.0; // -1..1 across petal width
          float v = aUV.y;             // 0..1 base to tip

          float az = aMeta.x;
          float whorl = aMeta.y;
          float phase = aMeta.z;
          float pScale = aMeta.w;

          // Outer tulip petals peel back FIRST, then middle, then inner core!
          float petalOpen = smooth01(0.0, 1.0, uBloom * 1.48 - (1.0 - whorl) * 0.44);

          // Closed tulip dimensions vs lush wide-open bloom dimensions
          float tulipLen = (1.16 + whorl * 0.14) * pScale;
          float bloomLen = (1.08 + whorl * 0.56) * pScale;
          float len = mix(tulipLen, bloomLen, petalOpen);

          // Width widens dramatically as tulip opens into full rose/carnation
          float baseProfile = pow(sin(v * 3.14159265), 0.68);
          float tulipWid = (0.34 + whorl * 0.12) * pScale;
          float bloomWid = (0.56 + whorl * 0.42) * pScale;
          float halfW = baseProfile * mix(tulipWid, bloomWid, petalOpen);

          // Tulip goblet curve (hugs inward at top) -> Open bloom reflex flare
          float closedTilt = mix(0.10, 0.24, whorl);
          float openTilt = mix(0.42, 1.72, pow(whorl, 0.88)); // outer petals flare past 90 deg!
          float pitch = mix(closedTilt, openTilt, petalOpen);

          // Natural organic curl along petal length v
          float tulipInward = -0.34 * pow(v, 1.9) * (1.0 - petalOpen);
          float bloomCurl = (0.14 + whorl * 0.28) * pow(v, 1.65) * petalOpen;
          float localAngle = pitch + tulipInward + bloomCurl;

          // Radial offset from flower core
          float coreR = mix(0.06 + whorl * 0.18, 0.08 + whorl * 0.24, petalOpen);
          float radial = coreR + sin(localAngle) * (v * len);
          float height = cos(localAngle) * (v * len) - whorl * 0.09 * petalOpen;

          // Cupping depth across width u + delicate ruffled edge in full bloom
          float cupZ = -0.18 * (1.0 - u * u) * mix(1.15, 0.65, petalOpen) * baseProfile;
          float ruffle = sin(u * 7.5 + phase) * 0.052 * v * v * petalOpen
                       + cos(u * 4.0 - phase) * 0.028 * v * petalOpen;
          float breathe = sin(uTime * 1.35 + phase) * 0.018 * v * (0.35 + petalOpen * 0.65);

          // Local coordinates before azimuth rotation
          float px = u * halfW;
          float py = height + ruffle + breathe;
          float pz = radial + cupZ;

          // Apply petal formation scale from center
          float formScale = mix(0.35, 1.0, uForm);
          px *= formScale;
          py = py * formScale + 0.18;
          pz *= formScale;

          // Rotate around flower axis by azimuth + continuous turn uRotY
          float a = az + uRotY;
          float ca = cos(a);
          float sa = sin(a);
          float wx = px * ca + pz * sa;
          float wz = -px * sa + pz * ca;
          float wy = py;

          // Mirror mode for subtle glossy floor reflection
          if (uMirror < 0.0) {
            wy = -wy - 2.38;
          }

          // Gentle forward camera tilt (looking slightly down into the open bloom)
          float ct = cos(uTiltX);
          float st = sin(uTiltX);
          float ty = wy * ct - wz * st;
          float tz = wy * st + wz * ct;

          vec4 viewPos = vec4(wx, ty - uCamY, tz - uCamZ, 1.0);
          gl_Position = uProj * viewPos;

          vWhorl = whorl;
          vRim = v;
        }
      `;

      const petalFS = `
        precision mediump float;
        uniform sampler2D uTex;
        uniform float uOpacity;
        uniform float uBloom;
        varying vec2 vUV;
        varying float vWhorl;
        varying float vRim;

        void main() {
          vec4 tex = texture2D(uTex, vUV);
          if (tex.a < 0.02) discard;

          // Rich warm rose core -> luminous blush-pink outer petals
          vec3 innerCol = vec3(1.0, 0.42, 0.62);
          vec3 outerCol = vec3(1.0, 0.68, 0.80);
          vec3 tipGlow  = vec3(1.0, 0.88, 0.93);
          vec3 col = mix(innerCol, outerCol, vWhorl * 0.7 + vRim * 0.3);
          col = mix(col, tipGlow, smoothstep(0.68, 1.0, vRim) * 0.45);

          float alpha = tex.a * uOpacity * mix(0.32, 0.44, vRim);
          gl_FragColor = vec4(col * tex.rgb * 1.45 * alpha, alpha);
        }
      `;

      // Stem & Leaves shader
      const foliageVS = `
        attribute vec3 aPos;
        attribute vec2 aUV;
        attribute vec4 aMeta; // x=kind(0=stem,1=leafL,2=leafR), y=tAlong, z=anchorY, w=dir
        uniform mat4 uProj;
        uniform float uRotY;
        uniform float uTiltX;
        uniform float uCamZ;
        uniform float uCamY;
        uniform float uStemGrow;
        uniform float uLeafOpen;
        uniform float uTime;
        uniform float uMirror;
        varying vec2 vUV;
        varying float vKind;

        void main() {
          vUV = aUV;
          vKind = aMeta.x;
          vec3 p = aPos;

          if (aMeta.x < 0.5) {
            // Stem grows downward from base of tulip bud
            float grow = clamp(uStemGrow, 0.0, 1.0);
            p.y = mix(0.22, p.y, grow);
            p.x += sin(p.y * 1.4 + uTime * 0.6) * 0.025;
          } else {
            // Leaves unfold cleanly outward from stem anchor
            float anchorY = aMeta.z;
            float dir = aMeta.w;
            float open = clamp(uLeafOpen, 0.0, 1.0);
            float ease = open * open * (3.0 - 2.0 * open);
            vec3 rel = p - vec3(0.0, anchorY, 0.0);
            // Scale & swing outward from folded against stem -> graceful spread
            float foldAngle = mix(-dir * 1.05, 0.0, ease);
            float cf = cos(foldAngle);
            float sf = sin(foldAngle);
            vec3 swung = vec3(
              rel.x * cf - rel.y * sf,
              rel.x * sf + rel.y * cf,
              rel.z
            ) * ease;
            swung.y += sin(uTime * 1.1 + dir) * 0.014 * ease;
            p = vec3(0.0, anchorY, 0.0) + swung;
          }

          float ca = cos(uRotY);
          float sa = sin(uRotY);
          float wx = p.x * ca + p.z * sa;
          float wz = -p.x * sa + p.z * ca;
          float wy = p.y;

          if (uMirror < 0.0) {
            wy = -wy - 2.38;
          }

          float ct = cos(uTiltX);
          float st = sin(uTiltX);
          float ty = wy * ct - wz * st;
          float tz = wy * st + wz * ct;

          gl_Position = uProj * vec4(wx, ty - uCamY, tz - uCamZ, 1.0);
        }
      `;

      const foliageFS = `
        precision mediump float;
        uniform sampler2D uTex;
        uniform float uOpacity;
        varying vec2 vUV;
        varying float vKind;

        void main() {
          if (vKind < 0.5) {
            // Glowing emerald-teal textured stem
            float edge = 1.0 - abs(vUV.x * 2.0 - 1.0);
            float stripe = 0.65 + 0.35 * sin(vUV.y * 85.0 + vUV.x * 12.0);
            vec3 col = mix(vec3(0.16, 0.48, 0.38), vec3(0.45, 0.88, 0.72), edge * stripe);
            float a = (0.55 + edge * 0.45) * uOpacity;
            gl_FragColor = vec4(col * a, a);
          } else {
            vec4 tex = texture2D(uTex, vUV);
            if (tex.a < 0.04) discard;
            float a = tex.a * uOpacity * 0.88;
            gl_FragColor = vec4(tex.rgb * 1.15 * a, a);
          }
        }
      `;

      this.petalProg = this.linkProgram(petalVS, petalFS);
      this.foliageProg = this.linkProgram(foliageVS, foliageFS);
      if (!this.petalProg || !this.foliageProg) return;

      this.petalTex = this.makeTexture(createPetalLaceTexture());
      this.leafTex = this.makeTexture(createLeafVeinTexture());

      this.buildPetalBuffers();
      this.buildFoliageBuffers();
      this.ready = true;
    }

    linkProgram(vsSrc, fsSrc) {
      const gl = this.gl;
      const vs = this.compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = this.compileShader(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(prog));
        return null;
      }
      return prog;
    }

    buildPetalBuffers() {
      const gl = this.gl;
      // 46 sculpted 3D petals in 6 golden-angle whorls
      const whorls = [
        { count: 5,  whorl: 0.05, scale: 0.72 },
        { count: 6,  whorl: 0.22, scale: 0.84 },
        { count: 8,  whorl: 0.42, scale: 0.96 },
        { count: 9,  whorl: 0.62, scale: 1.06 },
        { count: 9,  whorl: 0.82, scale: 1.14 },
        { count: 9,  whorl: 0.98, scale: 1.18 }
      ];

      const segU = 10;
      const segV = 14;
      const uvs = [];
      const metas = [];
      const indices = [];
      let vOffset = 0;

      const golden = 2.39996323;
      let pIdx = 0;

      whorls.forEach((W, wi) => {
        for (let k = 0; k < W.count; k++) {
          const az = (k / W.count) * Math.PI * 2 + wi * golden + (Math.random() - 0.5) * 0.14;
          const phase = pIdx * 1.37;
          const scale = W.scale * (0.94 + Math.random() * 0.12);
          pIdx++;

          for (let iv = 0; iv <= segV; iv++) {
            const v = iv / segV;
            for (let iu = 0; iu <= segU; iu++) {
              const u = iu / segU;
              uvs.push(u, v);
              metas.push(az, W.whorl, phase, scale);
            }
          }

          const row = segU + 1;
          for (let iv = 0; iv < segV; iv++) {
            for (let iu = 0; iu < segU; iu++) {
              const a = vOffset + iv * row + iu;
              const b = a + 1;
              const c = a + row;
              const d = c + 1;
              indices.push(a, b, d, a, d, c);
            }
          }
          vOffset += (segU + 1) * (segV + 1);
        }
      });

      this.petalUVBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.petalUVBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);

      this.petalMetaBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.petalMetaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(metas), gl.STATIC_DRAW);

      this.petalIdxBuf = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.petalIdxBuf);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
      this.petalIndexCount = indices.length;
    }

    buildFoliageBuffers() {
      const gl = this.gl;
      const pos = [];
      const uv = [];
      const meta = [];
      const idx = [];
      let vOff = 0;

      // 1. Slender slightly curved cylindrical stem
      const stemSegY = 24;
      const stemSegR = 10;
      for (let iy = 0; iy <= stemSegY; iy++) {
        const t = iy / stemSegY; // 0 = top under flower, 1 = bottom
        const y = 0.22 - t * 1.65;
        const r = 0.048 - t * 0.012;
        const cx = Math.sin(t * 2.1) * 0.055;
        for (let ir = 0; ir <= stemSegR; ir++) {
          const u = ir / stemSegR;
          const a = u * Math.PI * 2;
          pos.push(cx + Math.cos(a) * r, y, Math.sin(a) * r);
          uv.push(u, t);
          meta.push(0, t, 0, 0);
        }
      }
      const sRow = stemSegR + 1;
      for (let iy = 0; iy < stemSegY; iy++) {
        for (let ir = 0; ir < stemSegR; ir++) {
          const a = vOff + iy * sRow + ir;
          const b = a + 1;
          const c = a + sRow;
          const d = c + 1;
          idx.push(a, b, d, a, d, c);
        }
      }
      vOff += (stemSegY + 1) * (stemSegR + 1);

      // 2. Two graceful sculpted leaves (left-upper & right-lower, matching the video!)
      const leafSpecs = [
        { kind: 1, anchorY: -0.46, dir: -1, tiltZ: 0.56, yaw: 0.25, len: 0.92, wid: 0.34 },
        { kind: 2, anchorY: -0.78, dir:  1, tiltZ: 0.62, yaw: -0.35, len: 0.88, wid: 0.32 }
      ];

      const lU = 8;
      const lV = 12;
      leafSpecs.forEach((L) => {
        for (let iv = 0; iv <= lV; iv++) {
          const v = iv / lV; // 0 = stem attach, 1 = tip
          for (let iu = 0; iu <= lU; iu++) {
            const u = iu / lU;
            const s = u * 2 - 1;
            const profile = Math.sin(v * Math.PI);
            const lx = L.dir * (v * L.len);
            const ly = L.anchorY + v * L.len * 0.34 - v * v * 0.28 + Math.abs(s) * 0.04;
            const lz = s * L.wid * profile * 0.72 + Math.sin(v * Math.PI) * 0.08;
            // Apply subtle yaw around stem
            const cy = Math.cos(L.yaw);
            const sy = Math.sin(L.yaw);
            const rx = lx * cy - lz * sy;
            const rz = lx * sy + lz * cy;
            pos.push(rx, ly, rz);
            uv.push(u, v);
            meta.push(L.kind, v, L.anchorY, L.dir);
          }
        }
        const row = lU + 1;
        for (let iv = 0; iv < lV; iv++) {
          for (let iu = 0; iu < lU; iu++) {
            const a = vOff + iv * row + iu;
            const b = a + 1;
            const c = a + row;
            const d = c + 1;
            idx.push(a, b, d, a, d, c);
          }
        }
        vOff += (lU + 1) * (lV + 1);
      });

      this.folPosBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.folPosBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);

      this.folUVBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.folUVBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);

      this.folMetaBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.folMetaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(meta), gl.STATIC_DRAW);

      this.folIdxBuf = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.folIdxBuf);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      this.folIndexCount = idx.length;
    }

    perspective(fovRad, aspect, near, far) {
      const f = 1.0 / Math.tan(fovRad / 2);
      const nf = 1 / (near - far);
      return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, 2 * far * near * nf, 0
      ]);
    }

    render({ rotY, tiltX, camZ, camY, bloom, form, stemGrow, leafOpen, time, reflectionAlpha }) {
      if (!this.ready) return;
      const gl = this.gl;
      const w = this.canvas.width;
      const h = this.canvas.height;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const aspect = w / Math.max(1, h);
      const proj = this.perspective((38 * Math.PI) / 180, aspect, 0.1, 40.0);

      gl.enable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);

      const drawPass = (mirror, opacityScale) => {
        if (opacityScale <= 0.005) return;

        // 1. Stem & Veined Leaves (normal premultiplied alpha)
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(this.foliageProg);

        gl.uniformMatrix4fv(gl.getUniformLocation(this.foliageProg, "uProj"), false, proj);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uRotY"), rotY);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uTiltX"), tiltX);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uCamZ"), camZ);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uCamY"), camY);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uStemGrow"), stemGrow);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uLeafOpen"), leafOpen);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uTime"), time);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uMirror"), mirror);
        gl.uniform1f(gl.getUniformLocation(this.foliageProg, "uOpacity"), Math.min(1, stemGrow * 1.4) * opacityScale);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.leafTex);
        gl.uniform1i(gl.getUniformLocation(this.foliageProg, "uTex"), 0);

        const aPos = gl.getAttribLocation(this.foliageProg, "aPos");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.folPosBuf);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

        const aFUV = gl.getAttribLocation(this.foliageProg, "aUV");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.folUVBuf);
        gl.enableVertexAttribArray(aFUV);
        gl.vertexAttribPointer(aFUV, 2, gl.FLOAT, false, 0, 0);

        const aFMeta = gl.getAttribLocation(this.foliageProg, "aMeta");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.folMetaBuf);
        gl.enableVertexAttribArray(aFMeta);
        gl.vertexAttribPointer(aFMeta, 4, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.folIdxBuf);
        gl.drawElements(gl.TRIANGLES, this.folIndexCount, gl.UNSIGNED_SHORT, 0);

        // 2. Sculpted 3D Text-Lace Petals (luminous additive glow like the video!)
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.useProgram(this.petalProg);

        gl.uniformMatrix4fv(gl.getUniformLocation(this.petalProg, "uProj"), false, proj);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uRotY"), rotY);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uTiltX"), tiltX);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uCamZ"), camZ);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uCamY"), camY);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uBloom"), bloom);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uForm"), form);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uTime"), time);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uMirror"), mirror);
        gl.uniform1f(gl.getUniformLocation(this.petalProg, "uOpacity"), form * opacityScale);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.petalTex);
        gl.uniform1i(gl.getUniformLocation(this.petalProg, "uTex"), 0);

        const aPUV = gl.getAttribLocation(this.petalProg, "aUV");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.petalUVBuf);
        gl.enableVertexAttribArray(aPUV);
        gl.vertexAttribPointer(aPUV, 2, gl.FLOAT, false, 0, 0);

        const aPMeta = gl.getAttribLocation(this.petalProg, "aMeta");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.petalMetaBuf);
        gl.enableVertexAttribArray(aPMeta);
        gl.vertexAttribPointer(aPMeta, 4, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.petalIdxBuf);
        gl.drawElements(gl.TRIANGLES, this.petalIndexCount, gl.UNSIGNED_SHORT, 0);
      };

      // Subtle glossy floor reflection (appears gently as camera pulls back)
      if (reflectionAlpha > 0.01) {
        drawPass(-1.0, reflectionAlpha * 0.24);
      }
      // Main luminous 3D flower
      drawPass(1.0, 1.0);
    }
  }

  let webglFlower = null;

  /* ==================== OVERLAY FX: HORIZONTAL LANGUAGE STREAMS + BLUSH HEARTS ==================== */
  let streamPhrases = [];
  let floatingHearts = [];

  function seedOverlayFx(w, h) {
    streamPhrases = Array.from({ length: 140 }, (_, i) => {
      const fromLeft = i % 2 === 0;
      const isStemStream = i > 112;
      return {
        text: LOVE_117[i % LOVE_117.length],
        startX: fromLeft ? -80 - Math.random() * w * 0.65 : w + 80 + Math.random() * w * 0.65,
        targetX: w * 0.5 + (Math.random() - 0.5) * (isStemStream ? 40 : 120),
        y: isStemStream
          ? h * 0.53 + Math.random() * (h * 0.22)
          : h * 0.34 + Math.random() * (h * 0.22),
        delay: (isStemStream ? 0.65 : 0.05) + Math.random() * 1.4,
        dur: 1.55 + Math.random() * 1.15,
        isStem: isStemStream,
        size: 8.5 + Math.random() * 3.5,
        alpha: 0.45 + Math.random() * 0.5
      };
    });

    floatingHearts = Array.from({ length: 28 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -14 - Math.random() * 24,
      vx: (Math.random() - 0.5) * 14,
      size: 4 + Math.random() * 6.5,
      rot: (Math.random() - 0.5) * 0.7,
      vrot: (Math.random() - 0.5) * 0.6,
      alpha: 0.22 + Math.random() * 0.58,
      blur: Math.random() > 0.6,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function easeOutCubic(x) {
    const t = Math.max(0, Math.min(1, x));
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutCubic(x) {
    const t = Math.max(0, Math.min(1, x));
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function drawBlushHeart(ctx, x, y, s, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgba(255, 198, 218, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(-s * 1.05, -s * 0.24, -s * 0.58, -s * 1.02, 0, -s * 0.36);
    ctx.bezierCurveTo(s * 0.58, -s * 1.02, s * 1.05, -s * 0.24, 0, s * 0.42);
    ctx.fill();
    ctx.restore();
  }

  function startBloomSequence() {
    if (bloomRaf) cancelAnimationFrame(bloomRaf);
    if (!webglFlower) {
      webglFlower = new WebGLTulipBloom(flowerCanvas);
    }

    const fxCtx = flowerFxCanvas ? flowerFxCanvas.getContext("2d") : null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      flowerCanvas.width = Math.floor(w * dpr);
      flowerCanvas.height = Math.floor(h * dpr);
      if (flowerFxCanvas && fxCtx) {
        flowerFxCanvas.width = Math.floor(w * dpr);
        flowerFxCanvas.height = Math.floor(h * dpr);
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      seedOverlayFx(w, h);
    };
    resize();

    bloomStartTime = performance.now();
    dragRotY = 0;
    dragVelY = 0;
    if (bloomCaptionEl) bloomCaptionEl.classList.remove("is-visible");

    let captionShown = false;
    let lastTs = bloomStartTime;

    const frame = (now) => {
      if (!isOpen || currentAct !== "bloom") return;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const t = (now - bloomStartTime) / 1000;

      const w = window.innerWidth;
      const h = window.innerHeight;

      // Exact timeline choreography matching the video!
      // 0.0s–3.0s: Horizontal language streams converge -> upright closed TULIP BUD forms
      const form = easeOutCubic((t - 0.35) / 2.55);
      // 0.8s–3.0s: Stem rises/grows beneath the tulip
      const stemGrow = easeOutCubic((t - 0.8) / 2.1);
      // 2.6s–4.6s: Veined emerald leaves unfold cleanly from the stem
      const leafOpen = easeInOutCubic((t - 2.6) / 1.9);
      // 4.4s–8.6s: THE TULIP DRAMATICALLY BLOOMS OPEN INTO A FULL LUSH ROSE/CARNATION!
      const bloom = easeInOutCubic((t - 4.4) / 4.2);
      // 8.6s–11.8s: Camera gently pulls back to showcase the full bloom + subtle reflection
      const pullback = easeInOutCubic((t - 8.6) / 3.0);

      // Continuous graceful 3D turn + interactive finger drag spin
      if (!isDragging) {
        dragRotY += dragVelY * dt;
        dragVelY *= Math.pow(0.08, dt);
      }
      const rotY = t * 0.48 + dragRotY;
      const tiltX = 0.14 + bloom * 0.24 - pullback * 0.06;
      const camZ = 5.35 - bloom * 0.45 + pullback * 2.15;
      const camY = -0.05 + pullback * 0.22;

      if (webglFlower && webglFlower.ready) {
        webglFlower.render({
          rotY,
          tiltX,
          camZ,
          camY,
          bloom,
          form,
          stemGrow,
          leafOpen,
          time: t,
          reflectionAlpha: pullback
        });
      }

      // 2D Overlay: horizontal convergence language streaks + floating glowing blush hearts
      if (fxCtx) {
        fxCtx.clearRect(0, 0, w, h);

        // Soft warm rose aura pulse behind the flower
        const auraR = Math.min(w, h) * (0.34 + bloom * 0.14);
        const aura = fxCtx.createRadialGradient(w * 0.5, h * 0.44, 10, w * 0.5, h * 0.46, auraR);
        aura.addColorStop(0, `rgba(218, 62, 122, ${(0.24 * form).toFixed(3)})`);
        aura.addColorStop(0.55, `rgba(110, 20, 56, ${(0.12 * form).toFixed(3)})`);
        aura.addColorStop(1, "rgba(18, 3, 10, 0)");
        fxCtx.fillStyle = aura;
        fxCtx.fillRect(0, 0, w, h);

        // Horizontal 117-language convergence streaks during bud formation (0s - 4.4s)
        if (t < 4.5) {
          fxCtx.save();
          fxCtx.globalCompositeOperation = "lighter";
          for (let i = 0; i < streamPhrases.length; i++) {
            const sp = streamPhrases[i];
            const prog = (t - sp.delay) / sp.dur;
            if (prog <= 0 || prog >= 1.18) continue;
            const p = easeOutCubic(Math.min(1, prog));
            const x = sp.startX + (sp.targetX - sp.startX) * p;
            const fadeOut = prog > 0.78 ? Math.max(0, 1 - (prog - 0.78) / 0.4) : Math.min(1, prog * 3.5);
            const alpha = sp.alpha * fadeOut;
            if (alpha <= 0.01) continue;

            // Luminous horizontal speed streak (iconic look from 00:08–00:12!)
            const dir = sp.startX > sp.targetX ? 1 : -1;
            const streakW = (1 - p) * 95 + 14;
            fxCtx.strokeStyle = sp.isStem
              ? `rgba(128, 232, 186, ${(alpha * 0.65).toFixed(3)})`
              : `rgba(255, 134, 180, ${(alpha * 0.62).toFixed(3)})`;
            fxCtx.lineWidth = 1.15;
            fxCtx.beginPath();
            fxCtx.moveTo(x, sp.y);
            fxCtx.lineTo(x + dir * streakW, sp.y);
            fxCtx.stroke();

            // Crisp micro-phrase riding the streak
            fxCtx.font = `italic 400 ${sp.size}px "Cormorant Garamond", Georgia, serif`;
            fxCtx.fillStyle = sp.isStem
              ? `rgba(176, 248, 214, ${(alpha * 0.85).toFixed(3)})`
              : `rgba(255, 206, 224, ${(alpha * 0.85).toFixed(3)})`;
            fxCtx.fillText(sp.text, x, sp.y + 3);
          }
          fxCtx.restore();
        }

        // Drifting pastel blush heart petals floating upward all around
        const heartFade = Math.min(1, t / 1.2);
        for (const fh of floatingHearts) {
          fh.y += fh.vy * dt;
          fh.x += (fh.vx + Math.sin(t * 0.9 + fh.phase) * 12) * dt;
          fh.rot += fh.vrot * dt;
          if (fh.y < -22) {
            fh.y = h + 22;
            fh.x = Math.random() * w;
          }
          const pulse = 0.72 + 0.28 * Math.sin(t * 1.6 + fh.phase);
          drawBlushHeart(fxCtx, fh.x, fh.y, fh.size, fh.rot, fh.alpha * heartFade * pulse);
        }
      }

      if (!captionShown && t > 8.2) {
        captionShown = true;
        if (bloomCaptionEl) bloomCaptionEl.classList.add("is-visible");
      }

      bloomRaf = requestAnimationFrame(frame);
    };

    bloomRaf = requestAnimationFrame(frame);
  }

  /* ==================== HOLD-THE-SEED RITUAL ==================== */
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
      startBloomSequence();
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

  // Interactive 3D spin on the blooming flower
  const spinSurface = flowerFxCanvas || flowerCanvas;
  spinSurface.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragVelY = 0;
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragStartX = e.clientX;
    dragRotY += dx * 0.01;
    dragVelY = dx * 0.2;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  /* ==================== NAVIGATION & MUSIC SYNC ==================== */
  nextToSeedBtn?.addEventListener("click", () => {
    resetSeed();
    setAct("seed");
  });

  const replayBloom = () => {
    resetSeed();
    setAct("seed");
  };

  finaleReplayBtn?.addEventListener("click", replayBloom);
  watchAgainBtn?.addEventListener("click", replayBloom);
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
