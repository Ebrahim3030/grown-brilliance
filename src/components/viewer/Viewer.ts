import {
  ViewerApp,

  addBasePlugins,

  Mesh,

  LoadingScreenPlugin,
  CameraUiPlugin,

  // Color, // Import THREE.js internals
  // Texture, // Import THREE.js internals
} from "webgi";
import { updateScrollButtonVisibility } from "../../utils/handleWindowResizing";

// import "./styles.css";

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

  await viewer.load("assets/GF_settings.vjson")

}

export async function loadMpdel(model: string) {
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
  
  const rootScaleFactor = 1;
  let viewer = window.webgiViewer;
  const metalHeadInsert = getObjectByMaterialName("ShankBase");
  if (!metalHeadInsert) {
    console.log("not found");
    return;
  }

  
  const metalHead = head._modelObject
  if(!metalHead){
    
  }

  const bounds = viewer.scene.getBounds(false, true); 

  const height =
  bounds.setFromObject(metalHead).getSize(bounds.min.clone()).y /
    rootScaleFactor;
  bounds
  .setFromObject(metalHeadInsert)
  .getCenter(metalHead!.position)
  // .multiplyScalar(1 / rootScaleFactor);
  // metalHead.position.y += height / 2;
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
