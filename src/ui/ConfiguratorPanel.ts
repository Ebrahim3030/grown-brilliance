import {
  BandCategory,
  CARAT_WEIGHTS,
  CURATED_PRESETS,
  GEMSTONES,
  GemstoneId,
  METALS,
  MetalId,
  SETTINGS,
  SHANKS,
  SHAPES,
  ShapeId,
  calculatePrice,
  formatCurrency,
  getCaratOption,
  getGemstoneById,
  getMetalById,
  getSettingById,
  getShankById,
  getShapeById,
} from '../data/catalog';
import { ConfiguratorState, configuratorStore } from '../state/configuratorState';

type BandFilter = 'all' | BandCategory;

export class ConfiguratorPanel {
  private root: HTMLElement;
  private onNext: () => void;
  private activeBandFilter: BandFilter = 'all';

  private scrollBodyEl!: HTMLElement;
  private subtitleEl!: HTMLElement;
  private shankTrackEl!: HTMLElement;
  private shankLabelEl!: HTMLElement;
  private shapeLabelEl!: HTMLElement;
  private caratLabelEl!: HTMLElement;
  private caratSliderEl!: HTMLInputElement;
  private settingLabelEl!: HTMLElement;
  private settingCompatEl!: HTMLElement;
  private metalLabelEl!: HTMLElement;
  private gemLabelEl!: HTMLElement;
  private priceEl!: HTMLElement;
  private priceMetaEl!: HTMLElement;

  constructor(root: HTMLElement, onNext: () => void) {
    this.root = root;
    this.onNext = onNext;
    this.render();
    this.bindEvents();
    this.sync(configuratorStore.getState());
  }

  private render(): void {
    const presetsHtml = CURATED_PRESETS.map(
      (p) => /* html */ `
        <button type="button" class="preset-chip" data-preset="${p.id}" title="${p.tagline}">
          <span class="preset-spark">✦</span>
          <span class="preset-name">${p.name}</span>
        </button>
      `
    ).join('');

    const shapesHtml = SHAPES.map(
      (sh) => /* html */ `
        <button type="button" class="shape-tile" data-shape="${sh.id}" title="${sh.name}">
          <span class="tile-check" aria-hidden="true"></span>
          <span class="shape-icon-box">
            <img
              src="${sh.iconUrl}"
              alt="${sh.name}"
              class="shape-img ${sh.elongated ? 'is-elongated' : ''}"
            />
          </span>
          <span class="tile-label">${sh.shortLabel}</span>
        </button>
      `
    ).join('');

    const caratsHtml = CARAT_WEIGHTS.map(
      (c) => /* html */ `
        <button
          type="button"
          class="carat-card"
          data-carat="${c.value}"
          title="${c.label} ct · ${c.diameterMm} (${c.proportionLabel})"
        >
          <span class="carat-weight">${c.label} <small>ct</small></span>
          <span class="carat-mm">${c.diameterMm}</span>
        </button>
      `
    ).join('');

    const settingsHtml = SETTINGS.map(
      (st) => /* html */ `
        <button type="button" class="setting-tile" data-setting="${st.id}" title="${st.name}">
          <span class="tile-check" aria-hidden="true"></span>
          <span class="setting-svg">${st.svgIcon}</span>
          <span class="tile-label">${st.shortLabel}</span>
          ${
            st.supportedShapes.length > 1
              ? '<span class="setting-tag">All Cuts</span>'
              : '<span class="setting-tag is-subtle">Round</span>'
          }
        </button>
      `
    ).join('');

    const metalsHtml = METALS.map(
      (m) => /* html */ `
        <button
          type="button"
          class="swatch-card ${m.isCoolPlatinum ? 'is-platinum' : ''}"
          data-metal="${m.id}"
          title="${m.name}"
        >
          <span class="swatch-ring">
            <img src="${m.swatchUrl}" alt="${m.name}" class="swatch-img" />
          </span>
          <span class="swatch-text">
            <span class="swatch-title">${m.name}</span>
            <span class="swatch-sub">${m.subtitle}</span>
          </span>
          <span class="swatch-check" aria-hidden="true">✓</span>
        </button>
      `
    ).join('');

    const gemsHtml = GEMSTONES.map(
      (g) => /* html */ `
        <button type="button" class="swatch-card" data-gem="${g.id}" title="${g.name}">
          <span class="swatch-ring">
            <img src="${g.swatchUrl}" alt="${g.name}" class="swatch-img" />
          </span>
          <span class="swatch-text">
            <span class="swatch-title">${g.shortName}</span>
            <span class="swatch-sub">${g.subtitle}</span>
          </span>
          <span class="swatch-check" aria-hidden="true">✓</span>
        </button>
      `
    ).join('');

    const classicCount = SHANKS.filter((s) => s.category === 'classic').length;
    const paveCount = SHANKS.filter((s) => s.category === 'pave').length;
    const sculptedCount = SHANKS.filter((s) => s.category === 'sculpted').length;

    this.root.innerHTML = /* html */ `
      <header class="cfg-header">
        <div class="cfg-header-top">
          <span class="cfg-wordmark">
            <span class="cfg-dot"></span>
            TRAUMWERK ATELIER
          </span>
          <button type="button" class="cfg-reset-btn" id="cfg-reset-btn" title="Reset to default ring">
            ↺ Reset
          </button>
        </div>

        <div class="cfg-title-row">
          <h1 class="cfg-title">Craft Your Ring</h1>
          <span class="cfg-badge">Handcrafted in Germany</span>
        </div>
        <p class="cfg-subtitle" id="cfg-subtitle"></p>

        <div class="preset-ribbon" aria-label="Curated Ring Presets">
          ${presetsHtml}
        </div>

        <nav class="section-tabs" aria-label="Configuration steps">
          <button type="button" class="section-tab is-active" data-jump="sec-band">01 Band</button>
          <button type="button" class="section-tab" data-jump="sec-stone">02 Stone</button>
          <button type="button" class="section-tab" data-jump="sec-setting">03 Setting</button>
          <button type="button" class="section-tab" data-jump="sec-finish">04 Finish</button>
        </nav>
      </header>

      <div class="cfg-scroll-body" id="cfg-scroll-body">
        <!-- 01 BAND STYLE & DESIGN -->
        <section class="cfg-card" id="sec-band">
          <div class="cfg-card-header">
            <div>
              <span class="cfg-step-num">01 · BAND STYLE &amp; DESIGN</span>
              <h2 class="cfg-card-title" id="cfg-shank-label">Classic Solitaire</h2>
            </div>
            <div class="filter-pills" role="tablist" aria-label="Filter band styles">
              <button type="button" class="filter-pill is-active" data-band-filter="all">All (${SHANKS.length})</button>
              <button type="button" class="filter-pill" data-band-filter="classic">Classic (${classicCount})</button>
              <button type="button" class="filter-pill" data-band-filter="pave">Pavé (${paveCount})</button>
              <button type="button" class="filter-pill" data-band-filter="sculpted">Sculpted (${sculptedCount})</button>
            </div>
          </div>

          <div class="carousel-shell">
            <button type="button" class="carousel-arrow" data-scroll-target="shank-track" data-dir="-1" aria-label="Previous bands">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div class="carousel-track shank-track" id="shank-track"></div>
            <button type="button" class="carousel-arrow" data-scroll-target="shank-track" data-dir="1" aria-label="Next bands">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </section>

        <!-- 02 DIAMOND SHAPE & CARAT -->
        <section class="cfg-card" id="sec-stone">
          <div class="cfg-card-header">
            <div>
              <span class="cfg-step-num">02 · DIAMOND CUT &amp; CARAT</span>
              <h2 class="cfg-card-title" id="cfg-shape-label">Round Cut</h2>
            </div>
            <span class="cfg-meta-pill">9 Precision Cuts</span>
          </div>

          <div class="shape-grid">
            ${shapesHtml}
          </div>

          <div class="cfg-divider"></div>

          <div class="carat-header">
            <span class="cfg-step-num">CENTER STONE CARAT WEIGHT</span>
            <span class="carat-live-spec" id="cfg-carat-label">1.50 ct · 7.4 mm · Classic</span>
          </div>

          <div class="carat-slider-wrap">
            <input
              type="range"
              id="carat-slider"
              class="carat-slider"
              min="0"
              max="${CARAT_WEIGHTS.length - 1}"
              step="1"
              value="1"
              aria-label="Center stone carat weight"
            />
          </div>

          <div class="carat-grid">
            ${caratsHtml}
          </div>
        </section>

        <!-- 03 HEAD SETTING -->
        <section class="cfg-card" id="sec-setting">
          <div class="cfg-card-header">
            <div>
              <span class="cfg-step-num">03 · HEAD SETTING</span>
              <h2 class="cfg-card-title" id="cfg-setting-label">Pavé Prong Gallery</h2>
            </div>
            <span class="cfg-meta-pill" id="cfg-setting-compat">All 9 Cuts Supported</span>
          </div>

          <div class="setting-grid">
            ${settingsHtml}
          </div>
        </section>

        <!-- 04 METAL & CENTER GEMSTONE -->
        <section class="cfg-card" id="sec-finish">
          <div class="cfg-card-header">
            <div>
              <span class="cfg-step-num">04 · PRECIOUS METAL &amp; STONE</span>
              <h2 class="cfg-card-title">
                <span id="cfg-metal-label">18K White Gold</span>
                <span class="title-sep">·</span>
                <span id="cfg-gem-label">White Diamond</span>
              </h2>
            </div>
          </div>

          <div class="finish-subsection">
            <span class="finish-sublabel">Precious Metal</span>
            <div class="swatch-grid">
              ${metalsHtml}
            </div>
          </div>

          <div class="cfg-divider"></div>

          <div class="finish-subsection">
            <span class="finish-sublabel">Center Gemstone</span>
            <div class="swatch-grid">
              ${gemsHtml}
            </div>
          </div>
        </section>
      </div>

      <footer class="cfg-footer">
        <div class="cfg-price-block">
          <span class="cfg-price-eyebrow">ESTIMATED TOTAL</span>
          <div class="cfg-price-row">
            <span class="cfg-price" id="cfg-price">$8,320</span>
            <span class="cfg-price-note" id="cfg-price-meta"></span>
          </div>
        </div>
        <button type="button" class="cfg-next-btn" id="cfg-next-btn">
          <span>REVIEW &amp; RESERVE</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </footer>
    `;

    this.scrollBodyEl = this.root.querySelector('#cfg-scroll-body')!;
    this.subtitleEl = this.root.querySelector('#cfg-subtitle')!;
    this.shankTrackEl = this.root.querySelector('#shank-track')!;
    this.shankLabelEl = this.root.querySelector('#cfg-shank-label')!;
    this.shapeLabelEl = this.root.querySelector('#cfg-shape-label')!;
    this.caratLabelEl = this.root.querySelector('#cfg-carat-label')!;
    this.caratSliderEl = this.root.querySelector('#carat-slider')!;
    this.settingLabelEl = this.root.querySelector('#cfg-setting-label')!;
    this.settingCompatEl = this.root.querySelector('#cfg-setting-compat')!;
    this.metalLabelEl = this.root.querySelector('#cfg-metal-label')!;
    this.gemLabelEl = this.root.querySelector('#cfg-gem-label')!;
    this.priceEl = this.root.querySelector('#cfg-price')!;
    this.priceMetaEl = this.root.querySelector('#cfg-price-meta')!;

    this.renderShankTrack(configuratorStore.getState().shankId);
  }

  private renderShankTrack(activeShankId: string): void {
    const filtered =
      this.activeBandFilter === 'all'
        ? SHANKS
        : SHANKS.filter((s) => s.category === this.activeBandFilter);

    const basePrice = SHANKS[0].priceDelta;

    this.shankTrackEl.innerHTML = filtered
      .map((s) => {
        const upgrade = s.priceDelta - basePrice;
        const priceTag = upgrade > 0 ? `+${formatCurrency(upgrade)}` : 'Included';
        const activeClass = s.id === activeShankId ? 'is-active' : '';
        return /* html */ `
          <button
            type="button"
            class="shank-card ${activeClass}"
            data-shank="${s.id}"
            title="${s.code} · ${s.name} — ${s.description}"
          >
            <div class="shank-card-top">
              <span class="shank-code-pill">#${s.code}</span>
              <span class="shank-style-tag">${s.tagLabel}</span>
            </div>
            <div class="shank-svg-box">${s.svgIcon}</div>
            <div class="shank-card-name">${s.name}</div>
            <div class="shank-card-price">${priceTag}</div>
          </button>
        `;
      })
      .join('');
  }

  private bindEvents(): void {
    this.root.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;

      const resetBtn = target.closest('#cfg-reset-btn');
      if (resetBtn) {
        this.activeBandFilter = 'all';
        this.root.querySelectorAll<HTMLElement>('[data-band-filter]').forEach((el) => {
          el.classList.toggle('is-active', el.dataset.bandFilter === 'all');
        });
        configuratorStore.resetToDefault();
        this.renderShankTrack(configuratorStore.getState().shankId);
        return;
      }

      const presetBtn = target.closest('[data-preset]') as HTMLElement | null;
      if (presetBtn?.dataset.preset) {
        const preset = CURATED_PRESETS.find((p) => p.id === presetBtn.dataset.preset);
        if (preset) {
          if (this.activeBandFilter !== 'all') {
            this.activeBandFilter = 'all';
            this.root.querySelectorAll<HTMLElement>('[data-band-filter]').forEach((el) => {
              el.classList.toggle('is-active', el.dataset.bandFilter === 'all');
            });
            this.renderShankTrack(preset.selection.shankId);
          }
          configuratorStore.applyPreset(preset);
        }
        return;
      }

      const jumpBtn = target.closest('[data-jump]') as HTMLElement | null;
      if (jumpBtn?.dataset.jump) {
        const section = this.root.querySelector(`#${jumpBtn.dataset.jump}`) as HTMLElement | null;
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          this.root.querySelectorAll<HTMLElement>('.section-tab').forEach((tab) => {
            tab.classList.toggle('is-active', tab === jumpBtn);
          });
        }
        return;
      }

      const filterBtn = target.closest('[data-band-filter]') as HTMLElement | null;
      if (filterBtn?.dataset.bandFilter) {
        this.activeBandFilter = filterBtn.dataset.bandFilter as BandFilter;
        this.root.querySelectorAll<HTMLElement>('[data-band-filter]').forEach((el) => {
          el.classList.toggle('is-active', el === filterBtn);
        });
        this.renderShankTrack(configuratorStore.getState().shankId);
        this.shankTrackEl.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      const arrowBtn = target.closest('.carousel-arrow') as HTMLButtonElement | null;
      if (arrowBtn) {
        const trackId = arrowBtn.dataset.scrollTarget;
        const dir = Number(arrowBtn.dataset.dir || '1');
        const track = trackId ? (this.root.querySelector(`#${trackId}`) as HTMLElement | null) : null;
        if (track) {
          track.scrollBy({ left: dir * 240, behavior: 'smooth' });
        }
        return;
      }

      const shankBtn = target.closest('[data-shank]') as HTMLElement | null;
      if (shankBtn?.dataset.shank) {
        configuratorStore.setShank(shankBtn.dataset.shank);
        return;
      }

      const shapeBtn = target.closest('[data-shape]') as HTMLElement | null;
      if (shapeBtn?.dataset.shape) {
        configuratorStore.setShape(shapeBtn.dataset.shape as ShapeId);
        return;
      }

      const caratBtn = target.closest('[data-carat]') as HTMLElement | null;
      if (caratBtn?.dataset.carat) {
        configuratorStore.setCarat(Number(caratBtn.dataset.carat));
        return;
      }

      const settingBtn = target.closest('[data-setting]') as HTMLElement | null;
      if (settingBtn?.dataset.setting) {
        configuratorStore.setSetting(settingBtn.dataset.setting);
        return;
      }

      const metalBtn = target.closest('[data-metal]') as HTMLElement | null;
      if (metalBtn?.dataset.metal) {
        configuratorStore.setMetal(metalBtn.dataset.metal as MetalId);
        return;
      }

      const gemBtn = target.closest('[data-gem]') as HTMLElement | null;
      if (gemBtn?.dataset.gem) {
        configuratorStore.setGemstone(gemBtn.dataset.gem as GemstoneId);
        return;
      }

      const nextBtn = target.closest('#cfg-next-btn');
      if (nextBtn) {
        this.onNext();
      }
    });

    this.caratSliderEl.addEventListener('input', () => {
      const idx = Number(this.caratSliderEl.value);
      const opt = CARAT_WEIGHTS[idx];
      if (opt) {
        configuratorStore.setCarat(opt.value);
      }
    });

    const updateActiveTab = (container: HTMLElement) => {
      const sections = ['sec-band', 'sec-stone', 'sec-setting', 'sec-finish'];
      const scrollTop = container.scrollTop + 48;
      let currentId = sections[0];
      for (const id of sections) {
        const el = this.root.querySelector(`#${id}`) as HTMLElement | null;
        if (el && el.offsetTop - container.offsetTop <= scrollTop) {
          currentId = id;
        }
      }
      this.root.querySelectorAll<HTMLElement>('.section-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.jump === currentId);
      });
    };

    this.scrollBodyEl.addEventListener('scroll', () => updateActiveTab(this.scrollBodyEl), {
      passive: true,
    });
    this.root.addEventListener('scroll', () => updateActiveTab(this.root), {
      passive: true,
    });
  }

  sync(state: ConfiguratorState): void {
    const shank = getShankById(state.shankId);
    const shape = getShapeById(state.shapeId);
    const carat = getCaratOption(state.carat);
    const setting = getSettingById(state.settingId);
    const metal = getMetalById(state.metalId);
    const gem = getGemstoneById(state.gemstoneId);
    const price = calculatePrice(state);

    this.subtitleEl.textContent = `${shank.name} · ${setting.name} · ${carat.label} ct ${shape.name} ${gem.shortName}`;
    this.shankLabelEl.textContent = `#${shank.code} ${shank.name}`;
    this.shapeLabelEl.textContent = `${shape.name} Cut`;
    this.caratLabelEl.textContent = `${carat.label} ct · ${carat.diameterMm} · ${carat.proportionLabel}`;
    this.settingLabelEl.textContent = setting.name;
    this.settingCompatEl.textContent =
      setting.supportedShapes.length > 1 ? 'All 9 Cuts Supported' : 'Classic Round Cut';
    this.metalLabelEl.textContent = metal.name;
    this.gemLabelEl.textContent = gem.name;
    this.priceEl.textContent = price.formatted;
    this.priceMetaEl.textContent = `${metal.shortName} · ${carat.label} ct ${gem.shortName}`;

    // Sync slider position & filled track progress
    const caratIndex = Math.max(
      0,
      CARAT_WEIGHTS.findIndex((c) => c.value === state.carat)
    );
    this.caratSliderEl.value = String(caratIndex);
    const pct = (caratIndex / (CARAT_WEIGHTS.length - 1)) * 100;
    this.caratSliderEl.style.setProperty('--progress', `${pct}%`);

    // Sync curated preset highlight
    this.root.querySelectorAll<HTMLElement>('[data-preset]').forEach((el) => {
      const preset = CURATED_PRESETS.find((p) => p.id === el.dataset.preset);
      const matches =
        preset &&
        preset.selection.shankId === state.shankId &&
        preset.selection.settingId === state.settingId &&
        preset.selection.shapeId === state.shapeId &&
        preset.selection.carat === state.carat &&
        preset.selection.metalId === state.metalId &&
        preset.selection.gemstoneId === state.gemstoneId;
      el.classList.toggle('is-active', Boolean(matches));
    });

    // If active shank isn't visible in current filter, keep classes updated cleanly
    this.root.querySelectorAll<HTMLElement>('[data-shank]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.shank === state.shankId);
    });

    this.root.querySelectorAll<HTMLElement>('[data-shape]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.shape === state.shapeId);
    });

    this.root.querySelectorAll<HTMLElement>('[data-carat]').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.carat) === state.carat);
    });

    this.root.querySelectorAll<HTMLElement>('[data-setting]').forEach((el) => {
      const id = el.dataset.setting!;
      const active = id === state.settingId;
      const opt = getSettingById(id);
      const compatible = opt.supportedShapes.includes(state.shapeId);
      el.classList.toggle('is-active', active);
      el.classList.toggle('is-round-only', !compatible);
    });

    this.root.querySelectorAll<HTMLElement>('[data-metal]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.metal === state.metalId);
    });

    this.root.querySelectorAll<HTMLElement>('[data-gem]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.gem === state.gemstoneId);
    });
  }
}
