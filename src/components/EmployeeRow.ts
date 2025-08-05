import { Employee } from '../types/payroll';
import { EditableItem } from './EditableItem';

export class EmployeeRow {
  private row: HTMLTableRowElement;
  private employee: Employee;
  private editableItems: EditableItem[] = [];
  private onDataChange?: (employee: Employee) => void;

  constructor(employee: Employee, onDataChange?: (employee: Employee) => void) {
    this.employee = employee;
    this.onDataChange = onDataChange;
    this.row = this.createRow();
    this.setupEditableItems();
  }

  private createRow(): HTMLTableRowElement {
    const row = document.createElement('tr');
    row.style.borderBottom = '1px solid #f3f4f6';
    
    // Employee name cell
    const nameCell = document.createElement('td');
    nameCell.style.padding = '1rem 0.75rem';
    nameCell.style.fontWeight = '500';
    nameCell.style.color = '#1f2937';
    nameCell.textContent = this.employee.name;
    
    // Earnings cell
    const earningsCell = document.createElement('td');
    earningsCell.style.padding = '1rem 0.75rem';
    earningsCell.style.verticalAlign = 'top';
    earningsCell.innerHTML = this.createEarningsContent();
    
    // Benefits cell
    const benefitsCell = document.createElement('td');
    benefitsCell.style.padding = '1rem 0.75rem';
    benefitsCell.style.verticalAlign = 'top';
    benefitsCell.innerHTML = this.createBenefitsContent();
    
    // Post-tax deductions cell
    const deductionsCell = document.createElement('td');
    deductionsCell.style.padding = '1rem 0.75rem';
    deductionsCell.style.verticalAlign = 'top';
    deductionsCell.innerHTML = this.createDeductionsContent();
    
    row.appendChild(nameCell);
    row.appendChild(earningsCell);
    row.appendChild(benefitsCell);
    row.appendChild(deductionsCell);
    
    return row;
  }

  private createEarningsContent(): string {
    return `
      <div style="font-size: 0.875rem; display: flex; flex-direction: column; align-items: flex-start;">
        ${this.employee.earnings.map((entry, index) => `
          <div class="editable-item" data-type="earnings" data-employee-id="${this.employee.id}" data-index="${index}" style="
            margin-bottom: 0.5rem; 
            padding: 0.5rem; 
            background-color: #f9fafb; 
            border-radius: 0.375rem; 
            border-left: 3px solid #3b82f6; 
            width: 100%;
            position: relative;
            cursor: pointer;
            transition: background-color 0.2s;
          " onmouseover="this.style.backgroundColor='#f3f4f6'" onmouseout="this.style.backgroundColor='#f9fafb'">
            <div class="edit-icon" style="
              position: absolute;
              top: 0.5rem;
              right: 0.5rem;
              opacity: 0;
              transition: opacity 0.2s;
              color: #6b7280;
              font-size: 0.75rem;
            ">✏️</div>
            <div class="amount-display" style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">
              $${entry.grossPay.toFixed(2)}
            </div>
            <div style="color: #6b7280; font-size: 0.75rem;">
              ${entry.workplace}: ${entry.earningsType}${entry.hours > 0 ? ` (${entry.hours}h)` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  private createBenefitsContent(): string {
    const benefitItems = [];
    if (this.employee.benefits.health > 0) {
      benefitItems.push({ name: 'Health', amount: this.employee.benefits.health, key: 'health' });
    }
    if (this.employee.benefits.dental > 0) {
      benefitItems.push({ name: 'Dental', amount: this.employee.benefits.dental, key: 'dental' });
    }
    if (this.employee.benefits.vision > 0) {
      benefitItems.push({ name: 'Vision', amount: this.employee.benefits.vision, key: 'vision' });
    }
    if (this.employee.benefits.retirement > 0) {
      benefitItems.push({ name: 'Retirement', amount: this.employee.benefits.retirement, key: 'retirement' });
    }

    return `
      <div style="font-size: 0.875rem; display: flex; flex-direction: column; align-items: flex-start;">
        ${benefitItems.map(item => `
          <div class="editable-item" data-type="benefits" data-employee-id="${this.employee.id}" data-benefit-key="${item.key}" style="
            margin-bottom: 0.5rem; 
            padding: 0.5rem; 
            background-color: #f0f9ff; 
            border-radius: 0.375rem; 
            border-left: 3px solid #0ea5e9; 
            width: 100%;
            position: relative;
            cursor: pointer;
            transition: background-color 0.2s;
          " onmouseover="this.style.backgroundColor='#e0f2fe'" onmouseout="this.style.backgroundColor='#f0f9ff'">
            <div class="edit-icon" style="
              position: absolute;
              top: 0.5rem;
              right: 0.5rem;
              opacity: 0;
              transition: opacity 0.2s;
              color: #6b7280;
              font-size: 0.75rem;
            ">✏️</div>
            <div class="amount-display" style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">
              $${item.amount.toFixed(2)}
            </div>
            <div style="color: #6b7280; font-size: 0.75rem;">
              ${item.name}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  private createDeductionsContent(): string {
    const deductionItems = [];
    if (this.employee.postTaxDeductions.garnishments > 0) {
      deductionItems.push({ name: 'Garnishments', amount: this.employee.postTaxDeductions.garnishments, key: 'garnishments' });
    }
    if (this.employee.postTaxDeductions.childSupport > 0) {
      deductionItems.push({ name: 'Child Support', amount: this.employee.postTaxDeductions.childSupport, key: 'childSupport' });
    }
    if (this.employee.postTaxDeductions.other > 0) {
      deductionItems.push({ name: 'Other', amount: this.employee.postTaxDeductions.other, key: 'other' });
    }

    return `
      <div style="font-size: 0.875rem; display: flex; flex-direction: column; align-items: flex-start;">
        ${deductionItems.map(item => `
          <div class="editable-item" data-type="deductions" data-employee-id="${this.employee.id}" data-deduction-key="${item.key}" style="
            margin-bottom: 0.5rem; 
            padding: 0.5rem; 
            background-color: #fef2f2; 
            border-radius: 0.375rem; 
            border-left: 3px solid #ef4444; 
            width: 100%;
            position: relative;
            cursor: pointer;
            transition: background-color 0.2s;
          " onmouseover="this.style.backgroundColor='#fee2e2'" onmouseout="this.style.backgroundColor='#fef2f2'">
            <div class="edit-icon" style="
              position: absolute;
              top: 0.5rem;
              right: 0.5rem;
              opacity: 0;
              transition: opacity 0.2s;
              color: #6b7280;
              font-size: 0.75rem;
            ">✏️</div>
            <div class="amount-display" style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">
              $${item.amount.toFixed(2)}
            </div>
            <div style="color: #6b7280; font-size: 0.75rem;">
              ${item.name}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  private setupEditableItems(): void {
    // Clear existing editable items
    this.editableItems.forEach(item => item.destroy());
    this.editableItems = [];

    // Setup earnings editable items
    this.employee.earnings.forEach((_, index) => {
      const element = this.row.querySelector(`[data-type="earnings"][data-index="${index}"]`) as HTMLElement;
      if (element) {
        const editableItem = new EditableItem(
          element, 
          this.employee, 
          'earnings', 
          index, 
          undefined, 
          this.onDataChange
        );
        this.editableItems.push(editableItem);
      }
    });

    // Setup benefits editable items
    const benefitKeys = ['health', 'dental', 'vision', 'retirement'] as const;
    benefitKeys.forEach(key => {
      if (this.employee.benefits[key] > 0) {
        const element = this.row.querySelector(`[data-type="benefits"][data-benefit-key="${key}"]`) as HTMLElement;
        if (element) {
          const editableItem = new EditableItem(
            element, 
            this.employee, 
            'benefits', 
            undefined, 
            key, 
            this.onDataChange
          );
          this.editableItems.push(editableItem);
        }
      }
    });

    // Setup deductions editable items
    const deductionKeys = ['garnishments', 'childSupport', 'other'] as const;
    deductionKeys.forEach(key => {
      if (this.employee.postTaxDeductions[key] > 0) {
        const element = this.row.querySelector(`[data-type="deductions"][data-deduction-key="${key}"]`) as HTMLElement;
        if (element) {
          const editableItem = new EditableItem(
            element, 
            this.employee, 
            'deductions', 
            undefined, 
            key, 
            this.onDataChange
          );
          this.editableItems.push(editableItem);
        }
      }
    });
  }

  getRow(): HTMLTableRowElement {
    return this.row;
  }

  destroy(): void {
    this.editableItems.forEach(item => item.destroy());
    this.editableItems = [];
  }
} 