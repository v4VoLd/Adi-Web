/* ==========================================================================
   ADI PERFORMANCE — MASTER INTERACTIVE ENGINE (main.js)
   Three.js 3D Ring, Text Decrypt, Live Terminal, Dyno Calculator, 3D Tilt & CLI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initScrollReveal();
  initAmbientBackground();
  initScrollHUD();
  initEcuProcessorScene();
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
   3. 3D AUTOMOTIVE ECU MOTHERBOARD & TRICORE PROCESSOR SCENE
   Concept A: High-tech ECU circuit board with Bosch TriCore processor chip.
   On scroll down: The metallic heat-spreader lid de-lids/splits open,
   and the client's ADI Performance logo pops up in 3D space with a glowing aura.
   ========================================================================== */
function initEcuProcessorScene() {
  const canvas = document.getElementById('globe');
  if (!canvas || typeof THREE === 'undefined') return;

  // --------------------------------------------------------------------------
  // 1. PROCEDURAL 4K AUTOMOTIVE MOTHERBOARD PCB TEXTURE
  // --------------------------------------------------------------------------
  function createEcuPcbTexture() {
    const W = 2048;
    const H = 1536;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const cx = W / 2;
    const cy = H / 2;

    // Dark stealth matte carbon substrate
    const bgGrad = ctx.createRadialGradient(cx, cy, 200, cx, cy, W * 0.7);
    bgGrad.addColorStop(0, '#0c1017');
    bgGrad.addColorStop(0.5, '#080b10');
    bgGrad.addColorStop(1.0, '#040608');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Micro-circuit dot matrix ground plane
    ctx.fillStyle = 'rgba(0, 240, 255, 0.04)';
    const dotSpacing = 32;
    for (let x = 32; x < W; x += dotSpacing) {
      for (let y = 32; y < H; y += dotSpacing) {
        ctx.fillRect(x, y, 2.5, 2.5);
      }
    }

    // Outer copper ground isolation barrier border
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, W - 80, H - 80);

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, W - 110, H - 110);

    // Center socket boundary marker
    const sockSize = 560;
    ctx.strokeStyle = 'rgba(255, 208, 0, 0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - sockSize / 2, cy - sockSize / 2, sockSize, sockSize);

    // High-speed parallel bus traces fanning out from socket
    function drawBusLine(startX, startY, midX, midY, endX, endY, color, width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(midX, midY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Via test point at end
      ctx.fillStyle = '#FFD000';
      ctx.beginPath();
      ctx.arc(endX, endY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#080b10';
      ctx.beginPath();
      ctx.arc(endX, endY, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bus clusters (Left & Right)
    for (let i = -6; i <= 6; i++) {
      const yOff = i * 36;
      // Left Bus lines (Gold & Cyan)
      const colorL = (i % 2 === 0) ? 'rgba(255, 208, 0, 0.65)' : 'rgba(0, 240, 255, 0.55)';
      drawBusLine(cx - sockSize / 2, cy + yOff, cx - sockSize / 2 - 180, cy + yOff * 1.3, 120, cy + yOff * 1.6, colorL, 3);

      // Right Bus lines
      const colorR = (i % 2 === 0) ? 'rgba(0, 240, 255, 0.65)' : 'rgba(255, 208, 0, 0.55)';
      drawBusLine(cx + sockSize / 2, cy + yOff, cx + sockSize / 2 + 180, cy + yOff * 1.3, W - 120, cy + yOff * 1.6, colorR, 3);
    }

    // Top & Bottom vertical high-speed differential pairs
    for (let j = -7; j <= 7; j++) {
      const xOff = j * 32;
      const colorT = (j % 3 === 0) ? 'rgba(255, 208, 0, 0.7)' : 'rgba(0, 240, 255, 0.5)';
      drawBusLine(cx + xOff, cy - sockSize / 2, cx + xOff * 1.2, cy - sockSize / 2 - 160, cx + xOff * 1.5, 120, colorT, 3);
      drawBusLine(cx + xOff, cy + sockSize / 2, cx + xOff * 1.2, cy + sockSize / 2 + 160, cx + xOff * 1.5, H - 120, colorT, 3);
    }

    // Automotive Engineering Silkscreen Markings
    ctx.font = 'bold 26px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.letterSpacing = '3px';
    ctx.fillText('BOSCH MG1CS024 // TRICORE SAK-TC297TX 300MHz', 90, 100);

    ctx.font = '19px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.70)';
    ctx.fillText('ISO 14229 UDS CAN-FD SECURITY LAYER [SEED/KEY LOCKED]', 90, 135);
    ctx.fillText('SECURITY FLASH CHECKSUM: 0x8F44A9B2 [VERIFIED]', 90, 165);

    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(255, 208, 0, 0.85)';
    ctx.fillText('ADI PERFORMANCE AUTOMOTIVE ENGINEERING', W - 620, 100);
    ctx.font = '18px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fillText('STAGE 3 CALIBRATION BOARD // AWD DYNO READY', W - 620, 135);
    ctx.fillText('PINOUT: KL30 (+12V) | KL31 (GND) | CAN_H | CAN_L', W - 620, 165);

    // Bottom telemetry status
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
    ctx.fillText('HPFP RAIL: 350 BAR | WASTEGATE PWM: 88% | AFR TARGET: 11.8', 90, H - 90);
    ctx.fillText('ZF 8HP76 CLUTCH PRESSURE: 21 BAR (MAX 1,100 NM)', W - 680, H - 90);

    return new THREE.CanvasTexture(cv);
  }

  // --------------------------------------------------------------------------
  // 2. PROCEDURAL HEAT-SPREADER LID TEXTURES (LEFT & RIGHT WINGS)
  // --------------------------------------------------------------------------
  function createLidTexture(side) {
    const S = 1024;
    const cv = document.createElement('canvas');
    cv.width = S; cv.height = S;
    const ctx = cv.getContext('2d');

    // Brushed dark titanium metal
    const grad = ctx.createLinearGradient(0, 0, S, S);
    grad.addColorStop(0, '#2d333e');
    grad.addColorStop(0.5, '#20252e');
    grad.addColorStop(1, '#181c24');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // Horizontal micro-brush grain
    for (let y = 0; y < S; y += 4) {
      const alpha = Math.random() * 0.08 + 0.02;
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fillRect(0, y, S, 2);
    }

    // Chamfered border bevel
    ctx.strokeStyle = 'rgba(255, 208, 0, 0.55)';
    ctx.lineWidth = 12;
    ctx.strokeRect(20, 20, S - 40, S - 40);

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, S - 80, S - 80);

    // Heat sink laser-cut cooling slots
    ctx.fillStyle = 'rgba(8, 10, 14, 0.85)';
    for (let y = 140; y < S - 200; y += 48) {
      ctx.fillRect(80, y, S - 160, 16);
    }

    // Laser-etched typography
    ctx.font = 'bold 38px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    if (side === 'left') {
      ctx.fillText('ADI PERFORMANCE', S / 2, S - 120);
      ctx.font = 'bold 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFD000';
      ctx.fillText('BOSCH MG1 TRICORE', S / 2, S - 75);
    } else {
      ctx.fillText('STAGE 3 CALIBRATION', S / 2, S - 120);
      ctx.font = 'bold 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#00F0FF';
      ctx.fillText('64-BIT DUAL CORE DIE', S / 2, S - 75);
    }

    return new THREE.CanvasTexture(cv);
  }

  // --------------------------------------------------------------------------
  // 3. THREE.JS SCENE SETUP
  // --------------------------------------------------------------------------
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  // Studio Lighting
  const ambientLight = new THREE.AmbientLight(0x182030, 2.2);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
  keyLight.position.set(-4.5, 5.5, 4.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x5a7090, 1.5);
  fillLight.position.set(4.0, 3.5, 3.0);
  scene.add(fillLight);

  const yellowSpot = new THREE.SpotLight(0xffb800, 4.5, 8.0, Math.PI / 4, 0.45, 1.0);
  yellowSpot.position.set(2.4, 3.0, 3.0);
  scene.add(yellowSpot);

  // --------------------------------------------------------------------------
  // 4. 3D ECU MOTHERBOARD & PROCESSOR ASSEMBLY
  // --------------------------------------------------------------------------
  const baseEcuY = -0.06;
  const ecuGroup = new THREE.Group();
  ecuGroup.rotation.x = 0.44;
  ecuGroup.rotation.y = -0.10;
  ecuGroup.position.set(0, baseEcuY, 0);
  scene.add(ecuGroup);

  // A. Motherboard PCB
  const pcbTex = createEcuPcbTexture();
  pcbTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const pcbMat = new THREE.MeshStandardMaterial({
    map: pcbTex,
    roughness: 0.70,
    metalness: 0.25,
    transparent: true,
    opacity: 0.96
  });
  const pcbMesh = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.2, 0.08), pcbMat);
  pcbMesh.position.set(0, 0, 0);
  ecuGroup.add(pcbMesh);

  // B. Corner Gold Mounting Screws & Washers
  const screwGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.09, 16);
  const screwMat = new THREE.MeshStandardMaterial({ color: 0xffd000, metalness: 0.95, roughness: 0.15 });
  const screwOffsets = [
    [-2.05, 1.45],
    [2.05, 1.45],
    [-2.05, -1.45],
    [2.05, -1.45]
  ];
  screwOffsets.forEach(([sx, sy]) => {
    const sMesh = new THREE.Mesh(screwGeo, screwMat);
    sMesh.rotation.x = Math.PI / 2;
    sMesh.position.set(sx, sy, 0.045);
    ecuGroup.add(sMesh);
  });

  // C. Automotive Wiring Harness Gold Connector Pins
  const pinGeo = new THREE.BoxGeometry(0.04, 0.14, 0.05);
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xffd000, metalness: 0.95, roughness: 0.15 });
  for (let p = -18; p <= 18; p++) {
    const px = p * 0.10;
    // Bottom row pins
    const bPin = new THREE.Mesh(pinGeo, pinMat);
    bPin.position.set(px, -1.58, 0.04);
    ecuGroup.add(bPin);

    // Top row pins
    const tPin = new THREE.Mesh(pinGeo, pinMat);
    tPin.position.set(px, 1.58, 0.04);
    ecuGroup.add(tPin);
  }

  // D. SMD Component Blocks (Capacitors, Inductors & Quartz Clock)
  const capGeo = new THREE.BoxGeometry(0.12, 0.08, 0.06);
  const capMat = new THREE.MeshStandardMaterial({ color: 0x242a34, roughness: 0.4, metalness: 0.6 });
  const smdPositions = [
    [-1.3, 0.7], [-1.3, 0.5], [-1.3, 0.3], [-1.3, -0.3], [-1.3, -0.5], [-1.3, -0.7],
    [1.3, 0.7], [1.3, 0.5], [1.3, 0.3], [1.3, -0.3], [1.3, -0.5], [1.3, -0.7]
  ];
  smdPositions.forEach(([cx, cy]) => {
    const cMesh = new THREE.Mesh(capGeo, capMat);
    cMesh.position.set(cx, cy, 0.06);
    ecuGroup.add(cMesh);
  });

  // Quartz Crystal Oscillator (Silver Can)
  const oscGeo = new THREE.BoxGeometry(0.35, 0.18, 0.08);
  const oscMat = new THREE.MeshStandardMaterial({ color: 0xdde4ee, metalness: 0.95, roughness: 0.1 });
  const oscMesh = new THREE.Mesh(oscGeo, oscMat);
  oscMesh.position.set(1.45, 0.0, 0.07);
  ecuGroup.add(oscMesh);

  // E. Central TriCore Processor BGA Socket
  const socketGeo = new THREE.BoxGeometry(2.0, 2.0, 0.06);
  const socketMat = new THREE.MeshStandardMaterial({ color: 0x141820, metalness: 0.8, roughness: 0.3 });
  const socketMesh = new THREE.Mesh(socketGeo, socketMat);
  socketMesh.position.set(0, 0, 0.06);
  ecuGroup.add(socketMesh);

  // Silicon Substrate Die
  const dieGeo = new THREE.BoxGeometry(1.65, 1.65, 0.04);
  const dieMat = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.1, metalness: 0.95 });
  const dieMesh = new THREE.Mesh(dieGeo, dieMat);
  dieMesh.position.set(0, 0, 0.09);
  ecuGroup.add(dieMesh);

  // F. De-Lidding Metallic Heat-Spreader Wings (Left & Right halves)
  const wingGeo = new THREE.BoxGeometry(0.78, 1.60, 0.06);
  const leftLidMat = new THREE.MeshStandardMaterial({
    map: createLidTexture('left'),
    metalness: 0.85,
    roughness: 0.30
  });
  const rightLidMat = new THREE.MeshStandardMaterial({
    map: createLidTexture('right'),
    metalness: 0.85,
    roughness: 0.30
  });

  const leftWing = new THREE.Mesh(wingGeo, leftLidMat);
  leftWing.position.set(-0.40, 0, 0.12);
  ecuGroup.add(leftWing);

  const rightWing = new THREE.Mesh(wingGeo, rightLidMat);
  rightWing.position.set(0.40, 0, 0.12);
  ecuGroup.add(rightWing);

  // G. Holographic Client Logo Assembly (Pops Up on Scroll!)
  const logoGroup = new THREE.Group();
  logoGroup.position.set(0, 0, 0.08);
  logoGroup.scale.set(0.65, 0.65, 0.65);
  ecuGroup.add(logoGroup);

  const textureLoader = new THREE.TextureLoader();
  const logoTex = textureLoader.load('assets/logo.png');
  logoTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTex,
    transparent: true,
    roughness: 0.20,
    metalness: 0.40,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.35,
    depthWrite: false
  });
  // 1024x594 aspect ratio -> 2.20 x 1.28
  const logoGeo = new THREE.PlaneGeometry(2.20, 1.28);
  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.set(0, 0, 0.01);
  logoGroup.add(logoMesh);

  // Holographic Laser Crosshair Framing Reticle
  const reticleMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.75 });
  const reticlePts = [
    new THREE.Vector3(-1.15, 0.68, 0.02), new THREE.Vector3(-0.95, 0.68, 0.02),
    new THREE.Vector3(-1.15, 0.68, 0.02), new THREE.Vector3(-1.15, 0.48, 0.02),
    new THREE.Vector3(1.15, 0.68, 0.02), new THREE.Vector3(0.95, 0.68, 0.02),
    new THREE.Vector3(1.15, 0.68, 0.02), new THREE.Vector3(1.15, 0.48, 0.02),
    new THREE.Vector3(-1.15, -0.68, 0.02), new THREE.Vector3(-0.95, -0.68, 0.02),
    new THREE.Vector3(-1.15, -0.68, 0.02), new THREE.Vector3(-1.15, -0.48, 0.02),
    new THREE.Vector3(1.15, -0.68, 0.02), new THREE.Vector3(0.95, -0.68, 0.02),
    new THREE.Vector3(1.15, -0.68, 0.02), new THREE.Vector3(1.15, -0.48, 0.02)
  ];
  const reticleGeo = new THREE.BufferGeometry().setFromPoints(reticlePts);
  const reticleLines = new THREE.LineSegments(reticleGeo, reticleMat);
  logoGroup.add(reticleLines);

  // Dynamic Neon Point Light that rises with the logo
  const logoGlowLight = new THREE.PointLight(0x00f0ff, 3.2, 3.5);
  logoGlowLight.position.set(0, 0, 0.35);
  logoGroup.add(logoGlowLight);

  // H. Dynamic Circuit Trace Data Pulses (40 particles flowing along buses)
  const pulseCount = 36;
  const pulseGeo = new THREE.BufferGeometry();
  const pulsePositions = new Float32Array(pulseCount * 3);
  const pulseSpeeds = new Float32Array(pulseCount);
  const pulseOffsets = new Float32Array(pulseCount);

  for (let i = 0; i < pulseCount; i++) {
    pulsePositions[i * 3] = (Math.random() - 0.5) * 3.8;
    pulsePositions[i * 3 + 1] = (Math.random() - 0.5) * 2.6;
    pulsePositions[i * 3 + 2] = 0.065;
    pulseSpeeds[i] = 0.4 + Math.random() * 0.8;
    pulseOffsets[i] = Math.random() * Math.PI * 2;
  }
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));

  const pulseMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.045,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  });
  const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
  ecuGroup.add(pulsePoints);

  // --------------------------------------------------------------------------
  // 5. INTERACTIVE MOUSE PARALLAX & SCROLL LOGO POP-UP ENGINE
  // --------------------------------------------------------------------------
  let mouseX = 0;
  let mouseY = 0;
  let targetRotX = 0.44;
  let targetRotY = -0.10;

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;
    mouseX = nx;
    mouseY = ny;

    targetRotX = 0.44 + ny * 0.28;
    targetRotY = -0.10 + nx * 0.35;
  }, { passive: true });

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    const scrollDistance = window.scrollY;

    // A. Parallax Smooth Damping
    ecuGroup.rotation.x += (targetRotX - ecuGroup.rotation.x) * 0.06;
    ecuGroup.rotation.y += (targetRotY - ecuGroup.rotation.y) * 0.06;

    // B. Scroll-Driven De-Lid & Logo Pop-Up Animation
    // Scroll progress 0 to 300px drives the mechanical lid opening & logo emergence
    const popProgress = Math.min(1.0, scrollDistance / 280);
    const popEase = 1 - Math.pow(1 - popProgress, 2.8);

    // Lid Wings Slide Open Horizontally & Elevate Slightly
    leftWing.position.x = -0.40 - popEase * 1.15;
    rightWing.position.x = 0.40 + popEase * 1.15;
    leftWing.position.z = 0.12 + popEase * 0.45;
    rightWing.position.z = 0.12 + popEase * 0.45;
    leftWing.rotation.y = -popEase * 0.22;
    rightWing.rotation.y = popEase * 0.22;

    // Logo Pops Up Towards User in 3D Space!
    logoGroup.position.z = 0.08 + popEase * 1.85; // Elevates 1.85 units in Z
    const logoScale = 0.65 + popEase * 0.65;     // Scales up from 0.65 to 1.30
    logoGroup.scale.set(logoScale, logoScale, logoScale);
    logoMat.opacity = 0.35 + popEase * 0.65;
    logoMat.emissiveIntensity = 0.35 + popEase * 0.85;
    logoGlowLight.intensity = 2.0 + popEase * 3.5;

    // C. Section Transition Fade (Past 300px, docks cleanly into terminal)
    const fadeProgress = Math.min(1.0, Math.max(0, (scrollDistance - 280) / 260));
    const fade = Math.max(0, 1 - Math.pow(fadeProgress, 1.4));

    if (fade <= 0.001) {
      renderer.clear();
      return;
    }

    ecuGroup.position.y = baseEcuY - scrollDistance * 0.0035;
    pcbMat.opacity = 0.96 * fade;
    leftLidMat.opacity = fade;
    rightLidMat.opacity = fade;
    logoMat.opacity = (0.35 + popEase * 0.65) * fade;

    // D. Animate Circuit Trace Data Pulses
    const positions = pulseGeo.attributes.position.array;
    for (let i = 0; i < pulseCount; i++) {
      // Flow towards socket (cx, cy)
      const px = positions[i * 3];
      const py = positions[i * 3 + 1];
      const dist = Math.sqrt(px * px + py * py);
      if (dist < 0.25 || dist > 2.2) {
        // Reset to board margin
        const angle = Math.random() * Math.PI * 2;
        const rad = 1.6 + Math.random() * 0.5;
        positions[i * 3] = Math.cos(angle) * rad;
        positions[i * 3 + 1] = Math.sin(angle) * rad;
      } else {
        // Move towards center
        positions[i * 3] -= (px / dist) * 0.018 * pulseSpeeds[i];
        positions[i * 3 + 1] -= (py / dist) * 0.018 * pulseSpeeds[i];
      }
    }
    pulseGeo.attributes.position.needsUpdate = true;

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