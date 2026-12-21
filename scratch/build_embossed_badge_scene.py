import re

scene_code = '''// --------------------------------------------------------------------------
// 3D SCULPTED FORGED-CARBON & CHAMPIONSHIP GOLD AUTOMOTIVE HOOD BADGE
// Physical supercar emblem with extruded forged-carbon shield plate,
// beveled gold rim, 3D normal-mapped embossed GT logo, and dynamic studio lighting
// --------------------------------------------------------------------------
function initEmbossedBadgeScene() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020712, 0.038);

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 0, 8.0);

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
  const ambientLight = new THREE.AmbientLight(0x0a1424, 1.6);
  scene.add(ambientLight);

  // Directional key light for crisp metallic bevel highlights
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
  keyLight.position.set(4.5, 6.5, 5.5);
  scene.add(keyLight);

  // Warm motorsport gold rim light
  const goldRimLight = new THREE.PointLight(0xffb800, 3.5, 12);
  goldRimLight.position.set(-4.5, -2.5, 2.5);
  scene.add(goldRimLight);

  // Cool cyan accent fill light
  const cyanFillLight = new THREE.PointLight(0x00f0ff, 3.0, 14);
  cyanFillLight.position.set(4.0, -3.0, 3.0);
  scene.add(cyanFillLight);

  // Dynamic Mouse-Tracked Studio Specular Light (glides across metal bevels)
  const mouseSpecularLight = new THREE.PointLight(0xffffff, 2.5, 6);
  mouseSpecularLight.position.set(0, 0, 2.8);
  scene.add(mouseSpecularLight);

  // MASTER BADGE GROUP (Tilts with mouse parallax)
  const badgeMasterGroup = new THREE.Group();
  scene.add(badgeMasterGroup);

  const isMobile = window.innerWidth < 768;
  badgeMasterGroup.position.set(0, isMobile ? 0.35 : 0.05, 0);

  // ------------------------------------------------------------------------
  // 1. FORGED-CARBON & CHAMPIONSHIP GOLD SHIELD CREST
  // ------------------------------------------------------------------------
  const textureLoader = new THREE.TextureLoader();

  const carbonTex = textureLoader.load('assets/forged_carbon.jpg');
  carbonTex.wrapS = THREE.RepeatWrapping;
  carbonTex.wrapT = THREE.RepeatWrapping;
  carbonTex.repeat.set(1.5, 1.5);

  // Create Aerodynamic Supercar Crest Silhouette Shape
  const shieldShape = new THREE.Shape();
  const sw = 2.45; // Half width top
  const sh = 2.70; // Half height

  shieldShape.moveTo(-sw, sh * 0.75);
  shieldShape.lineTo(-sw, sh * 0.35);
  shieldShape.bezierCurveTo(-sw, -sh * 0.35, -sw * 0.55, -sh * 0.85, 0, -sh);
  shieldShape.bezierCurveTo(sw * 0.55, -sh * 0.85, sw, -sh * 0.35, sw, sh * 0.35);
  shieldShape.lineTo(sw, sh * 0.75);
  shieldShape.bezierCurveTo(sw, sh * 0.95, sw * 0.75, sh, 0, sh * 1.03);
  shieldShape.bezierCurveTo(-sw * 0.75, sh, -sw, sh * 0.95, -sw, sh * 0.75);

  // Extrude Settings for physical 3D thickness and beveled chamfer
  const extrudeSettings = {
    steps: 1,
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelOffset: 0,
    bevelSegments: 4
  };

  const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, extrudeSettings);
  shieldGeo.center();

  // Forged Carbon Material with High-Gloss Clearcoat
  const carbonMat = new THREE.MeshPhysicalMaterial({
    map: carbonTex,
    color: 0x181e28,
    metalness: 0.85,
    roughness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    reflectivity: 0.9
  });
  const shieldMesh = new THREE.Mesh(shieldGeo, carbonMat);
  badgeMasterGroup.add(shieldMesh);

  // Championship Gold Beveled Rim Frame
  const rimExtrudeSettings = {
    steps: 1,
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.08,
    bevelOffset: 0.03,
    bevelSegments: 3
  };
  const rimGeo = new THREE.ExtrudeGeometry(shieldShape, rimExtrudeSettings);
  rimGeo.center();

  const goldRimMat = new THREE.MeshStandardMaterial({
    color: 0xf6c035,
    metalness: 0.98,
    roughness: 0.12,
    emissive: 0x6e4e00,
    emissiveIntensity: 0.35
  });
  const rimMesh = new THREE.Mesh(rimGeo, goldRimMat);
  rimMesh.scale.set(1.025, 1.025, 1.02);
  rimMesh.position.z = -0.02;
  badgeMasterGroup.add(rimMesh);

  // 4 Hex Countersunk Titanium Screws
  const hexScrewGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.08, 6);
  hexScrewGeo.rotateX(Math.PI / 2);
  const hexScrewMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.96,
    roughness: 0.18
  });

  const screwPositions = [
    [-sw * 0.75, sh * 0.72],
    [sw * 0.75, sh * 0.72],
    [-sw * 0.55, -sh * 0.35],
    [sw * 0.55, -sh * 0.35]
  ];
  screwPositions.forEach(([x, y]) => {
    const screw = new THREE.Mesh(hexScrewGeo, hexScrewMat);
    screw.position.set(x, y, 0.18);
    badgeMasterGroup.add(screw);
  });

  // ------------------------------------------------------------------------
  // 2. EMBOSSED 3D CLIENT LOGO (BRUSHED CHROME & GOLD INLAY)
  // Powered by Normal Map & Metalness Map for authentic 3D specular relief
  // ------------------------------------------------------------------------
  const logoTexture = textureLoader.load('assets/logo.png');
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  const normalMap = textureLoader.load('assets/logo_normal.png');
  normalMap.generateMipmaps = true;

  const metalMap = textureLoader.load('assets/logo_metal.png');

  // Exact native aspect ratio 1024 / 594 = 1.724
  const logoWidth = 3.35;
  const logoHeight = logoWidth / (1024 / 594); // ~1.94
  const logoGeo = new THREE.PlaneGeometry(logoWidth, logoHeight, 64, 64);

  // High-End Embossed Material: Chrome car body, gold flag, normal-mapped depth
  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    normalMap: normalMap,
    normalScale: new THREE.Vector2(2.8, 2.8),
    roughnessMap: metalMap,
    metalness: 0.92,
    roughness: 0.16,
    transparent: true,
    alphaTest: 0.03,
    emissive: 0x00d2ff,
    emissiveIntensity: 0.32
  });

  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.position.z = 0.22;
  badgeMasterGroup.add(logoMesh);

  // Subtle additive cyan/gold halo aura behind emblem
  function createBadgeHaloTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.90)');
    grad.addColorStop(0.35, 'rgba(0, 140, 255, 0.40)');
    grad.addColorStop(0.70, 'rgba(246, 192, 53, 0.15)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(c);
  }

  const haloGeo = new THREE.PlaneGeometry(5.2, 5.2);
  const haloMat = new THREE.MeshBasicMaterial({
    map: createBadgeHaloTexture(),
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = 0.12;
  badgeMasterGroup.add(haloMesh);

  // Subtle background atmospheric dust motes
  const pCount = 180;
  const pPos = new Float32Array(pCount * 3);
  const pCols = new Float32Array(pCount * 3);
  const cCyan = new THREE.Color(0x00f0ff);
  const cGold = new THREE.Color(0xffb800);

  for (let i = 0; i < pCount; i++) {
    pPos[i * 3 + 0] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pPos[i * 3 + 2] = -1.5 + Math.random() * 5.0;

    const col = Math.random() > 0.4 ? cCyan : cGold;
    pCols[i * 3 + 0] = col.r;
    pCols[i * 3 + 1] = col.g;
    pCols[i * 3 + 2] = col.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const pMesh = new THREE.Points(pGeo, pMat);
  scene.add(pMesh);

  // ------------------------------------------------------------------------
  // 3. INTERACTION & ANIMATION LOOP
  // ------------------------------------------------------------------------
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotY = normX * 0.45;
    targetRotX = normY * 0.32;

    // Track mouse specular light across badge face
    mouseSpecularLight.position.x = normX * 3.5;
    mouseSpecularLight.position.y = normY * 2.5;
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

  function onWindowResize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    const mobile = window.innerWidth < 768;
    badgeMasterGroup.position.y = mobile ? 0.35 : 0.05;
  }
  window.addEventListener('resize', onWindowResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Smooth Damped Mouse Parallax Lerping
    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;

    // Gentle breathing float
    const floatY = Math.sin(elapsedTime * 1.5) * 0.04;
    const floatRotZ = Math.sin(elapsedTime * 1.2) * 0.02;

    // ----------------------------------------------------------------------
    // SCROLL-DRIVEN PERSPECTIVE TILT & 3D ELEVATION
    // ----------------------------------------------------------------------
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    const popProgress = Math.min(1.0, scrollDistance / 280);
    const pEase = 1 - Math.pow(1 - popProgress, 2.5);

    // Dynamic 3D Perspective Rotation on Scroll
    badgeMasterGroup.rotation.x = currentRotX + pEase * 0.28;
    badgeMasterGroup.rotation.y = currentRotY - pEase * 0.38;
    badgeMasterGroup.rotation.z = floatRotZ + pEase * 0.08;

    // Elevate forward in Z towards camera (+2.15 units)
    badgeMasterGroup.position.z = pEase * 2.15;
    badgeMasterGroup.position.y = (isMobile ? 0.35 : 0.05) + floatY;

    const badgeScale = 1.0 + pEase * 0.28;
    badgeMasterGroup.scale.set(badgeScale, badgeScale, badgeScale);

    // Light Flares on Scroll Surge
    mouseSpecularLight.intensity = 2.5 + pEase * 4.0;
    cyanFillLight.intensity = 3.0 + pEase * 4.5;
    goldRimLight.intensity = 3.5 + pEase * 4.5;
    logoMat.emissiveIntensity = 0.32 + pEase * 0.55;
    haloMat.opacity = 0.45 + pEase * 0.45;

    // Atmospheric dust slow drift
    pMesh.rotation.y = elapsedTime * 0.02;

    // Page Scroll Down: Smooth fade-out past 300px for seamless section transition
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
main_js = main_js.replace('initMetalRingGlobe();', 'initEmbossedBadgeScene();')

# Replace function body of initMetalRingGlobe with initEmbossedBadgeScene
pattern = r'function initMetalRingGlobe\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Injected initEmbossedBadgeScene into main.js!')
else:
    print('Pattern not matched! Checking file...')
