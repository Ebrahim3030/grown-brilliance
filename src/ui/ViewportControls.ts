import {
  getCaratOption,
  getGemstoneById,
  getMetalById,
  getShankById,
  getShapeById,
} from '../data/catalog';
import { ConfiguratorState, configuratorStore } from '../state/configuratorState';
import { CameraPreset, RingViewer } from '../viewer/RingViewer';

export class ViewportControls {
  private root: HTMLElement;
  private viewer: RingViewer;
  private activeCamera: CameraPreset = 'hero';

  private specChip!: HTMLElement;
  private studioBtn!: HTMLButtonElement;
  private spinBtn!: HTMLButtonElement;
  private loadingOverlay!: HTMLElement;
  private toastEl!: HTMLElement;
  private orbitHintEl!: HTMLElement;
  private cameraButtons!: NodeListOf<HTMLButtonElement>;

  constructor(root: HTMLElement, viewer: RingViewer) {
    this.root = root;
    this.viewer = viewer;
    this.render();
    this.bindEvents();
    this.sync(configuratorStore.getState());
  }

  private render(): void {
    this.root.innerHTML = /* html */ `
      <div class="vp-top-bar">
        <div class="vp-brand-pill">
          <img src="./images/logo.svg" alt="Traumwerk" class="vp-brand-logo" />
          <div class="vp-brand-meta">
            <span class="vp-brand-name">TRAUMWERK</span>
            <span class="vp-spec-chip" id="vp-spec-chip"></span>
          </div>
        </div>

        <div class="vp-utility-pills">
          <button type="button" class="vp-icon-btn" id="vp-reset-view-btn" title="Reset Camera View">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/>
              <polyline points="3 3 3 8 8 8"/>
            </svg>
            <span class="vp-hide-sm">Reset View</span>
          </button>
          <button type="button" class="vp-icon-btn" id="vp-studio-toggle" title="Toggle Dark / Light Studio">
            <span class="vp-studio-dot"></span>
            <span class="vp-studio-label">Light Studio</span>
          </button>
          <button type="button" class="vp-icon-btn" id="vp-snapshot-btn" title="Download 3D Snapshot">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            <span class="vp-hide-sm">Snapshot</span>
          </button>
        </div>
      </div>

      <div class="vp-bottom-bar">
        <div class="vp-orbit-hint" id="vp-orbit-hint">
          Drag to rotate · Scroll to zoom
        </div>
        <div class="vp-camera-pills" role="group" aria-label="Camera views">
          <button type="button" class="vp-cam-btn is-active" data-cam="hero">3/4 View</button>
          <button type="button" class="vp-cam-btn" data-cam="top">Top</button>
          <button type="button" class="vp-cam-btn" data-cam="side">Profile</button>
          <button type="button" class="vp-cam-btn" data-cam="front">Front</button>
          <span class="vp-cam-divider"></span>
          <button type="button" class="vp-cam-btn" id="vp-spin-btn" aria-pressed="false">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            360° Spin
          </button>
        </div>
      </div>

      <div class="vp-loading-overlay" id="vp-loading-overlay" aria-live="polite">
        <div class="vp-spinner"></div>
        <span>Refining 3D Gemstones &amp; Metal…</span>
      </div>

      <div class="vp-toast" id="vp-toast" role="status" aria-live="polite"></div>
    `;

    this.specChip = this.root.querySelector('#vp-spec-chip')!;
    this.studioBtn = this.root.querySelector('#vp-studio-toggle')!;
    this.spinBtn = this.root.querySelector('#vp-spin-btn')!;
    this.loadingOverlay = this.root.querySelector('#vp-loading-overlay')!;
    this.toastEl = this.root.querySelector('#vp-toast')!;
    this.orbitHintEl = this.root.querySelector('#vp-orbit-hint')!;
    this.cameraButtons = this.root.querySelectorAll('.vp-cam-btn[data-cam]');
  }

  private bindEvents(): void {
    this.studioBtn.addEventListener('click', () => {
      configuratorStore.toggleStudioMode();
    });

    const resetViewBtn = this.root.querySelector('#vp-reset-view-btn') as HTMLButtonElement;
    resetViewBtn.addEventListener('click', () => {
      this.activeCamera = 'hero';
      this.cameraButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.cam === 'hero'));
      this.viewer.setCameraView('hero');
    });

    const snapshotBtn = this.root.querySelector('#vp-snapshot-btn') as HTMLButtonElement;
    snapshotBtn.addEventListener('click', async () => {
      const dataUrl = await this.viewer.captureSnapshot();
      if (!dataUrl) {
        configuratorStore.showToast('Unable to capture snapshot right now');
        return;
      }
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'traumwerk-bespoke-ring.png';
      link.click();
      configuratorStore.showToast('High-resolution ring snapshot saved');
    });

    this.cameraButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.cam as CameraPreset;
        this.activeCamera = preset;
        this.cameraButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        this.viewer.setCameraView(preset);
      });
    });

    this.spinBtn.addEventListener('click', () => {
      const next = !configuratorStore.getState().autoRotate;
      configuratorStore.setAutoRotate(next);
      this.viewer.setAutoRotate(next);
    });

    const viewportSection = this.root.parentElement;
    viewportSection?.addEventListener(
      'pointerdown',
      () => {
        this.orbitHintEl.classList.add('is-dimmed');
      },
      { once: true }
    );
  }

  sync(state: ConfiguratorState): void {
    const shank = getShankById(state.shankId);
    const shape = getShapeById(state.shapeId);
    const carat = getCaratOption(state.carat);
    const metal = getMetalById(state.metalId);
    const gem = getGemstoneById(state.gemstoneId);

    this.specChip.textContent = `${shank.name} · ${carat.label} ct ${shape.name} ${gem.shortName} · ${metal.shortName}`;

    const isDark = state.studioMode === 'dark';
    const label = this.studioBtn.querySelector('.vp-studio-label')!;
    label.textContent = isDark ? 'Light Studio' : 'Dark Studio';
    this.studioBtn.classList.toggle('is-light-mode', !isDark);

    this.spinBtn.classList.toggle('is-active', state.autoRotate);
    this.spinBtn.setAttribute('aria-pressed', String(state.autoRotate));

    this.loadingOverlay.classList.toggle('is-visible', state.isLoading);

    if (state.toastMessage) {
      this.toastEl.textContent = state.toastMessage;
      this.toastEl.classList.add('is-visible');
    } else {
      this.toastEl.classList.remove('is-visible');
    }

    this.cameraButtons.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.cam === this.activeCamera);
    });
  }
}
