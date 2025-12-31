import { scene, camera, renderer, light } from './scene.js';
import { audio, audioCtx, analyser, data } from './audio.js';
import { helper, loadMiku } from './mmd.js';
import * as THREE from 'https://unpkg.com/three@0.152.2/build/three.module.js';

const clock = new THREE.Clock();

loadMiku(() => {
  animate();
});

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  helper.update(delta);

  analyser.getByteFrequencyData(data);

  let energy = 0;
  for (let i = 0; i < 10; i++) energy += data[i];
  energy /= (10 * 255);

  camera.position.x = Math.sin(performance.now() * 0.0004) * 2;
  camera.position.z = 45 + energy * 12;
  camera.lookAt(0, 10, 0);

  light.intensity = 0.8 + energy * 2.5;
  light.color.setHSL(0.55 + energy * 0.2, 0.6, 0.6);

  const t = performance.now() * 0.0002;
  scene.background.setHSL(
    (t + energy * 0.3) % 1,
    0.4,
    0.05 + energy * 0.2
  );

  renderer.render(scene, camera);
}

// PLAY
document.getElementById("play").onclick = async () => {
  if (audioCtx.state !== "running") {
    await audioCtx.resume();
  }
  audio.currentTime = 0;
  audio.play();
};