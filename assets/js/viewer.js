// Live 3D viewer for the three FBX sample models shipped with the pack.
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const BASE = new URL('../models/', import.meta.url).href;
const TEX = BASE + 'tex/';

// material name in the FBX -> texture atlas prefix
const ATLAS = {
  M_RSG_TD_Enemy_Crusher: 'T_RSG_TD_Atlas_Enemies',
  M_RSG_TD_Fortress: 'T_RSG_TD_Atlas_FortressSpawner_C',
  M_RSG_TD_FortressSpawner_C: 'T_RSG_TD_Atlas_FortressSpawner_C',
  M_RSG_TD_Fortress_L3_Walls: 'T_RSG_TD_Fortress_L3_Walls',
  M_RSG_TD_ArchKit_B: 'T_RSG_TD_Atlas_ArchKit_B',
  M_RSG_TD_Atlas_ArchKit: 'T_RSG_TD_Atlas_ArchKit_B',
  M_RSG_TD_Pilot_Ballista: 'T_RSG_TD_Atlas_TowerEquipment_Ballista_C',
  M_RSG_TD_TowerEquipment_Ballista_C: 'T_RSG_TD_Atlas_TowerEquipment_Ballista_C',
  M_RSG_TD_TowerEquipment_Ballista_D: 'T_RSG_TD_Atlas_TowerEquipment_Ballista_D',
  M_RSG_TD_TowerTapestries: 'T_RSG_TD_TowerTapestries',
};
// which maps exist per atlas
const MAPS = {
  T_RSG_TD_Atlas_Enemies: 'BC N R M AO E',
  T_RSG_TD_Atlas_FortressSpawner_C: 'BC N R M AO',
  T_RSG_TD_Fortress_L3_Walls: 'BC N R AO',
  T_RSG_TD_Atlas_ArchKit_B: 'BC N R M AO',
  T_RSG_TD_Atlas_TowerEquipment_Ballista_C: 'BC N R M AO',
  T_RSG_TD_Atlas_TowerEquipment_Ballista_D: 'BC N R M AO',
  T_RSG_TD_TowerTapestries: 'BC N R M AO',
};

export const MODELS = {
  crusher: {
    label: 'Crusher',
    files: ['SK_Crusher.fbx'],
    clips: { Idle: 'A_Crusher_Idle.fbx', Move: 'A_Crusher_Move.fbx', Attack: 'A_Crusher_Attack.fbx', Hit: 'A_Crusher_Hit.fbx', Defeat: 'A_Crusher_Defeat.fbx' },
    tris: '2,750', extra: '11 bones · 5 clips',
  },
  fortress: {
    label: 'Royal Fortress L3',
    files: ['SM_Fortress_L3.fbx'],
    tris: '5,952', extra: '2K PBR atlas',
  },
  ballista: {
    label: 'Ballista L3',
    files: ['SM_Tower_Body_L3_Steel_Ballista.fbx', 'SM_Weapon_Ballista_L3.fbx'],
    stack: [1],
    tris: '5,324', extra: 'modular body + weapon',
  },
};

export function createViewer(canvas, { onState } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 5000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.4;
  controls.minPolarAngle = 0.5;
  controls.maxPolarAngle = 1.5;
  canvas.addEventListener('pointerdown', () => { controls.autoRotate = false; });

  scene.add(new THREE.HemisphereLight(0xdff1ff, 0x6b7a4c, 1.25));
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.6);
  sun.position.set(3, 6, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9fd0ff, 0.8);
  rim.position.set(-4, 3, -5);
  scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(1, 64),
    new THREE.ShadowMaterial({ opacity: 0.28 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const texLoader = new THREE.TextureLoader();
  const texCache = new Map();
  const tex = (name, srgb) => {
    if (!texCache.has(name)) {
      const t = texLoader.load(TEX + name + '.webp');
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = 8;
      texCache.set(name, t);
    }
    return texCache.get(name);
  };
  const matCache = new Map();
  const material = (name, skinned) => {
    const key = name + (skinned ? ':s' : '');
    if (matCache.has(key)) return matCache.get(key);
    const atlas = ATLAS[name];
    let m;
    if (!atlas) {
      m = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.8 });
    } else {
      const has = MAPS[atlas].split(' ');
      m = new THREE.MeshStandardMaterial({ map: tex(atlas + '_BC', true), roughness: 1, metalness: 0 });
      if (has.includes('N')) { m.normalMap = tex(atlas + '_N'); m.normalScale.set(1, -1); }
      if (has.includes('R')) m.roughnessMap = tex(atlas + '_R');
      if (has.includes('M')) { m.metalnessMap = tex(atlas + '_M'); m.metalness = 1; }
      if (has.includes('AO')) m.aoMap = tex(atlas + '_AO');
      if (has.includes('E')) { m.emissiveMap = tex(atlas + '_E'); m.emissive = new THREE.Color(0xffffff); m.emissiveIntensity = 1.6; }
    }
    m.envMapIntensity = 0.6;
    matCache.set(key, m);
    return m;
  };
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x1b1b1f, wireframe: true, transparent: true, opacity: 0.55 });

  // the FBX files reference source PNGs by name; materials are assigned from the web atlases instead
  const manager = new THREE.LoadingManager();
  const BLANK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  manager.setURLModifier((url) => (/\.(png|tga|jpe?g|psd)$/i.test(url) ? BLANK : url));
  const loader = new FBXLoader(manager);
  const cache = new Map();
  const load = (file) => {
    if (!cache.has(file)) cache.set(file, loader.loadAsync(BASE + file));
    return cache.get(file);
  };

  let root = null, mixer = null, actions = {}, current = null, wire = false, currentKey = null;
  const clock = new THREE.Clock();

  function applyMaterials(obj) {
    obj.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true;
      const orig = o.userData.origNames || (o.userData.origNames = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => m.name));
      const mats = orig.map((n) => (wire ? wireMat : material(n, o.isSkinnedMesh)));
      o.material = Array.isArray(o.material) || mats.length > 1 ? mats : mats[0];
    });
  }

  function frame(obj) {
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const r = Math.max(size.x, size.y, size.z) * 0.5;
    obj.position.x -= center.x; obj.position.z -= center.z; obj.position.y -= box.min.y;
    ground.scale.setScalar(r * 2.2);
    const dist = r / Math.tan((camera.fov * Math.PI) / 360) * 1.45;
    controls.target.set(0, size.y * 0.46, 0);
    camera.position.set(dist * 0.62, size.y * 0.5 + dist * 0.42, dist * 0.68);
    camera.near = dist / 100; camera.far = dist * 20; camera.updateProjectionMatrix();
    sun.position.set(r * 1.5, r * 3, r * 2);
    const s = r * 1.6;
    Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.1, far: r * 10 });
    sun.shadow.camera.updateProjectionMatrix();
    controls.update();
  }

  async function show(key) {
    const cfg = MODELS[key];
    currentKey = key;
    onState?.({ loading: true, key });
    const parts = await Promise.all(cfg.files.map(load));
    if (currentKey !== key) return;
    if (root) scene.remove(root);
    root = new THREE.Group();
    parts.forEach((p) => { p.position.set(0, 0, 0); root.add(p); });
    root.rotation.x = cfg.up === 'y' ? 0 : -Math.PI / 2; // source files are Z-up
    if (cfg.stack) {
      // weapon parts sit on top of the tower body
      parts[0].updateMatrixWorld(true);
      const top = new THREE.Box3().setFromObject(parts[0]).max.z;
      cfg.stack.forEach((i) => { parts[i].position.z = top; });
    }
    applyMaterials(root);
    scene.add(root);
    root.position.set(0, 0, 0);
    root.updateMatrixWorld(true);
    frame(root);
    mixer = null; actions = {}; current = null;
    if (cfg.clips) {
      mixer = new THREE.AnimationMixer(parts[0]);
      const names = Object.keys(cfg.clips);
      const loaded = await Promise.all(names.map((n) => load(cfg.clips[n])));
      names.forEach((n, i) => {
        const clip = loaded[i].animations[0];
        if (clip) actions[n] = mixer.clipAction(clip);
      });
      play(names[0]);
    }
    controls.autoRotate = true;
    onState?.({ loading: false, key, clips: Object.keys(actions) });
  }

  function play(name) {
    const next = actions[name];
    if (!next || next === current) return;
    const once = name === 'Defeat';
    next.reset();
    next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    next.clampWhenFinished = once;
    if (current) next.crossFadeFrom(current, 0.25, false);
    next.play();
    current = next;
  }

  function setWire(on) { wire = on; if (root) applyMaterials(root); }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
  }

  let running = false;
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    resize();
    mixer?.update(clock.getDelta());
    controls.update();
    renderer.render(scene, camera);
  }
  function start() { if (!running) { running = true; clock.getDelta(); tick(); } }
  function stop() { running = false; }

  return { show, play, setWire, start, stop };
}
