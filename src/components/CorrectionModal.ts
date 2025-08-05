import { Employee, Payroll } from '../types/payroll';
import { sampleEmployees } from '../data/sampleData';
import { ModalContainer } from './ModalContainer';
import { ModalHeader } from './ModalHeader';
import { ModalFooter } from './ModalFooter';
import { CorrectionsTable } from './CorrectionsTable';

export class CorrectionModal {
  private modalContainer: ModalContainer;
  private modalHeader: ModalHeader;
  private correctionsTable: CorrectionsTable;
  private employees: Employee[] = sampleEmployees;
  private selectedPayrolls: Payroll[] = [];

  constructor() {
    this.modalContainer = new ModalContainer();
    const modalContent = this.modalContainer.getModalContent();
    
    // Create header
    this.modalHeader = new ModalHeader(modalContent.querySelector('#modalHeader')!);
    
    // Create table
    this.correctionsTable = new CorrectionsTable(
      modalContent.querySelector('#modalBody')!,
      this.handleDataChange.bind(this)
    );
    
    // Create footer
    new ModalFooter(
      modalContent.querySelector('#modalFooter')!,
      this.handleCancel.bind(this),
      this.handleContinue.bind(this)
    );
  }

  private handleDataChange(employee: Employee): void {
    // Update the employee data in our local array
    const index = this.employees.findIndex(emp => emp.id === employee.id);
    if (index !== -1) {
      this.employees[index] = employee;
    }
  }

  private handleCancel(): void {
    this.modalContainer.hide();
  }

  private handleContinue(): void {
    this.modalContainer.hide();
  }

  show(selectedPayrolls: Payroll[] = []): void {
    this.selectedPayrolls = selectedPayrolls;
    this.correctionsTable.populateTable(this.employees);
    this.modalHeader.updateSubHeader(this.selectedPayrolls);
    this.modalContainer.show();
  }

  hide(): void {
    this.modalContainer.hide();
  }

  onCancelCallback(callback: () => void): void {
    this.modalContainer.onCancelCallback(callback);
  }

  onContinueCallback(callback: () => void): void {
    this.modalContainer.onContinueCallback(callback);
  }

  isModalVisible(): boolean {
    return this.modalContainer.isModalVisible();
  }
} 