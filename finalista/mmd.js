import { MMDLoader } from 'https://unpkg.com/three@0.152.2/examples/jsm/loaders/MMDLoader.js';
import { MMDAnimationHelper } from 'https://unpkg.com/three@0.152.2/examples/jsm/animation/MMDAnimationHelper.js';
import { scene, camera } from './scene.js';

export const loader = new MMDLoader();
export const helper = new MMDAnimationHelper({ afterglow: 2.0 });

export function loadMiku(onReady) {
  loader.loadWithAnimation(
    './miku.pmx',
    './dance.vmd',
    (mmd) => {
      mmd.mesh.position.y = -10;
      mmd.mesh.scale.set(1.2, 1.2, 1.2);
      mmd.mesh.castShadow = true;
      mmd.mesh.receiveShadow = true;

      scene.add(mmd.mesh);
      helper.add(mmd.mesh, { animation: mmd.animation });

      camera.lookAt(mmd.mesh.position);

      onReady();
    },
    undefined,
    (e) => console.error("ERROR MMD:", e)
  );
}