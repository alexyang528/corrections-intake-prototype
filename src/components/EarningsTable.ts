import { EarningsEntry } from '../types/payroll';
import { formatCurrency } from '../utils/formatters';

export class EarningsTable {
  private container: HTMLDivElement;
  private earnings: EarningsEntry[] = [];

  constructor(container: HTMLDivElement) {
    this.container = container;
  }

  setEarnings(earnings: EarningsEntry[]): void {
    this.earnings = earnings;
    this.render();
  }

  private render(): void {
    if (this.earnings.length === 0) {
      this.container.innerHTML = '<p class="no-data">No earnings data available.</p>';
      return;
    }

    const totalHours = this.earnings.reduce((sum, entry) => sum + entry.hours, 0);
    const totalGrossPay = this.earnings.reduce((sum, entry) => sum + entry.grossPay, 0);

    const tableHTML = `
      <div class="earnings-table-container">
        <table class="earnings-table" style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
          <thead>
            <tr style="background-color: #f9fafb; border-bottom: 1px solid #e5e7eb;">
              <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Workplace</th>
              <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Earnings</th>
              <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Hours</th>
              <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Gross pay</th>
            </tr>
          </thead>
          <tbody>
            ${this.earnings.map(entry => `
              <tr style="border-bottom: 1px solid #f3f4f6;">
                <td style="padding: 0.75rem; color: #1f2937;">${entry.workplace}</td>
                <td style="padding: 0.75rem; color: #1f2937;">${entry.earningsType}</td>
                <td style="padding: 0.75rem; color: #1f2937;">${entry.hours}</td>
                <td style="padding: 0.75rem; color: #1f2937; font-weight: 500;">${formatCurrency(entry.grossPay)}</td>
              </tr>
            `).join('')}
            <tr style="background-color: #f9fafb; border-top: 2px solid #e5e7eb;">
              <td style="padding: 0.75rem; font-weight: 600; color: #374151;"></td>
              <td style="padding: 0.75rem; font-weight: 600; color: #374151;">Total</td>
              <td style="padding: 0.75rem; font-weight: 600; color: #374151;">${totalHours.toFixed(2)}</td>
              <td style="padding: 0.75rem; font-weight: 600; color: #374151;">${formatCurrency(totalGrossPay)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    this.container.innerHTML = tableHTML;
  }

  addEarningsEntry(entry: EarningsEntry): void {
    this.earnings.push(entry);
    this.render();
  }

  removeEarningsEntry(index: number): void {
    if (index >= 0 && index < this.earnings.length) {
      this.earnings.splice(index, 1);
      this.render();
    }
  }

  getEarnings(): EarningsEntry[] {
    return [...this.earnings];
  }
} 