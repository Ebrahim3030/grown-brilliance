import {
  CuratedPreset,
  GemstoneId,
  MetalId,
  ShapeId,
  getSettingById,
  getShapeById,
} from '../data/catalog';

export type StudioMode = 'dark' | 'light';
export type ChangeScope = 'shank' | 'head' | 'carat' | 'material' | 'ui';

export interface ConfiguratorState {
  shankId: string;
  settingId: string;
  shapeId: ShapeId;
  carat: number;
  metalId: MetalId;
  gemstoneId: GemstoneId;
  ringSize: string;
  studioMode: StudioMode;
  autoRotate: boolean;
  isLoading: boolean;
  toastMessage: string | null;
}

type Listener = (state: ConfiguratorState, changed: Set<ChangeScope>) => void;

const DEFAULT_SELECTION = {
  shankId: 'shank-01',
  settingId: 'head-03',
  shapeId: 'RD' as ShapeId,
  carat: 1.5,
  metalId: 'white-gold' as MetalId,
  gemstoneId: 'diamond' as GemstoneId,
};

class ConfiguratorStore {
  private state: ConfiguratorState = {
    ...DEFAULT_SELECTION,
    ringSize: 'US 6 (EU 52)',
    studioMode: 'dark',
    autoRotate: false,
    isLoading: true,
    toastMessage: null,
  };

  private listeners = new Set<Listener>();
  private toastTimer: number | null = null;

  getState(): Readonly<ConfiguratorState> {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(changed: ChangeScope[]): void {
    const scopeSet = new Set(changed);
    this.listeners.forEach((listener) => listener(this.state, scopeSet));
  }

  setShank(shankId: string): void {
    if (this.state.shankId === shankId) return;
    this.state = { ...this.state, shankId };
    this.emit(['shank', 'ui']);
  }

  setShape(shapeId: ShapeId): void {
    if (this.state.shapeId === shapeId) return;
    const currentSetting = getSettingById(this.state.settingId);
    const shapeInfo = getShapeById(shapeId);
    let nextSettingId = this.state.settingId;

    if (!currentSetting.supportedShapes.includes(shapeId)) {
      nextSettingId = 'head-03';
      this.scheduleToast(`Switched to Pavé Prong Gallery for ${shapeInfo.name} cut`);
    }

    this.state = {
      ...this.state,
      shapeId,
      settingId: nextSettingId,
    };
    this.emit(['head', 'ui']);
  }

  setSetting(settingId: string): void {
    if (this.state.settingId === settingId) return;
    const nextSetting = getSettingById(settingId);
    let nextShapeId = this.state.shapeId;

    if (!nextSetting.supportedShapes.includes(nextShapeId)) {
      nextShapeId = 'RD';
      this.scheduleToast(`Switched to Round cut for ${nextSetting.name}`);
    }

    this.state = {
      ...this.state,
      settingId,
      shapeId: nextShapeId,
    };
    this.emit(['head', 'ui']);
  }

  setCarat(carat: number): void {
    if (this.state.carat === carat) return;
    this.state = { ...this.state, carat };
    this.emit(['carat', 'ui']);
  }

  setMetal(metalId: MetalId): void {
    if (this.state.metalId === metalId) return;
    this.state = { ...this.state, metalId };
    this.emit(['material', 'ui']);
  }

  setGemstone(gemstoneId: GemstoneId): void {
    if (this.state.gemstoneId === gemstoneId) return;
    this.state = { ...this.state, gemstoneId };
    this.emit(['material', 'ui']);
  }

  applyPreset(preset: CuratedPreset): void {
    const sel = preset.selection;
    const changed: ChangeScope[] = ['ui'];
    if (this.state.shankId !== sel.shankId) changed.push('shank');
    if (this.state.settingId !== sel.settingId || this.state.shapeId !== sel.shapeId) changed.push('head');
    if (this.state.carat !== sel.carat) changed.push('carat');
    if (this.state.metalId !== sel.metalId || this.state.gemstoneId !== sel.gemstoneId) changed.push('material');

    if (changed.length === 1) return;

    this.scheduleToast(`Applied ${preset.name} preset`);
    this.state = {
      ...this.state,
      ...sel,
    };
    this.emit(changed);
  }

  resetToDefault(): void {
    const changed: ChangeScope[] = ['ui'];
    if (this.state.shankId !== DEFAULT_SELECTION.shankId) changed.push('shank');
    if (
      this.state.settingId !== DEFAULT_SELECTION.settingId ||
      this.state.shapeId !== DEFAULT_SELECTION.shapeId
    ) {
      changed.push('head');
    }
    if (this.state.carat !== DEFAULT_SELECTION.carat) changed.push('carat');
    if (
      this.state.metalId !== DEFAULT_SELECTION.metalId ||
      this.state.gemstoneId !== DEFAULT_SELECTION.gemstoneId
    ) {
      changed.push('material');
    }

    this.scheduleToast('Reset to Timeless Solitaire');
    this.state = {
      ...this.state,
      ...DEFAULT_SELECTION,
    };
    this.emit(changed);
  }

  setRingSize(ringSize: string): void {
    if (this.state.ringSize === ringSize) return;
    this.state = { ...this.state, ringSize };
    this.emit(['ui']);
  }

  setStudioMode(studioMode: StudioMode): void {
    if (this.state.studioMode === studioMode) return;
    this.state = { ...this.state, studioMode };
    this.emit(['ui']);
  }

  toggleStudioMode(): void {
    this.setStudioMode(this.state.studioMode === 'dark' ? 'light' : 'dark');
  }

  setAutoRotate(autoRotate: boolean): void {
    if (this.state.autoRotate === autoRotate) return;
    this.state = { ...this.state, autoRotate };
    this.emit(['ui']);
  }

  setLoading(isLoading: boolean): void {
    if (this.state.isLoading === isLoading) return;
    this.state = { ...this.state, isLoading };
    this.emit(['ui']);
  }

  showToast(message: string): void {
    this.scheduleToast(message);
    this.emit(['ui']);
  }

  private scheduleToast(message: string): void {
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.state = { ...this.state, toastMessage: message };
    this.toastTimer = window.setTimeout(() => {
      this.toastTimer = null;
      this.state = { ...this.state, toastMessage: null };
      this.emit(['ui']);
    }, 3000);
  }
}

export const configuratorStore = new ConfiguratorStore();
