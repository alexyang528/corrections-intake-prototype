import { PayrollInput, Employee } from '../types/payroll';

export const samplePayrolls: PayrollInput[] = [
  {
    status: 'processing',
    payPeriod: {
      start: new Date('2025-03-07'),
      end: new Date('2025-03-20')
    },
    payDate: new Date('2025-10-30'),
    grossPay: 2000.00,
    fundingAccount: 'Checking · 6789',
    type: 'regular'
  },
  {
    status: 'paid',
    payPeriod: {
      start: new Date('2024-12-13'),
      end: new Date('2024-12-26')
    },
    payDate: new Date('2025-10-30'),
    grossPay: 5000.00,
    fundingAccount: 'Checking · 6789',
    type: 'regular'
  },
  {
    status: 'paid',
    payPeriod: {
      start: new Date('2025-06-13'),
      end: new Date('2025-06-26')
    },
    payDate: new Date('2025-07-03'),
    grossPay: 15000.00,
    fundingAccount: 'Checking · 6789',
    type: 'regular'
  },
  {
    status: 'paid',
    payPeriod: {
      start: new Date('2025-04-01'),
      end: new Date('2025-04-08')
    },
    payDate: new Date('2025-04-18'),
    grossPay: 2500.00,
    fundingAccount: '',
    type: 'off-cycle'
  },
  {
    status: 'draft',
    payPeriod: {
      start: new Date('2025-02-21'),
      end: new Date('2025-03-06')
    },
    payDate: new Date('2025-03-14'),
    grossPay: 1000.00,
    fundingAccount: '',
    type: 'regular'
  }
];

export const sampleEmployees: Employee[] = [
  {
    id: 1,
    name: 'Tony Stark',
    earnings: [
      {
        workplace: '100 Crosby St.',
        earningsType: 'Hourly',
        hours: 40,
        grossPay: 1000.00
      }
    ],
    benefits: {
      health: 150.00,
      dental: 25.00,
      vision: 15.00,
      retirement: 200.00
    },
    postTaxDeductions: {
      garnishments: 0,
      childSupport: 0,
      other: 0
    }
  },
  {
    id: 2,
    name: 'Steve Rogers',
    earnings: [
      {
        workplace: 'NC (335 US-70)',
        earningsType: 'Salaried',
        hours: 0,
        grossPay: 5000.00
      },
      {
        workplace: 'NC (335 US-70)',
        earningsType: 'Bonus',
        hours: 0,
        grossPay: 500.00
      }
    ],
    benefits: {
      health: 200.00,
      dental: 30.00,
      vision: 20.00,
      retirement: 300.00
    },
    postTaxDeductions: {
      garnishments: 100.00,
      childSupport: 0,
      other: 50.00
    }
  },
  {
    id: 3,
    name: 'Natasha Romanoff',
    earnings: [
      {
        workplace: '100 Crosby St.',
        earningsType: 'Hourly',
        hours: 35,
        grossPay: 1050.00
      },
      {
        workplace: '100 Crosby St.',
        earningsType: 'Overtime',
        hours: 5,
        grossPay: 150.00
      }
    ],
    benefits: {
      health: 180.00,
      dental: 25.00,
      vision: 15.00,
      retirement: 250.00
    },
    postTaxDeductions: {
      garnishments: 0,
      childSupport: 200.00,
      other: 0
    }
  }
]; 