import { Employee } from '../types/payroll';

export class EditableItem {
  private element: HTMLElement;
  private employee: Employee;
  private type: string;
  private index?: number;
  private key?: string;
  private onDataChange?: (employee: Employee) => void;

  constructor(
    element: HTMLElement, 
    employee: Employee, 
    type: string, 
    index?: number, 
    key?: string,
    onDataChange?: (employee: Employee) => void
  ) {
    this.element = element;
    this.employee = employee;
    this.type = type;
    this.index = index;
    this.key = key;
    this.onDataChange = onDataChange;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.element.addEventListener('mouseenter', this.handleMouseEnter);
    this.element.addEventListener('mouseleave', this.handleMouseLeave);
    this.element.addEventListener('click', this.handleItemClick);
  }

  private handleMouseEnter = (e: Event) => {
    const item = e.currentTarget as HTMLElement;
    const editIcon = item.querySelector('.edit-icon') as HTMLElement;
    if (editIcon) editIcon.style.opacity = '1';
  };

  private handleMouseLeave = (e: Event) => {
    const item = e.currentTarget as HTMLElement;
    const editIcon = item.querySelector('.edit-icon') as HTMLElement;
    if (editIcon) editIcon.style.opacity = '0';
  };

  private handleItemClick = (e: Event) => {
    e.stopPropagation();
    this.startEditing();
  };

  private startEditing(): void {
    const amountDisplay = this.element.querySelector('.amount-display') as HTMLElement;
    if (!amountDisplay) return;
    
    const currentAmount = parseFloat(amountDisplay.textContent!.replace('$', ''));
    if (isNaN(currentAmount)) return;
    
    // Create input field
    const input = document.createElement('input');
    input.type = 'number';
    input.step = '0.01';
    input.min = '0';
    input.value = currentAmount.toString();
    input.style.cssText = `
      width: 100%;
      padding: 0.25rem 0.5rem;
      border: 2px solid #3b82f6;
      border-radius: 0.25rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #1f2937;
      background: white;
      outline: none;
    `;
    
    // Create save/cancel buttons
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'edit-button-container';
    buttonContainer.style.cssText = `
      display: flex;
      gap: 0.25rem;
      margin-top: 0.25rem;
    `;
    
    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.style.cssText = `
      padding: 0.125rem 0.5rem;
      background: #10b981;
      color: white;
      border: none;
      border-radius: 0.25rem;
      font-size: 0.75rem;
      cursor: pointer;
    `;
    
    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.style.cssText = `
      padding: 0.125rem 0.5rem;
      background: #6b7280;
      color: white;
      border: none;
      border-radius: 0.25rem;
      font-size: 0.75rem;
      cursor: pointer;
    `;
    
    buttonContainer.appendChild(saveBtn);
    buttonContainer.appendChild(cancelBtn);
    
    // Replace amount display with input
    amountDisplay.style.display = 'none';
    amountDisplay.parentNode!.insertBefore(input, amountDisplay);
    amountDisplay.parentNode!.insertBefore(buttonContainer, amountDisplay.nextSibling);
    
    // Focus input
    input.focus();
    input.select();
    
    // Event listeners
    const saveHandler = () => {
      const newAmount = parseFloat(input.value);
      if (!isNaN(newAmount) && newAmount >= 0) {
        this.saveEdit(newAmount);
      } else {
        // If invalid input, just cancel
        this.cancelEditing();
      }
    };
    
    const cancelHandler = () => {
      this.cancelEditing();
    };
    
    saveBtn.addEventListener('click', saveHandler);
    cancelBtn.addEventListener('click', cancelHandler);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        saveHandler();
      } else if (e.key === 'Escape') {
        cancelHandler();
      }
    });
    
    // Store handlers for cleanup
    (this.element as any)._saveHandler = saveHandler;
    (this.element as any)._cancelHandler = cancelHandler;
  }

  private saveEdit(newAmount: number): void {
    // Update the data
    if (this.type === 'earnings' && this.index !== undefined) {
      this.employee.earnings[this.index].grossPay = newAmount;
    } else if (this.type === 'benefits' && this.key) {
      (this.employee.benefits as any)[this.key] = newAmount;
    } else if (this.type === 'deductions' && this.key) {
      (this.employee.postTaxDeductions as any)[this.key] = newAmount;
    }
    
    // Update the display
    const amountDisplay = this.element.querySelector('.amount-display') as HTMLElement;
    amountDisplay.textContent = `$${newAmount.toFixed(2)}`;
    
    // Notify parent of data change
    this.onDataChange?.(this.employee);
    
    this.cancelEditing();
  }

  private cancelEditing(): void {
    const amountDisplay = this.element.querySelector('.amount-display') as HTMLElement;
    const input = this.element.querySelector('input');
    const buttonContainer = this.element.querySelector('.edit-button-container');
    
    if (input && buttonContainer) {
      input.remove();
      buttonContainer.remove();
      amountDisplay.style.display = 'block';
    }
    
    // Clean up event handlers
    if ((this.element as any)._saveHandler) {
      delete (this.element as any)._saveHandler;
    }
    if ((this.element as any)._cancelHandler) {
      delete (this.element as any)._cancelHandler;
    }
  }

  destroy(): void {
    this.element.removeEventListener('mouseenter', this.handleMouseEnter);
    this.element.removeEventListener('mouseleave', this.handleMouseLeave);
    this.element.removeEventListener('click', this.handleItemClick);
  }
} 