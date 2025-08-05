import { Payroll } from '../types/payroll';
import { formatDate, formatDateRange, formatCurrency } from '../utils/formatters';

export class PayrollTable {
  private tableDiv: HTMLDivElement;
  private payrolls: Payroll[] = [];
  private isCorrectionMode: boolean = false;
  private selectedPayrollIds: Set<number> = new Set();
  private onSelectionChange?: (selectedIds: Set<number>) => void;

  constructor(tableDiv: HTMLDivElement) {
    this.tableDiv = tableDiv;
  }

  setPayrolls(payrolls: Payroll[]): void {
    this.payrolls = payrolls;
    this.render();
  }

  setCorrectionMode(isCorrectionMode: boolean): void {
    this.isCorrectionMode = isCorrectionMode;
    if (!isCorrectionMode) {
      this.selectedPayrollIds.clear();
    }
    this.render();
  }

  setSelectedPayrollIds(selectedIds: Set<number>): void {
    this.selectedPayrollIds = selectedIds;
    this.render();
  }

  getSelectedPayrollIds(): Set<number> {
    return new Set(this.selectedPayrollIds);
  }

  onSelectionChangeCallback(callback: (selectedIds: Set<number>) => void): void {
    this.onSelectionChange = callback;
  }

  private render(): void {
    if (this.payrolls.length === 0) {
      this.tableDiv.innerHTML = '<p class="no-data">No payrolls added yet.</p>';
      return;
    }

    const tableHTML = `
      <div class="table-container ${this.isCorrectionMode ? 'correction-mode' : ''}">
        <table class="payroll-table">
          <thead>
            <tr>
              ${this.isCorrectionMode ? '<th></th>' : ''}
              <th>Status</th>
              <th>Pay period</th>
              <th>Pay date</th>
              <th>Gross pay</th>
              <th>Funding account</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            ${this.payrolls.map(payroll => {
              const isPaid = payroll.status === 'paid';
              const isSelectable = this.isCorrectionMode && isPaid;
              return `
              <tr class="${isSelectable ? 'selectable' : ''} ${this.selectedPayrollIds.has(payroll.id) ? 'selected' : ''} ${!isPaid && this.isCorrectionMode ? 'disabled' : ''}" 
                  ${isSelectable ? `data-payroll-id="${payroll.id}"` : ''}>
                ${this.isCorrectionMode ? `
                  <td>
                    <div class="checkbox-wrapper">
                      <div class="custom-checkbox ${this.selectedPayrollIds.has(payroll.id) ? 'checked' : ''} ${!isPaid ? 'disabled' : ''}" 
                           data-payroll-id="${payroll.id}" ${!isPaid ? 'data-disabled="true"' : ''}></div>
                    </div>
                  </td>
                ` : ''}
                <td>
                  <span class="status-tag ${payroll.status}">${payroll.status}</span>
                </td>
                <td>${formatDateRange(payroll.payPeriod.start, payroll.payPeriod.end)}</td>
                <td>${formatDate(payroll.payDate)}</td>
                <td>${formatCurrency(payroll.grossPay)}</td>
                <td>${payroll.fundingAccount || '-'}</td>
                <td>${payroll.type === 'off-cycle' ? 'Off Cycle' : 'Regular'}</td>
              </tr>
            `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    this.tableDiv.innerHTML = tableHTML;
    
    if (this.isCorrectionMode) {
      this.addCorrectionModeEventListeners();
    }
  }

  private addCorrectionModeEventListeners(): void {
    const rows = this.tableDiv.querySelectorAll('tr.selectable');
    const checkboxes = this.tableDiv.querySelectorAll('.custom-checkbox:not([data-disabled="true"])');
    
    rows.forEach(row => {
      row.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('custom-checkbox')) {
          return; // Let checkbox handle its own click
        }
        
        const payrollId = parseInt(row.getAttribute('data-payroll-id') || '0');
        this.togglePayrollSelection(payrollId);
      });
    });
    
    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('click', (e) => {
        e.stopPropagation();
        const payrollId = parseInt(checkbox.getAttribute('data-payroll-id') || '0');
        this.togglePayrollSelection(payrollId);
      });
    });
  }

  private togglePayrollSelection(payrollId: number): void {
    // Only allow selection of paid payrolls
    const payroll = this.payrolls.find(p => p.id === payrollId);
    if (!payroll || payroll.status !== 'paid') {
      return;
    }
    
    if (this.selectedPayrollIds.has(payrollId)) {
      this.selectedPayrollIds.delete(payrollId);
    } else {
      this.selectedPayrollIds.add(payrollId);
    }
    this.render();
    this.onSelectionChange?.(this.selectedPayrollIds);
  }
} 