import { StrictMode } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { EmiCalculator, EmiCalculatorProps } from './components/EmiCalculator';
import { EMI_CALCULATOR_STYLES } from './styles/emiCalculatorStyles';
import { EmiResult, TenureUnit } from './utils/emi';

const OBSERVED_ATTRIBUTES = [
  'amount',
  'rate',
  'tenure',
  'tenure-unit',
  'currency',
  'locale',
  'theme',
  'title',
] as const;

function parseNumberAttr(value: string | null): number | undefined {
  if (value === null || value.trim() === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export class EmiCalculatorElement extends HTMLElement {
  private root: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  static get observedAttributes(): readonly string[] {
    return OBSERVED_ATTRIBUTES;
  }

  connectedCallback(): void {
    if (!this.shadowRoot) {
      const shadow = this.attachShadow({ mode: 'open' });
      const styleEl = document.createElement('style');
      styleEl.textContent = EMI_CALCULATOR_STYLES;

      this.mountPoint = document.createElement('div');
      shadow.append(styleEl, this.mountPoint);
    }

    if (!this.root && this.mountPoint) {
      this.root = createRoot(this.mountPoint);
    }

    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  disconnectedCallback(): void {
    this.root?.unmount();
    this.root = null;
  }

  private getPropsFromAttributes(): EmiCalculatorProps {
    const unitAttr = this.getAttribute('tenure-unit');
    const tenureUnit: TenureUnit | undefined =
      unitAttr === 'years' || unitAttr === 'months' ? unitAttr : undefined;

    const themeAttr = this.getAttribute('theme');
    const theme =
      themeAttr === 'dark' || themeAttr === 'light' ? themeAttr : undefined;

    return {
      defaultAmount: parseNumberAttr(this.getAttribute('amount')),
      defaultRate: parseNumberAttr(this.getAttribute('rate')),
      defaultTenure: parseNumberAttr(this.getAttribute('tenure')),
      defaultTenureUnit: tenureUnit,
      currency: this.getAttribute('currency') ?? undefined,
      locale: this.getAttribute('locale') ?? undefined,
      theme,
      title: this.getAttribute('title') ?? undefined,
      injectStyles: false,
      onChange: (result: EmiResult) => {
        this.dispatchEvent(
          new CustomEvent<EmiResult>('emi-change', {
            detail: result,
            bubbles: true,
            composed: true,
          }),
        );
      },
    };
  }

  private render(): void {
    if (!this.root) return;
    const props = this.getPropsFromAttributes();
    this.root.render(
      <StrictMode>
        <EmiCalculator {...props} />
      </StrictMode>,
    );
  }
}

export function registerEmiCalculator(tagName = 'emi-calculator'): void {
  if (typeof window === 'undefined' || !('customElements' in window)) {
    return;
  }
  if (!customElements.get(tagName)) {
    customElements.define(tagName, EmiCalculatorElement);
  }
}

registerEmiCalculator();
