import {
  ViewerApp,
  AssetManagerPlugin,
  GBufferPlugin,
  timeout,
  ProgressivePlugin,
  TonemapPlugin,
  SSRPlugin,
  SSAOPlugin,
  DiamondPlugin,
  FrameFadePlugin,
  GLTFAnimationPlugin,
  GroundPlugin,
  BloomPlugin,
  TemporalAAPlugin,
  AnisotropyPlugin,
  GammaCorrectionPlugin,
  addBasePlugins,
  ITexture,
  TweakpaneUiPlugin,
  AssetManagerBasicPopupPlugin,
  CanvasSnipperPlugin,
  IViewerPlugin,
  FileTransferPlugin,
  Object3D,
  Mesh,
  Rhino3dmLoadPlugin,
  CameraUiPlugin,

  // Color, // Import THREE.js internals
  // Texture, // Import THREE.js internals
} from "webgi";

// import "./styles.css";

async function setupViewer() {
  // Initialize the viewer
  const viewer = new ViewerApp({
    canvas: document.getElementById("webgi-canvas") as HTMLCanvasElement,
  });
  window.webgiViewer = viewer;

  // Add plugins individually.
  // await viewer.addPlugin(GBufferPlugin)
  // await viewer.addPlugin(new ProgressivePlugin(32))
  // await viewer.addPlugin(new TonemapPlugin(!viewer.useRgbm))
  // await viewer.addPlugin(GammaCorrectionPlugin)
  // await viewer.addPlugin(SSRPlugin)
  // await viewer.addPlugin(SSAOPlugin)
  // await viewer.addPlugin(DiamondPlugin)
  // await viewer.addPlugin(FrameFadePlugin)
  // await viewer.addPlugin(GLTFAnimationPlugin)
  // await viewer.addPlugin(GroundPlugin)
  // await viewer.addPlugin(BloomPlugin)
  // await viewer.addPlugin(TemporalAAPlugin)
  // await viewer.addPlugin(AnisotropyPlugin)
  // and many more...
  
  // or use this to add all main ones at once.
  await addBasePlugins(viewer); // check the source: https://codepen.io/repalash/pen/JjLxGmy for the list of plugins added.
  
  // Add a popup(in HTML) with download progress when any asset is downloading.
  // await viewer.addPlugin(AssetManagerBasicPopupPlugin)
  await viewer.addPlugin(CameraUiPlugin)
  // Required for downloading files from the UI
  // await viewer.addPlugin(Rhino3dmLoadPlugin);
  viewer.renderer.refreshPipeline()
  // await viewer.addPlugin(FileTransferPlugin)

  // Add more plugins not available in base, like CanvasSnipperPlugin which has helpers to download an image of the canvas.
  // await viewer.addPlugin(CanvasSnipperPlugin)

  // Import and add a GLB file.

  // headModel?._modelObject?.removeFromParent()
  // shankModel?._modelObject?.removeFromParent()

  // Load an environment map if not set in the glb file\
  await viewer.load("assets/preset.CameraUiPlugin.json")
  viewer.setEnvironmentMap("/assets/env-gem-1.hdr");

  // Add some UI for tweak and testing.
  // const uiPlugin = await viewer.addPlugin(TweakpaneUiPlugin)
  // Add plugins to the UI to see their settings.
  // uiPlugin.setupPlugins<IViewerPlugin>(TonemapPlugin, CanvasSnipperPlugin)
}
export async function loadMpdel(model: string) {
  return await window.webgiViewer.load(model, {
    autoCenter: false,
    autoScale: false,
  });
}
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

export function updateHead() {
  console.log("updateHead called")
  const rootScaleFactor = 1;
  let viewer = window.webgiViewer;
  const metalHeadInsert = getObjectByMaterialName("ShankBase");
  if (!metalHeadInsert) {
    console.log("not found");
    return;
  }

  // metalHeadInsert.children[0].material.color="#fffff"
  // console.log(metalHeadInsert);
  const metalHead = window.selected.shape.model._modelObject
  // console.log(metalHead)

  const bounds = viewer.scene.getBounds(false, true); // doing this because we dont have class import reference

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
