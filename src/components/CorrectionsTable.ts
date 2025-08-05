import { Employee } from '../types/payroll';
import { EmployeeRow } from './EmployeeRow';

export class CorrectionsTable {
  private tableContainer: HTMLDivElement;
  private table: HTMLTableElement;
  private tbody: HTMLTableSectionElement;
  private employeeRows: EmployeeRow[] = [];
  private employees: Employee[] = [];
  private onDataChange?: (employee: Employee) => void;

  constructor(container: HTMLDivElement, onDataChange?: (employee: Employee) => void) {
    this.onDataChange = onDataChange;
    this.tableContainer = this.createTableContainer(container);
    this.table = this.createTable();
    this.tbody = this.createTableBody();
  }

  private createTableContainer(container: HTMLDivElement): HTMLDivElement {
    const tableContainer = document.createElement('div');
    tableContainer.className = 'corrections-table-container';
    container.appendChild(tableContainer);
    return tableContainer;
  }

  private createTable(): HTMLTableElement {
    const table = document.createElement('table');
    table.className = 'corrections-table';
    table.style.cssText = 'width: 100%; border-collapse: collapse; font-size: 0.875rem;';
    
    // Create table header
    const thead = document.createElement('thead');
    thead.innerHTML = `
      <tr style="background-color: #f9fafb; border-bottom: 1px solid #e5e7eb;">
        <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Employee</th>
        <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Earnings</th>
        <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Benefits</th>
        <th style="padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Post-Tax Deductions</th>
      </tr>
    `;
    
    table.appendChild(thead);
    this.tableContainer.appendChild(table);
    return table;
  }

  private createTableBody(): HTMLTableSectionElement {
    const tbody = document.createElement('tbody');
    tbody.id = 'correctionsTableBody';
    this.table.appendChild(tbody);
    return tbody;
  }

  populateTable(employees: Employee[]): void {
    this.employees = employees;
    
    // Clear existing rows
    this.clearRows();
    
    // Create new employee rows
    this.employees.forEach(employee => {
      const employeeRow = new EmployeeRow(employee, this.onDataChange);
      this.employeeRows.push(employeeRow);
      this.tbody.appendChild(employeeRow.getRow());
    });
  }

  private clearRows(): void {
    // Destroy existing employee rows
    this.employeeRows.forEach(row => row.destroy());
    this.employeeRows = [];
    
    // Clear tbody
    this.tbody.innerHTML = '';
  }

  destroy(): void {
    this.employeeRows.forEach(row => row.destroy());
    this.employeeRows = [];
  }
} 