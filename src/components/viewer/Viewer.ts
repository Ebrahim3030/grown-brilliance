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
  LightsUiPlugin, LoadingScreenPlugin,
} from "webgi";
import { MaterialPresetPlugin } from "./MaterialPresetPlugin";

async function setupViewer(canvas: HTMLCanvasElement) {
  // Initialize the viewer
  const viewer = new ViewerApp({
    canvas: canvas,
    assetManager: true
  });

  // window.addEventListener("resize", () => {
  //   viewer.renderer.displayCanvasScaling = window.devicePixelRatio
  // })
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

  // Add a popup(in HTML) with download progress when any asset is downloading.
  // await viewer.addPlugin(AssetManagerBasicPopupPlugin);

  // Required for downloading files from the UI
  // await viewer.addPlugin(FileTransferPlugin);

  // Add more plugins not available in base, like CanvasSnipperPlugin which has helpers to download an image of the canvas.
  // await viewer.addPlugin(CanvasSnipperPlugin);
  // await viewer.addPlugin(LightsUiPlugin);

  // Import and add a GLB file.

  (window as any).webgiViewer = viewer

  // Load an environment map if not set in the glb file
  // await viewer.setEnvironmentMap("./assets/environment.hdr");

  // Add some UI for tweak and testing.
  // const uiPlugin = await viewer.addPlugin(TweakpaneUiPlugin);
  // // Add plugins to the UI to see their settings.
  // uiPlugin.setupPlugins<IViewerPlugin>(TonemapPlugin, CanvasSnipperPlugin, LightsUiPlugin);
}

export { setupViewer };
