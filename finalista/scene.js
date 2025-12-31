import * as THREE from 'https://unpkg.com/three@0.152.2/build/three.module.js';

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

export const camera = new THREE.PerspectiveCamera(
  45,
  innerWidth / innerHeight,
  1,
  2000
);
camera.position.set(0, 15, 45);

export const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// luces
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

export const light = new THREE.DirectionalLight(0x88ccff, 1);
light.position.set(10, 20, 10);
light.castShadow = true;
scene.add(light);

// resize
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});