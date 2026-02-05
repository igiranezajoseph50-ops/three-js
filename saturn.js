import * as THREE from 'three';

/* ---------------- SCENE ---------------- */
const scene = new THREE.Scene();

/* ---------------- CAMERA ---------------- */
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);
camera.position.set(0, 4, 12);
camera.lookAt(0, 0, 0);

/* ---------------- RENDERER ---------------- */
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);

/* ---------------- LIGHTS ---------------- */
scene.add(new THREE.AmbientLight(0xffffff, 0.35));

const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
sunLight.position.set(10, 15, 10);
scene.add(sunLight);

/* ---------------- STARFIELD ---------------- */
const starCount = 3000;
const starGeometry = new THREE.BufferGeometry();
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
  starPositions[i * 3] = (Math.random() - 0.5) * 300;
  starPositions[i * 3 + 1] = (Math.random() - 0.5) * 300;
  starPositions[i * 3 + 2] = (Math.random() - 0.5) * 300;
}

starGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.4
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

/* ---------------- SATURN SYSTEM ---------------- */
const saturnSystem = new THREE.Group();
scene.add(saturnSystem);

/* ---------------- PLANET ---------------- */
const planetGeometry = new THREE.SphereGeometry(2.3, 64, 64);
const planetMaterial = new THREE.MeshStandardMaterial({
  color: 0xc2a26c,
  roughness: 0.9
});

const saturn = new THREE.Mesh(planetGeometry, planetMaterial);
saturnSystem.add(saturn);

/* ---------------- RINGS ---------------- */
const innerRadius = 2.8;
const outerRadius = 4.4;

const ringGeometry = new THREE.RingGeometry(
  innerRadius,
  outerRadius,
  256
);
ringGeometry.rotateX(-Math.PI / 2);

const ringMaterial = new THREE.MeshStandardMaterial({
  color: 0xd6b47c,
  roughness: 0.85,
  transparent: true,
  opacity: 0.85,
  side: THREE.DoubleSide
});

const saturnRing = new THREE.Mesh(ringGeometry, ringMaterial);
saturnRing.rotation.z = THREE.MathUtils.degToRad(26.7);
saturnSystem.add(saturnRing);

/* ---------------- ORBITING CUBES (MOONS / DEBRIS) ---------------- */
const cubes = [];
const cubeCount = 8;
const cubeRadius = 6;

const cubeGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.4);
const cubeMaterial = new THREE.MeshStandardMaterial({
  color: 0x66ffff,
  metalness: 0.6,
  roughness: 0.3
});

for (let i = 0; i < cubeCount; i++) {
  const angle = (i / cubeCount) * Math.PI * 2;
  const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

  cube.position.set(
    Math.cos(angle) * cubeRadius,
    0,
    Math.sin(angle) * cubeRadius
  );

  cubes.push(cube);
  saturnSystem.add(cube);
}

/* ---------------- ANIMATION ---------------- */
function animate() {
  requestAnimationFrame(animate);

  // Saturn system slow revolution
  saturnSystem.rotation.y += 0.0012;

  // Planet rotation
  saturn.rotation.y += 0.0008;

  // Ring subtle spin
  saturnRing.rotation.z += 0.0004;

  // Cube self-rotation
  cubes.forEach(cube => {
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
  });

  // Star movement
  const pos = starGeometry.attributes.position.array;
  for (let i = 0; i < starCount; i++) {
    pos[i * 3 + 2] += 0.08;
    if (pos[i * 3 + 2] > 150) pos[i * 3 + 2] = -150;
  }
  starGeometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

animate();

/* ---------------- RESIZE ---------------- */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
