import re

scene_code = '''// --------------------------------------------------------------------------
// 3D MECHANICAL SHATTER & DE-LID ECU MODULE SCENE
// At scroll = 0: High-end photorealistic 8K automotive ECU casing locked shut
// On scroll down: ECU mechanically shatters / opens in 3D perspective layers,
// erupting with cyan energy sparks, revealing the illuminated client GT logo
// --------------------------------------------------------------------------
function initShatterEcuScene() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020712, 0.040);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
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
  renderer.toneMappingExposure = 1.30;

  // --- LIGHTING ---
  const ambientLight = new THREE.AmbientLight(0x091424, 1.8);
  scene.add(ambientLight);

  // Directional key light for metal reflections on titanium panels
  const dirLight = new THREE.DirectionalLight(0xffffff, 2.4);
  dirLight.position.set(4, 7, 6);
  scene.add(dirLight);

  // Warm motorsport gold rim light
  const goldLight = new THREE.PointLight(0xffb800, 3.0, 14);
  goldLight.position.set(-5, -3, 2.5);
  scene.add(goldLight);

  // Intense internal cyan core point light (bursts out when ECU opens)
  const coreLight = new THREE.PointLight(0x00f0ff, 2.0, 16);
  coreLight.position.set(0, 0, 0.2);
  scene.add(coreLight);

  // MASTER ANCHOR GROUP (Tilt with mouse parallax)
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  const isMobile = window.innerWidth < 768;
  masterGroup.position.set(0, isMobile ? 0.35 : 0.05, 0);

  // ------------------------------------------------------------------------
  // 1. INTERNAL CHAMBER & OFFICIAL CLIENT LOGO (Revealed upon opening)
  // ------------------------------------------------------------------------
  const innerChamberGroup = new THREE.Group();
  innerChamberGroup.position.z = -0.15;
  masterGroup.add(innerChamberGroup);

  // Internal Carbon Socket Backing
  const socketGeo = new THREE.PlaneGeometry(5.2, 3.1);
  const socketMat = new THREE.MeshStandardMaterial({
    color: 0x050c18,
    metalness: 0.90,
    roughness: 0.35,
    emissive: 0x010814,
    emissiveIntensity: 0.5
  });
  const socketMesh = new THREE.Mesh(socketGeo, socketMat);
  innerChamberGroup.add(socketMesh);

  // Glowing Circuit Trace Grid on Chamber Floor
  const gridGeo = new THREE.PlaneGeometry(5.0, 2.9, 10, 6);
  const gridMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending
  });
  const gridMesh = new THREE.Mesh(gridGeo, gridMat);
  gridMesh.position.z = 0.02;
  innerChamberGroup.add(gridMesh);

  // Radial Laser Halo Behind Logo
  function createRadialHaloTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
    grad.addColorStop(0.3, 'rgba(0, 150, 255, 0.50)');
    grad.addColorStop(0.65, 'rgba(255, 190, 0, 0.20)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(c);
  }

  const haloGeo = new THREE.PlaneGeometry(4.8, 4.8);
  const haloMat = new THREE.MeshBasicMaterial({
    map: createRadialHaloTexture(),
    transparent: true,
    opacity: 0.40,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = 0.04;
  innerChamberGroup.add(haloMesh);

  // OFFICIAL CLIENT LOGO (assets/logo.png)
  const textureLoader = new THREE.TextureLoader();
  const logoTexture = textureLoader.load('assets/logo.png');
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  // Aspect ratio 1024 / 594 = 1.724
  const logoWidth = 3.35;
  const logoHeight = logoWidth / (1024 / 594); // ~1.94
  const logoGeo = new THREE.PlaneGeometry(logoWidth, logoHeight);

  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    transparent: true,
    roughness: 0.20,
    metalness: 0.85,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.45,
    alphaTest: 0.02
  });

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.08;

  // Holographic bloom rim clone
  const logoGlowMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const logoGlowMesh = new THREE.Mesh(logoGeo, logoGlowMat);
  logoGlowMesh.position.z = 0.12;
  logoGlowMesh.scale.set(1.03, 1.03, 1.03);

  const logoGroup = new THREE.Group();
  logoGroup.add(logoMesh, logoGlowMesh);
  innerChamberGroup.add(logoGroup);

  // Dedicated point light attached to logo
  const logoLight = new THREE.PointLight(0x00f0ff, 3.0, 7);
  logoLight.position.set(0, 0, 0.6);
  logoGroup.add(logoLight);

  // ------------------------------------------------------------------------
  // 2. THE PHOTOREALISTIC 3D ECU CASING (4 MECHANICAL SHATTER PANELS)
  // Seamlessly locked together at rest; mechanically split apart on scroll
  // ------------------------------------------------------------------------
  const ecuTexture = textureLoader.load('assets/ecu_hero_beauty.jpg');
  ecuTexture.generateMipmaps = true;
  ecuTexture.minFilter = THREE.LinearMipmapLinearFilter;
  ecuTexture.magFilter = THREE.LinearFilter;

  const totalW = 6.4;
  const totalH = totalW / (1376 / 768); // ~3.575
  const pw = totalW / 2; // 3.2
  const ph = totalH / 2; // ~1.787

  // Helper to build a beveled quadrant panel with 3D physical backing
  function createEcuQuadrant(uMin, uMax, vMin, vMax) {
    const group = new THREE.Group();

    // 1. Front photoreal face
    const faceGeo = new THREE.PlaneGeometry(pw, ph);
    const uvs = new Float32Array([
      uMin, vMax,
      uMax, vMax,
      uMin, vMin,
      uMax, vMin
    ]);
    faceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    const faceMat = new THREE.MeshStandardMaterial({
      map: ecuTexture,
      roughness: 0.28,
      metalness: 0.88,
      emissive: 0x001525,
      emissiveIntensity: 0.3
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.z = 0.05;
    group.add(faceMesh);

    // 2. Physical 3D CNC Billet Titanium Backing Plate (provides real panel thickness)
    const backGeo = new THREE.BoxGeometry(pw * 0.998, ph * 0.998, 0.09);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x0a121e,
      metalness: 0.95,
      roughness: 0.22,
      emissive: 0x040810,
      emissiveIntensity: 0.4
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.z = 0.0;
    group.add(backMesh);

    // 3. Chamfered gold edge line along the internal fracture seams
    const chamferMat = new THREE.MeshStandardMaterial({
      color: 0xf5b700,
      metalness: 0.96,
      roughness: 0.18,
      emissive: 0x7a5800,
      emissiveIntensity: 0.5
    });
    const lineX = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.02, 0.10), chamferMat);
    const lineY = new THREE.Mesh(new THREE.BoxGeometry(0.02, ph, 0.10), chamferMat);
    group.add(lineX, lineY);

    return group;
  }

  // 4 Quadrants
  // Top-Left (TL)
  const panelTL = createEcuQuadrant(0.0, 0.5, 0.5, 1.0);
  const restTL = { x: -pw / 2, y: ph / 2, z: 0.08 };
  panelTL.position.set(restTL.x, restTL.y, restTL.z);
  masterGroup.add(panelTL);

  // Top-Right (TR)
  const panelTR = createEcuQuadrant(0.5, 1.0, 0.5, 1.0);
  const restTR = { x: pw / 2, y: ph / 2, z: 0.08 };
  panelTR.position.set(restTR.x, restTR.y, restTR.z);
  masterGroup.add(panelTR);

  // Bottom-Left (BL)
  const panelBL = createEcuQuadrant(0.0, 0.5, 0.0, 0.5);
  const restBL = { x: -pw / 2, y: -ph / 2, z: 0.08 };
  panelBL.position.set(restBL.x, restBL.y, restBL.z);
  masterGroup.add(panelBL);

  // Bottom-Right (BR)
  const panelBR = createEcuQuadrant(0.5, 1.0, 0.0, 0.5);
  const restBR = { x: pw / 2, y: -ph / 2, z: 0.08 };
  panelBR.position.set(restBR.x, restBR.y, restBR.z);
  masterGroup.add(panelBR);

  // ------------------------------------------------------------------------
  // 3. EXPLOSIVE SEAM SPARK & ENERGY PARTICLES (Erupt on shatter/opening)
  // ------------------------------------------------------------------------
  const sparkCount = 140;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVels = [];
  const sparkColors = new Float32Array(sparkCount * 3);

  const cCyan = new THREE.Color(0x00f0ff);
  const cGold = new THREE.Color(0xffb800);

  for (let i = 0; i < sparkCount; i++) {
    // Start along the cross seams
    const onVertical = Math.random() > 0.5;
    if (onVertical) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 0.12;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * totalH;
    } else {
      sparkPos[i * 3] = (Math.random() - 0.5) * totalW;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
    }
    sparkPos[i * 3 + 2] = 0.10 + Math.random() * 0.15;

    // Outward radial velocity
    const angle = Math.atan2(sparkPos[i * 3 + 1], sparkPos[i * 3]);
    const speed = 1.2 + Math.random() * 2.8;
    sparkVels.push({
      x: Math.cos(angle) * speed,
      y: Math.sin(angle) * speed,
      z: 0.8 + Math.random() * 2.2
    });

    const col = Math.random() > 0.35 ? cCyan : cGold;
    sparkColors[i * 3] = col.r;
    sparkColors[i * 3 + 1] = col.g;
    sparkColors[i * 3 + 2] = col.b;
  }

  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

  const sparkMat = new THREE.PointsMaterial({
    size: 0.065,
    vertexColors: true,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const sparkMesh = new THREE.Points(sparkGeo, sparkMat);
  masterGroup.add(sparkMesh);

  // ------------------------------------------------------------------------
  // 4. INTERACTION STATE & ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = normX * 0.40;
    targetRotX = normY * 0.28;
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

    // Smooth Mouse Parallax Lerping
    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;
    masterGroup.rotation.x = currentRotX;
    masterGroup.rotation.y = currentRotY;

    // ----------------------------------------------------------------------
    // SCROLL-DRIVEN MECHANICAL SHATTER / OPENING
    // ----------------------------------------------------------------------
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    
    // Complete shatter opening across 0px -> 280px scroll
    const popProgress = Math.min(1.0, scrollDistance / 280);
    // Non-linear mechanical hydraulic easing curve
    const pEase = 1 - Math.pow(1 - popProgress, 2.5);

    // 1. Four Panels Blast / Slide Outward in 3D Space
    // Top-Left Panel
    panelTL.position.x = restTL.x - pEase * 2.30;
    panelTL.position.y = restTL.y + pEase * 1.35;
    panelTL.position.z = restTL.z + pEase * 0.45;
    panelTL.rotation.y = -pEase * 0.35;
    panelTL.rotation.x = pEase * 0.25;
    panelTL.rotation.z = -pEase * 0.15;

    // Top-Right Panel
    panelTR.position.x = restTR.x + pEase * 2.30;
    panelTR.position.y = restTR.y + pEase * 1.35;
    panelTR.position.z = restTR.z + pEase * 0.45;
    panelTR.rotation.y = pEase * 0.35;
    panelTR.rotation.x = pEase * 0.25;
    panelTR.rotation.z = pEase * 0.15;

    // Bottom-Left Panel
    panelBL.position.x = restBL.x - pEase * 2.30;
    panelBL.position.y = restBL.y - pEase * 1.35;
    panelBL.position.z = restBL.z + pEase * 0.45;
    panelBL.rotation.y = -pEase * 0.35;
    panelBL.rotation.x = -pEase * 0.25;
    panelBL.rotation.z = pEase * 0.15;

    // Bottom-Right Panel
    panelBR.position.x = restBR.x + pEase * 2.30;
    panelBR.position.y = restBR.y - pEase * 1.35;
    panelBR.position.z = restBR.z + pEase * 0.45;
    panelBR.rotation.y = pEase * 0.35;
    panelBR.rotation.x = -pEase * 0.25;
    panelBR.rotation.z = -pEase * 0.15;

    // 2. Client Logo Surges Forward from Core Chamber
    logoGroup.position.z = -0.10 + pEase * 2.35; // Elevates +2.35 units toward camera
    const logoScale = 0.85 + pEase * 0.50;      // Scales up to 1.35x
    logoGroup.scale.set(logoScale, logoScale, logoScale);
    logoLight.intensity = 2.0 + pEase * 6.5;
    coreLight.intensity = 2.0 + pEase * 6.0;
    haloMat.opacity = 0.35 + pEase * 0.55;

    // 3. Spark Burst Dynamics
    if (pEase > 0.05 && pEase < 0.95) {
      sparkMat.opacity = Math.sin(pEase * Math.PI) * 0.90;
      const positions = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        const vel = sparkVels[i];
        positions[i * 3 + 0] = sparkPos[i * 3 + 0] + vel.x * pEase;
        positions[i * 3 + 1] = sparkPos[i * 3 + 1] + vel.y * pEase;
        positions[i * 3 + 2] = sparkPos[i * 3 + 2] + vel.z * pEase;
      }
      sparkGeo.attributes.position.needsUpdate = true;
    } else {
      sparkMat.opacity = 0.0;
    }

    // 4. Page Scroll Down: Smooth fade-out past 320px for seamless section transition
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
main_js = main_js.replace('initPhotorealEcuScene();', 'initShatterEcuScene();')

# Replace function body
pattern = r'function initPhotorealEcuScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Injected initShatterEcuScene into main.js!')
else:
    print('Pattern not matched! Checking file...')
