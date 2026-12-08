import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Pre-allocated math helpers for zero GC in render loop
const _vec2 = new THREE.Vector2();
const _targetRotation = new THREE.Vector2();
const _currentRotation = new THREE.Vector2();

/**
 * Procedurally generates a high-definition fabric weave normal/bump map
 */
function createFabricTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);

    // Diagonal twill weave pattern
    const patternSize = 8;
    for (let x = 0; x < 512; x += patternSize) {
      for (let y = 0; y < 512; y += patternSize) {
        const isWeft = ((x + y) / patternSize) % 2 === 0;
        ctx.fillStyle = isWeft ? '#959595' : '#6b6b6b';
        ctx.fillRect(x, y, patternSize - 1, patternSize - 1);
      }
    }

    // Subtle micro noise for organic cotton/nylon grain
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 16;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(12, 12);
  return texture;
}

/**
 * Creates a composite 3D architectural streetwear garment (Hoodie/Puffer Armor)
 */
export function createStreetwearGarment(type: 'hoodie' | 'puffer' = 'puffer'): {
  group: THREE.Group;
  materials: {
    shell: THREE.MeshStandardMaterial;
    hardware: THREE.MeshStandardMaterial;
    lining: THREE.MeshStandardMaterial;
    trim: THREE.MeshStandardMaterial;
  };
  setColor: (hexColor: string) => void;
} {
  const group = new THREE.Group();
  const fabricTexture = createFabricTexture();

  // 1. Primary shell material (PBR with fabric roughness, clearcoat for technical nylon)
  const isPuffer = type === 'puffer';
  const shellMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x111113),
    roughness: isPuffer ? 0.38 : 0.82,
    metalness: isPuffer ? 0.15 : 0.05,
    bumpMap: fabricTexture,
    bumpScale: 0.015,
  });

  // 2. Hardware material (RiRi zippers, aglets, buckles: metallic gunmetal)
  const hardwareMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x555558),
    roughness: 0.22,
    metalness: 0.95,
  });

  // 3. Inner lining / ribbed collar
  const liningMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x18181b),
    roughness: 0.9,
    metalness: 0.02,
  });

  // 4. Accent tape / webbing straps
  const trimMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1f1f23),
    roughness: 0.7,
    metalness: 0.1,
  });

  // --- PART 1: Main Torso Silhouette ---
  const torsoGroup = new THREE.Group();

  if (isPuffer) {
    // 5 horizontal sculpted puffer baffles
    const baffleCount = 5;
    for (let i = 0; i < baffleCount; i++) {
      const y = -0.55 + i * 0.32;
      const radius = 0.58 + Math.sin((i / (baffleCount - 1)) * Math.PI) * 0.12;
      const baffleGeo = new THREE.TorusGeometry(radius, 0.18, 16, 36);
      baffleGeo.scale(1.0, 0.75, 0.7);
      const baffleMesh = new THREE.Mesh(baffleGeo, shellMaterial);
      baffleMesh.position.y = y;
      baffleMesh.rotation.x = Math.PI / 2;
      baffleMesh.castShadow = true;
      baffleMesh.receiveShadow = true;
      torsoGroup.add(baffleMesh);
    }

    // Inner core cylinder
    const coreGeo = new THREE.CylinderGeometry(0.55, 0.5, 1.5, 24);
    const coreMesh = new THREE.Mesh(coreGeo, liningMaterial);
    torsoGroup.add(coreMesh);
  } else {
    // Sculptural oversized boxy torso
    const torsoGeo = new THREE.CylinderGeometry(0.58, 0.52, 1.45, 32);
    torsoGeo.scale(1.15, 1.0, 0.85);
    const torsoMesh = new THREE.Mesh(torsoGeo, shellMaterial);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    torsoGroup.add(torsoMesh);

    // Front kangaroo pouch pocket
    const pocketGeo = new THREE.BoxGeometry(0.65, 0.38, 0.22);
    const pocketMesh = new THREE.Mesh(pocketGeo, shellMaterial);
    pocketMesh.position.set(0, -0.28, 0.38);
    pocketMesh.castShadow = true;
    torsoGroup.add(pocketMesh);
  }
  group.add(torsoGroup);

  // --- PART 2: Oversized Sculpted Cowl / Hood ---
  const hoodGroup = new THREE.Group();
  hoodGroup.position.set(0, 0.85, -0.05);

  const hoodOuterGeo = new THREE.SphereGeometry(0.48, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.75);
  hoodOuterGeo.scale(1.05, 1.25, 1.15);
  const hoodOuter = new THREE.Mesh(hoodOuterGeo, shellMaterial);
  hoodOuter.castShadow = true;
  hoodGroup.add(hoodOuter);

  // Inner cowl rim
  const cowlRimGeo = new THREE.TorusGeometry(0.46, 0.12, 16, 28);
  cowlRimGeo.scale(1.0, 0.8, 0.9);
  const cowlRim = new THREE.Mesh(cowlRimGeo, shellMaterial);
  cowlRim.position.set(0, -0.15, 0.22);
  cowlRim.rotation.x = 0.35;
  hoodGroup.add(cowlRim);

  // High architectural storm collar
  const collarGeo = new THREE.CylinderGeometry(0.44, 0.46, 0.35, 24, 1, true);
  const collarMesh = new THREE.Mesh(collarGeo, shellMaterial);
  collarMesh.position.set(0, -0.25, 0.05);
  hoodGroup.add(collarMesh);

  group.add(hoodGroup);

  // --- PART 3: Dropped-Shoulder Sleeves (Left & Right) ---
  const createSleeve = (isLeft: boolean) => {
    const sleeveGroup = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Shoulder drop anchor
    sleeveGroup.position.set(sign * 0.68, 0.55, 0);

    if (isPuffer) {
      // Segmented puffer arm rings
      const segments = 4;
      for (let s = 0; s < segments; s++) {
        const segGeo = new THREE.TorusGeometry(0.24 - s * 0.015, 0.11, 14, 24);
        segGeo.scale(0.9, 1.2, 0.9);
        const segMesh = new THREE.Mesh(segGeo, shellMaterial);
        segMesh.position.set(sign * s * 0.18, -s * 0.24, 0);
        segMesh.rotation.z = sign * -0.55;
        segMesh.castShadow = true;
        sleeveGroup.add(segMesh);
      }
    } else {
      // Curving oversized hoodie sleeve
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(sign * 0.35, -0.4, 0.05),
        new THREE.Vector3(sign * 0.62, -0.95, -0.05),
      ]);
      const sleeveGeo = new THREE.TubeGeometry(curve, 20, 0.22, 16, false);
      const sleeveMesh = new THREE.Mesh(sleeveGeo, shellMaterial);
      sleeveMesh.castShadow = true;
      sleeveGroup.add(sleeveMesh);
    }

    // Heavy ribbed cuff
    const cuffGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.16, 20);
    const cuffMesh = new THREE.Mesh(cuffGeo, liningMaterial);
    cuffMesh.position.set(sign * 0.68, -0.98, -0.05);
    cuffMesh.rotation.z = sign * -0.45;
    sleeveGroup.add(cuffMesh);

    return sleeveGroup;
  };

  group.add(createSleeve(true));
  group.add(createSleeve(false));

  // --- PART 4: Heavy Metal Front RiRi Zipper & Puller ---
  const zipperTrackGeo = new THREE.BoxGeometry(0.04, 1.5, 0.02);
  const zipperTrack = new THREE.Mesh(zipperTrackGeo, hardwareMaterial);
  zipperTrack.position.set(0, 0.05, 0.44);
  group.add(zipperTrack);

  const pullerGeo = new THREE.BoxGeometry(0.06, 0.12, 0.02);
  const pullerMesh = new THREE.Mesh(pullerGeo, hardwareMaterial);
  pullerMesh.position.set(0, 0.35, 0.46);
  group.add(pullerMesh);

  // --- PART 5: Webbing Harness Straps & Drawstrings ---
  const drawstringGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.55, 8);
  const leftDrawstring = new THREE.Mesh(drawstringGeo, trimMaterial);
  leftDrawstring.position.set(-0.16, 0.4, 0.36);
  leftDrawstring.rotation.z = -0.05;
  group.add(leftDrawstring);

  const rightDrawstring = new THREE.Mesh(drawstringGeo, trimMaterial);
  rightDrawstring.position.set(0.16, 0.38, 0.36);
  rightDrawstring.rotation.z = 0.05;
  group.add(rightDrawstring);

  // Gunmetal metallic aglets at the tips
  const agletGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.06, 8);
  const leftAglet = new THREE.Mesh(agletGeo, hardwareMaterial);
  leftAglet.position.set(-0.175, 0.12, 0.36);
  group.add(leftAglet);

  const rightAglet = new THREE.Mesh(agletGeo, hardwareMaterial);
  rightAglet.position.set(0.175, 0.1, 0.36);
  group.add(rightAglet);

  // --- PART 6: Woven Brand Chest Badge ---
  const badgeGeo = new THREE.PlaneGeometry(0.18, 0.06);
  const badgeMesh = new THREE.Mesh(badgeGeo, trimMaterial);
  badgeMesh.position.set(0.25, 0.35, 0.43);
  badgeMesh.rotation.y = -0.2;
  group.add(badgeMesh);

  // Bottom Center grounding pivot
  group.position.y = 0.1;

  const setColor = (hexColor: string) => {
    const targetCol = new THREE.Color(hexColor);
    shellMaterial.color.copy(targetCol);

    // Complementary shade for lining
    const liningCol = targetCol.clone().multiplyScalar(0.7);
    liningMaterial.color.copy(liningCol);
  };

  return {
    group,
    materials: {
      shell: shellMaterial,
      hardware: hardwareMaterial,
      lining: liningMaterial,
      trim: trimMaterial,
    },
    setColor,
  };
}

/**
 * Initializes a full studio Three.js scene according to Three.js and Frontend Design skills
 */
export function initClothScene(
  container: HTMLDivElement,
  options: {
    type?: 'hoodie' | 'puffer';
    autoRotate?: boolean;
    enableInteractivity?: boolean;
    initialColor?: string;
  } = {}
) {
  const { type = 'puffer', autoRotate = true, enableInteractivity = true, initialColor = '#111113' } = options;

  // 1. Detect software WebGL safely
  const isSoftwareGl = (() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  })();

  const width = container.clientWidth || 600;
  const height = container.clientHeight || 600;

  // 2. Renderer configuration
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // 3. Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
  camera.position.set(0, 0.15, 3.8);

  // 4. Room Environment for PBR Reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  // 5. Studio 3-Point Lighting Rig
  // Key Light (Warm directional)
  const keyLight = new THREE.DirectionalLight(0xfff6ea, 2.8);
  keyLight.position.set(3.5, 4.2, 3.8);
  keyLight.castShadow = !isSoftwareGl;
  if (keyLight.shadow) {
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
  }
  scene.add(keyLight);

  // Cool Hemisphere Light
  const hemiLight = new THREE.HemisphereLight(0xe4e8f0, 0x121214, 1.2);
  scene.add(hemiLight);

  // Rim Light from back (sharp edge highlight for architectural silhouette)
  const rimLight = new THREE.DirectionalLight(0xffffff, 3.5);
  rimLight.position.set(-3.5, 2.5, -3.5);
  scene.add(rimLight);

  // Subtle floor contact shadow disc
  const shadowGeo = new THREE.PlaneGeometry(3.0, 3.0);
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext('2d');
  if (sCtx) {
    const grad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 128, 128);
  }
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = -1.05;
  scene.add(shadowMesh);

  // 6. Garment assembly
  const garment = createStreetwearGarment(type);
  garment.setColor(initialColor);
  scene.add(garment.group);

  // 7. Interactive Controls & Mouse Follow
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };
  let baseAutoRotationSpeed = autoRotate ? 0.006 : 0;
  let activeAutoRotation = baseAutoRotationSpeed;
  let userRotationVelocity = 0;

  const onPointerDown = (e: MouseEvent | TouchEvent) => {
    if (!enableInteractivity) return;
    isDragging = true;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    previousMousePosition = { x: clientX, y: clientY };
    activeAutoRotation = 0;
  };

  const onPointerMove = (e: MouseEvent | TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    if (isDragging && enableInteractivity) {
      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      _targetRotation.x += deltaX * 0.008;
      _targetRotation.y += deltaY * 0.004;
      _targetRotation.y = Math.max(-0.4, Math.min(0.4, _targetRotation.y));

      userRotationVelocity = deltaX * 0.0008;
      previousMousePosition = { x: clientX, y: clientY };
    } else {
      // Subtle mouse parallax follow
      const rect = container.getBoundingClientRect();
      const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((clientY - rect.top) / rect.height) * 2 - 1);
      _vec2.set(normX * 0.25, normY * 0.15);
    }
  };

  const onPointerUp = () => {
    isDragging = false;
    setTimeout(() => {
      if (!isDragging && autoRotate) {
        activeAutoRotation = baseAutoRotationSpeed;
      }
    }, 1200);
  };

  const dom = renderer.domElement;
  dom.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  dom.addEventListener('touchstart', onPointerDown, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('touchend', onPointerUp);

  // 8. Animation Render Loop with Silky Damping
  let frameId = 0;
  let lastTime = performance.now();

  const tick = (now: number) => {
    const delta = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    // Smooth inertia and auto-spin
    _targetRotation.x += activeAutoRotation;
    if (userRotationVelocity !== 0) {
      _targetRotation.x += userRotationVelocity;
      userRotationVelocity *= 0.92;
      if (Math.abs(userRotationVelocity) < 0.0001) userRotationVelocity = 0;
    }

    // Frame-rate independent exponential damping
    _currentRotation.x = THREE.MathUtils.damp(_currentRotation.x, _targetRotation.x, 6, delta);
    _currentRotation.y = THREE.MathUtils.damp(_currentRotation.y, _targetRotation.y, 6, delta);

    // Apply rotation to garment group
    garment.group.rotation.y = _currentRotation.x;
    garment.group.rotation.x = _currentRotation.y;

    // Subtle breathing float animation
    const time = now * 0.0015;
    garment.group.position.y = 0.08 + Math.sin(time) * 0.04;
    shadowMesh.scale.setScalar(1 + Math.sin(time) * 0.05);

    // Gentle camera parallax
    camera.position.x = THREE.MathUtils.damp(camera.position.x, _vec2.x, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 + _vec2.y, 3, delta);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(tick);
  };

  frameId = requestAnimationFrame(tick);

  // Handle Resize
  const handleResize = () => {
    if (!container) return;
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;
    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(newWidth, newHeight);
  };

  window.addEventListener('resize', handleResize);

  // Dispose cleanup
  const dispose = () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize', handleResize);
    dom.removeEventListener('mousedown', onPointerDown);
    window.removeEventListener('mousemove', onPointerMove);
    window.removeEventListener('mouseup', onPointerUp);
    dom.removeEventListener('touchstart', onPointerDown);
    window.removeEventListener('touchmove', onPointerMove);
    window.removeEventListener('touchend', onPointerUp);

    // Clean geometries & textures
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else if (obj.material) {
          obj.material.dispose();
        }
      }
    });
    renderer.dispose();
  };

  return {
    setColor: garment.setColor,
    setRotation: (y: number, x: number = 0) => {
      _targetRotation.x = y;
      _targetRotation.y = x;
    },
    setAutoRotate: (enabled: boolean) => {
      activeAutoRotation = enabled ? baseAutoRotationSpeed : 0;
    },
    dispose,
  };
}
