import {
  RING_SIZES,
  calculatePrice,
  formatCurrency,
  getCaratOption,
  getGemstoneById,
  getMetalById,
  getSettingById,
  getShankById,
  getShapeById,
} from '../data/catalog';
import { configuratorStore } from '../state/configuratorState';
import { RingViewer } from '../viewer/RingViewer';

interface StoredOrder {
  reference: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  ringSize: string;
  engraving: string;
  notes: string;
  totalFormatted: string;
  specs: Record<string, string>;
}

export class CheckoutModal {
  private root: HTMLElement;
  private viewer: RingViewer;
  private snapshotDataUrl: string | null = null;
  private isOpen = false;
  private isSubmitted = false;
  private confirmedOrder: StoredOrder | null = null;

  constructor(root: HTMLElement, viewer: RingViewer) {
    this.root = root;
    this.viewer = viewer;
    this.bindGlobalKeys();
  }

  async open(): Promise<void> {
    this.isOpen = true;
    this.isSubmitted = false;
    this.confirmedOrder = null;
    this.snapshotDataUrl = await this.viewer.captureSnapshot();
    this.renderModal();
  }

  close(): void {
    this.isOpen = false;
    this.root.innerHTML = '';
    this.root.classList.remove('is-open');
  }

  private bindGlobalKeys(): void {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  private renderModal(): void {
    const state = configuratorStore.getState();
    const shank = getShankById(state.shankId);
    const setting = getSettingById(state.settingId);
    const shape = getShapeById(state.shapeId);
    const carat = getCaratOption(state.carat);
    const metal = getMetalById(state.metalId);
    const gem = getGemstoneById(state.gemstoneId);
    const price = calculatePrice(state);

    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    const sizeOptionsHtml = RING_SIZES.map(
      (sz) =>
        `<option value="${sz.label}" ${sz.label === state.ringSize ? 'selected' : ''}>${sz.label}</option>`
    ).join('');

    const snapshotHtml = this.snapshotDataUrl
      ? `<img src="${this.snapshotDataUrl}" alt="Configured Ring Preview" class="modal-snapshot-img" />`
      : `<div class="modal-snapshot-fallback">3D Preview Ready</div>`;

    this.root.classList.add('is-open');
    this.root.innerHTML = /* html */ `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
          <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close modal">
            <img src="./images/close_button.svg" alt="Close" />
          </button>

          ${
            this.isSubmitted && this.confirmedOrder
              ? this.renderConfirmationBody(this.confirmedOrder, snapshotHtml)
              : /* html */ `
            <div class="modal-grid">
              <div class="modal-summary-col">
                <div class="modal-brand-row">
                  <img src="./images/logo.svg" alt="Traumwerk" class="modal-logo" />
                  <span class="modal-date">${today}</span>
                </div>

                <div class="modal-snapshot-box ${state.studioMode === 'dark' ? 'is-dark' : 'is-light'}">
                  ${snapshotHtml}
                </div>

                <h3 class="modal-section-heading">Bespoke Specifications</h3>
                <dl class="modal-spec-list">
                  <div><dt>Ring Design</dt><dd>${shank.code} — ${shank.name}</dd></div>
                  <div><dt>Setting</dt><dd>${setting.name}</dd></div>
                  <div><dt>Shape &amp; Carat</dt><dd>${carat.label} ct ${shape.name}</dd></div>
                  <div><dt>Center Stone</dt><dd>${gem.name}</dd></div>
                  <div><dt>Precious Metal</dt><dd>${metal.name}</dd></div>
                </dl>

                <div class="modal-breakdown">
                  <div><span>Band (${shank.name})</span><span>${formatCurrency(price.shankPrice)}</span></div>
                  <div><span>Setting (${setting.name})</span><span>${formatCurrency(price.settingPrice)}</span></div>
                  <div><span>Center Stone (${carat.label} ct ${shape.name})</span><span>${formatCurrency(price.stonePrice)}</span></div>
                  ${
                    price.metalPrice > 0
                      ? `<div><span>Platinum 950 Upgrade</span><span>${formatCurrency(price.metalPrice)}</span></div>`
                      : ''
                  }
                  <div class="modal-breakdown-total">
                    <span>Estimated Total</span>
                    <span>${price.formatted}</span>
                  </div>
                </div>
              </div>

              <div class="modal-form-col">
                <span class="cfg-wordmark">COMMISSION BRIEF</span>
                <h2 id="modal-heading" class="modal-title">Finalize Your Bespoke Ring</h2>
                <p class="modal-subtitle">
                  Confirm your ring size, optional inside engraving, and contact details to reserve this custom design.
                </p>

                <form id="bespoke-order-form" class="modal-form" novalidate>
                  <div class="form-row-two">
                    <label class="form-field">
                      <span class="form-label">Ring Size</span>
                      <select id="order-ring-size" class="form-control">
                        ${sizeOptionsHtml}
                      </select>
                    </label>

                    <label class="form-field">
                      <span class="form-label">Inside Engraving <span class="form-optional">(Optional)</span></span>
                      <input
                        id="order-engraving"
                        type="text"
                        maxlength="20"
                        class="form-control"
                        placeholder="e.g. A & M 2026"
                      />
                    </label>
                  </div>

                  <div class="engraving-preview" id="engraving-preview">
                    Inside band preview: <em id="engraving-preview-text">No engraving selected</em>
                  </div>

                  <label class="form-field">
                    <span class="form-label">Full Name *</span>
                    <input
                      id="order-name"
                      type="text"
                      required
                      class="form-control"
                      placeholder="Your full name"
                    />
                  </label>

                  <label class="form-field">
                    <span class="form-label">Email Address *</span>
                    <input
                      id="order-email"
                      type="email"
                      required
                      class="form-control"
                      placeholder="name@example.com"
                    />
                  </label>

                  <label class="form-field">
                    <span class="form-label">Bespoke Notes / Commission Ref</span>
                    <textarea
                      id="order-notes"
                      rows="2"
                      class="form-control"
                      placeholder="Preferred timeline, clarity preference, or showroom notes..."
                    ></textarea>
                  </label>

                  <p class="form-error" id="order-error" role="alert"></p>

                  <div class="modal-form-footer">
                    <div class="modal-footer-total">
                      <span class="modal-footer-label">TOTAL</span>
                      <span class="modal-footer-price">${price.formatted}</span>
                    </div>
                    <button type="submit" class="modal-submit-btn">
                      PLACE BESPOKE ORDER
                    </button>
                  </div>
                </form>
              </div>
            </div>
          `
          }
        </div>
      </div>
    `;

    this.bindModalEvents();
  }

  private renderConfirmationBody(order: StoredOrder, snapshotHtml: string): string {
    return /* html */ `
      <div class="confirmation-view">
        <div class="confirmation-badge">ORDER CONFIRMED</div>
        <h2 class="confirmation-title">Your Bespoke Design Is Reserved</h2>
        <p class="confirmation-ref">Reference Number: <strong>${order.reference}</strong></p>

        <div class="confirmation-card">
          <div class="confirmation-snapshot">${snapshotHtml}</div>
          <div class="confirmation-details">
            <p><strong>Client:</strong> ${this.escapeHtml(order.customerName)} (${this.escapeHtml(order.customerEmail)})</p>
            <p><strong>Design:</strong> ${this.escapeHtml(order.specs.shank)} · ${this.escapeHtml(order.specs.setting)}</p>
            <p><strong>Center Stone:</strong> ${this.escapeHtml(order.specs.stone)}</p>
            <p><strong>Metal:</strong> ${this.escapeHtml(order.specs.metal)}</p>
            <p><strong>Ring Size:</strong> ${this.escapeHtml(order.ringSize)}</p>
            ${
              order.engraving
                ? `<p><strong>Engraving:</strong> “${this.escapeHtml(order.engraving)}”</p>`
                : ''
            }
            <p class="confirmation-total"><strong>Total:</strong> ${order.totalFormatted}</p>
          </div>
        </div>

        <div class="confirmation-actions">
          <button type="button" class="btn-secondary" id="confirm-download-btn">Download Snapshot</button>
          <button type="button" class="btn-secondary" id="confirm-copy-btn">Copy Spec Summary</button>
          <button type="button" class="modal-submit-btn" id="confirm-done-btn">Design Another Ring</button>
        </div>
      </div>
    `;
  }

  private bindModalEvents(): void {
    const backdrop = this.root.querySelector('#modal-backdrop');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });

    this.root.querySelector('#modal-close-btn')?.addEventListener('click', () => this.close());

    const sizeSelect = this.root.querySelector('#order-ring-size') as HTMLSelectElement | null;
    sizeSelect?.addEventListener('change', () => {
      configuratorStore.setRingSize(sizeSelect.value);
    });

    const engravingInput = this.root.querySelector('#order-engraving') as HTMLInputElement | null;
    const engravingText = this.root.querySelector('#engraving-preview-text');
    engravingInput?.addEventListener('input', () => {
      const val = engravingInput.value.trim();
      if (engravingText) {
        engravingText.textContent = val ? `“${val}”` : 'No engraving selected';
      }
    });

    const form = this.root.querySelector('#bespoke-order-form') as HTMLFormElement | null;
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    this.root.querySelector('#confirm-download-btn')?.addEventListener('click', () => {
      if (!this.snapshotDataUrl) return;
      const link = document.createElement('a');
      link.href = this.snapshotDataUrl;
      link.download = `${this.confirmedOrder?.reference || 'traumwerk-ring'}.png`;
      link.click();
    });

    this.root.querySelector('#confirm-copy-btn')?.addEventListener('click', async () => {
      if (!this.confirmedOrder) return;
      const o = this.confirmedOrder;
      const summary = [
        `Traumwerk Bespoke Order ${o.reference}`,
        `Design: ${o.specs.shank} | ${o.specs.setting}`,
        `Stone: ${o.specs.stone}`,
        `Metal: ${o.specs.metal}`,
        `Size: ${o.ringSize}`,
        o.engraving ? `Engraving: ${o.engraving}` : '',
        `Total: ${o.totalFormatted}`,
      ]
        .filter(Boolean)
        .join('\n');
      try {
        await navigator.clipboard.writeText(summary);
        configuratorStore.showToast('Specification summary copied to clipboard');
      } catch {
        configuratorStore.showToast('Summary ready in order confirmation');
      }
    });

    this.root.querySelector('#confirm-done-btn')?.addEventListener('click', () => this.close());
  }

  private handleSubmit(): void {
    const nameInput = this.root.querySelector('#order-name') as HTMLInputElement;
    const emailInput = this.root.querySelector('#order-email') as HTMLInputElement;
    const engravingInput = this.root.querySelector('#order-engraving') as HTMLInputElement;
    const notesInput = this.root.querySelector('#order-notes') as HTMLTextAreaElement;
    const sizeSelect = this.root.querySelector('#order-ring-size') as HTMLSelectElement;
    const errorEl = this.root.querySelector('#order-error') as HTMLElement;

    const customerName = nameInput.value.trim();
    const customerEmail = emailInput.value.trim();

    if (!customerName) {
      errorEl.textContent = 'Please enter your full name to continue.';
      nameInput.focus();
      return;
    }

    if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      errorEl.textContent = 'Please enter a valid email address.';
      emailInput.focus();
      return;
    }

    errorEl.textContent = '';

    const state = configuratorStore.getState();
    const shank = getShankById(state.shankId);
    const setting = getSettingById(state.settingId);
    const shape = getShapeById(state.shapeId);
    const carat = getCaratOption(state.carat);
    const metal = getMetalById(state.metalId);
    const gem = getGemstoneById(state.gemstoneId);
    const price = calculatePrice(state);

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const order: StoredOrder = {
      reference: `TW-2026-${randomCode}`,
      createdAt: new Date().toISOString(),
      customerName,
      customerEmail,
      ringSize: sizeSelect.value,
      engraving: engravingInput.value.trim(),
      notes: notesInput.value.trim(),
      totalFormatted: price.formatted,
      specs: {
        shank: `${shank.code} ${shank.name}`,
        setting: setting.name,
        stone: `${carat.label} ct ${shape.name} ${gem.name}`,
        metal: metal.name,
      },
    };

    try {
      const existing = JSON.parse(window.localStorage.getItem('traumwerk_orders') || '[]');
      existing.unshift(order);
      window.localStorage.setItem('traumwerk_orders', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota issues
    }

    this.confirmedOrder = order;
    this.isSubmitted = true;
    this.renderModal();
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
