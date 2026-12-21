import re

shader_scene_code = '''// --------------------------------------------------------------------------
// PHOTOREALISTIC 3D STUDIO ECU MODULE WITH INTERACTIVE DEPTH PARALLAX
// Commercial 8K CGI studio render with real-time 3D displacement,
// mouse-tracked metallic specular sheen, and scroll-driven holographic laser scan
// --------------------------------------------------------------------------
function initPhotorealEcuScene() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;

  const hero = document.getElementById('hero') || document.body;
  let width = hero.clientWidth || window.innerWidth;
  let height = hero.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 1;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const textureLoader = new THREE.TextureLoader();
  const beautyTexture = textureLoader.load('assets/ecu_hero_beauty.jpg');
  const depthTexture = textureLoader.load('assets/ecu_hero_depth.png');

  beautyTexture.generateMipmaps = true;
  beautyTexture.minFilter = THREE.LinearMipmapLinearFilter;
  beautyTexture.magFilter = THREE.LinearFilter;

  // Custom 3D Depth-Parallax & Real-Time Metallic Lighting Shader
  const uniforms = {
    uTexture: { value: beautyTexture },
    uDepthMap: { value: depthTexture },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uTargetMouse: { value: new THREE.Vector2(0, 0) },
    uParallax: { value: 0.045 },
    uScrollProgress: { value: 0.0 },
    uTime: { value: 0.0 },
    uAspect: { value: width / height },
    uImageAspect: { value: 1376.0 / 768.0 }
  };

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform sampler2D uTexture;
    uniform sampler2D uDepthMap;
    uniform vec2 uMouse;
    uniform float uParallax;
    uniform float uScrollProgress;
    uniform float uTime;
    uniform float uAspect;
    uniform float uImageAspect;
    varying vec2 vUv;

    void main() {
      // Calculate cover UV coordinates to preserve 16:9 ratio cleanly across viewports
      vec2 sUv = vUv;
      if (uAspect > uImageAspect) {
        float scale = uImageAspect / uAspect;
        sUv.y = 0.5 + (sUv.y - 0.5) * scale;
      } else {
        float scale = uAspect / uImageAspect;
        sUv.x = 0.5 + (sUv.x - 0.5) * scale;
      }

      // Sample depth map (brightness = elevation towards camera)
      float depth = texture2D(uDepthMap, sUv).r;

      // Parallax displacement: higher elevation shifts more with mouse movement
      vec2 displacement = uMouse * (depth - 0.45) * uParallax;

      // Scroll zoom/pop effect: central chip surges forward
      vec2 center = vec2(0.5, 0.48);
      vec2 zoomUv = center + (sUv - center) / (1.0 + uScrollProgress * 0.28);
      vec2 finalUv = zoomUv + displacement;
      finalUv = clamp(finalUv, 0.002, 0.998);

      vec4 color = texture2D(uTexture, finalUv);

      // Real-time specular sheen tracking mouse cursor position
      vec2 lightPos = vec2(0.5) + uMouse * 0.35;
      float distToLight = length(sUv - lightPos);
      float sheen = pow(max(0.0, 1.0 - distToLight * 1.4), 3.2) * depth * 0.42;
      color.rgb += vec3(0.0, 0.92, 1.0) * sheen * 0.70; // Electric Cyan specular
      color.rgb += vec3(1.0, 0.80, 0.20) * sheen * 0.35; // Championship Gold specular

      // Scroll-triggered holographic laser scan beam
      if (uScrollProgress > 0.02) {
        float scanY = fract(uTime * 0.9);
        float scanDist = abs(sUv.y - scanY);
        if (scanDist < 0.035 && depth > 0.55) {
          float scanIntensity = (1.0 - scanDist / 0.035) * uScrollProgress;
          color.rgb += vec3(0.0, 1.0, 0.95) * scanIntensity * 0.65;
        }
        // Holographic core pop-up glow on central logo
        if (depth > 0.72) {
          color.rgb += vec3(0.0, 0.85, 1.0) * (uScrollProgress * 0.42);
        }
      }

      // Vignette blend into dark hero background (#020712)
      vec2 vignetteUv = vUv * (1.0 - vUv.yx);
      float vignette = vignetteUv.x * vignetteUv.y * 15.0;
      vignette = clamp(pow(vignette, 0.35), 0.0, 1.0);
      color.rgb *= vignette;

      gl_FragColor = color;
    }
  `;

  const material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms: uniforms,
    depthTest: false,
    depthWrite: false
  });

  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Mouse Parallax Listener
  function onMouseMove(e) {
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = -(e.clientY / window.innerHeight) * 2 + 1;
    uniforms.uTargetMouse.value.set(normX * 0.65, normY * 0.45);
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

  // Resize Listener
  function onWindowResize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    uniforms.uAspect.value = width / height;
  }
  window.addEventListener('resize', onWindowResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();
    uniforms.uTime.value = elapsedTime;

    // Smooth Damped Mouse Lerping
    uniforms.uMouse.value.lerp(uniforms.uTargetMouse.value, 0.06);

    // Scroll Progress
    const scrollDistance = window.scrollY || window.pageYOffset || 0;
    const popProgress = Math.min(1.0, scrollDistance / 280);
    // Smooth mechanical ease
    const popEase = 1 - Math.pow(1 - popProgress, 2.5);
    uniforms.uScrollProgress.value = popEase;

    // Fade out smoothly past 300px for section transition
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
main_js = main_js.replace('initLogoGyroscopeScene();', 'initPhotorealEcuScene();')

# Replace function body
pattern = r'function initLogoGyroscopeScene\(\)\s*\{[\s\S]*?\n  animate\(\);\s*\n\}'
match = re.search(pattern, main_js)
if match:
    main_js = main_js[:match.start()] + shader_scene_code + main_js[match.end():]
    with open(r'C:\Users\Vold\.gemini\antigravity\scratch\bat-tuning-website\main.js', 'w', encoding='utf-8') as f:
        f.write(main_js)
    print('SUCCESS: Replaced with initPhotorealEcuScene!')
else:
    print('ERROR: Could not find initLogoGyroscopeScene pattern!')
