# Loan EMI Calculator

A small loan EMI calculator built with React and TypeScript. You can drop it into a React app with `<EmiCalculator />` or use it anywhere in plain HTML as an `<emi-calculator>` custom element.

## What it does

- Takes **loan amount**, **annual interest rate (%)**, and **tenure** (in months or years), with synced sliders for quick adjustments.
- Validates inputs as you type—catching empty values, negative numbers, rates outside `0–100%`, or tenures over `600` months (50 years) and clearing the output until fixed.
- Shows your **monthly EMI**, **total interest**, **total payable amount**, and a simple principal vs. interest split bar.
- Formats amounts in INR (`₹`) by default (and supports custom `currency` / `locale` props or `theme="dark"` if needed).

## Running it locally

```bash
npm install
npm run dev
```

To run the tests or build for production:

```bash
npm test
npm run build
```

## Using the component

### In plain HTML (`<emi-calculator>`)

```html
<script type="module" src="/src/web-component.tsx"></script>

<emi-calculator
  amount="10000"
  rate="8.5"
  tenure="24"
  tenure-unit="months"
  currency="INR"
></emi-calculator>

<script>
  document
    .querySelector('emi-calculator')
    .addEventListener('emi-change', (e) => {
      console.log(e.detail);
    });
</script>
```

### In React (`<EmiCalculator />`)

```tsx
import { EmiCalculator } from './src';

export function Example() {
  return (
    <EmiCalculator
      defaultAmount={15000}
      defaultRate={9.2}
      defaultTenure={3}
      defaultTenureUnit="years"
      currency="INR"
      onChange={(result) => console.log(result)}
    />
  );
}
```

## How the math works

Given loan principal `P`, monthly interest rate `r = annualRate / 12 / 100`, and `n` months:

- If `r === 0`: `EMI = P / n`
- Otherwise: `EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)`

Total payment is `EMI * n`, and total interest is `totalPayment - P`.

## Files

- `src/utils/emi.ts` - input validation, EMI calculation, and currency formatting
- `src/components/EmiCalculator.tsx` - React UI component
- `src/web-component.tsx` - `<emi-calculator>` Shadow DOM wrapper
- `src/styles/emiCalculatorStyles.ts` - styles for both the React component and Shadow DOM
- `src/App.tsx` - demo page rendering the calculator
- `src/utils/emi.test.ts` & `src/components/EmiCalculator.test.tsx` - Vitest unit tests
