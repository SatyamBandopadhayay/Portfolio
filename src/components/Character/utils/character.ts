import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const disposeObject3D = (root: THREE.Object3D) => {
  root.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry?.dispose();
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];
      materials.forEach((mat) => mat?.dispose());
    }
  });
};

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (
    isCancelled?: () => boolean
  ): Promise<GLTF | null> => {
    let blobUrl: string | null = null;
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      if (isCancelled?.()) {
        dracoLoader.dispose();
        return null;
      }

      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
      const gltf = await new Promise<GLTF>((resolve, reject) => {
        loader.load(blobUrl!, resolve, undefined, reject);
      });

      URL.revokeObjectURL(blobUrl);
      blobUrl = null;

      if (isCancelled?.()) {
        disposeObject3D(gltf.scene);
        dracoLoader.dispose();
        return null;
      }

      const character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);

      if (isCancelled?.()) {
        disposeObject3D(character);
        dracoLoader.dispose();
        return null;
      }

      character.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          child.frustumCulled = true;
        }
      });

      setCharTimeline(character, camera);
      setAllTimeline();
      const footR = character.getObjectByName("footR");
      if (footR) footR.position.y = 3.36;
      const footL = character.getObjectByName("footL");
      if (footL) footL.position.y = 3.36;
      dracoLoader.dispose();
      return gltf;
    } catch (err) {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      dracoLoader.dispose();
      if (isCancelled?.()) {
        return null;
      }
      console.error("Error loading GLTF model:", err);
      throw err;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
