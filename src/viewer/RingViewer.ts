import {
  BloomPlugin,
  Box3,
  CanvasSnipperPlugin,
  DiamondPlugin,
  GroundPlugin,
  IMaterial,
  IModel,
  LoadingScreenPlugin,
  Mesh,
  Object3D,
  Rhino3dmLoadPlugin,
  TonemapPlugin,
  Vector3,
  ViewerApp,
  addBasePlugins,
} from 'webgi';
import {
  GemstoneId,
  MetalId,
  ShapeId,
  getCaratOption,
  getGemstoneById,
  getHeadModelUrl,
  getMetalById,
  getShankById,
} from '../data/catalog';
import { StudioMode } from '../state/configuratorState';

export type CameraPreset = 'hero' | 'top' | 'side' | 'front';

type MeshRole = 'metal' | 'center-gem' | 'accent-gem';

const GEM_KEYWORDS = [
  'diamond',
  'gem',
  'round',
  'emerald',
  'cushion',
  'marquise',
  'oval',
  'pear',
  'radiant',
  'asscher',
  'stone',
  'brilliant',
];

const CENTER_DIAMOND_URL = './assets/center-diamond-material.dmat';

export class RingViewer {
  private viewer: ViewerApp | null = null;
  private diamondPlugin: DiamondPlugin | null = null;
  private groundPlugin: GroundPlugin | null = null;
  private snipperPlugin: CanvasSnipperPlugin | null = null;

  private shankModel: IModel<Object3D> | null = null;
  private shankObject: Object3D | null = null;
  private headModel: IModel<Object3D> | null = null;
  private headObject: Object3D | null = null;

  private shankLoadToken = 0;
  private headLoadToken = 0;
  private cameraAnimFrame: number | null = null;
  private hasInitialFramed = false;

  private materialCache = new Map<string, IMaterial>();
  private currentMetalId: MetalId = 'white-gold';
  private currentGemstoneId: GemstoneId = 'diamond';
  private currentCarat = 1.5;

  async init(
    canvas: HTMLCanvasElement,
    initial: {
      shankId: string;
      settingId: string;
      shapeId: ShapeId;
      carat: number;
      metalId: MetalId;
      gemstoneId: GemstoneId;
      studioMode: StudioMode;
    }
  ): Promise<void> {
    this.currentMetalId = initial.metalId;
    this.currentGemstoneId = initial.gemstoneId;
    this.currentCarat = initial.carat;

    const viewer = new ViewerApp({
      canvas,
      assetManager: true,
    });
    this.viewer = viewer;

    viewer.renderer.displayCanvasScaling = Math.min(2, window.devicePixelRatio || 1);

    const loadingScreen = await viewer.addPlugin(LoadingScreenPlugin);
    loadingScreen.minimizeOnSceneObjectLoad = false;
    loadingScreen.showOnFilesLoading = false;
    loadingScreen.showFileNames = false;
    loadingScreen.logoImage = '';
    loadingScreen.enabled = false;

    await addBasePlugins(viewer);

    const rhino = await viewer.getOrAddPlugin(Rhino3dmLoadPlugin);
    rhino.importMaterials = true;
    rhino.forceLayerMaterials = true;
    rhino.hideLineMesh = true;

    this.diamondPlugin = await viewer.getOrAddPlugin(DiamondPlugin);
    this.snipperPlugin = await viewer.getOrAddPlugin(CanvasSnipperPlugin);
    this.groundPlugin = viewer.getPlugin(GroundPlugin) ?? null;

    const envTex = await viewer.setEnvironmentMap('./assets/env-gem-1.hdr');
    if (this.diamondPlugin) {
      if (envTex) {
        this.diamondPlugin.envMap = envTex;
      }
      this.diamondPlugin.forceSceneEnvMap = false;
      this.diamondPlugin.refreshEnvMaps();
    }

    const tonemap = viewer.getPlugin(TonemapPlugin);
    if (tonemap) {
      tonemap.exposure = 1.08;
      tonemap.contrast = 1.05;
    }

    const bloom = viewer.getPlugin(BloomPlugin);
    if (bloom) {
      bloom.enabled = true;
      const pass = (bloom as any).pass;
      if (pass) {
        pass.enabled = true;
        pass.intensity = 0.28;
        pass.threshold = 1.8;
        pass.radius = 0.55;
      }
    }

    this.configureCamera();
    this.setStudioMode(initial.studioMode);

    await Promise.all([
      this.loadShank(initial.shankId, false),
      this.loadHead(initial.settingId, initial.shapeId, false),
    ]);

    this.alignHeadToShank(this.currentCarat);
    await this.applyMaterials(this.currentMetalId, this.currentGemstoneId);
    this.frameHeroInstant();
    this.hasInitialFramed = true;
  }

  private configureCamera(): void {
    if (!this.viewer) return;
    const cam = this.viewer.scene.activeCamera;
    cam.setCameraOptions({ fov: 26 });
    const controls = cam.controls as any;
    if (controls) {
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 16;
      controls.maxDistance = 150;
      controls.enablePan = false;
      controls.rotateSpeed = 1.3;
      controls.zoomSpeed = 0.65;
    }
  }

  async loadShank(shankId: string, refreshAfter = true): Promise<void> {
    if (!this.viewer) return;
    const token = ++this.shankLoadToken;
    const shank = getShankById(shankId);

    const loaded = await this.loadModelRaw(shank.modelUrl);
    if (token !== this.shankLoadToken) {
      if (loaded) this.removeAndDispose(loaded.wrapper, loaded.obj);
      return;
    }

    if (this.shankObject) {
      this.removeAndDispose(this.shankModel, this.shankObject);
      this.shankModel = null;
      this.shankObject = null;
    }

    if (loaded) {
      this.shankModel = loaded.wrapper;
      this.shankObject = loaded.obj;
      this.hideLineObjects(this.shankObject);
    }

    if (refreshAfter) {
      this.alignHeadToShank(this.currentCarat);
      await this.applyMaterials(this.currentMetalId, this.currentGemstoneId);
      if (!this.hasInitialFramed) {
        this.frameHeroInstant();
        this.hasInitialFramed = true;
      }
    }
  }

  async loadHead(settingId: string, shapeId: ShapeId, refreshAfter = true): Promise<void> {
    if (!this.viewer) return;
    const token = ++this.headLoadToken;
    const headUrl = getHeadModelUrl(settingId, shapeId);

    const loaded = await this.loadModelRaw(headUrl);
    if (token !== this.headLoadToken) {
      if (loaded) this.removeAndDispose(loaded.wrapper, loaded.obj);
      return;
    }

    if (this.headObject) {
      this.removeAndDispose(this.headModel, this.headObject);
      this.headModel = null;
      this.headObject = null;
    }

    if (loaded) {
      this.headModel = loaded.wrapper;
      this.headObject = loaded.obj;
      this.hideLineObjects(this.headObject);
    }

    if (refreshAfter) {
      this.alignHeadToShank(this.currentCarat);
      await this.applyMaterials(this.currentMetalId, this.currentGemstoneId);
    }
  }

  setCarat(carat: number): void {
    this.currentCarat = carat;
    this.alignHeadToShank(carat);
    this.refreshGround();
    this.markDirty(true);
  }

  async applyMaterials(metalId: MetalId, gemstoneId: GemstoneId): Promise<void> {
    this.currentMetalId = metalId;
    this.currentGemstoneId = gemstoneId;
    if (!this.viewer) return;

    const metalInfo = getMetalById(metalId);
    const gemInfo = getGemstoneById(gemstoneId);

    const [metalTemplate, centerGemTemplate, accentGemTemplate] = await Promise.all([
      this.getTemplateMaterial(metalInfo.materialUrl),
      this.getTemplateMaterial(gemInfo.materialUrl),
      this.getTemplateMaterial(CENTER_DIAMOND_URL),
    ]);

    const applyToObject = (root: Object3D | null, isHead: boolean) => {
      if (!root) return;
      root.updateMatrixWorld(true);
      root.traverse((child) => {
        const mesh = child as unknown as Mesh & { setMaterial?: (m: IMaterial) => void };
        if (!mesh.isMesh) return;

        const role = this.classifyMesh(mesh, isHead);
        const origName = (mesh.material as any)?.name || mesh.name || '';

        if (role === 'metal') {
          if (metalTemplate && metalTemplate.clone) {
            const mat = metalTemplate.clone();
            if (origName) mat.name = origName;
            this.assignMaterial(mesh, mat);
          }
        } else {
          const template = role === 'center-gem' ? centerGemTemplate : accentGemTemplate;
          if (template && template.clone) {
            const mat = template.clone();
            if (origName) mat.name = origName;
            if (this.diamondPlugin && (mat as any).isDiamondMaterial) {
              (mat as any).envMaps = this.diamondPlugin.getEnvMaps();
            }
            this.assignMaterial(mesh, mat);
          }
          if (this.diamondPlugin && mesh.geometry) {
            try {
              this.diamondPlugin.prepareDiamondMesh(mesh, {
                cacheKey: mesh.geometry.uuid,
              });
            } catch {
              // Ignore if mesh geometry already prepared or non-indexed edge case
            }
          }
        }
      });
    };

    applyToObject(this.shankObject, false);
    applyToObject(this.headObject, true);
    this.markDirty(false);
  }

  setStudioMode(mode: StudioMode): void {
    if (!this.viewer) return;
    const isDark = mode === 'dark';
    this.viewer.scene.setBackgroundColor(isDark ? '#000000' : '#f6f5f2');

    if (this.groundPlugin) {
      this.groundPlugin.visible = !isDark;
      this.groundPlugin.enabled = !isDark;
      if (!isDark) {
        this.groundPlugin.autoAdjustTransform = true;
        this.groundPlugin.refreshTransform();
      }
    }
    this.markDirty(false);
  }

  setAutoRotate(enabled: boolean): void {
    if (!this.viewer) return;
    const controls = this.viewer.scene.activeCamera.controls as any;
    if (controls) {
      controls.autoRotate = enabled;
      controls.autoRotateSpeed = 1.4;
      this.markDirty(false);
    }
  }

  setCameraView(preset: CameraPreset): void {
    if (!this.viewer) return;
    const target = this.computeRingCenter();
    const radius = this.computeRingRadius();
    const dist = Math.max(radius * 3.35, 36);

    let offset: Vector3;
    switch (preset) {
      case 'top':
        offset = new Vector3(0.01, dist * 1.05, 0.01);
        break;
      case 'side':
        offset = new Vector3(dist * 1.05, dist * 0.14, 0.01);
        break;
      case 'front':
        offset = new Vector3(0.01, dist * 0.12, dist * 1.05);
        break;
      case 'hero':
      default:
        offset = new Vector3(-dist * 0.56, dist * 0.42, dist * 0.88);
        break;
    }

    const endPos = target.clone().add(offset);
    this.animateCameraTo(endPos, target, 550);
  }

  async captureSnapshot(): Promise<string | null> {
    if (!this.viewer) return null;
    try {
      if (this.snipperPlugin) {
        const dataUrl = await this.snipperPlugin.getDataUrl({
          mimeType: 'image/png',
        });
        if (dataUrl) return dataUrl;
      }
    } catch {
      // Fallback below
    }
    try {
      this.viewer.renderEnabled = true;
      const canvas = this.viewer.canvas;
      return canvas.toDataURL('image/png');
    } catch {
      return null;
    }
  }

  dispose(): void {
    if (this.cameraAnimFrame !== null) {
      window.cancelAnimationFrame(this.cameraAnimFrame);
      this.cameraAnimFrame = null;
    }
    this.removeAndDispose(this.shankModel, this.shankObject);
    this.removeAndDispose(this.headModel, this.headObject);
    this.viewer?.dispose();
    this.viewer = null;
  }

  private async loadModelRaw(
    url: string
  ): Promise<{ wrapper: IModel<Object3D>; obj: Object3D } | null> {
    if (!this.viewer) return null;
    try {
      const res = await this.viewer.load<IModel<Object3D>>(url, {
        autoCenter: false,
        autoScale: false,
        pseudoCenter: false,
        clearSceneObjects: false,
      });
      if (!res) return null;
      const obj = ((res as any).modelObject as Object3D) ?? (res as unknown as Object3D);
      return { wrapper: res, obj };
    } catch (err) {
      console.error(`Failed to load model ${url}:`, err);
      return null;
    }
  }

  private hideLineObjects(root: Object3D): void {
    root.traverse((child: any) => {
      if (child.isLine || child.isLineSegments || child.isPoints) {
        child.visible = false;
      }
    });
  }

  private removeAndDispose(wrapper: IModel<Object3D> | null, obj: Object3D | null): void {
    if (obj && obj.parent) {
      obj.parent.remove(obj);
    }
    if (wrapper && typeof (wrapper as any).dispose === 'function') {
      try {
        (wrapper as any).dispose();
      } catch {
        // Safe fallback below
      }
    }
    if (obj) {
      obj.traverse((child: any) => {
        if (child.geometry && typeof child.geometry.dispose === 'function') {
          child.geometry.dispose();
        }
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m: any) => {
            if (m && typeof m.dispose === 'function') m.dispose();
          });
        }
      });
    }
  }

  private alignHeadToShank(carat: number): void {
    if (!this.headObject) return;
    const caratOpt = getCaratOption(carat);
    const scale = caratOpt.scaleFactor;

    this.headObject.scale.setScalar(scale);
    this.headObject.position.set(0, 0, 0);
    this.headObject.updateMatrixWorld(true);

    const headBox = new Box3().setFromObject(this.headObject);
    const headMinY = Number.isFinite(headBox.min.y) ? headBox.min.y : 0;

    let seatY = 9.0;
    if (this.shankObject) {
      this.shankObject.updateMatrixWorld(true);
      const bridgeY = this.computeShankBridgeSeatY(this.shankObject);
      if (bridgeY !== null) {
        seatY = bridgeY;
      }
    }

    this.headObject.position.set(0, seatY - headMinY, 0);
    this.headObject.updateMatrixWorld(true);
    this.refreshGround();
  }

  /**
   * Computes the vertical seating height on the shank's top bridge by sampling
   * metal vertices around x ∈ [-2.2, 2.2] and y > 0, placing the head base
   * neatly inside the band thickness without floating or protruding inward.
   */
  private computeShankBridgeSeatY(shank: Object3D): number | null {
    let bridgeTopMaxY = -Infinity;
    let bridgeTopMinY = Infinity;
    let overallMetalMaxY = -Infinity;
    const v = new Vector3();

    shank.traverse((child) => {
      const mesh = child as unknown as Mesh;
      if (!mesh.isMesh || !mesh.geometry) return;
      if (this.classifyMesh(mesh, false) !== 'metal') return;

      const posAttr = mesh.geometry.getAttribute('position');
      if (!posAttr) return;

      const step = posAttr.count > 12000 ? Math.ceil(posAttr.count / 6000) : 1;
      for (let i = 0; i < posAttr.count; i += step) {
        v.fromBufferAttribute(posAttr, i).applyMatrix4(mesh.matrixWorld);
        if (v.y > overallMetalMaxY) overallMetalMaxY = v.y;
        if (v.y > 2 && Math.abs(v.x) <= 2.2) {
          if (v.y > bridgeTopMaxY) bridgeTopMaxY = v.y;
          if (v.y < bridgeTopMinY) bridgeTopMinY = v.y;
        }
      }
    });

    if (Number.isFinite(bridgeTopMaxY) && Number.isFinite(bridgeTopMinY)) {
      const bandThickness = Math.max(1.2, Math.min(3.5, bridgeTopMaxY - bridgeTopMinY));
      // Seat ~55% down from the outer bridge crown so the head collar merges seamlessly
      return bridgeTopMaxY - bandThickness * 0.55;
    }

    if (Number.isFinite(overallMetalMaxY)) {
      return overallMetalMaxY - 1.2;
    }

    return null;
  }

  private classifyMesh(mesh: Mesh, isHead: boolean): MeshRole {
    const rhinoLayerName = ((mesh.userData?.rhinoLayer?.name as string) || '').toLowerCase();
    const materialName = (((mesh.material as any)?.name as string) || '').toLowerCase();
    const meshName = (mesh.name || '').toLowerCase();
    const combined = `${rhinoLayerName} ${materialName} ${meshName}`;

    const isGem = GEM_KEYWORDS.some((kw) => combined.includes(kw));
    if (!isGem) return 'metal';
    if (!isHead) return 'accent-gem';

    // On Head meshes, the center stone is much larger than pavé melee diamonds
    if (mesh.geometry) {
      if (!mesh.geometry.boundingBox) {
        mesh.geometry.computeBoundingBox();
      }
      const bb = mesh.geometry.boundingBox;
      if (bb) {
        const size = new Vector3();
        bb.getSize(size);
        const worldScale = new Vector3();
        mesh.getWorldScale(worldScale);
        const maxDim = Math.max(
          size.x * Math.abs(worldScale.x),
          size.y * Math.abs(worldScale.y),
          size.z * Math.abs(worldScale.z)
        );
        if (maxDim > 2.4) return 'center-gem';
      }
    }
    return 'accent-gem';
  }

  private async getTemplateMaterial(url: string): Promise<IMaterial | null> {
    const cached = this.materialCache.get(url);
    if (cached) return cached;
    if (!this.viewer) return null;

    const manager = this.viewer.getManager();
    const imported = await manager?.importer
      ?.importSinglePath<IMaterial>(url)
      .catch((err) => {
        console.error(`Failed to import material ${url}:`, err);
        return undefined;
      });

    if (imported) {
      this.materialCache.set(url, imported);
      return imported;
    }
    return null;
  }

  private assignMaterial(mesh: Mesh, mat: IMaterial): void {
    const anyMesh = mesh as any;
    if (typeof anyMesh.setMaterial === 'function') {
      anyMesh.setMaterial(mat);
    } else {
      anyMesh.material = mat;
    }
  }

  private computeRingCenter(): Vector3 {
    const box = new Box3();
    if (this.shankObject) box.expandByObject(this.shankObject);
    if (this.headObject) box.expandByObject(this.headObject);
    if (box.isEmpty()) return new Vector3(0, 2, 0);
    const center = new Vector3();
    box.getCenter(center);
    return center;
  }

  private computeRingRadius(): number {
    const box = new Box3();
    if (this.shankObject) box.expandByObject(this.shankObject);
    if (this.headObject) box.expandByObject(this.headObject);
    if (box.isEmpty()) return 14;
    const size = new Vector3();
    box.getSize(size);
    return Math.max(size.length() * 0.5, 10);
  }

  private frameHeroInstant(): void {
    if (!this.viewer) return;
    const center = this.computeRingCenter();
    const radius = this.computeRingRadius();
    const dist = Math.max(radius * 3.35, 36);
    const cam = this.viewer.scene.activeCamera;
    cam.target.copy(center);
    cam.position.set(center.x - dist * 0.56, center.y + dist * 0.42, center.z + dist * 0.88);
    cam.positionUpdated(true);
    cam.targetUpdated(true);
  }

  private animateCameraTo(endPos: Vector3, endTarget: Vector3, durationMs: number): void {
    if (!this.viewer) return;
    if (this.cameraAnimFrame !== null) {
      window.cancelAnimationFrame(this.cameraAnimFrame);
      this.cameraAnimFrame = null;
    }

    const cam = this.viewer.scene.activeCamera;
    const startPos = cam.position.clone();
    const startTarget = cam.target.clone();
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);

      cam.position.lerpVectors(startPos, endPos, eased);
      cam.target.lerpVectors(startTarget, endTarget, eased);
      cam.positionUpdated(true);
      cam.targetUpdated(true);

      if (t < 1) {
        this.cameraAnimFrame = window.requestAnimationFrame(step);
      } else {
        this.cameraAnimFrame = null;
      }
    };

    this.cameraAnimFrame = window.requestAnimationFrame(step);
  }

  private refreshGround(): void {
    if (this.groundPlugin && this.groundPlugin.visible) {
      this.groundPlugin.refreshTransform();
    }
  }

  private markDirty(sceneUpdate: boolean): void {
    if (!this.viewer) return;
    this.viewer.scene.setDirty({ sceneUpdate });
    this.viewer.setDirty();
  }
}
