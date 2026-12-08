import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { EmiCalculator } from './EmiCalculator';
import '../web-component';

describe('EmiCalculator component', () => {
  it('renders default EMI and total interest outputs', () => {
    render(
      <EmiCalculator
        defaultAmount={10000}
        defaultRate={12}
        defaultTenure={12}
        defaultTenureUnit="months"
      />,
    );

    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹888.49');
    expect(screen.getByTestId('total-interest')).toHaveTextContent('₹661.85');
  });

  it('shows validation error and clears output on invalid input', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByLabelText('Loan Amount');
    await user.clear(amountInput);
    await user.type(amountInput, '0');

    expect(screen.getByRole('alert')).toHaveTextContent(
      /loan amount must be at least 1/i,
    );
    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('—');
  });

  it('updates calculations when toggling tenure between months and years', async () => {
    const user = userEvent.setup();
    render(
      <EmiCalculator
        defaultAmount={12000}
        defaultRate={0}
        defaultTenure={2}
        defaultTenureUnit="months"
      />,
    );

    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹6,000.00');

    await user.click(screen.getByRole('button', { name: 'Years' }));
    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹500.00');
  });

  it('registers and renders the <emi-calculator> custom element in Shadow DOM', async () => {
    expect(customElements.get('emi-calculator')).toBeDefined();

    const events: CustomEvent[] = [];
    const el = document.createElement('emi-calculator');
    el.setAttribute('amount', '10000');
    el.setAttribute('rate', '12');
    el.setAttribute('tenure', '12');
    el.addEventListener('emi-change', (e) => events.push(e as CustomEvent));

    await act(async () => {
      document.body.appendChild(el);
    });

    await vi.waitFor(() => {
      const emiEl = el.shadowRoot?.querySelector('[data-testid="monthly-emi"]');
      expect(emiEl?.textContent).toBe('₹888.49');
    });

    expect(events.length).toBeGreaterThan(0);
    expect(events[events.length - 1].detail.isValid).toBe(true);
    expect(events[events.length - 1].detail.totalInterest).toBeCloseTo(661.85, 2);

    act(() => {
      el.remove();
    });
  });
});
