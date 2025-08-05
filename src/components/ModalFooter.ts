export class ModalFooter {
  private footerElement!: HTMLDivElement;
  private onCancel?: () => void;
  private onContinue?: () => void;

  constructor(container: HTMLDivElement, onCancel?: () => void, onContinue?: () => void) {
    this.onCancel = onCancel;
    this.onContinue = onContinue;
    this.createFooter(container);
  }

  private createFooter(container: HTMLDivElement): void {
    this.footerElement = document.createElement('div');
    this.footerElement.className = 'modal-footer';
    this.footerElement.style.cssText = `
      display: flex; 
      gap: 1rem; 
      justify-content: flex-end; 
      margin-top: 2rem; 
      padding-top: 1rem; 
      border-top: 1px solid #e5e7eb;
    `;

    this.footerElement.innerHTML = `
      <button class="btn-secondary" id="modalCancelBtn" style="
        padding: 0.5rem 1rem;
        border: 1px solid #d1d5db;
        background: white;
        color: #374151;
        border-radius: 0.375rem;
        font-size: 0.875rem;
        cursor: pointer;
        transition: all 0.2s;
      ">Cancel</button>
      <button class="btn-primary" id="modalContinueBtn" style="
        padding: 0.5rem 1rem;
        border: 1px solid #2563eb;
        background: #2563eb;
        color: white;
        border-radius: 0.375rem;
        font-size: 0.875rem;
        cursor: pointer;
        transition: all 0.2s;
      ">Continue</button>
    `;

    // Add event listeners
    this.footerElement.querySelector('#modalCancelBtn')?.addEventListener('click', () => {
      this.onCancel?.();
    });

    this.footerElement.querySelector('#modalContinueBtn')?.addEventListener('click', () => {
      this.onContinue?.();
    });

    container.appendChild(this.footerElement);
  }

  setCallbacks(onCancel?: () => void, onContinue?: () => void): void {
    this.onCancel = onCancel;
    this.onContinue = onContinue;
  }
} 