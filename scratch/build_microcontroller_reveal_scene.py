import re

scene_code = '''// --------------------------------------------------------------------------
// 3D AUTOMOTIVE MICROCONTROLLER WITH MOUSE-DRIVEN LOGO REVEAL
// Realistic Bosch / Infineon TriCore ECU Microcontroller with gold pins.
// When user moves the mouse, the titanium heat-spreader lid mechanically slides open,
// activating laser telemetry and revealing the illuminated 3D ADI Performance logo!
// --------------------------------------------------------------------------
function initMicrocontrollerRevealScene() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020712, 0.038);

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  // --- STUDIO LIGHTING SETUP ---
  const ambientLight = new THREE.AmbientLight(0x0a1424, 1.8);
  scene.add(ambientLight);

  // Directional key light for metallic sheen
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  // Warm motorsport gold rim light
  const goldRimLight = new THREE.PointLight(0xffb800, 3.2, 14);
  goldRimLight.position.set(-5, -3, 2.5);
  scene.add(goldRimLight);

  // Cyan brand accent light
  const cyanFillLight = new THREE.PointLight(0x00f0ff, 2.8, 14);
  cyanFillLight.position.set(5, -2, 2.5);
  scene.add(cyanFillLight);

  // Internal Silicon Core Point Light (flares open on mouse reveal)
  const coreLight = new THREE.PointLight(0x00f0ff, 1.2, 8);
  coreLight.position.set(0, 0, 0.6);
  scene.add(coreLight);

  // Dynamic Mouse-Tracked Inspection Spotlight
  const mouseProbeLight = new THREE.PointLight(0x00f0ff, 2.0, 5);
  mouseProbeLight.position.set(0, 0, 2.5);
  scene.add(mouseProbeLight);

  // MASTER ANCHOR GROUP (Tilts with mouse parallax)
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  const isMobile = window.innerWidth < 768;
  masterGroup.position.set(0, isMobile ? 0.35 : 0.05, 0);

  // ------------------------------------------------------------------------
  // 1. 3D MICROCONTROLLER CHIP PACKAGE & GOLD PINS
  // ------------------------------------------------------------------------
  const chipW = 4.4;
  const chipH = 4.4;

  // Dark Matte Silicon / Ceramic Chip Body
  const chipGeo = new THREE.BoxGeometry(chipW, chipH, 0.18);
  const chipMat = new THREE.MeshStandardMaterial({
    color: 0x070e1a,
    metalness: 0.90,
    roughness: 0.32,
    emissive: 0x020712,
    emissiveIntensity: 0.5
  });
  const chipMesh = new THREE.Mesh(chipGeo, chipMat);
  chipMesh.position.z = -0.06;
  masterGroup.add(chipMesh);

  // Outer Gold Ground Plane / Socket Frame
  const frameGeo = new THREE.BoxGeometry(chipW + 0.18, chipH + 0.18, 0.06);
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.96,
    roughness: 0.15,
    emissive: 0x6e5000,
    emissiveIntensity: 0.35
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.position.z = -0.12;
  masterGroup.add(frameMesh);

  // 64 3D Gold Perimeter Lead Pins (16 on each of the 4 sides)
  const pinGeo = new THREE.BoxGeometry(0.065, 0.32, 0.06);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0xf6c035,
    metalness: 0.98,
    roughness: 0.12,
    emissive: 0x8a6200,
    emissiveIntensity: 0.4
  });

  const pinGroup = new THREE.Group();
  masterGroup.add(pinGroup);

  const pinsPerSide = 16;
  const span = chipW * 0.88;
  const step = span / (pinsPerSide - 1);

  for (let i = 0; i < pinsPerSide; i++) {
    const pos = -span / 2 + i * step;

    // Top side pins
    const pTop = new THREE.Mesh(pinGeo, pinMat);
    pTop.position.set(pos, chipH / 2 + 0.12, -0.04);
    // Bottom side pins
    const pBot = new THREE.Mesh(pinGeo, pinMat);
    pBot.position.set(pos, -chipH / 2 - 0.12, -0.04);
    // Left side pins (rotated)
    const pLeft = new THREE.Mesh(pinGeo, pinMat);
    pLeft.rotation.z = Math.PI / 2;
    pLeft.position.set(-chipW / 2 - 0.12, pos, -0.04);
    // Right side pins (rotated)
    const pRight = new THREE.Mesh(pinGeo, pinMat);
    pRight.rotation.z = Math.PI / 2;
    pRight.position.set(chipW / 2 + 0.12, pos, -0.04);

    pinGroup.add(pTop, pBot, pLeft, pRight);
  }

  // ------------------------------------------------------------------------
  // 2. INTERNAL SILICON WAFER & OFFICIAL CLIENT LOGO (Revealed inside)
  // ------------------------------------------------------------------------
  const innerDieGroup = new THREE.Group();
  innerDieGroup.position.z = 0.04;
  masterGroup.add(innerDieGroup);

  // Internal Silicon Wafer Bed with Micro Circuit Veins
  function createWaferTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d');

    // Deep iridescent slate-blue silicon gradient
    const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
    grad.addColorStop(0, '#040d1a');
    grad.addColorStop(0.5, '#07162c');
    grad.addColorStop(1, '#030a14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Microscopic circuit grid
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.28)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    for (let y = 0; y < 1024; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y); ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Gold bus traces converging to center
    ctx.strokeStyle = 'rgba(255, 190, 0, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(512 + Math.cos(a) * 480, 512 + Math.sin(a) * 480);
      ctx.lineTo(512 + Math.cos(a) * 220, 512 + Math.sin(a) * 220);
      ctx.stroke();
    }

    // Laser silkscreen diagnostics
    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.75)';
    ctx.fillText('INFINEON // SAK-TC297TX // TRICORE 300MHz', 60, 960);
    ctx.fillText('ADI PERFORMANCE CALIBRATION SILICON CORE', 60, 80);

    return new THREE.CanvasTexture(c);
  }

  const waferGeo = new THREE.PlaneGeometry(3.7, 3.7);
  const waferMat = new THREE.MeshStandardMaterial({
    map: createWaferTexture(),
    metalness: 0.90,
    roughness: 0.20,
    emissive: 0x002035,
    emissiveIntensity: 0.4
  });
  const waferMesh = new THREE.Mesh(waferGeo, waferMat);
  innerDieGroup.add(waferMesh);

  // OFFICIAL 3D CLIENT LOGO (assets/logo.png)
  const textureLoader = new THREE.TextureLoader();
  const logoTexture = textureLoader.load('assets/logo.png');
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  const normalMap = textureLoader.load('assets/logo_normal.png');
  normalMap.generateMipmaps = true;

  // Aspect ratio 1024 / 594 = 1.724
  const logoWidth = 2.95;
  const logoHeight = logoWidth / (1024 / 594); // ~1.71
  const logoGeo = new THREE.PlaneGeometry(logoWidth, logoHeight);

  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    normalMap: normalMap,
    normalScale: new THREE.Vector2(2.5, 2.5),
    metalness: 0.94,
    roughness: 0.15,
    transparent: true,
    alphaTest: 0.02,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.40
  });

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.08;

  // Additive holographic bloom clone
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.14;
  logoGlowMesh.scale.set(1.025, 1.025, 1.025);

  const logoGroup = new THREE.Group();
  logoGroup.add(logoMesh, logoGlowMesh);
  innerDieGroup.add(logoGroup);

  // Radial Laser Halo Behind Logo
  function createCoreHaloTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
    grad.addColorStop(0.35, 'rgba(0, 140, 255, 0.50)');
    grad.addColorStop(0.70, 'rgba(255, 185, 0, 0.20)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(c);
  }

  const haloGeo = new THREE.PlaneGeometry(4.2, 4.2);
  const haloMat = new THREE.MeshBasicMaterial({
    map: createCoreHaloTexture(),
    transparent: true,
    opacity: 0.30,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = 0.02;
  innerDieGroup.add(haloMesh);

  // ------------------------------------------------------------------------
  // 3. SLIDING TITANIUM HEAT-SPREADER LID HALVES (REVEAL THE LOGO ON MOUSE)
  // ------------------------------------------------------------------------
  function createLidHalfTexture(isLeft) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 1024;
    const ctx = c.getContext('2d');

    // Brushed titanium gradient
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, '#222c3a');
    grad.addColorStop(0.5, '#323e4e');
    grad.addColorStop(1, '#1a222e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Brushed titanium micro-grain
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for (let y = 0; y < 1024; y += 4) {
      ctx.fillRect(0, y, 512, 2);
    }

    // Chamfered borders
    ctx.strokeStyle = '#4e5d72';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 504, 1016);

    // Laser Silkscreen Typography
    ctx.font = 'bold 24px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00f0ff';
    if (isLeft) {
      ctx.fillText('BOSCH // MG1CS024', 40, 220);
      ctx.fillText('TRICORE SAK-TC297TX', 40, 260);
      ctx.fillStyle = '#ffb800';
      ctx.fillText('STAGE 3 CALIBRATION', 40, 780);
      ctx.fillText('SECURITY LAYER: UDS', 40, 820);
    } else {
      ctx.fillText('ADI PERFORMANCE LAB', 40, 220);
      ctx.fillText('AWD DYNO VERIFIED', 40, 260);
      ctx.fillStyle = '#ffb800';
      ctx.fillText('HEX CHECKSUM: 0xBF44', 40, 780);
      ctx.fillText('CAN-FD: 5.0 Mb/s', 40, 820);
    }

    return new THREE.CanvasTexture(c);
  }

  const lidW = 1.88;
  const lidH = 3.80;
  const lidGeo = new THREE.BoxGeometry(lidW, lidH, 0.12);

  // Left Lid Half
  const lidLeftMat = new THREE.MeshStandardMaterial({
    map: createLidHalfTexture(true),
    metalness: 0.94,
    roughness: 0.22,
    emissive: 0x071524,
    emissiveIntensity: 0.35
  });
  const lidLeft = new THREE.Mesh(lidGeo, lidLeftMat);
  lidLeft.position.set(-lidW / 2, 0, 0.16);
  masterGroup.add(lidLeft);

  // Right Lid Half
  const lidRightMat = new THREE.MeshStandardMaterial({
    map: createLidHalfTexture(false),
    metalness: 0.94,
    roughness: 0.22,
    emissive: 0x071524,
    emissiveIntensity: 0.35
  });
  const lidRight = new THREE.Mesh(lidGeo, lidRightMat);
  lidRight.position.set(lidW / 2, 0, 0.16);
  masterGroup.add(lidRight);

  // Gold Inner Seam Chamfers on Lid Wings
  const seamMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.98,
    roughness: 0.12,
    emissive: 0x8a6200,
    emissiveIntensity: 0.5
  });
  const seamGeo = new THREE.BoxGeometry(0.04, lidH * 0.98, 0.14);
  const seamL = new THREE.Mesh(seamGeo, seamMat);
  seamL.position.set(lidW / 2 - 0.02, 0, 0);
  lidLeft.add(seamL);

  const seamR = new THREE.Mesh(seamGeo, seamMat);
  seamR.position.set(-lidW / 2 + 0.02, 0, 0);
  lidRight.add(seamR);

  // ------------------------------------------------------------------------
  // 4. ACTIVE LASER SCANNER RETICLE (Tracks mouse position)
  // ------------------------------------------------------------------------
  const reticleGroup = new THREE.Group();
  reticleGroup.position.z = 0.26;
  masterGroup.add(reticleGroup);

  const reticleRingGeo = new THREE.RingGeometry(0.35, 0.38, 32);
  const reticleMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const reticleRing = new THREE.Mesh(reticleRingGeo, reticleMat);
  reticleGroup.add(reticleRing);

  // ------------------------------------------------------------------------
  // 5. INTERACTION & ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  // Reveal state driven by mouse
  let targetReveal = 0.0;
  let currentReveal = 0.0;
  let mouseActiveTime = 0;
  let lastMouseMoveTime = performance.now();

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = normX * 0.45;
    targetRotX = normY * 0.30;

    // Position mouse probe light and reticle
    mouseProbeLight.position.x = normX * 3.0;
    mouseProbeLight.position.y = normY * 2.0;

    reticleGroup.position.x = normX * 1.8;
    reticleGroup.position.y = normY * 1.8;

    // Calculate proximity / reveal trigger
    // Moving mouse across hero section reveals the logo
    const distFromCenter = Math.sqrt(normX * normX + normY * normY);
    // When mouse is inside hero (normX/Y within -1..1), trigger full mechanical de-lid reveal!
    targetReveal = Math.min(1.0, Math.max(0.2, 1.25 - distFromCenter * 0.75));
    lastMouseMoveTime = performance.now();
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

  function onWindowResize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    const mobile = window.innerWidth < 768;
    masterGroup.position.y = mobile ? 0.35 : 0.05;
  }
  window.addEventListener('resize', onWindowResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();
    const now = performance.now();

    // Smooth Mouse Parallax Lerping
    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;
    masterGroup.rotation.x = currentRotX;
    masterGroup.rotation.y = currentRotY;

    // Mouse Idle Fallback: gently settle back if mouse stops moving for > 3.5s
    if (now - lastMouseMoveTime > 3500) {
      targetReveal = 0.15 + Math.sin(elapsedTime * 2.0) * 0.10; // subtle breathing preview
    }

    // Smooth Mechanical Reveal Easing (when mouse moves, lid glides open)
    currentReveal += (targetReveal - currentReveal) * 0.08;

    // 1. Sliding Titanium Lid Halves (Mechanically Open Horizontally)
    // At rest: touch seamlessly at x = ±lidW/2. When revealed: slide open by ±1.35 units
    lidLeft.position.x = -lidW / 2 - currentReveal * 1.40;
    lidRight.position.x = lidW / 2 + currentReveal * 1.40;

    // Subtle 3D canting of lid halves like an aerospace access door
    lidLeft.rotation.y = -currentReveal * 0.28;
    lidRight.rotation.y = currentReveal * 0.28;
    lidLeft.position.z = 0.16 + currentReveal * 0.30;
    lidRight.position.z = 0.16 + currentReveal * 0.30;

    // 2. 3D Logo Surges Forward from Silicon Core
    logoGroup.position.z = 0.08 + currentReveal * 1.35; // Elevates +1.35 units toward camera
    const logoScale = 0.85 + currentReveal * 0.40;     // Scales up to 1.25x
    logoGroup.scale.set(logoScale, logoScale, logoScale);

    // 3. Dynamic Laser Core Illumination
    coreLight.intensity = 1.2 + currentReveal * 6.5;
    logoMat.emissiveIntensity = 0.30 + currentReveal * 0.70;
    logoGlowMat.opacity = 0.20 + currentReveal * 0.65;
    haloMat.opacity = 0.25 + currentReveal * 0.65;

    // Reticle pulse
    reticleMat.opacity = currentReveal * 0.75 * (0.8 + Math.sin(elapsedTime * 8.0) * 0.2);
    reticleRing.rotation.z = elapsedTime * 2.0;

    // ----------------------------------------------------------------------
    // SCROLL BEHAVIOR: Smooth fade past 300px for seamless section transition
    // ----------------------------------------------------------------------
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    if (scrollDistance > 300) {
      const fadeProgress = Math.min(1.0, (scrollDistance - 300) / 380);
      canvas.style.opacity = (1 - fadeProgress * 0.88).toFixed(3);
    } else {
      canvas.style.opacity = '1';
    }

    renderer.render(scene, camera);
  }

  animate();
}'''

with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'r', encoding='utf-8') as f:
    main_js = f.read()

# Replace caller
main_js = main_js.replace('initEmbossedBadgeScene();', 'initMicrocontrollerRevealScene();')

# Replace function body
pattern = r'function initEmbossedBadgeScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Injected initMicrocontrollerRevealScene into main.js!')
else:
    print('Pattern not matched! Checking file...')
