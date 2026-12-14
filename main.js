/* ==========================================================================
   ADI PERFORMANCE — MASTER INTERACTIVE ENGINE (main.js)
   Three.js 3D Ring, Text Decrypt, Live Terminal, Dyno Calculator, 3D Tilt & CLI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initScrollReveal();
  initAmbientBackground();
  initScrollHUD();
  initHighResMicrochipScene();
  initScrambleEffects();
  initStatCounters();
  initDiagnosticTerminal();
  initConfigurator();
  init3DTilt();
  initLaunchpadMatrix();
  initTerminalModal();
  initBackToTop();
});

/* ==========================================================================
   1. CUSTOM TRAILING CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  // Hover expansion on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, input, select, textarea, .brand-card, .stage-tab, .matrix-pad, .service-card');
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '54px';
      ring.style.height = '54px';
      ring.style.borderColor = 'rgba(255, 208, 0, 0.9)';
      ring.style.backgroundColor = 'rgba(255, 208, 0, 0.08)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '34px';
      ring.style.height = '34px';
      ring.style.borderColor = 'rgba(255, 208, 0, 0.6)';
      ring.style.backgroundColor = 'transparent';
    });
  });
}

/* ==========================================================================
   2. SCROLL PROGRESS & BOTTOM HUD TELEMETRY BAR
   ========================================================================== */
function initScrollHUD() {
  const progressBar = document.getElementById('scroll-progress');
  const hudScroll = document.getElementById('hud-scroll');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    const cleanProgress = Math.min(100, Math.max(0, Math.round(progress)));

    if (progressBar) progressBar.style.width = `${cleanProgress}%`;
    if (hudScroll) hudScroll.textContent = `${cleanProgress}%`;
  }, { passive: true });
}

/* ==========================================================================
   3. EXACT FRACTURED METALLIC HALO RING (From Reference Site)
   70 3D faceted metallic titanium shards, depth-sorted, lighting,
   streak dashes, floating dust particles & smooth mouse parallax.
   ========================================================================== */
// --------------------------------------------------------------------------
// 3D SCULPTED FORGED-CARBON & CHAMPIONSHIP GOLD AUTOMOTIVE HOOD BADGE
// Physical supercar emblem with extruded forged-carbon shield plate,
// beveled gold rim, 3D normal-mapped embossed GT logo, and dynamic studio lighting
// --------------------------------------------------------------------------
// --------------------------------------------------------------------------
// 3D AUTOMOTIVE MICROCONTROLLER WITH MOUSE-DRIVEN LOGO REVEAL
// Realistic Bosch / Infineon TriCore ECU Microcontroller with gold pins.
// When user moves the mouse, the titanium heat-spreader lid mechanically slides open,
// activating laser telemetry and revealing the illuminated 3D ADI Performance logo!
// --------------------------------------------------------------------------
// --------------------------------------------------------------------------
// HIGH-RESOLUTION 3D AUTOMOTIVE MICROCHIP WITH MOUSE-DRIVEN LOGO REVEAL
// Compact, jewel-like LQFP-64 silicon microcontroller with:
// - Procedural Studio Softbox PMREM Environment Map (raytraced-style PBR reflections)
// - High-segment rounded & beveled ExtrudeGeometry (zero low-poly sharp edges)
// - 64 authentic S-curved gull-wing 24K gold IC lead pins
// - Interactive mouse tilt + optical sapphire lid reveal exposing the 3D ADI logo
// --------------------------------------------------------------------------
function initHighResMicrochipScene() {
  const canvas = document.getElementById('globe');
  if (!canvas || typeof THREE === 'undefined') return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputEncoding = THREE.sRGBEncoding;

  // ------------------------------------------------------------------------
  // 1. PROCEDURAL STUDIO SOFTBOX ENVIRONMENT MAP (PMREM)
  // Gives all metals, gold gull-wing pins, and bevels true studio reflections
  // ------------------------------------------------------------------------
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x030712);

  // Overhead cool-white studio softbox
  const softboxTop = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  softboxTop.position.set(0, 8, 2);
  softboxTop.rotation.x = Math.PI / 2;
  envScene.add(softboxTop);

  // Left electric cyan rim strip
  const stripCyan = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 12),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide })
  );
  stripCyan.position.set(-9, 2, 3);
  stripCyan.rotation.y = Math.PI / 2;
  envScene.add(stripCyan);

  // Right warm motorsport gold rim strip
  const stripGold = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 12),
    new THREE.MeshBasicMaterial({ color: 0xffc830, side: THREE.DoubleSide })
  );
  stripGold.position.set(9, -1, 3);
  stripGold.rotation.y = -Math.PI / 2;
  envScene.add(stripGold);

  // Front subtle fill card
  const fillCard = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: 0x1e3048, side: THREE.DoubleSide })
  );
  fillCard.position.set(0, -6, 8);
  fillCard.lookAt(0, 0, 0);
  envScene.add(fillCard);

  const envRT = pmremGenerator.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  pmremGenerator.dispose();

  // --- DIRECT STUDIO LIGHTS ---
  const ambientLight = new THREE.AmbientLight(0x0c1628, 0.9);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 6, 7);
  scene.add(keyLight);

  const rimCyanLight = new THREE.PointLight(0x00f0ff, 2.5, 12);
  rimCyanLight.position.set(-3.5, 2.5, 3);
  scene.add(rimCyanLight);

  const rimGoldLight = new THREE.PointLight(0xffb800, 2.5, 12);
  rimGoldLight.position.set(3.5, -2.5, 3);
  scene.add(rimGoldLight);

  // Mouse-tracked studio glint light
  const mouseGlintLight = new THREE.PointLight(0xffffff, 1.8, 7);
  mouseGlintLight.position.set(0, 0, 3.2);
  scene.add(mouseGlintLight);

  // Internal silicon core illumination (flares on mouse reveal)
  const coreRevealLight = new THREE.PointLight(0x00f0ff, 0.5, 5);
  coreRevealLight.position.set(0, 0, 0.6);

  // ------------------------------------------------------------------------
  // HELPER: ROUNDED RECTANGLE SHAPE FOR HIGH-RES EXTRUSION
  // ------------------------------------------------------------------------
  function createRoundedRectShape(w, h, r) {
    const shape = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
  }

  // ------------------------------------------------------------------------
  // 1A. SOFT STUDIO BACKLIGHT & DARK PERSPECTIVE FLOOR GRID (At Rest Depth)
  // ------------------------------------------------------------------------
  function createStudioBacklightTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');

    // Deep navy-cyan studio softbox halo behind the chip
    const grad = ctx.createRadialGradient(512, 512, 40, 512, 512, 500);
    grad.addColorStop(0.0, 'rgba(0, 175, 240, 0.34)');
    grad.addColorStop(0.32, 'rgba(14, 55, 115, 0.24)');
    grad.addColorStop(0.68, 'rgba(6, 22, 48, 0.12)');
    grad.addColorStop(1.0, 'rgba(2, 7, 18, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle warm motorsport gold rim accent glow on lower-right
    const goldGrad = ctx.createRadialGradient(640, 580, 10, 640, 580, 280);
    goldGrad.addColorStop(0.0, 'rgba(255, 185, 45, 0.14)');
    goldGrad.addColorStop(1.0, 'rgba(255, 185, 45, 0.0)');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    return new THREE.CanvasTexture(c);
  }

  const studioBacklightMat = new THREE.MeshBasicMaterial({
    map: createStudioBacklightTexture(),
    transparent: true,
    opacity: 0.90,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const studioBacklight = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 7.8), studioBacklightMat);
  studioBacklight.position.set(0, 0.1, -2.0);
  scene.add(studioBacklight);

  // Dark Architectural Perspective Floor Grid beneath the floating chip
  function createFloorGridTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1024, 1024);

    const step = 64;
    for (let i = 0; i <= 1024; i += step) {
      const isMajor = (i % 256 === 0);
      ctx.strokeStyle = isMajor ? 'rgba(255, 195, 50, 0.16)' : 'rgba(0, 215, 255, 0.20)';
      ctx.lineWidth = isMajor ? 2.5 : 1.2;

      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 1024);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i); ctx.lineTo(1024, i);
      ctx.stroke();
    }

    // Radial vignette mask so grid fades seamlessly into dark studio horizon
    ctx.globalCompositeOperation = 'destination-in';
    const mask = ctx.createRadialGradient(512, 512, 80, 512, 512, 512);
    mask.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    mask.addColorStop(0.55, 'rgba(255, 255, 255, 0.55)');
    mask.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, 1024, 1024);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const studioGridMat = new THREE.MeshBasicMaterial({
    map: createFloorGridTexture(),
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const studioGrid = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), studioGridMat);
  studioGrid.rotation.x = -Math.PI / 2 + 0.16;
  studioGrid.position.set(0, -1.65, -1.2);
  scene.add(studioGrid);

  // Soft radial floor reflection pool right beneath the chip
  const floorPoolMat = new THREE.MeshBasicMaterial({
    map: createStudioBacklightTexture(),
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const floorPool = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5), floorPoolMat);
  floorPool.rotation.x = -Math.PI / 2 + 0.16;
  floorPool.position.set(0, -1.62, 0.0);
  scene.add(floorPool);

  // ------------------------------------------------------------------------
  // 1B. DEEP-DEPTH 3D BINARY DATA STREAMS (Subtle ECU Firmware Backdrop)
  // ------------------------------------------------------------------------
  function createBinaryStreamTexture(seedOffset) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1024, 1024);

    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';

    const cols = 32;
    const rows = 36;
    const colW = 1024 / cols;
    const rowH = 1024 / rows;

    for (let col = 0; col < cols; col++) {
      // Leave slight breathing room or varied column density
      const colActive = ((col + seedOffset) % 3 !== 0);
      const isGoldCol = ((col + seedOffset) % 7 === 0);

      for (let row = 0; row < rows; row++) {
        if (!colActive && (row % 2 === 0)) continue;
        const bit = ((col * 17 + row * 31 + seedOffset * 13) % 2 === 0) ? '1' : '0';
        const fade = 0.20 + 0.80 * Math.abs(Math.sin((row + col * 0.7 + seedOffset) * 0.45));

        if (isGoldCol) {
          ctx.fillStyle = `rgba(255, 195, 45, ${(fade * 0.55).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(0, 235, 255, ${(fade * 0.65).toFixed(2)})`;
        }
        ctx.fillText(bit, col * colW + colW * 0.5, row * rowH + rowH * 0.7);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const bgBinaryGroup = new THREE.Group();
  scene.add(bgBinaryGroup);

  function createBinaryLayer(zPos, planeW, planeH, speed, seed, baseOpacity) {
    const tex = createBinaryStreamTexture(seed);
    const uniforms = {
      uMap: { value: tex },
      uTime: { value: 0.0 },
      uSpeed: { value: speed },
      uReveal: { value: 0.0 },
      uBaseOpacity: { value: baseOpacity }
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uSpeed;
        uniform float uReveal;
        uniform float uBaseOpacity;
        varying vec2 vUv;

        void main() {
          vec2 scrollUv = vec2(vUv.x * 1.4, fract(vUv.y + uTime * uSpeed));
          vec4 tex = texture2D(uMap, scrollUv);

          // Radial edge fade + gentle center attenuation behind chip for crisp contrast
          float dist = length(vUv - vec2(0.5));
          float outerFade = smoothstep(0.55, 0.22, dist);
          float centerSoften = 0.55 + 0.45 * smoothstep(0.05, 0.28, dist);

          // Hidden at start (uReveal = 0); smoothly revealed only when hologram appears
          float revealMask = smoothstep(0.12, 0.85, uReveal);
          float alpha = tex.a * uBaseOpacity * outerFade * centerSoften * revealMask * 1.35;
          gl_FragColor = vec4(tex.rgb, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH), mat);
    mesh.position.z = zPos;
    bgBinaryGroup.add(mesh);
    return uniforms;
  }

  const binaryLayer1 = createBinaryLayer(-3.6, 15.0, 9.0, 0.032, 3, 0.24);
  const binaryLayer2 = createBinaryLayer(-6.0, 20.0, 12.0, -0.020, 11, 0.16);

  // MASTER CHIP GROUP (Compact, jewel-like scale)
  const chipMaster = new THREE.Group();
  scene.add(chipMaster);
  chipMaster.add(coreRevealLight);

  const isMobile = window.innerWidth < 768;
  const baseChipY = isMobile ? 0.30 : 0.0;
  chipMaster.position.set(0, baseChipY, 0);

  // Angled 3/4 isometric 3D perspective (never facing flat at camera)
  const baseTiltX = -0.78;
  const baseTiltY = 0.42;
  const baseTiltZ = -0.22;

  // ------------------------------------------------------------------------
  // 2. HIGH-RES SILICON EPOXY PACKAGE BODY (Smooth Chamfers & Micro-Grain)
  // ------------------------------------------------------------------------
  function createEpoxyGrainTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0e131c';
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine matte molded IC grain
    const imgData = ctx.getImageData(0, 0, 1024, 1024);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = (Math.random() - 0.5) * 14;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
    ctx.putImageData(imgData, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const bodySize = 2.05; // Compact chip size
  const bodyShape = createRoundedRectShape(bodySize, bodySize, 0.14);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.045,
    bevelSegments: 10,
    curveSegments: 32
  });
  bodyGeo.center();

  const epoxyTex = createEpoxyGrainTexture();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: epoxyTex,
    color: 0x101622,
    metalness: 0.18,
    roughness: 0.45,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    envMapIntensity: 1.2
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  chipMaster.add(bodyMesh);

  // Subtle recessed Pin-1 Orientation Dimple (bottom-left corner)
  const dimpleGeo = new THREE.CylinderGeometry(0.06, 0.045, 0.02, 32);
  dimpleGeo.rotateX(Math.PI / 2);
  const dimpleMat = new THREE.MeshStandardMaterial({
    color: 0x060a10,
    metalness: 0.4,
    roughness: 0.6
  });
  const dimpleMesh = new THREE.Mesh(dimpleGeo, dimpleMat);
  dimpleMesh.position.set(-bodySize * 0.38, -bodySize * 0.38, 0.11);
  chipMaster.add(dimpleMesh);

  // ------------------------------------------------------------------------
  // 3. 64 AUTHENTIC S-CURVED GULL-WING 24K GOLD IC LEAD PINS
  // ------------------------------------------------------------------------
  // Build true S-curved gull-wing side profile
  const pinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.0, 0.02),
    new THREE.Vector3(0.10, 0.0, 0.02),
    new THREE.Vector3(0.18, 0.0, -0.05),
    new THREE.Vector3(0.24, 0.0, -0.10),
    new THREE.Vector3(0.34, 0.0, -0.10)
  ]);

  const pinGeo = new THREE.TubeGeometry(pinCurve, 24, 0.020, 12, false);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0xffd24a,
    metalness: 1.0,
    roughness: 0.14,
    envMapIntensity: 1.8
  });

  const pinsPerSide = 16;
  const pinSpan = bodySize * 0.80;
  const pinStep = pinSpan / (pinsPerSide - 1);
  const edgeOffset = bodySize / 2 + 0.02;

  const pinGroup = new THREE.Group();
  chipMaster.add(pinGroup);

  for (let i = 0; i < pinsPerSide; i++) {
    const offset = -pinSpan / 2 + i * pinStep;

    // Right side
    const pR = new THREE.Mesh(pinGeo, pinMat);
    pR.position.set(edgeOffset, offset, 0);
    pinGroup.add(pR);

    // Left side
    const pL = new THREE.Mesh(pinGeo, pinMat);
    pL.rotation.z = Math.PI;
    pL.position.set(-edgeOffset, offset, 0);
    pinGroup.add(pL);

    // Top side
    const pT = new THREE.Mesh(pinGeo, pinMat);
    pT.rotation.z = Math.PI / 2;
    pT.position.set(offset, edgeOffset, 0);
    pinGroup.add(pT);

    // Bottom side
    const pB = new THREE.Mesh(pinGeo, pinMat);
    pB.rotation.z = -Math.PI / 2;
    pB.position.set(offset, -edgeOffset, 0);
    pinGroup.add(pB);
  }

  // ------------------------------------------------------------------------
  // 3B. SLIM CARBON CARRIER PAD, 64 GOLD SOLDER PADS, SMDs & CAD EDGE PULSE
  // ------------------------------------------------------------------------
  function createCarrierPcbTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#070b12';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle carbon micro-weave
    ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
    for (let y = 0; y < 1024; y += 8) {
      for (let x = (y % 16 === 0 ? 0 : 4); x < 1024; x += 8) {
        ctx.fillRect(x, y, 4, 4);
      }
    }

    // Subtle gold/cyan micro-traces fanning out from pin footprint
    ctx.lineWidth = 2;
    const padCenter = 512;
    for (let i = 0; i < 16; i++) {
      const t = -255 + i * 34;
      ctx.strokeStyle = (i % 4 === 0) ? 'rgba(255, 195, 45, 0.32)' : 'rgba(0, 225, 255, 0.25)';
      // Right fan-out
      ctx.beginPath();
      ctx.moveTo(padCenter + 245, padCenter + t);
      ctx.lineTo(padCenter + 315, padCenter + t * 1.15);
      ctx.stroke();
      // Left fan-out
      ctx.beginPath();
      ctx.moveTo(padCenter - 245, padCenter + t);
      ctx.lineTo(padCenter - 315, padCenter + t * 1.15);
      ctx.stroke();
      // Top fan-out
      ctx.beginPath();
      ctx.moveTo(padCenter + t, padCenter + 245);
      ctx.lineTo(padCenter + t * 1.15, padCenter + 315);
      ctx.stroke();
      // Bottom fan-out
      ctx.beginPath();
      ctx.moveTo(padCenter + t, padCenter - 245);
      ctx.lineTo(padCenter + t * 1.15, padCenter - 315);
      ctx.stroke();
    }

    // Thin gold perimeter border line
    ctx.strokeStyle = 'rgba(255, 195, 45, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 976, 976);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const carrierSize = 3.16;
  const carrierShape = createRoundedRectShape(carrierSize, carrierSize, 0.18);
  const carrierGeo = new THREE.ExtrudeGeometry(carrierShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 8,
    curveSegments: 32
  });
  carrierGeo.center();

  const carrierMat = new THREE.MeshPhysicalMaterial({
    map: createCarrierPcbTexture(),
    color: 0x101620,
    metalness: 0.35,
    roughness: 0.38,
    clearcoat: 0.45,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.2
  });
  const carrierMesh = new THREE.Mesh(carrierGeo, carrierMat);
  carrierMesh.position.z = -0.155;
  chipMaster.add(carrierMesh);

  // 64 Gold Solder Pads directly under the gull-wing pin feet
  const solderPadGeo = new THREE.BoxGeometry(0.14, 0.044, 0.010);
  const solderPadMat = new THREE.MeshStandardMaterial({
    color: 0xffd24a,
    metalness: 0.98,
    roughness: 0.16,
    envMapIntensity: 1.6
  });
  const footDist = edgeOffset + 0.29;
  for (let i = 0; i < pinsPerSide; i++) {
    const offset = -pinSpan / 2 + i * pinStep;
    const padR = new THREE.Mesh(solderPadGeo, solderPadMat);
    padR.position.set(footDist, offset, -0.112);
    const padL = new THREE.Mesh(solderPadGeo, solderPadMat);
    padL.position.set(-footDist, offset, -0.112);
    const padT = new THREE.Mesh(solderPadGeo, solderPadMat);
    padT.rotation.z = Math.PI / 2;
    padT.position.set(offset, footDist, -0.112);
    const padB = new THREE.Mesh(solderPadGeo, solderPadMat);
    padB.rotation.z = Math.PI / 2;
    padB.position.set(offset, -footDist, -0.112);
    pinGroup.add(padR, padL, padT, padB);
  }

  // 8 Micro SMD Decoupling Capacitors & 4 Corner Titanium Hex Standoffs
  const smdBodyGeo = new THREE.BoxGeometry(0.09, 0.05, 0.04);
  const smdBodyMat = new THREE.MeshStandardMaterial({ color: 0x8b6b3e, metalness: 0.2, roughness: 0.4 });
  const smdCapGeo = new THREE.BoxGeometry(0.022, 0.052, 0.042);
  const smdCapMat = new THREE.MeshStandardMaterial({ color: 0xd9e2ec, metalness: 0.95, roughness: 0.15 });

  function addSmdCapacitor(x, y, rotZ) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(smdBodyGeo, smdBodyMat);
    const c1 = new THREE.Mesh(smdCapGeo, smdCapMat);
    c1.position.x = -0.042;
    const c2 = new THREE.Mesh(smdCapGeo, smdCapMat);
    c2.position.x = 0.042;
    g.add(b, c1, c2);
    g.position.set(x, y, -0.095);
    g.rotation.z = rotZ;
    chipMaster.add(g);
  }

  [
    [-1.18, 1.18, 0], [-1.32, 1.04, Math.PI / 2],
    [1.18, 1.18, 0], [1.32, 1.04, Math.PI / 2],
    [-1.18, -1.18, 0], [-1.32, -1.04, Math.PI / 2],
    [1.18, -1.18, 0], [1.32, -1.04, Math.PI / 2]
  ].forEach(([x, y, rz]) => addSmdCapacitor(x, y, rz));

  const standoffGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.05, 6);
  standoffGeo.rotateX(Math.PI / 2);
  const standoffMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.96,
    roughness: 0.18,
    envMapIntensity: 1.6
  });
  [[-1.36, 1.36], [1.36, 1.36], [-1.36, -1.36], [1.36, -1.36]].forEach(([x, y]) => {
    const bolt = new THREE.Mesh(standoffGeo, standoffMat);
    bolt.position.set(x, y, -0.092);
    chipMaster.add(bolt);
  });

  // Subtle CAD Wireframe Edge Pulse (flashes briefly during hologram activation)
  const cadEdgesGeo = new THREE.EdgesGeometry(bodyGeo, 24);
  const cadEdgesMat = new THREE.LineBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const cadEdgesMesh = new THREE.LineSegments(cadEdgesGeo, cadEdgesMat);
  cadEdgesMesh.scale.set(1.004, 1.004, 1.004);
  chipMaster.add(cadEdgesMesh);

  // 3C. POWERED-ON STANDBY HIGHLIGHT (Hairline Seam LED, Underglow & PWR Dot)
  // Soft cyan/gold underglow illuminating the carrier pad & 64 gold pins at rest
  const standbyUnderglow = new THREE.PointLight(0x00e5ff, 1.35, 3.8);
  standbyUnderglow.position.set(0, 0, -0.02);
  chipMaster.add(standbyUnderglow);

  // Razor-thin breathing cyan hairline seam around the titanium IHS lid
  const seamLinePts = createRoundedRectShape(1.60, 1.60, 0.085).getPoints(64);
  const seamLineGeo = new THREE.BufferGeometry().setFromPoints(
    seamLinePts.map(p => new THREE.Vector3(p.x, p.y, 0.132))
  );
  const standbySeamMat = new THREE.LineBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const standbySeamLine = new THREE.LineLoop(seamLineGeo, standbySeamMat);
  chipMaster.add(standbySeamLine);

  // Tiny pulsing corner PWR micro-LED on the carrier board
  const pwrLedGeo = new THREE.SphereGeometry(0.032, 16, 16);
  const pwrLedMat = new THREE.MeshStandardMaterial({
    color: 0x00ffaa,
    emissive: 0x00ffaa,
    emissiveIntensity: 2.2,
    roughness: 0.2
  });
  const pwrLed = new THREE.Mesh(pwrLedGeo, pwrLedMat);
  pwrLed.position.set(-1.12, -1.32, -0.095);
  chipMaster.add(pwrLed);

  // 3D. THIN OVERCHARGING ENERGY BORDER (Off at rest, static fast speed when logo appears)
  const overchargeOuter = createRoundedRectShape(3.21, 3.21, 0.195);
  overchargeOuter.holes.push(createRoundedRectShape(3.165, 3.165, 0.178));
  const overchargeGeo = new THREE.ExtrudeGeometry(overchargeOuter, {
    depth: 0.02,
    bevelEnabled: false,
    curveSegments: 32
  });
  overchargeGeo.center();

  const overchargeUniforms = {
    uTime: { value: 0.0 },
    uPhase: { value: 0.0 },
    uReveal: { value: 0.0 },
    uCyan: { value: new THREE.Color(0x00f0ff) },
    uGold: { value: new THREE.Color(0xffd000) }
  };

  const overchargeMat = new THREE.ShaderMaterial({
    uniforms: overchargeUniforms,
    vertexShader: `
      varying vec2 vLocalPos;
      void main() {
        vLocalPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uPhase;
      uniform float uReveal;
      uniform vec3 uCyan;
      uniform vec3 uGold;
      varying vec2 vLocalPos;

      void main() {
        // Off at rest; activates only when hologram logo appears
        float activeMask = smoothstep(0.10, 0.70, uReveal);
        if (activeMask <= 0.001) discard;

        // Angle around perimeter (-PI to PI -> 0.0 to 1.0)
        float angle = atan(vLocalPos.y, vLocalPos.x) / 6.2831853 + 0.5;

        // Dual opposing energy arcs using integrated phase (smooth deceleration on mouse leave)
        float arc1 = fract(angle - uPhase);
        float arc2 = fract(angle - uPhase + 0.5);

        // Sharp bright leading head with smooth extended plasma tail
        float charge1 = pow(arc1, 3.5);
        float charge2 = pow(arc2, 3.5);

        // High-frequency electrical jitter
        float flicker = 0.88 + 0.12 * sin(uTime * 34.0 + angle * 40.0);

        // Blend main brand colors (Electric Cyan + Speed Gold)
        vec3 baseCol = mix(uCyan, uGold, 0.5 + 0.5 * sin(angle * 6.2831853 + uTime * 3.0));
        vec3 col = baseCol * 0.45
                 + uCyan * charge1 * 2.1
                 + uGold * charge2 * 2.1
                 + vec3(1.0) * pow(max(charge1, charge2), 3.0) * 0.85;

        float alpha = clamp((0.40 + max(charge1, charge2) * 0.75) * flicker * activeMask, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const overchargeBorder = new THREE.Mesh(overchargeGeo, overchargeMat);
  overchargeBorder.position.z = -0.115;
  chipMaster.add(overchargeBorder);

  // ------------------------------------------------------------------------
  // 4. RECESSED SILICON DIE & EMBOSSED 3D ADI LOGO (Inside Chip Cavity)
  // ------------------------------------------------------------------------
  const cavitySize = 1.62;
  const cavityShape = createRoundedRectShape(cavitySize, cavitySize, 0.09);

  // Gold Cavity Frame Bezel
  const bezelGeo = new THREE.ExtrudeGeometry(cavityShape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 6,
    curveSegments: 24
  });
  bezelGeo.center();
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.96,
    roughness: 0.16,
    envMapIntensity: 1.5
  });
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.position.z = 0.105;
  chipMaster.add(bezelMesh);

  // Iridescent Dark Silicon Die Floor
  function createDieFloorTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');

    const grad = ctx.createRadialGradient(512, 512, 40, 512, 512, 650);
    grad.addColorStop(0, '#09223a');
    grad.addColorStop(0.55, '#04101e');
    grad.addColorStop(1, '#02060e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine wafer lithography micro-lines
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.18)';
    ctx.lineWidth = 1.5;
    for (let i = 64; i < 1024; i += 48) {
      ctx.beginPath();
      ctx.moveTo(i, 40); ctx.lineTo(i, 984);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(40, i); ctx.lineTo(984, i);
      ctx.stroke();
    }

    // Gold bond pads around die perimeter
    ctx.fillStyle = 'rgba(255, 200, 50, 0.75)';
    for (let i = 100; i <= 924; i += 68) {
      ctx.fillRect(i - 8, 28, 16, 26);
      ctx.fillRect(i - 8, 970, 16, 26);
      ctx.fillRect(28, i - 8, 26, 16);
      ctx.fillRect(970, i - 8, 26, 16);
    }

    return new THREE.CanvasTexture(c);
  }

  const dieGeo = new THREE.PlaneGeometry(cavitySize * 0.94, cavitySize * 0.94);
  const dieMat = new THREE.MeshPhysicalMaterial({
    map: createDieFloorTexture(),
    metalness: 0.88,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: 0x001a2e,
    emissiveIntensity: 0.4
  });
  const dieMesh = new THREE.Mesh(dieGeo, dieMat);
  dieMesh.position.z = 0.125;
  chipMaster.add(dieMesh);

  // OFFICIAL 3D ADI LOGO (Normal-mapped Metallic Relief inside the Die)
  const textureLoader = new THREE.TextureLoader();
  const logoTex = textureLoader.load('assets/logo.png');
  logoTex.generateMipmaps = true;
  logoTex.minFilter = THREE.LinearMipmapLinearFilter;
  logoTex.magFilter = THREE.LinearFilter;

  const logoNormal = textureLoader.load('assets/logo_normal.png');
  const logoMetal = textureLoader.load('assets/logo_metal.png');

  const logoW = 1.38;
  const logoH = logoW / (1024 / 594); // exact 1.724 aspect ratio
  const logoGeo = new THREE.PlaneGeometry(logoW, logoH, 32, 32);

  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTex,
    normalMap: logoNormal,
    normalScale: new THREE.Vector2(1.4, 1.4),
    metalness: 0.15,
    roughness: 0.25,
    transparent: true,
    opacity: 0.0,
    alphaTest: 0.02,
    emissiveMap: logoTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.15
  });

  // ------------------------------------------------------------------------
  // 4B. VOLUMETRIC HOLOGRAM PROJECTION (Pops Up Above Chip on Mouse Move)
  // ------------------------------------------------------------------------
  const holoGroup = new THREE.Group();
  chipMaster.add(holoGroup);

  // Emitter Lens Ring inside the Die Cavity
  const emitterGeo = new THREE.RingGeometry(0.42, 0.48, 64);
  const emitterMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const emitterRing = new THREE.Mesh(emitterGeo, emitterMat);
  emitterRing.position.z = 0.135;
  holoGroup.add(emitterRing);

  // Volumetric Hologram Projection Cone (Projects perpendicular +Z out of chip)
  const beamHeight = 1.25;
  const beamGeo = new THREE.CylinderGeometry(1.10, 0.45, beamHeight, 64, 1, true);
  beamGeo.rotateX(Math.PI / 2);
  beamGeo.translate(0, 0, beamHeight / 2 + 0.13);

  const beamUniforms = {
    uTime: { value: 0.0 },
    uReveal: { value: 0.0 },
    uColor: { value: new THREE.Color(0x00f0ff) }
  };

  const beamMat = new THREE.ShaderMaterial({
    uniforms: beamUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uReveal;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        // Vertical fade: bright at emitter base (vUv.y = 0), soft fade at top (vUv.y = 1)
        float vertFade = pow(1.0 - vUv.y, 1.45);
        // Subtle animated holographic scanlines
        float scan = 0.78 + 0.22 * sin(vUv.y * 85.0 - uTime * 7.0);
        // Soft radial shimmer around cone
        float shimmer = 0.85 + 0.15 * sin(vUv.x * 18.84 + uTime * 2.0);
        float alpha = vertFade * scan * shimmer * uReveal * 0.36;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const holoBeam = new THREE.Mesh(beamGeo, beamMat);
  holoGroup.add(holoBeam);

  // Floating Hologram Logo Pivot (Rises & tilts toward camera)
  const logoHoloPivot = new THREE.Group();
  logoHoloPivot.position.z = 0.14;
  holoGroup.add(logoHoloPivot);

  // Soft dark radial contrast cushion behind floating logo so it pops cleanly over glow
  function createLogoContrastBackdropTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 125);
    grad.addColorStop(0.0, 'rgba(2, 7, 18, 0.85)');
    grad.addColorStop(0.55, 'rgba(2, 7, 18, 0.55)');
    grad.addColorStop(1.0, 'rgba(2, 7, 18, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  const logoBackdropMat = new THREE.MeshBasicMaterial({
    map: createLogoContrastBackdropTexture(),
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });
  const logoBackdropMesh = new THREE.Mesh(new THREE.PlaneGeometry(logoW * 1.45, logoH * 1.65), logoBackdropMat);
  logoBackdropMesh.position.z = -0.04;
  logoHoloPivot.add(logoBackdropMesh);

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoHoloPivot.add(logoMesh);

  // Subtle additive optical glow clone for the logo
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTex,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.02;
  logoGlowMesh.scale.set(1.02, 1.02, 1.02);
  logoHoloPivot.add(logoGlowMesh);

  // Holographic Scanline Overlay Mesh on Floating Logo
  const holoScanUniforms = {
    uMap: { value: logoTex },
    uTime: { value: 0.0 },
    uReveal: { value: 0.0 }
  };
  const holoScanMat = new THREE.ShaderMaterial({
    uniforms: holoScanUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uTime;
      uniform float uReveal;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.04) discard;
        float lines = 0.65 + 0.35 * sin(vUv.y * 120.0 - uTime * 8.0);
        float sweep = smoothstep(0.08, 0.0, abs(vUv.y - fract(uTime * 0.55)));
        vec3 holoTint = mix(vec3(0.0, 0.94, 1.0), vec3(1.0, 0.85, 0.25), sweep * 0.6);
        float alpha = tex.a * uReveal * (0.28 * lines + sweep * 0.45);
        gl_FragColor = vec4(holoTint, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoScanMesh = new THREE.Mesh(logoGeo, holoScanMat);
  logoScanMesh.position.z = 0.035;
  logoHoloPivot.add(logoScanMesh);

  // Rising Hologram Data Motes inside Projection Cone
  const moteCount = 48;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = [];
  for (let i = 0; i < moteCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 0.65;
    moteSeeds.push({ a, r, speed: 0.25 + Math.random() * 0.45, offset: Math.random() });
    motePos[i * 3 + 0] = Math.cos(a) * r;
    motePos[i * 3 + 1] = Math.sin(a) * r;
    motePos[i * 3 + 2] = 0.2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.032,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const motePoints = new THREE.Points(moteGeo, moteMat);
  holoGroup.add(motePoints);

  // ------------------------------------------------------------------------
  // 5. PRECISION BRUSHED-TITANIUM IHS CAP (Dissolves/Lifts on Mouse Move)
  // ------------------------------------------------------------------------
  function createBrushedTitaniumLidTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');

    // Brushed metallic titanium gradient
    const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
    grad.addColorStop(0, '#2a3342');
    grad.addColorStop(0.5, '#3d495c');
    grad.addColorStop(1, '#1f2633');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine horizontal brushed metal grain
    for (let y = 0; y < 1024; y += 2) {
      ctx.fillStyle = (y % 4 === 0) ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y, 1024, 1);
    }

    // Precision laser-etched microcontroller markings
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(210, 225, 245, 0.80)';
    ctx.font = 'bold 46px "JetBrains Mono", monospace';
    ctx.fillText('INFINEON', 512, 340);

    ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
    ctx.font = 'bold 54px "JetBrains Mono", monospace';
    ctx.fillText('TRICORE TC297', 512, 420);

    ctx.fillStyle = 'rgba(255, 200, 50, 0.75)';
    ctx.font = 'bold 30px "JetBrains Mono", monospace';
    ctx.fillText('BOSCH MG1CS024 // ECU', 512, 560);

    ctx.fillStyle = 'rgba(180, 195, 215, 0.50)';
    ctx.font = '26px "JetBrains Mono", monospace';
    ctx.fillText('300MHz // CAN-FD // UDS', 512, 620);

    return new THREE.CanvasTexture(c);
  }

  const lidSize = 1.56;
  const lidShape = createRoundedRectShape(lidSize, lidSize, 0.08);
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 8,
    curveSegments: 24
  });
  lidGeo.center();

  function createBrushedNormalTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgb(128, 128, 255)';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      const ny = 116 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgb(128, ${ny}, 255)`;
      ctx.fillRect(0, y, 512, 1);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const lidMat = new THREE.MeshPhysicalMaterial({
    map: createBrushedTitaniumLidTexture(),
    normalMap: createBrushedNormalTexture(),
    normalScale: new THREE.Vector2(0.45, 0.45),
    color: 0xffffff,
    metalness: 0.92,
    roughness: 0.24,
    clearcoat: 0.4,
    clearcoatRoughness: 0.2,
    transparent: true,
    opacity: 1.0,
    envMapIntensity: 1.5
  });
  const lidMesh = new THREE.Mesh(lidGeo, lidMat);
  lidMesh.position.z = 0.145;
  chipMaster.add(lidMesh);

  // ------------------------------------------------------------------------
  // 6. MOUSE INTERACTION & SMOOTH ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetTiltX = baseTiltX;
  let targetTiltY = baseTiltY;
  let currentTiltX = baseTiltX;
  let currentTiltY = baseTiltY;

  let targetGlintX = 0;
  let targetGlintY = 0;

  let targetReveal = 0.0;
  let currentReveal = 0.0;
  let currentScroll = 0.0;
  let lastMouseTime = performance.now();
  let overchargePhase = 0.0;
  let currentBorderSpeed = 0.0;
  const hudHoloEl = document.getElementById('hud-holo-status');
  const heroContentEl = document.querySelector('.hero-content');
  let hudActiveState = false;

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;

    // Smooth 3D inspection tilt around the angled 3/4 pose
    targetTiltY = baseTiltY + normX * 0.28;
    targetTiltX = baseTiltX - normY * 0.22;

    // Smoothly tracked target for studio glint light
    targetGlintX = normX * 3.5;
    targetGlintY = normY * 2.5;

    // Moving the mouse triggers the optical reveal of the ADI logo inside the chip
    const dist = Math.sqrt(normX * normX + normY * normY);
    targetReveal = Math.min(1.0, Math.max(0.25, 1.25 - dist * 0.70));
    lastMouseTime = performance.now();
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', () => {
    targetReveal = 0.0;
  }, { passive: true });

  function onWindowResize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    const mobile = window.innerWidth < 768;
    chipMaster.position.y = mobile ? 0.30 : 0.0;
  }
  window.addEventListener('resize', onWindowResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    // Frame-rate independent delta time (clamped to prevent tab-switch jumps)
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    const now = performance.now();

    // Gently settle back to closed state if mouse is idle > 3.5s
    if (now - lastMouseTime > 3500) {
      targetReveal = 0.0;
      targetTiltX = baseTiltX + Math.sin(elapsed * 0.65) * 0.035;
      targetTiltY = baseTiltY + Math.cos(elapsed * 0.50) * 0.045;
      targetGlintX = Math.sin(elapsed * 0.45) * 1.2;
      targetGlintY = Math.cos(elapsed * 0.35) * 0.8;
    }

    // Exponential frame-rate independent damping (buttery smooth on 60Hz/120Hz/144Hz)
    const tiltFactor = 1 - Math.exp(-4.5 * dt);
    const glintFactor = 1 - Math.exp(-5.0 * dt);
    const revealSpeed = (targetReveal > currentReveal) ? 4.2 : 2.4;
    const revealFactor = 1 - Math.exp(-revealSpeed * dt);

    currentTiltX += (targetTiltX - currentTiltX) * tiltFactor;
    currentTiltY += (targetTiltY - currentTiltY) * tiltFactor;
    currentReveal += (targetReveal - currentReveal) * revealFactor;

    mouseGlintLight.position.x += (targetGlintX - mouseGlintLight.position.x) * glintFactor;
    mouseGlintLight.position.y += (targetGlintY - mouseGlintLight.position.y) * glintFactor;

    // Smooth Hermite S-Curve for organic acceleration & deceleration
    const smoothReveal = currentReveal * currentReveal * (3 - 2 * currentReveal);
    // Staggered sub-curves: lid clears slightly ahead of hologram pop-up
    const lidEase = Math.min(1.0, smoothReveal * 1.18);
    const holoEase = Math.max(0.0, Math.min(1.0, (smoothReveal - 0.06) / 0.94));
    const holoCubic = 1 - Math.pow(1 - holoEase, 2.2);

    // Apply subtle floating hover + 3D angled perspective tilt
    chipMaster.rotation.x = currentTiltX;
    chipMaster.rotation.y = currentTiltY;
    chipMaster.rotation.z = baseTiltZ + Math.sin(elapsed * 0.55) * 0.025;
    chipMaster.position.y = (isMobile ? 0.30 : 0.0) + Math.sin(elapsed * 1.15) * 0.03;

    // 1. Brushed Titanium Lid smoothly turns into translucent optical glass & lifts slightly
    lidMat.opacity = Math.max(0.05, 1.0 - lidEase * 0.95);
    lidMesh.position.z = 0.145 + lidEase * 0.18;
    lidMesh.visible = lidMat.opacity > 0.06;

    // Brief cyan CAD wireframe pulse right as the lid transitions open
    cadEdgesMat.opacity = Math.sin(holoEase * Math.PI) * 0.42;

    // Powered-on standby breathing highlight (hairline seam, underglow & PWR LED)
    const standbyBreath = 0.72 + 0.28 * Math.sin(elapsed * 2.2);
    standbySeamMat.opacity = (1.0 - lidEase * 0.7) * 0.62 * standbyBreath;
    standbyUnderglow.intensity = 1.25 * standbyBreath + holoEase * 1.6;
    pwrLedMat.emissiveIntensity = 1.6 + 1.4 * (0.5 + 0.5 * Math.sin(elapsed * 3.2));

    // Overcharging cyan/gold border shader update (spins up fast, decelerates smoothly when mouse leaves/idle)
    const targetBorderSpeed = (targetReveal > 0.1) ? 2.8 : 0.0;
    const borderSpeedRate = (targetBorderSpeed > currentBorderSpeed) ? 5.5 : 1.6;
    currentBorderSpeed += (targetBorderSpeed - currentBorderSpeed) * (1 - Math.exp(-borderSpeedRate * dt));
    overchargePhase = (overchargePhase + dt * currentBorderSpeed) % 1000.0;
    overchargeUniforms.uTime.value = elapsed;
    overchargeUniforms.uPhase.value = overchargePhase;
    overchargeUniforms.uReveal.value = holoEase;

    // 2. Hologram Projection Beam, Emitter Ring & Floating 3D ADI Logo Pop-Up
    beamUniforms.uTime.value = elapsed;
    beamUniforms.uReveal.value = holoEase;
    holoScanUniforms.uTime.value = elapsed;
    holoScanUniforms.uReveal.value = holoEase;

    emitterMat.opacity = holoEase * 0.85 * (0.88 + 0.12 * Math.sin(elapsed * 3.5));
    emitterRing.rotation.z = elapsed * 0.4;

    // Logo pops UP smoothly out of the angled chip along +Z like a volumetric hologram
    logoHoloPivot.position.z = 0.14 + holoCubic * 1.15 + Math.sin(elapsed * 1.6) * 0.028 * holoEase;
    // Counter-tilt gently toward viewer so the floating hologram is crisp & legible
    logoHoloPivot.rotation.x = holoCubic * 0.48;
    logoHoloPivot.rotation.y = -holoCubic * 0.18;
    const holoScale = 0.65 + holoCubic * 0.52;
    logoHoloPivot.scale.set(holoScale, holoScale, holoScale);

    logoBackdropMat.opacity = holoEase * 0.90;
    logoMat.opacity = Math.min(1.0, holoEase * 1.15);
    logoMat.emissiveIntensity = 0.85 + holoEase * 0.65;
    logoGlowMat.opacity = holoEase * 0.22;

    // Rising hologram data motes inside cone
    moteMat.opacity = holoEase * 0.75;
    const mArr = moteGeo.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      const s = moteSeeds[i];
      const prog = (elapsed * s.speed + s.offset) % 1.0;
      const coneRadius = 0.38 + prog * 0.65;
      mArr[i * 3 + 0] = Math.cos(s.a + elapsed * 0.35) * coneRadius * (s.r / 0.65);
      mArr[i * 3 + 1] = Math.sin(s.a + elapsed * 0.35) * coneRadius * (s.r / 0.65);
      mArr[i * 3 + 2] = 0.15 + prog * 1.25;
    }
    moteGeo.attributes.position.needsUpdate = true;

    // 3. Internal Silicon Core Light & Studio Floor Pool flare cleanly
    coreRevealLight.intensity = 0.4 + holoEase * 5.0;
    studioBacklightMat.opacity = 0.85 + holoEase * 0.25;
    floorPoolMat.opacity = 0.36 + holoEase * 0.40;

    // 3B. Deep-Depth Binary Streams (Stationary XY, revealed only with hologram)
    binaryLayer1.uTime.value = elapsed;
    binaryLayer1.uReveal.value = holoEase;
    binaryLayer2.uTime.value = elapsed;
    binaryLayer2.uReveal.value = holoEase;

    // 3C. Sync HUD Holo Status & fade overlapping hero headline during reveal
    const isNowActive = holoEase > 0.35;
    if (isNowActive !== hudActiveState) {
      hudActiveState = isNowActive;
      if (hudHoloEl) {
        hudHoloEl.textContent = isNowActive ? 'ACTIVE // LOCKED' : 'STANDBY';
        hudHoloEl.classList.toggle('active', isNowActive);
      }
      if (heroContentEl) {
        heroContentEl.classList.toggle('holo-reveal-active', isNowActive);
      }
    }

    // 4. Damped smooth scroll fade out
    const targetScroll = window.scrollY || window.pageYOffset || 0;
    currentScroll += (targetScroll - currentScroll) * (1 - Math.exp(-8.0 * dt));
    if (currentScroll > 260) {
      const fadeProgress = Math.min(1.0, (currentScroll - 260) / 340);
      canvas.style.opacity = (1 - fadeProgress * 0.90).toFixed(3);
    } else {
      canvas.style.opacity = '1';
    }

    renderer.render(scene, camera);
  }

  animate();
}

// --------------------------------------------------------------------------
// HIGH-TECH WORD FORMING & CIPHER DECRYPTION ENGINE
// Actively forms "ADI PERFORMANCE" letter-by-letter on page entry
// --------------------------------------------------------------------------
const TELEMETRY_GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];*+=_~^$#@';

function formWordEffect(element, duration = 1800, delay = 100) {
  // Run exclusively once on initial page entry/refresh
  if (element._formingWord || element._hasRunOnce) return;
  element._formingWord = true;
  element._hasRunOnce = true;
  element.style.whiteSpace = 'nowrap';

  const targetText = element.getAttribute('data-value') || element.textContent.trim() || 'ADI PERFORMANCE';
  const len = targetText.length;
  
  // Set initial encrypted telemetry state immediately (so the full word does not show at first)
  let initialCipher = '';
  for (let i = 0; i < len; i++) {
    initialCipher += targetText[i] === ' ' ? ' ' : TELEMETRY_GLYPHS[Math.floor(Math.random() * TELEMETRY_GLYPHS.length)];
  }
  element.textContent = initialCipher;

  setTimeout(() => {
    const startTime = performance.now();

    function updateForming(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Non-linear pacing: start fast on 'ADI', then deliberate mechanical lock-in on 'PERFORMANCE'
      const ease = 1 - Math.pow(1 - progress, 2.5);
      const lockedCount = Math.floor(len * ease);

      let html = '';
      for (let i = 0; i < len; i++) {
        const char = targetText[i];
        const isAdi = i < 3; // 'ADI'
        if (char === ' ') {
          html += '<span class="brand-divider" style="display:inline-block; width:0.45em;">&nbsp;</span>';
        } else if (i < lockedCount) {
          // Locked characters: recent lock-ins have a momentary phosphor flash, then settle clean
          const isFreshLock = (i >= lockedCount - 2);
          const brandColor = isAdi ? '#FFD000' : '#00F0FF';
          if (isFreshLock) {
            const glowColor = isAdi ? 'rgba(255, 208, 0, 0.85)' : 'rgba(0, 240, 255, 0.85)';
            html += `<span style="display:inline-block; text-align:center; min-width:0.65ch; color:#FFFFFF; text-shadow:0 0 16px ${glowColor}, 0 0 28px ${glowColor}; font-weight:900; transform:scale(1.06); transition:transform 0.15s, color 0.2s;">${char}</span>`;
          } else {
            html += `<span style="display:inline-block; text-align:center; min-width:0.65ch; color:${brandColor}; text-shadow:none; font-weight:900;">${char}</span>`;
          }
        } else if (i === lockedCount) {
          // Active Laser Scanner Head: pulsing hyper-bright neon cyan/white leading edge
          const activeGlyph = TELEMETRY_GLYPHS[Math.floor(Math.random() * TELEMETRY_GLYPHS.length)];
          html += `<span style="display:inline-block; text-align:center; min-width:0.65ch; color:#FFFFFF; text-shadow:0 0 16px #00F0FF, 0 0 32px #00F0FF, 0 0 50px #FFFFFF; font-weight:900; transform:scale(1.15);">${activeGlyph}</span>`;
        } else {
          // Live Cyber Cipher Stream: glowing cyan telemetry glyphs with randomized opacity jitter
          const cipherGlyph = TELEMETRY_GLYPHS[Math.floor(Math.random() * TELEMETRY_GLYPHS.length)];
          const alpha = (Math.sin(now * 0.015 + i) * 0.18 + 0.32).toFixed(2);
          html += `<span style="display:inline-block; text-align:center; min-width:0.65ch; color:rgba(0, 240, 255, ${alpha}); font-weight:400; text-shadow:0 0 8px rgba(0, 240, 255, 0.35);">${cipherGlyph}</span>`;
        }
      }

      element.innerHTML = html;

      if (progress < 1) {
        requestAnimationFrame(updateForming);
      } else {
        // Final locked confirmation bloom that smoothly relaxes into pure clean flat text
        element.innerHTML = '<span class="brand-adi" style="color:#FFD000; text-shadow:0 0 25px rgba(255,208,0,0.6); display:inline-block; transition:text-shadow 0.4s ease-out;">ADI</span><span class="brand-divider" style="display:inline-block; width:0.4em;">&nbsp;</span><span class="brand-perf" style="color:#00F0FF; text-shadow:0 0 25px rgba(0,240,255,0.6); display:inline-block; transition:text-shadow 0.4s ease-out;">PERFORMANCE</span>';
        
        setTimeout(() => {
          const adiSpan = element.querySelector('.brand-adi');
          const perfSpan = element.querySelector('.brand-perf');
          if (adiSpan) adiSpan.style.textShadow = 'none';
          if (perfSpan) perfSpan.style.textShadow = 'none';
        }, 320);

        element._formingWord = false;
      }
    }

    requestAnimationFrame(updateForming);
  }, delay);
}

function scrambleText(element, duration = 850) {
  if (element._scrambling || element._formingWord) return;
  element._scrambling = true;

  const originalText = element.getAttribute('data-value') || element.textContent.trim();
  const startTime = performance.now();

  function updateScramble(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const revealedLength = Math.floor(originalText.length * progress);

    let output = '';
    for (let i = 0; i < originalText.length; i++) {
      if (originalText[i] === ' ') {
        output += ' ';
      } else if (i < revealedLength) {
        output += originalText[i];
      } else {
        output += TELEMETRY_GLYPHS[Math.floor(Math.random() * TELEMETRY_GLYPHS.length)];
      }
    }

    element.textContent = output;

    if (progress < 1) {
      requestAnimationFrame(updateScramble);
    } else {
      element.textContent = originalText;
      element._scrambling = false;
    }
  }

  requestAnimationFrame(updateScramble);
}

function initScrambleEffects() {
  // Hero title word-forming runs ONLY once on page load / refresh
  const heroTitle = document.querySelector('.scramble-target');
  if (heroTitle) {
    // Initiate word forming animation once on load
    formWordEffect(heroTitle, 2800, 150);
  }

  // Hover scramble on navigation links & badges
  const hoverLinks = document.querySelectorAll('.scramble-hover');
  hoverLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => scrambleText(link, 500));
  });
}
/* ==========================================================================
   5. NUMBER COUNTERS IN HERO
   ========================================================================== */
function initStatCounters() {
  const statElements = document.querySelectorAll('.stat-num');
  let hasTriggered = false;

  function runCounters() {
    statElements.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count') || 0);
      const isDecimal = target % 1 !== 0;
      const duration = 1600;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = ease * target;

        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
        }
      }
      requestAnimationFrame(update);
    });
  }

  // Trigger when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !hasTriggered) {
        hasTriggered = true;
        runCounters();
      }
    });
  }, { threshold: 0.3 });

  const heroRow = document.querySelector('.hero-telemetry-row');
  if (heroRow) observer.observe(heroRow);
}

/* ==========================================================================
   6. AUTOMOTIVE DIAGNOSTIC CONSOLE (Interactive CAN-bus Terminal)
   ========================================================================== */
function initDiagnosticTerminal() {
  const termBody = document.getElementById('terminal-body');
  const quickBtns = document.querySelectorAll('.qb-btn');
  if (!termBody) return;

  const logTemplates = {
    stage1: `
      <div class="term-line"><span class="prompt">$</span> <span class="cmd">adi-flash --target=ECU --mode=STAGE_1_OEM_PLUS</span></div>
      <div class="term-output">
        <span class="dim">[0.02s]</span> Checksum calculated: <span class="highlight">0x8F44A9B2</span> <span class="ok">[VALID]</span><br>
        <span class="dim">[0.15s]</span> Writing target map: +0.35 bar boost, +3.5° timing<br>
        <span class="dim">[0.42s]</span> Verifying CAN communication... <span class="ok">[100% OK]</span><br>
        <span class="gr">STAGE 1 FLASHED: Factory safeguards retained. Dyno ready!</span>
      </div>`,
    stage2: `
      <div class="term-line"><span class="prompt">$</span> <span class="cmd">adi-flash --stage=STAGE_2 --downpipe=SPORT_CAT --decat_dtc=OFF</span></div>
      <div class="term-output">
        <span class="dim">[0.01s]</span> Reading wideband O2 lambda sensors... <span class="val">Target AFR: 11.7</span><br>
        <span class="dim">[0.18s]</span> Cat-efficiency DTC suppressed (no CEL).<br>
        <span class="dim">[0.35s]</span> Scaling boost to 2.25 bar peak.<br>
        <span class="gr">STAGE 2 ACTIVE: Exhaust gas temps mitigated. Aggressive spool!</span>
      </div>`,
    turbo: `
      <div class="term-line"><span class="prompt">$</span> <span class="cmd">adi-custom-tune --turbo="ADI_G30_900_HYBRID" --fuel="E85_FLEX"</span></div>
      <div class="term-output">
        <span class="dim">[0.03s]</span> High-pressure fuel pump (HPFP) scaling: <span class="highlight">350 bar</span><br>
        <span class="dim">[0.21s]</span> Ethanol sensor calibrated: <span class="val">E82 blend detected</span><br>
        <span class="dim">[0.44s]</span> Boost pressure set: 2.85 bar. Wastegate pre-spooled.<br>
        <span class="gr">ADI BIG TURBO READY: 900+ HP peak target locked. Track test!</span>
      </div>`,
    crackle: `
      <div class="term-line"><span class="prompt">$</span> <span class="cmd">adi-overrun --burble=AGGRESSIVE --trigger=SPORT_PLUS_MODE</span></div>
      <div class="term-output">
        <span class="dim">[0.02s]</span> Fuel cut delay set: <span class="val">1.4s post throttle-lift</span><br>
        <span class="dim">[0.12s]</span> Retarded ignition timing on overrun: <span class="highlight">-18° ATDC</span><br>
        <span class="gr">POP &amp; BANG CALIBRATED: Active only in Sport+ Mode. Stock in Comfort!</span>
      </div>`
  };

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      if (action === 'clear') {
        termBody.innerHTML = `
          <div class="term-line active-line">
            <span class="prompt">$</span> <span id="interactive-cmd-text">adi-telemetry --ready</span><span class="cursor-block">█</span>
          </div>`;
        return;
      }

      if (logTemplates[action]) {
        // Append log above the active cursor
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = logTemplates[action];
        const activeLine = termBody.querySelector('.active-line');
        if (activeLine) {
          termBody.insertBefore(tempDiv, activeLine);
        } else {
          termBody.appendChild(tempDiv);
        }
        termBody.scrollTop = termBody.scrollHeight;
      }
    });
  });
}

/* ==========================================================================
   7. VEHICLE TUNING CONFIGURATOR & GAIN CALCULATOR
   ========================================================================== */
const CAR_DATABASE = {
  bmw: {
    name: 'BMW M3 G80 Competition (S58)',
    ecu: 'ECU: Bosch MG1CS024 • 3.0L Twin-Turbo Inline-6',
    stock: { hp: 510, nm: 650, zeroToHundred: '3.9s', boost: '1.7 bar' },
    stages: {
      1: { hp: 620, nm: 800, zeroToHundred: '3.2s', boost: '2.1 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 700, nm: 880, zeroToHundred: '2.9s', boost: '2.35 bar', price: 'Stage 2 Package: Downpipes + Flash + Dyno' },
      3: { hp: 890, nm: 1020, zeroToHundred: '2.5s', boost: '2.85 bar', price: 'Stage 3 ADI Big Turbo Build: Custom Hardware & Dyno' }
    }
  },
  audi: {
    name: 'Audi RS6 Avant C8 (4.0 TFSI V8)',
    ecu: 'ECU: Bosch MD1CS006 • 4.0L Twin-Turbo Mild-Hybrid',
    stock: { hp: 600, nm: 800, zeroToHundred: '3.6s', boost: '1.8 bar' },
    stages: {
      1: { hp: 720, nm: 950, zeroToHundred: '3.1s', boost: '2.2 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 820, nm: 1060, zeroToHundred: '2.8s', boost: '2.45 bar', price: 'Stage 2 Package: High-Flow Downpipes + Remap' },
      3: { hp: 1000, nm: 1200, zeroToHundred: '2.4s', boost: '2.9 bar', price: 'Stage 3 ADI 1000HP Package: Hybrid Turbos + Forged' }
    }
  },
  mercedes: {
    name: 'Mercedes-AMG C63S (W205 M177)',
    ecu: 'ECU: Bosch MED17.7.5 • 4.0L Bi-Turbo Hot-V V8',
    stock: { hp: 510, nm: 700, zeroToHundred: '4.0s', boost: '1.6 bar' },
    stages: {
      1: { hp: 600, nm: 850, zeroToHundred: '3.4s', boost: '2.0 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 680, nm: 920, zeroToHundred: '3.1s', boost: '2.3 bar', price: 'Stage 2 Package: Downpipes + Turbo Inlets + Map' },
      3: { hp: 850, nm: 1050, zeroToHundred: '2.7s', boost: '2.7 bar', price: 'Stage 3 ADI V8 Build: Pure Turbos + Meth Injection' }
    }
  },
  porsche: {
    name: 'Porsche 911 Turbo S (992 3.8T)',
    ecu: 'ECU: Bosch MG1CS042 • 3.8L Twin-Turbo Boxer-6',
    stock: { hp: 650, nm: 800, zeroToHundred: '2.7s', boost: '1.75 bar' },
    stages: {
      1: { hp: 760, nm: 940, zeroToHundred: '2.4s', boost: '2.15 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 830, nm: 1020, zeroToHundred: '2.2s', boost: '2.4 bar', price: 'Stage 2 Package: Titanium Exhaust + Intercoolers + Map' },
      3: { hp: 980, nm: 1150, zeroToHundred: '1.95s', boost: '2.85 bar', price: 'Stage 3 ADI 992 Package: VTG Upgrades + Syvecs' }
    }
  },
  vw: {
    name: 'Volkswagen Golf 8 R (EA888.4 TSI)',
    ecu: 'ECU: Continental Simos 19.6 • 2.0L Turbo 4-Cylinder',
    stock: { hp: 320, nm: 420, zeroToHundred: '4.7s', boost: '1.5 bar' },
    stages: {
      1: { hp: 400, nm: 510, zeroToHundred: '3.9s', boost: '1.9 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 440, nm: 560, zeroToHundred: '3.5s', boost: '2.2 bar', price: 'Stage 2 Package: Intercooler + Downpipe + Map' },
      3: { hp: 550, nm: 650, zeroToHundred: '3.0s', boost: '2.7 bar', price: 'Stage 3 ADI Big Turbo EA888: Garrett G25-660' }
    }
  },
  toyota: {
    name: 'Toyota GR Supra 3.0 (B58 Twin-Scroll)',
    ecu: 'ECU: Bosch MG1CS201 • 3.0L Turbo Inline-6',
    stock: { hp: 382, nm: 500, zeroToHundred: '4.1s', boost: '1.4 bar' },
    stages: {
      1: { hp: 460, nm: 630, zeroToHundred: '3.5s', boost: '1.85 bar', price: 'Stage 1 Package: Software + Dyno Session' },
      2: { hp: 520, nm: 710, zeroToHundred: '3.2s', boost: '2.2 bar', price: 'Stage 2 Package: Catless Downpipe + Chargepipe + Map' },
      3: { hp: 750, nm: 880, zeroToHundred: '2.8s', boost: '2.65 bar', price: 'Stage 3 ADI Supra Turbo Kit: Top Mount Precision' }
    }
  }
};

let currentBrand = 'bmw';
let currentStage = 1;

function initConfigurator() {
  const brandSelector = document.getElementById('brand-selector');
  if (!brandSelector) return;
  const brandButtons = document.querySelectorAll('.brand-card');
  const stageButtons = document.querySelectorAll('.stage-tab');

  brandButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      brandButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentBrand = btn.getAttribute('data-brand');
      updateDynoDisplay();
    });
  });

  stageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stageButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentStage = parseInt(btn.getAttribute('data-stage'));
      updateDynoDisplay();
    });
  });

  updateDynoDisplay();
}

function updateDynoDisplay() {
  const car = CAR_DATABASE[currentBrand];
  if (!car) return;

  const stageData = car.stages[currentStage];
  const hpGain = stageData.hp - car.stock.hp;
  const nmGain = stageData.nm - car.stock.nm;

  // Update text & headers
  document.getElementById('dyno-car-title').textContent = car.name;
  document.getElementById('dyno-ecu-desc').textContent = car.ecu;
  document.getElementById('stock-hp').textContent = car.stock.hp;
  document.getElementById('tuned-hp').textContent = stageData.hp;
  document.getElementById('stock-nm').textContent = car.stock.nm;
  document.getElementById('tuned-nm').textContent = stageData.nm;

  document.getElementById('hp-gain').textContent = `+${hpGain} HP GAIN`;
  document.getElementById('nm-gain').textContent = `+${nmGain} NM TORQUE`;

  document.getElementById('accel-stat').textContent = `${car.stock.zeroToHundred} → ${stageData.zeroToHundred}`;
  document.getElementById('boost-stat').textContent = `${car.stock.boost} → ${stageData.boost}`;
  document.getElementById('stage-price-est').textContent = stageData.price;

  // Update progress bars (relative to 1000 HP and 1200 Nm scale)
  const hpPct = Math.min(100, Math.round((stageData.hp / 1000) * 100));
  const nmPct = Math.min(100, Math.round((stageData.nm / 1200) * 100));
  document.getElementById('hp-bar').style.width = `${hpPct}%`;
  document.getElementById('nm-bar').style.width = `${nmPct}%`;
}

/* ==========================================================================
   8. 3D TILT EFFECT ON SERVICE CARDS
   ========================================================================== */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set CSS variables for spotlight radial glow
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D tilt calculation
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   9. INTERACTIVE LAUNCHPAD MATRIX GRID (As shown in video!)
   ========================================================================== */
function initLaunchpadMatrix() {
  const grid = document.getElementById('matrix-grid');
  const inspTitle = document.getElementById('insp-title');
  const inspDesc = document.getElementById('insp-desc');
  const inspSpecs = document.getElementById('insp-specs');
  if (!grid) return;

  const PROTOCOL_ITEMS = [
    { icon: '⚡', title: 'Bosch MG1 / MD1 Protocol', desc: 'Next-gen tri-core microprocessor bench and OBD-II unlock with encrypted seed bypass.', specs: 'CAN-FD • DoIP • SHA-256' },
    { icon: '🏎️', title: 'Twin-Turbo Anti-Lag System', desc: 'Maintains turbine spool off-throttle via cyclic fuel dump and ignition retard.', specs: 'Boost on lift • 0.8 bar pre-spool' },
    { icon: '⚙️', title: 'ZF 8HP Clamping Pressure', desc: 'Raises clutch line pressure to 21 bar, allowing up to 1,100 Nm without slip.', specs: 'ZF8HP50/70/76/90 • Shift: 120ms' },
    { icon: '🔥', title: 'Overrun Burble & Pop Flames', desc: 'Custom tailored exhaust decel pops switchable via drive modes.', specs: 'Map-switchable • Cat safe' },
    { icon: '📊', title: 'Dyno Data Telemetry Stream', desc: 'High-speed 100Hz CAN logging: Air-Fuel Ratio, Knock Voltages, Boost, EGT.', specs: '100Hz • 64-channel logging' },
    { icon: '🛠️', title: 'Continental Simos 19.x Unlock', desc: 'Bench unlock protocol for late-model VW EA888 Gen 4 and Audi S3/Golf R.', specs: 'Tricore TC290 • Bootloader OK' },
    { icon: '🚀', title: '2-Step Launch Control', desc: 'Stationary rev-limiter holding optimal boost off the line for AWD drag launches.', specs: 'Adjustable RPM • WOT Box' },
    { icon: '💧', title: 'Water-Methanol Dual Map', desc: 'Progressive injection failsafe map for extreme intake charge cooling.', specs: 'Dual nozzle • 250 PSI pump' },
    { icon: '⛽', title: 'FlexFuel E85 Real-Time Scaling', desc: 'Automatic timing and fuel advance based on live ethanol content sensor input.', specs: 'E10 - E85 auto-blend' }
  ];

  // Create 36 pads
  for (let i = 0; i < 36; i++) {
    const pad = document.createElement('div');
    pad.className = 'matrix-pad';
    
    const proto = PROTOCOL_ITEMS[i % PROTOCOL_ITEMS.length];
    
    // Highlight specific pads with orange / cyan as in video
    if (i === 4 || i === 13 || i === 22) pad.classList.add('highlight-orange');
    if (i === 8 || i === 17 || i === 31) pad.classList.add('highlight-cyan');

    pad.innerHTML = `<span>${proto.icon}</span>`;
    pad.setAttribute('title', proto.title);

    pad.addEventListener('click', () => {
      document.querySelectorAll('.matrix-pad').forEach(p => p.classList.remove('active'));
      pad.classList.add('active');

      if (inspTitle) inspTitle.textContent = proto.title;
      if (inspDesc) inspDesc.textContent = proto.desc;
      if (inspSpecs) {
        inspSpecs.innerHTML = proto.specs.split('•').map(s => `<span>${s.trim()}</span>`).join('');
      }
    });

    grid.appendChild(pad);
  }
}

/* ==========================================================================
   10. INTERACTIVE TERMINAL CLI MODAL (Ctrl + K)
   ========================================================================== */
function initTerminalModal() {
  const modal = document.getElementById('terminal-modal');
  const openBtns = document.querySelectorAll('.terminal-trigger-btn, #open-terminal-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const closeDot = document.getElementById('close-modal-dot');
  const backdrop = document.getElementById('modal-backdrop');
  const cmdInput = document.getElementById('modal-cmd-input');
  const cmdOutput = document.getElementById('modal-terminal-output');

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (cmdInput) setTimeout(() => cmdInput.focus(), 100);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeDot) closeDot.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Global Ctrl+K / Cmd+K listener
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.classList.contains('open') ? closeModal() : openModal();
    }
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // CLI Command Interpreter
  if (cmdInput && cmdOutput) {
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const input = cmdInput.value.trim();
        cmdInput.value = '';
        if (!input) return;

        printCLILine(`> ${input}`, '#fff');
        executeCLI(input.toLowerCase());
      }
    });
  }

  function printCLILine(text, color = 'var(--text-secondary)') {
    const line = document.createElement('div');
    line.style.color = color;
    line.style.margin = '4px 0';
    line.innerHTML = text;
    cmdOutput.appendChild(line);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  }

  function executeCLI(cmd) {
    if (cmd === 'help') {
      printCLILine(`
        AVAILABLE COMMANDS:<br>
        • <span class="highlight">tune</span> - Show available tuning stages<br>
        • <span class="highlight">cars</span> - List supported performance car makes<br>
        • <span class="highlight">dyno</span> - View live AWD dyno cell status<br>
        • <span class="highlight">contact</span> - Jump directly to booking form<br>
        • <span class="highlight">clear</span> - Clear terminal history<br>
        • <span class="highlight">whoami</span> - Identity &amp; credentials
      `);
    } else if (cmd === 'tune') {
      printCLILine(`
        [ ADI PERFORMANCE STAGES ]<br>
        • Stage 1: Software Remap (+20% to +35% BHP / Torque)<br>
        • Stage 2: Hardware Downpipes + Intercooler (+35% to +50% BHP)<br>
        • Stage 3: ADI Big Turbo Fabrication &amp; Forged Builds (+100%+ BHP)<br>
        • TCU Remap: Transmission shift speed &amp; torque limit removal
      `);
    } else if (cmd === 'cars') {
      printCLILine(`
        SUPPORTED MAKES: BMW (M2/M3/M4/M5/M8), Audi (RS3/RS4/RS6/RS7/R8), Porsche (911/Cayman/Taycan), Mercedes-AMG (C63/E63/GT), VW (Golf R/GTI), Toyota Supra, Nissan G-TR.
      `);
    } else if (cmd === 'dyno') {
      printCLILine(`
        AWD DYNO CELL: <span class="ok">[ONLINE]</span><br>
        • Capacity: 2,000 HP All-Wheel Drive Linked Dyno<br>
        • Airflow: 85,000 CFM High-Velocity Dual Extraction Fans<br>
        • Calibration: Brake retarders active. Ready for runs.
      `);
    } else if (cmd === 'contact') {
      closeModal();
      window.location.hash = '#contact';
    } else if (cmd === 'clear') {
      cmdOutput.innerHTML = '<div class="term-greeting">Console cleared. Type "help" for options.</div>';
    } else if (cmd === 'whoami') {
      printCLILine(`
        <b>ADI PERFORMANCE</b> // Automotive Diagnostics &amp; Calibration<br>
        • Experience: 10+ Years Professional Automotive Service<br>
        • HQ: Cité Djilali Ahmed, Staoueli, Alger<br>
        • Contact: Contact@Adi-Performance.com | +213 770 95 72 27<br>
        • Specialty: Stage 1/2/3 ECU Remapping, Dyno Calibration, Online File Service
      `);
    } else {
      printCLILine(`Command not recognized: "${cmd}". Type <span class="highlight">help</span> for assistance.`, '#FF5F56');
    }
  }
}

/* ==========================================================================
   11. BOOKING FORM HANDLER
   ========================================================================== */
function submitInquiry() {
  const name = document.getElementById('cust-name').value;
  const car = document.getElementById('cust-car').value;
  const successMsg = document.getElementById('form-success-msg');

  if (successMsg) {
    successMsg.style.display = 'block';
    successMsg.innerHTML = `✓ Thank you, ${name}! Your inquiry for <b>${car}</b> has been received. Our ECU calibrator will get back to you shortly.`;
  }
}


/* ==========================================================================
   AERODYNAMIC WIND-TUNNEL STREAMLINES ENGINE (High-Visibility & Neon Glow)
   ========================================================================== */
function initAmbientBackground() {
  const spotlight = document.getElementById('mouse-spotlight');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight * 0.45;
  let spotX = mouseX;
  let spotY = mouseY;
  let smoothMX = mouseX;
  let smoothMY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  function renderSpotlight() {
    spotX += (mouseX - spotX) * 0.08;
    spotY += (mouseY - spotY) * 0.08;

    if (spotlight) {
      spotlight.style.setProperty('--spot-x', `${spotX}px`);
      spotlight.style.setProperty('--spot-y', `${spotY}px`);
    }
    requestAnimationFrame(renderSpotlight);
  }
  requestAnimationFrame(renderSpotlight);
}

/* ==========================================================================
   SCROLL REVEAL & INERTIA CARD ENGINE
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  // 1. IntersectionObserver for smooth staggered entrance
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        // keep observing or unobserve once in
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  reveals.forEach((el) => observer.observe(el));

  // 2. Scroll Velocity Physics on Cards (Inertial Tilt on Fast Scroll)
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let smoothVelocity = 0;
  let isTicking = false;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    scrollVelocity = currentY - lastScrollY;
    lastScrollY = currentY;

    if (!isTicking) {
      window.requestAnimationFrame(() => {
        smoothVelocity += (scrollVelocity - smoothVelocity) * 0.15;
        // Clamp tilt angle between -4 and +4 degrees
        const tiltAngle = Math.max(-4, Math.min(4, smoothVelocity * 0.08));

        document.querySelectorAll('.service-card.in, .record-card.in').forEach((card) => {
          // If not currently hovered by mouse, apply subtle scroll inertia tilt
          if (!card.matches(':hover')) {
            card.style.transform = `perspective(1000px) rotateX(${-tiltAngle}deg)`;
          }
        });

        // Decay velocity
        smoothVelocity *= 0.88;
        isTicking = false;
      });
      isTicking = true;
    }
  }, { passive: true });
}

/* ==========================================================================
   FLOATING BACK TO TOP CONTROLLER
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 380) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}