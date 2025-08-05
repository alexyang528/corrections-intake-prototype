export class StatusDisplay {
  private statusDiv: HTMLDivElement;

  constructor(statusDiv: HTMLDivElement) {
    this.statusDiv = statusDiv;
  }

  showStatus(message: string, type: 'success' | 'error' = 'success'): void {
    this.statusDiv.innerHTML = `<div class="status ${type}">${message}</div>`;
    setTimeout(() => {
      this.statusDiv.innerHTML = '';
    }, 3000);
  }
} 