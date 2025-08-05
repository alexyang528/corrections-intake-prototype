import { PayrollManager } from './services/PayrollManager';
import { StatusDisplay } from './components/StatusDisplay';
import { PayrollTable } from './components/PayrollTable';
import { CorrectionMode } from './components/CorrectionMode';
import { CorrectionModal } from './components/CorrectionModal';
import { samplePayrolls } from './data/sampleData';

export class PayrollApp {
  private payrollManager: PayrollManager;
  private statusDisplay: StatusDisplay;
  private payrollTable: PayrollTable;
  private correctionMode: CorrectionMode;
  private correctionModal: CorrectionModal;

  constructor() {
    // Initialize services
    this.payrollManager = new PayrollManager();
    this.payrollManager.loadFromLocalStorage();

    // Initialize DOM elements
    const statusDiv = document.getElementById('status') as HTMLDivElement;
    const payrollTableDiv = document.getElementById('payrollTable') as HTMLDivElement;
    const correctPayrollsBtn = document.getElementById('correctPayrollsBtn') as HTMLButtonElement;
    const continueBtn = document.getElementById('continueBtn') as HTMLButtonElement;

    // Initialize components
    this.statusDisplay = new StatusDisplay(statusDiv);
    this.payrollTable = new PayrollTable(payrollTableDiv);
    this.correctionMode = new CorrectionMode(correctPayrollsBtn, continueBtn);
    this.correctionModal = new CorrectionModal();

    // Setup event handlers
    this.setupEventHandlers();

    // Initialize the app
    this.initializeApp();
  }

  private setupEventHandlers(): void {
    // Setup correction mode callbacks
    this.correctionMode.onModeChangeCallback((isCorrectionMode) => {
      this.payrollTable.setCorrectionMode(isCorrectionMode);
      this.updateContinueButton();
    });

    this.correctionMode.onContinueCallback(() => {
      this.handleContinue();
    });

    // Setup modal callbacks
    this.correctionModal.onCancelCallback(() => {
      // Modal was cancelled, stay in correction mode
      console.log('Modal cancelled');
      // Exit correction mode when modal is cancelled
      this.correctionMode.setMode(false);
      this.payrollTable.setCorrectionMode(false);
    });

    this.correctionModal.onContinueCallback(() => {
      // Modal was confirmed, proceed with correction
      this.handleModalContinue();
    });

    // Setup table selection callback
    this.payrollTable.onSelectionChangeCallback(() => {
      this.updateContinueButton();
    });

    // Setup global delete function
    (window as any).deletePayroll = (id: number) => {
      this.deletePayroll(id);
    };
  }

  private initializeApp(): void {
    // Render initial table
    this.renderPayrollTable();

    // Add sample data if no payrolls exist
    if (this.payrollManager.getAllPayrolls().length === 0) {
      this.addSampleData();
    }

    console.log('Corrections Payroll App loaded successfully!');
  }

  private renderPayrollTable(): void {
    const payrolls = this.payrollManager.getAllPayrolls();
    this.payrollTable.setPayrolls(payrolls);
  }

  private updateContinueButton(): void {
    const selectedIds = this.payrollTable.getSelectedPayrollIds();
    this.correctionMode.updateContinueButton(selectedIds.size);
  }

  private handleContinue(): void {
    // Get selected payrolls and show the correction modal
    const selectedIds = this.payrollTable.getSelectedPayrollIds();
    const selectedPayrolls = this.payrollManager.getAllPayrolls().filter(p => selectedIds.has(p.id));
    this.correctionModal.show(selectedPayrolls);
  }

  private handleModalContinue(): void {
    const selectedIds = this.payrollTable.getSelectedPayrollIds();
    const selectedPayrolls = this.payrollManager.getAllPayrolls().filter(p => selectedIds.has(p.id));
    
    this.statusDisplay.showStatus(`Selected ${selectedIds.size} payroll(s) for correction`);
    
    // Here you would typically navigate to a correction form or modal
    console.log('Selected payrolls for correction:', selectedPayrolls);
    
    // Exit correction mode
    this.correctionMode.setMode(false);
    this.payrollTable.setCorrectionMode(false);
  }

  private deletePayroll(id: number): void {
    if (this.payrollManager.deletePayroll(id)) {
      this.statusDisplay.showStatus('Payroll deleted successfully');
      this.renderPayrollTable();
    } else {
      this.statusDisplay.showStatus('Error deleting payroll', 'error');
    }
  }

  private addSampleData(): void {
    samplePayrolls.forEach(payroll => {
      this.payrollManager.addPayroll(payroll);
    });
    this.renderPayrollTable();
  }
} 