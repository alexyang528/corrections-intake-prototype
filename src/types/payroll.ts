export interface Payroll {
  id: number;
  status: 'processing' | 'paid' | 'draft';
  payPeriod: {
    start: Date;
    end: Date;
  };
  payDate: Date;
  grossPay: number;
  fundingAccount: string;
  type: 'regular' | 'off-cycle';
  createdAt: Date;
}

export type PayrollInput = Omit<Payroll, 'id' | 'createdAt'>;

export interface EarningsEntry {
  workplace: string;
  earningsType: 'Hourly' | 'Salaried' | 'Overtime' | 'Bonus';
  hours: number;
  grossPay: number;
}

export interface Employee {
  id: number;
  name: string;
  earnings: EarningsEntry[];
  benefits: {
    health: number;
    dental: number;
    vision: number;
    retirement: number;
  };
  postTaxDeductions: {
    garnishments: number;
    childSupport: number;
    other: number;
  };
}

export interface CorrectionDetails {
  employeeId: number;
  earnings: EarningsEntry[];
  benefits: {
    health: number;
    dental: number;
    vision: number;
    retirement: number;
  };
  postTaxDeductions: {
    garnishments: number;
    childSupport: number;
    other: number;
  };
} 