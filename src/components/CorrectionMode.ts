export class CorrectionMode {
  private correctPayrollsBtn: HTMLButtonElement;
  private continueBtn: HTMLButtonElement;
  private isCorrectionMode: boolean = false;
  private onModeChange?: (isCorrectionMode: boolean) => void;
  private onContinue?: () => void;

  constructor(
    correctPayrollsBtn: HTMLButtonElement,
    continueBtn: HTMLButtonElement
  ) {
    this.correctPayrollsBtn = correctPayrollsBtn;
    this.continueBtn = continueBtn;
    this.setupEventListeners();
  }

  onModeChangeCallback(callback: (isCorrectionMode: boolean) => void): void {
    this.onModeChange = callback;
  }

  onContinueCallback(callback: () => void): void {
    this.onContinue = callback;
  }

  toggleMode(): void {
    this.isCorrectionMode = !this.isCorrectionMode;
    this.updateUI();
    this.onModeChange?.(this.isCorrectionMode);
  }

  setMode(isCorrectionMode: boolean): void {
    this.isCorrectionMode = isCorrectionMode;
    this.updateUI();
  }

  updateContinueButton(selectedCount: number): void {
    if (this.isCorrectionMode) {
      this.continueBtn.style.display = selectedCount > 0 ? 'flex' : 'none';
    }
  }

  private setupEventListeners(): void {
    this.correctPayrollsBtn.addEventListener('click', () => this.toggleMode());
    this.continueBtn.addEventListener('click', () => this.onContinue?.());
  }

  private updateUI(): void {
    this.correctPayrollsBtn.textContent = this.isCorrectionMode ? 'Cancel' : 'Correct payrolls';
    this.correctPayrollsBtn.innerHTML = this.isCorrectionMode ? 
      '<span class="icon icon-close"></span>Cancel' : 
      '<span class="icon icon-edit"></span>Correct payrolls';
    
    if (!this.isCorrectionMode) {
      this.continueBtn.style.display = 'none';
    }
  }
} 