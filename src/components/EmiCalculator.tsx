import { useEffect, useId, useMemo, useState } from 'react';
import { EMI_CALCULATOR_STYLES } from '../styles/emiCalculatorStyles';
import {
  calculateEmi,
  EMI_LIMITS,
  EmiResult,
  formatCurrency,
  TenureUnit,
} from '../utils/emi';

export interface EmiCalculatorProps {
  defaultAmount?: number;
  defaultRate?: number;
  defaultTenure?: number;
  defaultTenureUnit?: TenureUnit;
  currency?: string;
  locale?: string;
  theme?: 'light' | 'dark';
  title?: string;
  injectStyles?: boolean;
  onChange?: (result: EmiResult) => void;
}

export function EmiCalculator({
  defaultAmount = 10000,
  defaultRate = 8.5,
  defaultTenure = 24,
  defaultTenureUnit = 'months',
  currency = 'INR',
  locale = 'en-IN',
  theme = 'light',
  title = 'Loan EMI Calculator',
  injectStyles = true,
  onChange,
}: EmiCalculatorProps) {
  const uid = useId();
  const amountId = `${uid}-amount`;
  const rateId = `${uid}-rate`;
  const tenureId = `${uid}-tenure`;

  const [amount, setAmount] = useState<string>(String(defaultAmount));
  const [interestRate, setInterestRate] = useState<string>(String(defaultRate));
  const [tenure, setTenure] = useState<string>(String(defaultTenure));
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>(defaultTenureUnit);

  useEffect(() => {
    setAmount(String(defaultAmount));
  }, [defaultAmount]);

  useEffect(() => {
    setInterestRate(String(defaultRate));
  }, [defaultRate]);

  useEffect(() => {
    setTenure(String(defaultTenure));
  }, [defaultTenure]);

  useEffect(() => {
    setTenureUnit(defaultTenureUnit);
  }, [defaultTenureUnit]);

  const result = useMemo(
    () =>
      calculateEmi({
        amount,
        interestRate,
        tenure,
        tenureUnit,
      }),
    [amount, interestRate, tenure, tenureUnit],
  );

  useEffect(() => {
    onChange?.(result);
  }, [result, onChange]);

  const amountSliderValue = useMemo(() => {
    const n = Number(amount);
    if (!Number.isFinite(n)) return EMI_LIMITS.MIN_AMOUNT;
    return Math.min(Math.max(n, EMI_LIMITS.MIN_AMOUNT), 500000);
  }, [amount]);

  const rateSliderValue = useMemo(() => {
    const n = Number(interestRate);
    if (!Number.isFinite(n)) return 0;
    return Math.min(Math.max(n, 0), 36);
  }, [interestRate]);

  const tenureSliderMax = tenureUnit === 'years' ? 30 : 360;
  const tenureSliderValue = useMemo(() => {
    const n = Number(tenure);
    if (!Number.isFinite(n)) return 1;
    return Math.min(Math.max(n, 1), tenureSliderMax);
  }, [tenure, tenureSliderMax]);

  const principalSharePercent = useMemo(() => {
    if (!result.isValid || !result.principal || !result.totalPayment) {
      return 100;
    }
    return Math.round((result.principal / result.totalPayment) * 100);
  }, [result]);

  const interestSharePercent = 100 - principalSharePercent;

  return (
    <>
      {injectStyles && <style>{EMI_CALCULATOR_STYLES}</style>}
      <section
        className="emi-card"
        data-theme={theme}
        aria-label={title}
      >
        <header className="emi-header">
          <div>
            <h2 className="emi-title">{title}</h2>
            <p className="emi-subtitle">
              Estimate your monthly installment and total interest cost.
            </p>
          </div>
          <span className="emi-badge">{currency.toUpperCase()}</span>
        </header>

        <div className="emi-grid">
          <div className="emi-form">
            <div className="emi-field">
              <div className="emi-label-row">
                <label className="emi-label" htmlFor={amountId}>
                  Loan Amount
                </label>
                <span className="emi-hint">Min 1</span>
              </div>
              <div
                className={`emi-input-group${result.errors.amount ? ' is-invalid' : ''}`}
              >
                <span className="emi-addon emi-addon--prefix">
                  {currency.toUpperCase()}
                </span>
                <input
                  id={amountId}
                  type="number"
                  inputMode="decimal"
                  min={EMI_LIMITS.MIN_AMOUNT}
                  max={EMI_LIMITS.MAX_AMOUNT}
                  step="any"
                  className="emi-input"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  aria-invalid={Boolean(result.errors.amount)}
                  aria-describedby={
                    result.errors.amount ? `${amountId}-error` : undefined
                  }
                />
              </div>
              <input
                type="range"
                aria-label="Loan Amount Slider"
                className="emi-range"
                min={100}
                max={500000}
                step={100}
                value={amountSliderValue}
                onChange={(e) => setAmount(e.target.value)}
              />
              {result.errors.amount && (
                <span
                  id={`${amountId}-error`}
                  className="emi-error"
                  role="alert"
                >
                  {result.errors.amount}
                </span>
              )}
            </div>

            <div className="emi-field">
              <div className="emi-label-row">
                <label className="emi-label" htmlFor={rateId}>
                  Annual Interest Rate
                </label>
                <span className="emi-hint">0% – 100%</span>
              </div>
              <div
                className={`emi-input-group${result.errors.interestRate ? ' is-invalid' : ''}`}
              >
                <input
                  id={rateId}
                  type="number"
                  inputMode="decimal"
                  min={EMI_LIMITS.MIN_RATE}
                  max={EMI_LIMITS.MAX_RATE}
                  step="0.1"
                  className="emi-input"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  aria-invalid={Boolean(result.errors.interestRate)}
                  aria-describedby={
                    result.errors.interestRate ? `${rateId}-error` : undefined
                  }
                />
                <span className="emi-addon">% p.a.</span>
              </div>
              <input
                type="range"
                aria-label="Annual Interest Rate Slider"
                className="emi-range"
                min={0}
                max={36}
                step={0.1}
                value={rateSliderValue}
                onChange={(e) => setInterestRate(e.target.value)}
              />
              {result.errors.interestRate && (
                <span
                  id={`${rateId}-error`}
                  className="emi-error"
                  role="alert"
                >
                  {result.errors.interestRate}
                </span>
              )}
            </div>

            <div className="emi-field">
              <div className="emi-label-row">
                <label className="emi-label" htmlFor={tenureId}>
                  Loan Tenure
                </label>
                <span className="emi-hint">1 – 600 months</span>
              </div>
              <div
                className={`emi-input-group${result.errors.tenure ? ' is-invalid' : ''}`}
              >
                <input
                  id={tenureId}
                  type="number"
                  inputMode="decimal"
                  min={1}
                  max={tenureUnit === 'years' ? 50 : 600}
                  step={tenureUnit === 'years' ? '0.5' : '1'}
                  className="emi-input"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  aria-invalid={Boolean(result.errors.tenure)}
                  aria-describedby={
                    result.errors.tenure ? `${tenureId}-error` : undefined
                  }
                />
                <div className="emi-unit-toggle" role="group" aria-label="Tenure unit">
                  <button
                    type="button"
                    className="emi-unit-btn"
                    aria-pressed={tenureUnit === 'months'}
                    onClick={() => setTenureUnit('months')}
                  >
                    Months
                  </button>
                  <button
                    type="button"
                    className="emi-unit-btn"
                    aria-pressed={tenureUnit === 'years'}
                    onClick={() => setTenureUnit('years')}
                  >
                    Years
                  </button>
                </div>
              </div>
              <input
                type="range"
                aria-label="Loan Tenure Slider"
                className="emi-range"
                min={1}
                max={tenureSliderMax}
                step={1}
                value={tenureSliderValue}
                onChange={(e) => setTenure(e.target.value)}
              />
              {result.errors.tenure && (
                <span
                  id={`${tenureId}-error`}
                  className="emi-error"
                  role="alert"
                >
                  {result.errors.tenure}
                </span>
              )}
            </div>
          </div>

          <div className="emi-results" aria-live="polite">
            <div className="emi-primary-metric">
              <div className="emi-metric-label">Monthly EMI</div>
              <div className="emi-metric-value" data-testid="monthly-emi">
                {result.isValid && result.monthlyEmi !== null
                  ? formatCurrency(result.monthlyEmi, currency, locale)
                  : '—'}
              </div>
            </div>

            {result.isValid &&
            result.totalInterest !== null &&
            result.totalPayment !== null &&
            result.principal !== null ? (
              <>
                <div className="emi-breakdown">
                  <div className="emi-row">
                    <span className="emi-row-label">Principal Amount</span>
                    <span className="emi-row-value" data-testid="principal-amount">
                      {formatCurrency(result.principal, currency, locale)}
                    </span>
                  </div>
                  <div className="emi-row">
                    <span className="emi-row-label">Total Interest</span>
                    <span
                      className="emi-row-value emi-row-value--interest"
                      data-testid="total-interest"
                    >
                      {formatCurrency(result.totalInterest, currency, locale)}
                    </span>
                  </div>
                  <div className="emi-row">
                    <span className="emi-row-label">
                      Total Payable ({result.tenureMonths} mo)
                    </span>
                    <span className="emi-row-value" data-testid="total-payment">
                      {formatCurrency(result.totalPayment, currency, locale)}
                    </span>
                  </div>
                </div>

                <div className="emi-bar-wrap">
                  <div className="emi-bar" aria-hidden="true">
                    <div
                      className="emi-bar-principal"
                      style={{ width: `${principalSharePercent}%` }}
                    />
                    <div
                      className="emi-bar-interest"
                      style={{ width: `${interestSharePercent}%` }}
                    />
                  </div>
                  <div className="emi-bar-legend">
                    <span>
                      <span className="emi-dot emi-dot--principal" />
                      Principal ({principalSharePercent}%)
                    </span>
                    <span>
                      <span className="emi-dot emi-dot--interest" />
                      Interest ({interestSharePercent}%)
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="emi-invalid-notice" role="status">
                Fix the highlighted input values to calculate your monthly EMI
                and total interest.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
