import re

scene_code = '''// --------------------------------------------------------------------------
// PURE 3D AUTOMOTIVE CIRCUIT BOARD & ELECTRICITY CHARGING SCENE
// 100% 3D Geometry (No background images, no flat photo planes)
// Standby: Electricity pulses along 3D gold & cyan circuit traces toward center
// Scroll: High-voltage charge surge accelerates into center, igniting full 3D logo
// --------------------------------------------------------------------------
function initElectricBoardScene() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020712, 0.038);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0, 8.4);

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

  // --- LIGHTING ---
  const ambientLight = new THREE.AmbientLight(0x081525, 1.8);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 7, 6);
  scene.add(keyLight);

  const goldAccentLight = new THREE.PointLight(0xffb800, 3.2, 14);
  goldAccentLight.position.set(-5, -3, 2);
  scene.add(goldAccentLight);

  // Central Electric Core Point Light (flares on charge)
  const coreLight = new THREE.PointLight(0x00f0ff, 2.2, 15);
  coreLight.position.set(0, 0, 0.5);
  scene.add(coreLight);

  // MASTER ANCHOR GROUP
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  const isMobile = window.innerWidth < 768;
  masterGroup.position.set(0, isMobile ? 0.35 : 0.05, 0);

  // ------------------------------------------------------------------------
  // 1. 3D CIRCUIT BOARD SUBSTRATE & PERIMETER CONNECTORS
  // ------------------------------------------------------------------------
  const boardW = 7.2;
  const boardH = 4.4;

  // Dark Matte Carbon PCB Substrate
  const pcbGeo = new THREE.BoxGeometry(boardW, boardH, 0.12);
  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x050c18,
    metalness: 0.90,
    roughness: 0.40,
    emissive: 0x020712,
    emissiveIntensity: 0.6
  });
  const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
  pcbMesh.position.z = -0.06;
  masterGroup.add(pcbMesh);

  // Micro Hexagonal Silicon Grid on PCB surface
  const hexGridGeo = new THREE.PlaneGeometry(boardW * 0.96, boardH * 0.94, 24, 16);
  const hexGridMat = new THREE.MeshBasicMaterial({
    color: 0x00d2ff,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending
  });
  const hexGrid = new THREE.Mesh(hexGridGeo, hexGridMat);
  hexGrid.position.z = 0.005;
  masterGroup.add(hexGrid);

  // 3D Perimeter Gold Harness Connector Pins (Left & Right Banks)
  const pinGeo = new THREE.BoxGeometry(0.08, 0.22, 0.14);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.96,
    roughness: 0.15,
    emissive: 0x6e5000,
    emissiveIntensity: 0.45
  });

  const pinGroup = new THREE.Group();
  masterGroup.add(pinGroup);

  for (let i = 0; i < 20; i++) {
    const y = -1.8 + i * 0.19;
    // Left connector bank
    const pinL = new THREE.Mesh(pinGeo, pinMat);
    pinL.position.set(-boardW / 2 + 0.12, y, 0.06);
    // Right connector bank
    const pinR = new THREE.Mesh(pinGeo, pinMat);
    pinR.position.set(boardW / 2 - 0.12, y, 0.06);
    pinGroup.add(pinL, pinR);
  }

  // Corner Mounting Hex Screws
  const screwGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.10, 6);
  screwGeo.rotateX(Math.PI / 2);
  const screwMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.95,
    roughness: 0.2
  });
  const sx = boardW / 2 - 0.35;
  const sy = boardH / 2 - 0.35;
  [[-sx, sy], [sx, sy], [-sx, -sy], [sx, -sy]].forEach(([x, y]) => {
    const s = new THREE.Mesh(screwGeo, screwMat);
    s.position.set(x, y, 0.06);
    masterGroup.add(s);
  });

  // ------------------------------------------------------------------------
  // 2. PROCEDURAL 3D CIRCUIT TRACE NETWORK (CYAN & GOLD LINES)
  // ------------------------------------------------------------------------
  const cyanTracePoints = [];
  const goldTracePoints = [];
  const electronPaths = []; // Track paths for traveling electricity

  // Generate authentic 45°/90° automotive bus traces converging toward center
  const traceCount = 38;
  for (let i = 0; i < traceCount; i++) {
    const isGold = i % 3 === 0;
    const signX = (i % 2 === 0) ? 1 : -1;
    const startX = signX * (boardW / 2 - 0.25);
    const startY = -1.8 + (i % 20) * 0.19;

    // Corner elbows
    const midX = signX * (1.8 + (i % 5) * 0.28);
    const midY = startY * 0.65;
    const endX = signX * (1.1 + (i % 4) * 0.15);
    const endY = (startY > 0 ? 1 : -1) * (0.4 + (i % 4) * 0.18);

    const path = [
      new THREE.Vector3(startX, startY, 0.02),
      new THREE.Vector3(midX, startY, 0.02),
      new THREE.Vector3(midX, midY, 0.02),
      new THREE.Vector3(endX, midY, 0.02),
      new THREE.Vector3(endX, endY, 0.02),
      new THREE.Vector3(signX * 0.85, 0, 0.02)
    ];

    electronPaths.push(path);

    const targetList = isGold ? goldTracePoints : cyanTracePoints;
    for (let p = 0; p < path.length - 1; p++) {
      targetList.push(path[p].x, path[p].y, path[p].z);
      targetList.push(path[p + 1].x, path[p + 1].y, path[p + 1].z);
    }
  }

  // Cyan Traces Mesh
  const cyanTraceGeo = new THREE.BufferGeometry();
  cyanTraceGeo.setAttribute('position', new THREE.Float32BufferAttribute(cyanTracePoints, 3));
  const cyanTraceMat = new THREE.LineBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.50,
    blending: THREE.AdditiveBlending
  });
  const cyanTraceLines = new THREE.LineSegments(cyanTraceGeo, cyanTraceMat);
  masterGroup.add(cyanTraceLines);

  // Gold Power Bus Lines Mesh
  const goldTraceGeo = new THREE.BufferGeometry();
  goldTraceGeo.setAttribute('position', new THREE.Float32BufferAttribute(goldTracePoints, 3));
  const goldTraceMat = new THREE.LineBasicMaterial({
    color: 0xffb800,
    transparent: true,
    opacity: 0.60,
    blending: THREE.AdditiveBlending
  });
  const goldTraceLines = new THREE.LineSegments(goldTraceGeo, goldTraceMat);
  masterGroup.add(goldTraceLines);

  // ------------------------------------------------------------------------
  // 3. TRAVELING ELECTRICITY PULSES & ELECTRONS (Real-Time Current)
  // ------------------------------------------------------------------------
  const electronCount = 280;
  const electronPos = new Float32Array(electronCount * 3);
  const electronColors = new Float32Array(electronCount * 3);
  const electronData = [];

  const cCyan = new THREE.Color(0x00ffff);
  const cGold = new THREE.Color(0xffb800);
  const cWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < electronCount; i++) {
    const pathIdx = i % electronPaths.length;
    electronData.push({
      path: electronPaths[pathIdx],
      progress: Math.random(),
      speed: 0.15 + Math.random() * 0.25
    });

    const colChoice = Math.random();
    const col = colChoice > 0.6 ? cCyan : (colChoice > 0.25 ? cGold : cWhite);
    electronColors[i * 3 + 0] = col.r;
    electronColors[i * 3 + 1] = col.g;
    electronColors[i * 3 + 2] = col.b;
  }

  const electronGeo = new THREE.BufferGeometry();
  electronGeo.setAttribute('position', new THREE.BufferAttribute(electronPos, 3));
  electronGeo.setAttribute('color', new THREE.BufferAttribute(electronColors, 3));

  const electronMat = new THREE.PointsMaterial({
    size: 0.085,
    vertexColors: true,
    transparent: true,
    opacity: 0.90,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const electronPoints = new THREE.Points(electronGeo, electronMat);
  masterGroup.add(electronPoints);

  // Helper to interpolate along multi-point path
  function getPointOnPath(path, t) {
    const segs = path.length - 1;
    const clampedT = Math.max(0, Math.min(1, t));
    const scaled = clampedT * segs;
    const idx = Math.min(segs - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const p1 = path[idx];
    const p2 = path[idx + 1];
    return new THREE.Vector3().lerpVectors(p1, p2, localT);
  }

  // ------------------------------------------------------------------------
  // 4. CENTRAL CAPACITOR CHARGE RING & VOLTAGE ARCS
  // ------------------------------------------------------------------------
  const chargeGroup = new THREE.Group();
  chargeGroup.position.z = 0.04;
  masterGroup.add(chargeGroup);

  // Segmented Radial Charge Ring (0% to 100% fill)
  const ringSegments = 48;
  const chargeBars = [];
  const barGeo = new THREE.BoxGeometry(0.045, 0.16, 0.03);
  const barMatInactive = new THREE.MeshStandardMaterial({
    color: 0x0a1a2e,
    metalness: 0.8,
    roughness: 0.4
  });

  for (let s = 0; s < ringSegments; s++) {
    const angle = (s / ringSegments) * Math.PI * 2;
    const radius = 2.15;
    const barMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.2,
      metalness: 0.9,
      roughness: 0.2
    });
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    bar.rotation.z = angle + Math.PI / 2;
    chargeGroup.add(bar);
    chargeBars.push(bar);
  }

  // Inner Chamfered Gold Socket Frame
  const socketFrameGeo = new THREE.TorusGeometry(2.05, 0.035, 16, 80);
  const socketFrameMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.96,
    roughness: 0.15,
    emissive: 0x7a5800,
    emissiveIntensity: 0.5
  });
  const socketFrame = new THREE.Mesh(socketFrameGeo, socketFrameMat);
  chargeGroup.add(socketFrame);

  // ------------------------------------------------------------------------
  // 5. OFFICIAL 3D CLIENT LOGO (Ignites and materializes upon full charge)
  // ------------------------------------------------------------------------
  const textureLoader = new THREE.TextureLoader();
  const logoTexture = textureLoader.load('assets/logo.png');
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  const logoMasterGroup = new THREE.Group();
  logoMasterGroup.position.z = 0.08;
  masterGroup.add(logoMasterGroup);

  // Radial Laser Halo Behind Logo
  function createRadialHaloTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 15, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
    grad.addColorStop(0.35, 'rgba(0, 150, 255, 0.55)');
    grad.addColorStop(0.7, 'rgba(255, 190, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(c);
  }

  const haloGeo = new THREE.PlaneGeometry(4.8, 4.8);
  const haloMat = new THREE.MeshBasicMaterial({
    map: createRadialHaloTexture(),
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = -0.05;
  logoMasterGroup.add(haloMesh);

  // Aspect ratio 1024 / 594 = 1.724
  const logoWidth = 3.35;
  const logoHeight = logoWidth / (1024 / 594); // ~1.94
  const logoGeo = new THREE.PlaneGeometry(logoWidth, logoHeight);

  // Main Logo Mesh
  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.25, // Starts faint in standby
    roughness: 0.18,
    metalness: 0.88,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.25,
    alphaTest: 0.02
  });
  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.04;
  logoMasterGroup.add(logoMesh);

  // Additive Holographic Laser Corona Clone
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.08;
  logoGlowMesh.scale.set(1.025, 1.025, 1.025);
  logoMasterGroup.add(logoGlowMesh);

  // Dedicated Logo Surge Light
  const logoSurgeLight = new THREE.PointLight(0x00f0ff, 2.5, 7);
  logoSurgeLight.position.set(0, 0, 0.7);
  logoMasterGroup.add(logoSurgeLight);

  // ------------------------------------------------------------------------
  // 6. INTERACTION STATE & ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = normX * 0.38;
    targetRotX = normY * 0.26;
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
    const delta = clock.getDelta();

    // Smooth Mouse Parallax Lerping
    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;
    masterGroup.rotation.x = currentRotX;
    masterGroup.rotation.y = currentRotY;

    // ----------------------------------------------------------------------
    // SCROLL-DRIVEN CHARGE SURGE & ELECTRIC ACCELERATION
    // ----------------------------------------------------------------------
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    
    // Charge Progress across scroll range (0px -> 280px)
    const chargeProgress = Math.min(1.0, scrollDistance / 280);
    // Smooth power curve for electrical charging surge
    const chargeEase = 1 - Math.pow(1 - chargeProgress, 2.6);

    // 1. Current Velocity Multiplier (surges from 1.0x at idle up to 4.5x on scroll)
    const speedMultiplier = 1.0 + chargeEase * 3.5;

    // 2. Animate Traveling Electricity Pulses along 3D Vector Paths
    const posArray = electronGeo.attributes.position.array;
    for (let i = 0; i < electronCount; i++) {
      const ed = electronData[i];
      ed.progress = (ed.progress + ed.speed * speedMultiplier * 0.02) % 1.0;
      const pt = getPointOnPath(ed.path, ed.progress);
      posArray[i * 3 + 0] = pt.x;
      posArray[i * 3 + 1] = pt.y;
      posArray[i * 3 + 2] = pt.z + Math.sin(elapsedTime * 6.0 + i) * 0.015;
    }
    electronGeo.attributes.position.needsUpdate = true;

    // 3. Circuit Line Glow Intensification
    cyanTraceMat.opacity = 0.45 + chargeEase * 0.50;
    goldTraceMat.opacity = 0.55 + chargeEase * 0.40;

    // 4. Capacitor Radial Charge Ring Fill (0% to 100%)
    const activeBarCount = Math.floor(chargeBars.length * chargeEase);
    for (let b = 0; b < chargeBars.length; b++) {
      const bar = chargeBars[b];
      if (b < activeBarCount) {
        bar.material.emissiveIntensity = 2.5 + Math.sin(elapsedTime * 8.0 + b) * 0.6;
        bar.material.color.setHex(0x00f0ff);
      } else {
        bar.material.emissiveIntensity = 0.15;
        bar.material.color.setHex(0x0a2035);
      }
    }

    // 5. Logo Materialization & 3D Forward Surge
    // Starts faint at scroll=0, then surges forward +2.2 units in Z at full charge!
    logoMasterGroup.position.z = 0.08 + chargeEase * 2.20;
    const logoScale = 0.85 + chargeEase * 0.45; // Scales from 85% to 130%
    logoMasterGroup.scale.set(logoScale, logoScale, logoScale);

    logoMat.opacity = 0.25 + chargeEase * 0.75; // Powers on from 0.25 to 1.0 full opacity
    logoMat.emissiveIntensity = 0.25 + chargeEase * 0.75;
    logoGlowMat.opacity = 0.15 + chargeEase * 0.70;
    haloMat.opacity = 0.18 + chargeEase * 0.65;
    logoSurgeLight.intensity = 2.5 + chargeEase * 6.5;
    coreLight.intensity = 2.2 + chargeEase * 6.0;

    // 6. Page Scroll Down: Smooth fade-out past 320px for seamless section transition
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
main_js = main_js.replace('initShatterEcuScene();', 'initElectricBoardScene();')

# Replace function body
pattern = r'function initShatterEcuScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Replaced with initElectricBoardScene!')
else:
    print('Pattern not matched! Checking file...')
