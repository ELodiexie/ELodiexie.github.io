import { Box3, HemisphereLight, DirectionalLight, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Static, self-contained GLBs. Specific rigs and transforms belong to the actual project.
export async function mount(view: HTMLElement, url: string) {
  const { scene: model } = await new GLTFLoader().loadAsync(url);
  const bounds = new Box3().setFromObject(model);
  if (bounds.isEmpty()) throw new Error('Model has no geometry');
  const center = bounds.getCenter(new Vector3());
  const radius = bounds.getSize(new Vector3()).length() / 2 || 1;
  const scene = new Scene();
  const light = new DirectionalLight(0xffffff, 2.2);
  light.position.set(3, 5, 4);
  scene.add(model, light, new HemisphereLight(0xffffff, 0xb0bac5, 2));
  const camera = new PerspectiveCamera(42,1,radius/100,radius*100);
  const renderer = new WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  view.replaceChildren(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = radius * .15;
  controls.maxDistance = radius * 20;
  const draw = () => renderer.render(scene,camera);
  const reset = () => {
    controls.target.copy(center);
    camera.position.set(1,.55,1.6).setLength(radius * 3.2 / Math.min(camera.aspect,1)).add(center);
    controls.update();
    draw();
  };
  const resize = () => {
    if(!view.clientHeight || !view.clientWidth) return;
    camera.aspect = view.clientWidth / view.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(view.clientWidth,view.clientHeight);
    draw();
  };
  controls.addEventListener('change',draw);
  resize();
  reset();
  new ResizeObserver(resize).observe(view);
  return reset;
}
