import { Payroll } from '../types/payroll';
import { formatDate } from '../utils/formatters';

export class ModalHeader {
  private headerElement!: HTMLDivElement;
  private subHeaderElement!: HTMLDivElement;

  constructor(container: HTMLDivElement) {
    this.createHeader(container);
  }

  private createHeader(container: HTMLDivElement): void {
    this.headerElement = document.createElement('div');
    this.headerElement.className = 'modal-header';
    this.headerElement.style.cssText = 'margin-bottom: 1.5rem;';

    this.headerElement.innerHTML = `
      <h2 style="margin: 0; color: #1f2937; font-size: 1.5rem; font-weight: 600;">Payroll Corrections</h2>
      <p id="modalSubHeader" style="margin: 0.5rem 0 0 0; color: #6b7280; font-size: 0.875rem;">
        Review and adjust employee payroll details
      </p>
    `;

    this.subHeaderElement = this.headerElement.querySelector('#modalSubHeader') as HTMLParagraphElement;
    container.appendChild(this.headerElement);
  }

  updateSubHeader(selectedPayrolls: Payroll[]): void {
    if (!this.subHeaderElement) return;

    if (selectedPayrolls.length === 0) {
      this.subHeaderElement.textContent = 'Review and adjust employee payroll details';
      return;
    }

    // Calculate paydate range
    const payDates = selectedPayrolls.map(p => p.payDate).sort((a, b) => a.getTime() - b.getTime());
    const earliestDate = payDates[0];
    const latestDate = payDates[payDates.length - 1];
    
    const count = selectedPayrolls.length;
    const dateRange = earliestDate.getTime() === latestDate.getTime() 
      ? formatDate(earliestDate)
      : `${formatDate(earliestDate)} - ${formatDate(latestDate)}`;

    this.subHeaderElement.textContent = `${count} payroll${count > 1 ? 's' : ''} selected for correction (${dateRange})`;
  }
} 