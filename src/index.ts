export { EmiCalculator } from './components/EmiCalculator';
export type { EmiCalculatorProps } from './components/EmiCalculator';
export { EmiCalculatorElement, registerEmiCalculator } from './web-component';
export {
  calculateEmi,
  validateEmiInput,
  formatCurrency,
  EMI_LIMITS,
} from './utils/emi';
export type {
  EmiInput,
  EmiResult,
  TenureUnit,
  ValidationErrors,
} from './utils/emi';
