import re

new_code = '''// --------------------------------------------------------------------------
// 3D EMBLEM GYROSCOPE & TELEMETRY RING CORE (OPTION 3)
// Bespoke 3D WebGL scene centered around the official ADI PERFORMANCE logo
// Framed by multi-axis motorsport telemetry rings, tachometer arcs, & particle field
// --------------------------------------------------------------------------
function initLogoGyroscopeScene() {
  const container = document.getElementById('three-hero-container');
  if (!container) return;

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020712, 0.045);

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 7.8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // --- LIGHTING ---
  const ambientLight = new THREE.AmbientLight(0x081528, 1.4);
  scene.add(ambientLight);

  // Directional key light for metallic sheen on rings
  const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
  dirLight.position.set(5, 8, 7);
  scene.add(dirLight);

  // Cyan brand accent light
  const cyanPoint = new THREE.PointLight(0x00f0ff, 4.0, 15);
  cyanPoint.position.set(0, 0, 3.2);
  scene.add(cyanPoint);

  // Warm motorsport gold rim light (matching ADI logo gold accents)
  const goldPoint = new THREE.PointLight(0xffb800, 3.2, 14);
  goldPoint.position.set(-4, -2.5, 2.5);
  scene.add(goldPoint);

  // Deep indigo fill light
  const indigoPoint = new THREE.PointLight(0x1a3a8f, 2.8, 16);
  indigoPoint.position.set(4, 3, -1);
  scene.add(indigoPoint);

  // MASTER ANCHOR GROUP (Tilts with mouse parallax)
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  // Center vertical placement
  const isMobile = window.innerWidth < 768;
  const baseCenterY = isMobile ? 0.35 : 0.05;
  masterGroup.position.set(0, baseCenterY, 0);

  // ------------------------------------------------------------------------
  // PROCEDURAL TEXTURE GENERATORS
  // ------------------------------------------------------------------------

  // 1. Tachometer Graduation Ring Texture (RPM ticks, degree markers, numbers)
  function createTachometerTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const totalTicks = 180;
    for (let i = 0; i < totalTicks; i++) {
      const x = (i / totalTicks) * canvas.width;
      const isMajor = i % 10 === 0;
      const isRedline = i > 140;

      ctx.strokeStyle = isRedline ? 'rgba(255, 45, 65, 0.95)' : (isMajor ? 'rgba(0, 240, 255, 0.95)' : 'rgba(212, 175, 55, 0.55)');
      ctx.lineWidth = isMajor ? 5 : 2;
      const tickH = isMajor ? 54 : 26;

      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, tickH);
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = isRedline ? '#ff3b4e' : '#00f0ff';
        ctx.font = 'bold 22px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const rpm = Math.floor(i / 18);
        ctx.fillText(rpm + 'K', x, 85);
      }
    }

    // Top and bottom rail lines
    ctx.strokeStyle = 'rgba(0, 220, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(canvas.width, 2);
    ctx.moveTo(0, 126);
    ctx.lineTo(canvas.width, 126);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  // 2. Telemetry HUD Arc Texture (Boost gauge, CAN-FD ticks, Hex addresses)
  function createTelemetryArcTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dotted segments and data telemetry blocks
    for (let x = 0; x < canvas.width; x += 16) {
      const blockIdx = Math.floor(x / 256);
      if (blockIdx % 2 === 0) {
        ctx.fillStyle = 'rgba(0, 230, 255, 0.7)';
        ctx.fillRect(x, 15, 10, 18);
      } else {
        ctx.fillStyle = 'rgba(230, 180, 40, 0.5)';
        ctx.fillRect(x, 20, 6, 8);
      }
    }

    ctx.font = '20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00f0ff';
    ctx.fillText('BOOST: 2.85 BAR // CAN-FD 5.0 Mb/s // TRICORE SAK-TC297TX // CALIBRATION: STAGE 3 AWD', 80, 85);
    ctx.fillText('ISO 14229 UDS LOCKED // SEED/KEY VERIFIED // TORQUE RE-MAPPING ACTIVE // ZF 8HP76 21 BAR', 1100, 85);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  // 3. Radial Halo / Glow Aura Texture for Logo Backing
  function createHaloTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 230, 255, 0.95)');
    grad.addColorStop(0.35, 'rgba(0, 140, 255, 0.45)');
    grad.addColorStop(0.7, 'rgba(212, 175, 55, 0.18)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }

  // ------------------------------------------------------------------------
  // CENTRAL LOGO EMBLEM ASSEMBLY
  // ------------------------------------------------------------------------
  const logoMasterGroup = new THREE.Group();
  masterGroup.add(logoMasterGroup);

  // 1. Backing Halo Glow Aura
  const haloGeo = new THREE.PlaneGeometry(6.2, 6.2);
  const haloMat = new THREE.MeshBasicMaterial({
    map: createHaloTexture(),
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = -0.15;
  logoMasterGroup.add(haloMesh);

  // 2. Beveled Dark Titanium / Carbon Backplate Disc
  const backplateGeo = new THREE.CylinderGeometry(2.15, 2.22, 0.12, 64);
  backplateGeo.rotateX(Math.PI / 2);
  const backplateMat = new THREE.MeshStandardMaterial({
    color: 0x070d18,
    metalness: 0.92,
    roughness: 0.28,
    emissive: 0x020815,
    emissiveIntensity: 0.6
  });
  const backplate = new THREE.Mesh(backplateGeo, backplateMat);
  backplate.position.z = -0.06;
  logoMasterGroup.add(backplate);

  // 3. Outer Chamfered Gold Rim around Backplate
  const goldRimGeo = new THREE.TorusGeometry(2.20, 0.035, 16, 96);
  const goldRimMat = new THREE.MeshStandardMaterial({
    color: 0xf6c035,
    metalness: 0.95,
    roughness: 0.15,
    emissive: 0x8a6200,
    emissiveIntensity: 0.45
  });
  const goldRim = new THREE.Mesh(goldRimGeo, goldRimMat);
  goldRim.position.z = 0.01;
  logoMasterGroup.add(goldRim);

  // 4. Subtle Hexagonal Honeycomb Wireframe on Backplate
  const hexWireGeo = new THREE.CircleGeometry(2.10, 6);
  const hexWireMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending
  });
  const hexWire = new THREE.Mesh(hexWireGeo, hexWireMat);
  hexWire.position.z = 0.015;
  logoMasterGroup.add(hexWire);

  // 5. Official Client Logo (assets/logo.png)
  const textureLoader = new THREE.TextureLoader();
  const logoTexture = textureLoader.load('assets/logo.png');
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  // Exact native aspect ratio 1024 / 594 = 1.7239
  const logoWidth = 3.20;
  const logoHeight = logoWidth / (1024 / 594); // ~1.856
  const logoGeo = new THREE.PlaneGeometry(logoWidth, logoHeight);

  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    transparent: true,
    roughness: 0.22,
    metalness: 0.82,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.42,
    alphaTest: 0.02
  });

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.08;
  logoMasterGroup.add(logoMesh);

  // Secondary glowing rim clone for holographic depth
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.40,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.14;
  logoGlowMesh.scale.set(1.025, 1.025, 1.025);
  logoMasterGroup.add(logoGlowMesh);

  // Dedicated point light that moves with the logo during pop-up
  const logoDynamicLight = new THREE.PointLight(0x00f0ff, 3.5, 6);
  logoDynamicLight.position.set(0, 0, 0.8);
  logoMasterGroup.add(logoDynamicLight);

  // ------------------------------------------------------------------------
  // GYROSCOPIC MOTORSPORT TELEMETRY RINGS
  // ------------------------------------------------------------------------

  // RING 1: Inner Precision Tachometer Ring (Rotates in Z)
  const ring1Group = new THREE.Group();
  masterGroup.add(ring1Group);

  const tachTexture = createTachometerTexture();
  const ring1Geo = new THREE.CylinderGeometry(2.55, 2.55, 0.22, 96, 1, true);
  ring1Geo.rotateX(Math.PI / 2);
  const ring1Mat = new THREE.MeshStandardMaterial({
    map: tachTexture,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.90,
    metalness: 0.85,
    roughness: 0.2,
    emissive: 0x00b4d8,
    emissiveIntensity: 0.65
  });
  const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1Group.add(ring1Mesh);

  // Thin gold retainer flange on Ring 1
  const flange1Geo = new THREE.TorusGeometry(2.57, 0.02, 12, 96);
  const flange1Mat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.95,
    roughness: 0.18,
    emissive: 0x6e5000,
    emissiveIntensity: 0.3
  });
  const flange1A = new THREE.Mesh(flange1Geo, flange1Mat);
  flange1A.position.z = 0.11;
  const flange1B = new THREE.Mesh(flange1Geo, flange1Mat);
  flange1B.position.z = -0.11;
  ring1Group.add(flange1A, flange1B);

  // RING 2: Middle Technical Telemetry Arc (Tilted at 28 degrees, counter-rotates)
  const ring2Group = new THREE.Group();
  ring2Group.rotation.x = THREE.MathUtils.degToRad(26);
  ring2Group.rotation.y = THREE.MathUtils.degToRad(-18);
  masterGroup.add(ring2Group);

  const telemTexture = createTelemetryArcTexture();
  const ring2Geo = new THREE.CylinderGeometry(3.08, 3.08, 0.26, 96, 1, true);
  ring2Geo.rotateX(Math.PI / 2);
  const ring2Mat = new THREE.MeshStandardMaterial({
    map: telemTexture,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.82,
    metalness: 0.9,
    roughness: 0.22,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.55
  });
  const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2Group.add(ring2Mesh);

  // Orbital sensor beacons orbiting on Ring 2
  const beaconGroup = new THREE.Group();
  ring2Group.add(beaconGroup);

  const beaconGeo = new THREE.SphereGeometry(0.065, 16, 16);
  const beaconMatCyan = new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    emissive: 0x00ffff,
    emissiveIntensity: 2.5
  });
  const beaconMatGold = new THREE.MeshStandardMaterial({
    color: 0xffb700,
    emissive: 0xffb700,
    emissiveIntensity: 2.5
  });

  const beacon1 = new THREE.Mesh(beaconGeo, beaconMatCyan);
  const beacon2 = new THREE.Mesh(beaconGeo, beaconMatGold);
  const beacon3 = new THREE.Mesh(beaconGeo, beaconMatCyan);
  beaconGroup.add(beacon1, beacon2, beacon3);

  // RING 3: Outer Aerospace Gyroscope Ring (Tilted at intersecting angle)
  const ring3Group = new THREE.Group();
  ring3Group.rotation.x = THREE.MathUtils.degToRad(-34);
  ring3Group.rotation.z = THREE.MathUtils.degToRad(22);
  masterGroup.add(ring3Group);

  const ring3Geo = new THREE.TorusGeometry(3.62, 0.045, 16, 120);
  const ring3Mat = new THREE.MeshStandardMaterial({
    color: 0x142845,
    metalness: 0.96,
    roughness: 0.15,
    emissive: 0x005588,
    emissiveIntensity: 0.5
  });
  const ring3Mesh = new THREE.Mesh(ring3Geo, ring3Mat);
  ring3Group.add(ring3Mesh);

  // Outer segmented bracket notches
  const notchGeo = new THREE.BoxGeometry(0.12, 0.24, 0.08);
  const notchMat = new THREE.MeshStandardMaterial({
    color: 0xf6c035,
    metalness: 0.95,
    roughness: 0.2,
    emissive: 0xb38600,
    emissiveIntensity: 0.7
  });
  for (let a = 0; a < 8; a++) {
    const angle = (a / 8) * Math.PI * 2;
    const notch = new THREE.Mesh(notchGeo, notchMat);
    notch.position.set(Math.cos(angle) * 3.62, Math.sin(angle) * 3.62, 0);
    notch.rotation.z = angle;
    ring3Group.add(notch);
  }

  // ------------------------------------------------------------------------
  // TELEMETRY PARTICLE ATMOSPHERE (350 floating points)
  // ------------------------------------------------------------------------
  const particleCount = 380;
  const pPositions = new Float32Array(particleCount * 3);
  const pColors = new Float32Array(particleCount * 3);

  const colorCyan = new THREE.Color(0x00f0ff);
  const colorGold = new THREE.Color(0xffb700);
  const colorWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < particleCount; i++) {
    const r = 2.4 + Math.random() * 4.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = (Math.random() - 0.5) * Math.PI * 0.9;

    pPositions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
    pPositions[i * 3 + 1] = r * Math.cos(phi) * Math.sin(theta);
    pPositions[i * 3 + 2] = r * Math.sin(phi);

    const cChoice = Math.random();
    const c = cChoice > 0.65 ? colorCyan : (cChoice > 0.35 ? colorGold : colorWhite);
    pColors[i * 3] = c.r;
    pColors[i * 3 + 1] = c.g;
    pColors[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(pGeo, pMat);
  masterGroup.add(particleSystem);

  // ------------------------------------------------------------------------
  // INTERACTION STATE & ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = normX * 0.45;
    targetRotX = normY * 0.30;
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

  function onWindowResize() {
    const newW = container.clientWidth || window.innerWidth;
    const newH = container.clientHeight || window.innerHeight;
    camera.aspect = newW / newH;
    camera.updateProjectionMatrix();
    renderer.setSize(newW, newH);

    const mobile = window.innerWidth < 768;
    masterGroup.position.y = mobile ? 0.35 : 0.05;
  }
  window.addEventListener('resize', onWindowResize);

  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Smooth Mouse Parallax Lerping
    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;
    masterGroup.rotation.x = currentRotX;
    masterGroup.rotation.y = currentRotY;

    // Continuous Gyroscopic Ring Rotations
    ring1Mesh.rotation.z = elapsedTime * 0.18; // Tachometer spins clockwise
    tachTexture.offset.x = (elapsedTime * 0.04) % 1;

    ring2Mesh.rotation.z = -elapsedTime * 0.14; // Telemetry arc counter-spins
    telemTexture.offset.x = -(elapsedTime * 0.03) % 1;

    ring3Group.rotation.y = elapsedTime * 0.10;
    ring3Group.rotation.z = Math.sin(elapsedTime * 0.4) * 0.15;

    // Orbital Beacon Positions on Ring 2
    const bAngle = elapsedTime * 0.8;
    beacon1.position.set(Math.cos(bAngle) * 3.08, Math.sin(bAngle) * 3.08, 0.05);
    beacon2.position.set(Math.cos(bAngle + 2.09) * 3.08, Math.sin(bAngle + 2.09) * 3.08, 0.05);
    beacon3.position.set(Math.cos(bAngle + 4.18) * 3.08, Math.sin(bAngle + 4.18) * 3.08, 0.05);

    // Particle Swarm Breathing & Rotation
    particleSystem.rotation.y = elapsedTime * 0.03;
    particleSystem.rotation.z = elapsedTime * 0.015;

    // Subtle pulsing on logo aura
    haloMat.opacity = 0.50 + Math.sin(elapsedTime * 2.2) * 0.12;
    logoMat.emissiveIntensity = 0.40 + Math.sin(elapsedTime * 1.8) * 0.10;

    // ----------------------------------------------------------------------
    // SCROLL-DRIVEN REVEAL & GYROSCOPIC DECONSTRUCTION
    // ----------------------------------------------------------------------
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    
    // Progress for logo pop-up / surge forward (0px -> 260px)
    const popProgress = Math.min(1.0, scrollDistance / 260);
    // Smooth non-linear mechanical surge easing
    const popEase = 1 - Math.pow(1 - popProgress, 2.5);

    // 1. Logo Surges Forward towards camera in Z and scales up
    logoMasterGroup.position.z = popEase * 2.10; // Elevates +2.10 units toward camera
    const logoScale = 1.0 + popEase * 0.38;     // Scales up to 1.38x
    logoMasterGroup.scale.set(logoScale, logoScale, logoScale);
    logoDynamicLight.intensity = 3.5 + popEase * 4.5;
    logoGlowMat.opacity = 0.40 + popEase * 0.45;

    // 2. Rings Expand & Deconstruct Radially Outward
    const ring1Scale = 1.0 + popEase * 0.28;
    ring1Group.scale.set(ring1Scale, ring1Scale, 1.0 + popEase * 0.15);

    const ring2Scale = 1.0 + popEase * 0.55;
    ring2Group.scale.set(ring2Scale, ring2Scale, 1.0 + popEase * 0.35);

    const ring3Scale = 1.0 + popEase * 0.85;
    ring3Group.scale.set(ring3Scale, ring3Scale, 1.0 + popEase * 0.55);

    // 3. Page Scroll Down: Smooth fade-out past 320px for seamless section transition
    if (scrollDistance > 300) {
      const fadeProgress = Math.min(1.0, (scrollDistance - 300) / 380);
      container.style.opacity = (1 - fadeProgress * 0.88).toFixed(3);
    } else {
      container.style.opacity = '1';
    }

    renderer.render(scene, camera);
  }

  animate();
}'''

with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'r', encoding='utf-8') as f:
    main_js = f.read()

# Replace caller
main_js = main_js.replace('initEcuProcessorScene();', 'initLogoGyroscopeScene();')

# Replace function body
pattern = r'function initEcuProcessorScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + new_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Updated main.js with initLogoGyroscopeScene!')
else:
    print('Pattern not matched! Checking file...')
