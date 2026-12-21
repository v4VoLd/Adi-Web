import re

scene_code = '''// --------------------------------------------------------------------------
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

  // MASTER CHIP GROUP (Compact, jewel-like scale)
  const chipMaster = new THREE.Group();
  scene.add(chipMaster);
  chipMaster.add(coreRevealLight);

  const isMobile = window.innerWidth < 768;
  const baseChipY = isMobile ? 0.30 : 0.0;
  chipMaster.position.set(0, baseChipY, 0);

  // Initial slight 3D tilt so depth & gull-wing pins are immediately visible
  const baseTiltX = 0.22;
  const baseTiltY = -0.18;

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
    normalScale: new THREE.Vector2(2.2, 2.2),
    roughnessMap: logoMetal,
    metalness: 0.94,
    roughness: 0.15,
    transparent: true,
    opacity: 0.0,
    alphaTest: 0.02,
    emissive: 0x00d8ff,
    emissiveIntensity: 0.35,
    envMapIntensity: 1.6
  });

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.14;
  chipMaster.add(logoMesh);

  // Subtle additive optical glow clone for the logo
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTex,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.155;
  logoGlowMesh.scale.set(1.02, 1.02, 1.02);
  chipMaster.add(logoGlowMesh);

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

  const lidMat = new THREE.MeshPhysicalMaterial({
    map: createBrushedTitaniumLidTexture(),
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

  let targetReveal = 0.0;
  let currentReveal = 0.0;
  let lastMouseTime = performance.now();

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;

    // Smooth 3D inspection tilt
    targetTiltY = baseTiltY + normX * 0.42;
    targetTiltX = baseTiltX - normY * 0.32;

    // Track studio glint light
    mouseGlintLight.position.x = normX * 3.5;
    mouseGlintLight.position.y = normY * 2.5;

    // Moving the mouse triggers the optical reveal of the ADI logo inside the chip
    const dist = Math.sqrt(normX * normX + normY * normY);
    targetReveal = Math.min(1.0, Math.max(0.25, 1.25 - dist * 0.70));
    lastMouseTime = performance.now();
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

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

    const elapsed = clock.getElapsedTime();
    const now = performance.now();

    // Gently settle back to closed state if mouse is idle > 3.5s
    if (now - lastMouseTime > 3500) {
      targetReveal = 0.0;
      targetTiltX = baseTiltX + Math.sin(elapsed * 0.8) * 0.04;
      targetTiltY = baseTiltY + Math.cos(elapsed * 0.6) * 0.05;
    }

    // Smooth damped interpolation
    currentTiltX += (targetTiltX - currentTiltX) * 0.06;
    currentTiltY += (targetTiltY - currentTiltY) * 0.06;
    currentReveal += (targetReveal - currentReveal) * 0.07;

    // Apply subtle floating hover + 3D tilt
    chipMaster.rotation.x = currentTiltX;
    chipMaster.rotation.y = currentTiltY;
    chipMaster.position.y = (isMobile ? 0.30 : 0.0) + Math.sin(elapsed * 1.4) * 0.035;

    // 1. Brushed Titanium Lid smoothly turns into translucent optical glass & lifts slightly
    lidMat.opacity = Math.max(0.06, 1.0 - currentReveal * 0.94);
    lidMesh.position.z = 0.145 + currentReveal * 0.18;
    lidMesh.visible = lidMat.opacity > 0.07;

    // 2. Embossed 3D ADI Logo illuminates and elevates inside the die cavity
    logoMat.opacity = currentReveal;
    logoMat.emissiveIntensity = 0.25 + currentReveal * 0.75;
    logoGlowMat.opacity = currentReveal * 0.55;
    logoMesh.position.z = 0.13 + currentReveal * 0.10;
    logoGlowMesh.position.z = 0.145 + currentReveal * 0.12;

    // 3. Internal Silicon Core Light flares up cleanly
    coreRevealLight.intensity = 0.4 + currentReveal * 4.5;

    // 4. Smooth scroll fade out
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    if (scrollDistance > 260) {
      const fadeProgress = Math.min(1.0, (scrollDistance - 260) / 340);
      canvas.style.opacity = (1 - fadeProgress * 0.90).toFixed(3);
    } else {
      canvas.style.opacity = '1';
    }

    renderer.render(scene, camera);
  }

  animate();
}'''

with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'r', encoding='utf-8') as f:
    main_js = f.read()

main_js = main_js.replace('initMicrocontrollerRevealScene();', 'initHighResMicrochipScene();')

pattern = r'function initMicrocontrollerRevealScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Injected initHighResMicrochipScene into main.js!')
else:
    print('ERROR: Could not find initMicrocontrollerRevealScene pattern!')
