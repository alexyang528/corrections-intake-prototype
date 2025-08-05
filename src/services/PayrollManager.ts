import { Payroll, PayrollInput } from '../types/payroll';

export class PayrollManager {
  private payrolls: Payroll[] = [];
  private nextId: number = 1;

  addPayroll(payroll: PayrollInput): Payroll {
    const newPayroll: Payroll = {
      ...payroll,
      id: this.nextId++,
      createdAt: new Date()
    };
    this.payrolls.push(newPayroll);
    this.saveToLocalStorage();
    return newPayroll;
  }

  getPayrollById(id: number): Payroll | undefined {
    return this.payrolls.find(payroll => payroll.id === id);
  }

  getAllPayrolls(): Payroll[] {
    return [...this.payrolls].sort((a, b) => b.payDate.getTime() - a.payDate.getTime());
  }

  deletePayroll(id: number): boolean {
    const index = this.payrolls.findIndex(payroll => payroll.id === id);
    if (index !== -1) {
      this.payrolls.splice(index, 1);
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('corrections-payrolls', JSON.stringify(this.payrolls));
  }

  loadFromLocalStorage(): void {
    const stored = localStorage.getItem('corrections-payrolls');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.payrolls = parsed.map((p: any) => ({
          ...p,
          payPeriod: {
            start: new Date(p.payPeriod.start),
            end: new Date(p.payPeriod.end)
          },
          payDate: new Date(p.payDate),
          createdAt: new Date(p.createdAt)
        }));
        this.nextId = Math.max(...this.payrolls.map(p => p.id), 0) + 1;
      } catch (error) {
        console.error('Error loading payrolls from localStorage:', error);
      }
    }
  }
} 