export type TenureUnit = 'months' | 'years';

export interface EmiInput {
  amount: string | number;
  interestRate: string | number;
  tenure: string | number;
  tenureUnit: TenureUnit;
}

export interface ValidationErrors {
  amount?: string;
  interestRate?: string;
  tenure?: string;
}

export interface EmiResult {
  isValid: boolean;
  errors: ValidationErrors;
  monthlyEmi: number | null;
  totalInterest: number | null;
  totalPayment: number | null;
  principal: number | null;
  tenureMonths: number | null;
}

export const EMI_LIMITS = {
  MIN_AMOUNT: 1,
  MAX_AMOUNT: 1_000_000_000,
  MIN_RATE: 0,
  MAX_RATE: 100,
  MIN_MONTHS: 1,
  MAX_MONTHS: 600,
} as const;

function parseNumericInput(
  raw: string | number,
  requiredMessage: string,
): { value: number | null; error?: string } {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) {
      return { value: null, error: 'Enter a valid finite number.' };
    }
    return { value: raw };
  }

  const trimmed = raw.trim();
  if (trimmed === '') {
    return { value: null, error: requiredMessage };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return { value: null, error: 'Enter a valid number.' };
  }

  return { value: parsed };
}

export function validateEmiInput(input: EmiInput): {
  errors: ValidationErrors;
  parsed: { amount: number; interestRate: number; tenureMonths: number } | null;
} {
  const errors: ValidationErrors = {};

  const amountParsed = parseNumericInput(input.amount, 'Loan amount is required.');
  if (amountParsed.error) {
    errors.amount = amountParsed.error;
  } else if (amountParsed.value !== null) {
    if (amountParsed.value < EMI_LIMITS.MIN_AMOUNT) {
      errors.amount = 'Loan amount must be at least 1.';
    } else if (amountParsed.value > EMI_LIMITS.MAX_AMOUNT) {
      errors.amount = `Loan amount cannot exceed ${EMI_LIMITS.MAX_AMOUNT.toLocaleString('en-US')}.`;
    }
  }

  const rateParsed = parseNumericInput(input.interestRate, 'Interest rate is required.');
  if (rateParsed.error) {
    errors.interestRate = rateParsed.error;
  } else if (rateParsed.value !== null) {
    if (rateParsed.value < EMI_LIMITS.MIN_RATE || rateParsed.value > EMI_LIMITS.MAX_RATE) {
      errors.interestRate = `Interest rate must be between ${EMI_LIMITS.MIN_RATE}% and ${EMI_LIMITS.MAX_RATE}%.`;
    }
  }

  const tenureParsed = parseNumericInput(input.tenure, 'Loan tenure is required.');
  let tenureMonths: number | null = null;

  if (tenureParsed.error) {
    errors.tenure = tenureParsed.error;
  } else if (tenureParsed.value !== null) {
    if (tenureParsed.value <= 0) {
      errors.tenure = 'Tenure must be greater than 0.';
    } else if (input.tenureUnit === 'months') {
      if (!Number.isInteger(tenureParsed.value)) {
        errors.tenure = 'Tenure in months must be a whole number.';
      } else {
        tenureMonths = tenureParsed.value;
      }
    } else {
      const converted = Math.round(tenureParsed.value * 12 * 1e6) / 1e6;
      if (!Number.isInteger(converted)) {
        errors.tenure = 'Tenure in years must convert to a whole number of months.';
      } else {
        tenureMonths = converted;
      }
    }

    if (!errors.tenure && tenureMonths !== null) {
      if (tenureMonths < EMI_LIMITS.MIN_MONTHS || tenureMonths > EMI_LIMITS.MAX_MONTHS) {
        errors.tenure = `Tenure must be between ${EMI_LIMITS.MIN_MONTHS} month and ${EMI_LIMITS.MAX_MONTHS / 12} years (${EMI_LIMITS.MAX_MONTHS} months).`;
      }
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    amountParsed.value === null ||
    rateParsed.value === null ||
    tenureMonths === null
  ) {
    return { errors, parsed: null };
  }

  return {
    errors,
    parsed: {
      amount: amountParsed.value,
      interestRate: rateParsed.value,
      tenureMonths,
    },
  };
}

export function calculateEmi(input: EmiInput): EmiResult {
  const { errors, parsed } = validateEmiInput(input);

  if (!parsed) {
    return {
      isValid: false,
      errors,
      monthlyEmi: null,
      totalInterest: null,
      totalPayment: null,
      principal: null,
      tenureMonths: null,
    };
  }

  const { amount, interestRate, tenureMonths } = parsed;
  const monthlyRate = interestRate / (12 * 100);

  let monthlyEmi: number;
  let totalPayment: number;
  let totalInterest: number;

  if (monthlyRate === 0) {
    monthlyEmi = amount / tenureMonths;
    totalPayment = amount;
    totalInterest = 0;
  } else {
    const growthFactor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEmi = (amount * monthlyRate * growthFactor) / (growthFactor - 1);
    totalPayment = monthlyEmi * tenureMonths;
    totalInterest = Math.max(0, totalPayment - amount);
  }

  return {
    isValid: true,
    errors: {},
    monthlyEmi,
    totalInterest,
    totalPayment,
    principal: amount,
    tenureMonths,
  };
}

export function formatCurrency(
  value: number,
  currency = 'INR',
  locale = 'en-IN',
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
}
