import './style.css';
import { configuratorStore } from './state/configuratorState';
import { CheckoutModal } from './ui/CheckoutModal';
import { ConfiguratorPanel } from './ui/ConfiguratorPanel';
import { ViewportControls } from './ui/ViewportControls';
import { RingViewer } from './viewer/RingViewer';

async function bootstrap(): Promise<void> {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = /* html */ `
    <main class="studio-shell">
      <section class="studio-viewport" id="studio-viewport">
        <canvas id="webgi-canvas"></canvas>
        <div class="viewport-overlay" id="viewport-overlay"></div>
      </section>
      <aside class="configurator-panel" id="configurator-panel"></aside>
    </main>
    <div class="modal-root" id="modal-root"></div>
  `;

  const viewportEl = document.getElementById('studio-viewport')!;
  const canvas = document.getElementById('webgi-canvas') as HTMLCanvasElement;
  const overlayEl = document.getElementById('viewport-overlay')!;
  const panelEl = document.getElementById('configurator-panel')!;
  const modalRoot = document.getElementById('modal-root')!;

  const viewer = new RingViewer();
  const viewportControls = new ViewportControls(overlayEl, viewer);
  const checkoutModal = new CheckoutModal(modalRoot, viewer);
  const configuratorPanel = new ConfiguratorPanel(panelEl, () => {
    void checkoutModal.open();
  });

  const syncViewportTheme = (mode: 'dark' | 'light') => {
    viewportEl.classList.toggle('is-light', mode === 'light');
  };

  syncViewportTheme(configuratorStore.getState().studioMode);

  configuratorStore.subscribe(async (state, changed) => {
    syncViewportTheme(state.studioMode);
    viewportControls.sync(state);
    configuratorPanel.sync(state);
    viewer.setStudioMode(state.studioMode);

    const needsShank = changed.has('shank');
    const needsHead = changed.has('head');
    const needsCarat = changed.has('carat');
    const needsMaterial = changed.has('material');

    if (needsShank || needsHead) {
      configuratorStore.setLoading(true);
      try {
        const loads: Promise<void>[] = [];
        if (needsShank) loads.push(viewer.loadShank(state.shankId, false));
        if (needsHead) loads.push(viewer.loadHead(state.settingId, state.shapeId, false));
        await Promise.all(loads);

        viewer.setCarat(state.carat);
        await viewer.applyMaterials(state.metalId, state.gemstoneId);
      } finally {
        configuratorStore.setLoading(false);
      }
      return;
    }

    if (needsCarat) {
      viewer.setCarat(state.carat);
    }

    if (needsMaterial) {
      await viewer.applyMaterials(state.metalId, state.gemstoneId);
    }
  });

  configuratorStore.setLoading(true);
  try {
    const initial = configuratorStore.getState();
    await viewer.init(canvas, {
      shankId: initial.shankId,
      settingId: initial.settingId,
      shapeId: initial.shapeId,
      carat: initial.carat,
      metalId: initial.metalId,
      gemstoneId: initial.gemstoneId,
      studioMode: initial.studioMode,
    });
  } catch (err) {
    console.error('Failed to initialize 3D Ring Viewer:', err);
    configuratorStore.showToast('3D initialization encountered an error');
  } finally {
    configuratorStore.setLoading(false);
  }
}

void bootstrap();
