export class ModalContainer {
  private modalOverlay!: HTMLDivElement;
  private modalContent!: HTMLDivElement;
  private isVisible: boolean = false;
  private onCancel?: () => void;

  constructor() {
    this.createModal();
  }

  private createModal(): void {
    // Create modal overlay
    this.modalOverlay = document.createElement('div');
    this.modalOverlay.className = 'modal-overlay';
    this.modalOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    `;

    // Create modal content
    this.modalContent = document.createElement('div');
    this.modalContent.className = 'modal-content';
    this.modalContent.style.cssText = `
      background: white;
      border-radius: 8px;
      padding: 2rem;
      max-width: 90%;
      width: 1200px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    `;

    // Add modal content structure
    this.modalContent.innerHTML = `
      <div id="modalHeader"></div>
      <div id="modalBody"></div>
      <div id="modalFooter"></div>
    `;

    // Close modal when clicking overlay
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.hide();
        this.onCancel?.();
      }
    });

    // Append modal to body
    document.body.appendChild(this.modalOverlay);
    this.modalOverlay.appendChild(this.modalContent);
  }

  getModalContent(): HTMLDivElement {
    return this.modalContent;
  }

  show(): void {
    this.isVisible = true;
    this.modalOverlay.style.display = 'flex';
  }

  hide(): void {
    this.isVisible = false;
    this.modalOverlay.style.display = 'none';
  }

  onCancelCallback(callback: () => void): void {
    this.onCancel = callback;
  }

  onContinueCallback(_callback: () => void): void {
    // Store callback for potential future use
  }

  isModalVisible(): boolean {
    return this.isVisible;
  }
} 