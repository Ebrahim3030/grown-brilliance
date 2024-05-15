import {
  ViewerApp,

  addBasePlugins,

  Mesh,

  LoadingScreenPlugin,
  CameraUiPlugin,
  Box3B,
  Vector3,

  // Color, // Import THREE.js internals
  // Texture, // Import THREE.js internals
} from "webgi";
import { updateScrollButtonVisibility } from "../../utils/handleWindowResizing";

// import "./styles.css";
const rootScale = 0.1

async function setupViewer() {
  // Initialize the viewer
  const viewer = new ViewerApp({
    canvas: document.getElementById("webgi-canvas") as HTMLCanvasElement,
  });
  window.webgiViewer = viewer;
  document.getElementById('loading-overlay')!.style.display = 'flex'; // Show loading overlay


  await addBasePlugins(viewer); 
  

  await viewer.addPlugin(CameraUiPlugin)

  viewer.renderer.refreshPipeline()
  viewer.scene.modelRoot.scale.setScalar(rootScale)

  await viewer.load("./public/assets/GF_settings1.vjson")

}

export async function loadModel(model: string) {
  return await window.webgiViewer.load(model, {
    autoCenter: false,
    autoScale: false,
  }).finally(()=>{
    document.getElementById('loading-overlay')!.style.display = 'none';
  });
  
}

// window.webgiViewer.scene.modelRoot.scale.set(0.1,0.1,0.1)
export async function applyMaterial(name: string, materialURL: string) {
  let sourceMaterial = (
    await window.webgiViewer
    .getManager()!
    .importer!.importSinglePath(materialURL)
    //@ts-ignore
)?.clone();

  if (!sourceMaterial) {
    return "Unable to load material";
  }
  sourceMaterial.name = name;

  let ms = new Set();
  window.webgiViewer.scene.traverse((o) => {
    //@ts-ignore
    if (o.isMesh) {
      //@ts-ignore
      if (o.material.name === name) {
        ms.add(o);
      }
    }
  });

  ms.forEach((m) => {
    //@ts-ignore
    m?.setMaterial?.(sourceMaterial);
    //@ts-ignore
    m.material.name = name;
  });
}

export function updateHead(head:any) {
  
  const metalHeadInsert: any = getObjectByMaterialName("ShankBase");
  if (!metalHeadInsert) {
    console.log("ShankBase not found");
    return;
  }

  const bounds = new Box3B()
  const centre = new Vector3()
  bounds.setFromObject(metalHeadInsert).getCenter(centre)

  centre.x /= rootScale
  centre.y /= rootScale
  centre.z /= rootScale

  const metalHead = head._modelObject
  metalHead!.position.copy(centre)
}

function getObjectByMaterialName(name: string) {
  let viewer = window.webgiViewer;
  let result;
  viewer.scene.traverse((obj) => {
    if ((obj as Mesh).material) {
      if ((obj as any).material?.name == name) {
        result = obj;
      }
    }
  });
  return result;
}


export { setupViewer };
