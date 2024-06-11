import {
  ViewerApp,
  addBasePlugins,
LoadingScreenPlugin,
} from "webgi";
import { MaterialPresetPlugin } from "./MaterialPresetPlugin";

async function setupViewer(canvas: HTMLCanvasElement) {
  // Initialize the viewer
  const viewer = new ViewerApp({
    canvas: canvas,
    assetManager: true
  });

  viewer.renderer.displayCanvasScaling = Math.min(1.5, window.devicePixelRatio)

  const loadingScreen = await viewer.addPlugin(LoadingScreenPlugin);
  loadingScreen.minimizeOnSceneObjectLoad = false
  loadingScreen.showOnFilesLoading = false
  loadingScreen.logoImage = ""
  loadingScreen.showFileNames = false

  // or use this to add all main ones at once.
  await addBasePlugins(viewer); // check the source: https://codepen.io/repalash/pen/JjLxGmy for the list of plugins added.

  let presets = await viewer.addPlugin(MaterialPresetPlugin);

  (window as any).materialPresetsPlugin = presets;


  (window as any).webgiViewer = viewer


}

export { setupViewer };
