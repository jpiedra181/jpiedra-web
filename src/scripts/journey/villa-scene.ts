// Escena de la villa para el recorrido de la home: la maqueta de Villa
// Meridiana (sin texturas, ~470 KB comprimida) iluminada por un sol que avanza
// del amanecer a la noche con el scroll. Solo se pinta cuando el scroll cambia:
// en reposo no gasta GPU.
//
// Se carga cuando el navegador está libre y solo si hay WebGL y el sistema no
// pide menos movimiento; si no, se queda el póster (una foto fija de la
// maqueta) y el recorrido sigue siendo texto.

import type {
  Box3,
  DirectionalLight,
  HemisphereLight,
  Material,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';

const MODEL_URL = '/home/villa-maqueta.glb';

// Fotogramas clave del recorrido (0 = portada, 1 = final de la escena de la
// villa). Ángulos en grados; la distancia, en radios de la casa.
interface Key {
  at: number;
  azimuth: number;
  elevation: number;
  distance: number;
  // Sol: altura y orientación en grados, color e intensidad.
  sunElevation: number;
  sunAzimuth: number;
  sunColor: [number, number, number];
  sunIntensity: number;
  // Cielo en CSS (arriba y horizonte) y luz de las lámparas (0-1).
  skyTop: [number, number, number];
  skyHorizon: [number, number, number];
  lamps: number;
  // Desplazamiento de la casa en pantalla (en radios): a la derecha del texto
  // en escritorio. En móvil se ignora y la casa sube sobre el texto.
  shift: number;
}

const KEYS: Key[] = [
  {
    at: 0,
    azimuth: 212,
    elevation: 30,
    distance: 1.45,
    sunElevation: 14,
    sunAzimuth: 95,
    sunColor: [1, 0.68, 0.45],
    sunIntensity: 2.4,
    skyTop: [27, 35, 51],
    skyHorizon: [214, 128, 78],
    lamps: 0.15,
    shift: 0.62,
  },
  {
    at: 0.45,
    azimuth: 238,
    elevation: 20,
    distance: 1.15,
    sunElevation: 52,
    sunAzimuth: 160,
    sunColor: [1, 0.96, 0.9],
    sunIntensity: 2.6,
    skyTop: [74, 112, 160],
    skyHorizon: [214, 200, 182],
    lamps: 0,
    shift: 0.55,
  },
  {
    at: 0.8,
    azimuth: 258,
    elevation: 15,
    distance: 0.95,
    sunElevation: 7,
    sunAzimuth: 255,
    sunColor: [1, 0.5, 0.25],
    sunIntensity: 1.9,
    skyTop: [44, 40, 66],
    skyHorizon: [232, 120, 64],
    lamps: 0.35,
    shift: 0.35,
  },
  {
    at: 1,
    azimuth: 268,
    elevation: 16,
    distance: 0.95,
    sunElevation: -6,
    sunAzimuth: 270,
    sunColor: [0.5, 0.58, 0.85],
    sunIntensity: 0.45,
    skyTop: [11, 15, 20],
    skyHorizon: [28, 34, 52],
    lamps: 1,
    shift: 0.3,
  },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: number[], b: number[], t: number) => a.map((v, i) => mix(v, b[i], t));

function sample(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].at) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth((p - a.at) / (b.at - a.at));
  return {
    azimuth: mix(a.azimuth, b.azimuth, t),
    elevation: mix(a.elevation, b.elevation, t),
    distance: mix(a.distance, b.distance, t),
    sunElevation: mix(a.sunElevation, b.sunElevation, t),
    sunAzimuth: mix(a.sunAzimuth, b.sunAzimuth, t),
    sunColor: mix3(a.sunColor, b.sunColor, t),
    sunIntensity: mix(a.sunIntensity, b.sunIntensity, t),
    skyTop: mix3(a.skyTop, b.skyTop, t),
    skyHorizon: mix3(a.skyHorizon, b.skyHorizon, t),
    lamps: mix(a.lamps, b.lamps, t),
    shift: mix(a.shift, b.shift, t),
  };
}

// Sin crear un contexto de prueba: abrir uno costaba ~270 ms de CPU en móvil
// antes del primer pintado. Si el navegador lo anuncia pero no puede crearlo,
// el renderer lanza un error y se queda el póster.
export function canRunScene(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return 'WebGL2RenderingContext' in window;
}

// Devuelve el hilo principal entre fases: cada una es una tarea corta y el
// navegador puede atender el scroll y los toques entre medias.
const yieldToMain = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

// Colores del cielo en CSS, en el contenedor: se ven antes de que cargue el
// póster y en el fundido entre capas. Dentro del 3D, el cielo lo pinta la escena.
export function applySky(stage: HTMLElement, progress: number) {
  const s = sample(progress);
  const rgb = (c: number[]) => `rgb(${c.map((v) => Math.round(v)).join(' ')})`;
  stage.style.setProperty('--sky-top', rgb(s.skyTop));
  stage.style.setProperty('--sky-horizon', rgb(s.skyHorizon));
}

interface SceneHandle {
  setProgress: (progress: number) => void;
  destroy: () => void;
}

export async function createVillaScene(canvas: HTMLCanvasElement, onReady: () => void): Promise<SceneHandle> {
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { MeshoptDecoder } = await import('three/addons/libs/meshopt_decoder.module.js');

  await yieldToMain();

  const isSmall = window.matchMedia('(max-width: 768px)').matches;
  // Opaco: la escena pinta su propio fondo, y un canvas transparente obliga al
  // navegador a mezclarlo con lo de debajo en cada fotograma.
  const renderer: WebGLRenderer = new THREE.WebGLRenderer({
    canvas,
    alpha: false,
    antialias: !isSmall,
    powerPreference: 'high-performance',
  });
  // En móvil la escena se ve tras un velo oscuro del 72-92 % (el texto ocupa
  // toda la pantalla): a resolución nativa no se aprecia diferencia y cuesta
  // más del doble de píxeles por fotograma, que se notan en el scroll.
  renderer.setPixelRatio(isSmall ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene: Scene = new THREE.Scene();
  // Niebla del color del horizonte: el suelo se funde con el cielo y la
  // maqueta no flota en el vacío.
  const fog = new THREE.Fog(0xd6804e, 60, 260);
  scene.fog = fog;
  const camera: PerspectiveCamera = new THREE.PerspectiveCamera(isSmall ? 50 : 38, 1, 0.5, 2000);

  const hemi: HemisphereLight = new THREE.HemisphereLight(0xdfe7f5, 0x3a332c, 0.55);
  scene.add(hemi);
  const sun: DirectionalLight = new THREE.DirectionalLight(0xffffff, 2);
  sun.castShadow = true;
  const shadowSize = isSmall ? 512 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // Materiales de maqueta: arcilla cálida con matices por familia.
  const clay = (color: number, roughness = 0.88) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });
  const palette: Record<string, MeshStandardMaterial> = {
    default: clay(0xe9e3d9),
    wood: clay(0xd9c7ad),
    ground: clay(0xcfc9bd, 0.95),
    dark: clay(0x8a8580, 0.7),
    leaves: clay(0xbfc3ad, 0.95),
    glass: new THREE.MeshStandardMaterial({ color: 0xa9c2d6, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.35 }),
    water: new THREE.MeshStandardMaterial({ color: 0x7fb0c8, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.82 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffc46b, emissiveIntensity: 0 }),
  };
  const pick = (name = ''): MeshStandardMaterial => {
    const n = name.toLowerCase();
    if (n.includes('pool water')) return palette.water;
    if (n.includes('glass')) return palette.glass;
    if (n === 'light') return palette.lamp;
    if (n.includes('leaves') || n.includes('grass')) return n.includes('grass') ? palette.ground : palette.leaves;
    if (n.includes('wood') || n.includes('bark')) return palette.wood;
    if (n.includes('metal') || n.includes('solar')) return palette.dark;
    if (n.includes('cobble') || n.includes('stone') || n.includes('tiles')) return palette.ground;
    return palette.default;
  };

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  await yieldToMain();
  const gltf = await loader.loadAsync(MODEL_URL);
  await yieldToMain();
  const model = gltf.scene;
  model.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material as Material;
    const replacement = pick(material?.name);
    mesh.material = replacement;
    mesh.castShadow = replacement !== palette.glass && replacement !== palette.water;
    mesh.receiveShadow = true;
  });
  scene.add(model);

  const box: Box3 = new THREE.Box3().setFromObject(model);
  const center: Vector3 = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.x, size.z) / 2;
  const groundY = 0;
  const target = new THREE.Vector3(center.x, groundY + size.y * 0.15, center.z);

  // Terreno: un plano grande que recibe sombras y se pierde en la niebla.
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 14, 48),
    new THREE.MeshStandardMaterial({ color: 0xcdc5b8, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(center.x, groundY - 0.05, center.z);
  ground.receiveShadow = true;
  scene.add(ground);
  const reach = isSmall ? 1.75 : 1;
  fog.near = radius * 1.6 * reach;
  fog.far = radius * 5 * reach;

  // Lo que queda más allá del suelo es del color del horizonte: con la
  // cámara mirando hacia abajo apenas se ve cielo, y así no hay costuras.
  const background = new THREE.Color();
  scene.background = background;

  // Sombras ajustadas a la parcela: nítidas sin desperdiciar resolución.
  const shadowCam = sun.shadow.camera;
  shadowCam.left = -radius * 1.2;
  shadowCam.right = radius * 1.2;
  shadowCam.top = radius * 1.2;
  shadowCam.bottom = -radius * 1.2;
  shadowCam.near = 1;
  shadowCam.far = radius * 6;
  shadowCam.updateProjectionMatrix();

  const toRad = Math.PI / 180;
  let progress = 0;
  let shown = 0;
  let frame = 0;

  function pose(p: number) {
    const s = sample(p);
    const az = s.azimuth * toRad;
    const el = s.elevation * toRad;
    // En vertical hace falta más distancia para que quepa la casa entera.
    const d = s.distance * radius * 2 * reach;
    camera.position.set(
      target.x + Math.cos(el) * Math.sin(az) * d,
      target.y + Math.sin(el) * d,
      target.z + Math.cos(el) * Math.cos(az) * d,
    );
    camera.lookAt(target);
    // Encuadre: en escritorio la casa a la derecha del texto; en móvil, arriba.
    camera.updateMatrixWorld();
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    const look = target.clone();
    if (isSmall) look.addScaledVector(up, -radius * 0.45);
    else look.addScaledVector(right, -s.shift * radius);
    camera.lookAt(look);

    const sunAz = s.sunAzimuth * toRad;
    const sunEl = Math.max(-0.2, s.sunElevation * toRad);
    const sunDistance = radius * 3;
    sun.position.set(
      center.x + Math.cos(sunEl) * Math.sin(sunAz) * sunDistance,
      center.y + Math.sin(sunEl) * sunDistance,
      center.z + Math.cos(sunEl) * Math.cos(sunAz) * sunDistance,
    );
    sun.target.position.copy(center);
    sun.color.setRGB(s.sunColor[0], s.sunColor[1], s.sunColor[2]);
    sun.intensity = s.sunIntensity;
    hemi.intensity = mix(0.32, 0.65, Math.min(1, Math.max(0, (s.sunElevation + 6) / 40)));
    palette.lamp.emissiveIntensity = s.lamps * 3;
    fog.color.setRGB(s.skyHorizon[0] / 255, s.skyHorizon[1] / 255, s.skyHorizon[2] / 255, THREE.SRGBColorSpace);
    background.copy(fog.color);
    (ground.material as MeshStandardMaterial).color.setRGB(
      mix(0.62, 0.8, Math.min(1, Math.max(0, (s.sunElevation + 6) / 40))) * (s.skyHorizon[0] / 255 * 0.25 + 0.75),
      mix(0.58, 0.77, Math.min(1, Math.max(0, (s.sunElevation + 6) / 40))) * (s.skyHorizon[1] / 255 * 0.25 + 0.75),
      mix(0.55, 0.72, Math.min(1, Math.max(0, (s.sunElevation + 6) / 40))) * (s.skyHorizon[2] / 255 * 0.25 + 0.75),
      THREE.SRGBColorSpace,
    );
  }

  function apply(p: number) {
    pose(p);
    renderer.render(scene, camera);
  }

  // El scroll fija el objetivo y un muelle amortiguado lo alcanza: nada salta
  // y, cuando llega, deja de pintar.
  function tick() {
    const delta = progress - shown;
    if (Math.abs(delta) < 0.0005) {
      shown = progress;
      apply(shown);
      frame = 0;
      return;
    }
    shown += delta * 0.12;
    apply(shown);
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    apply(shown);
  }
  // Los shaders se compilan en segundo plano (KHR_parallel_shader_compile)
  // antes del primer pintado, que si no los compila de golpe.
  await yieldToMain();
  pose(0);
  scene.updateMatrixWorld();
  await renderer.compileAsync(scene, camera);
  await yieldToMain();

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  onReady();

  return {
    setProgress(p: number) {
      progress = p;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      scene.traverse((object) => (object as Mesh).geometry?.dispose());
      Object.values(palette).forEach((m) => m.dispose());
      (ground.material as MeshStandardMaterial).dispose();
    },
  };
}
