import { describe, expect, it } from 'vitest';
import { calculateEmi, validateEmiInput } from './emi';

describe('calculateEmi', () => {
  it('computes monthly EMI and total interest for a standard loan', () => {
    const result = calculateEmi({
      amount: 10000,
      interestRate: 12,
      tenure: 12,
      tenureUnit: 'months',
    });

    expect(result.isValid).toBe(true);
    expect(result.monthlyEmi).toBeCloseTo(888.49, 2);
    expect(result.totalPayment).toBeCloseTo(10661.85, 2);
    expect(result.totalInterest).toBeCloseTo(661.85, 2);
    expect(result.tenureMonths).toBe(12);
  });

  it('handles 0% interest rate without division by zero', () => {
    const result = calculateEmi({
      amount: 12000,
      interestRate: 0,
      tenure: 1,
      tenureUnit: 'years',
    });

    expect(result.isValid).toBe(true);
    expect(result.monthlyEmi).toBe(1000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(12000);
    expect(result.tenureMonths).toBe(12);
  });

  it('supports fractional years that convert to whole months', () => {
    const result = calculateEmi({
      amount: 5000,
      interestRate: 8.5,
      tenure: 1.5,
      tenureUnit: 'years',
    });

    expect(result.isValid).toBe(true);
    expect(result.tenureMonths).toBe(18);
  });
});

describe('validateEmiInput', () => {
  it('flags empty and non-positive values', () => {
    const { errors, parsed } = validateEmiInput({
      amount: '0',
      interestRate: '',
      tenure: '-5',
      tenureUnit: 'months',
    });

    expect(parsed).toBeNull();
    expect(errors.amount).toMatch(/at least 1/i);
    expect(errors.interestRate).toMatch(/required/i);
    expect(errors.tenure).toMatch(/greater than 0/i);
  });

  it('rejects out-of-range interest rates and fractional months', () => {
    const { errors } = validateEmiInput({
      amount: 10000,
      interestRate: 125,
      tenure: 12.5,
      tenureUnit: 'months',
    });

    expect(errors.interestRate).toMatch(/between 0% and 100%/i);
    expect(errors.tenure).toMatch(/whole number/i);
  });

  it('rejects tenure exceeding 600 months (50 years)', () => {
    const { errors } = validateEmiInput({
      amount: 10000,
      interestRate: 8,
      tenure: 51,
      tenureUnit: 'years',
    });

    expect(errors.tenure).toMatch(/50 years/i);
  });
});
