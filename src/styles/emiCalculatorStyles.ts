export const EMI_CALCULATOR_STYLES = `
:host {
  display: block;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #0f172a;
}

.emi-card {
  --emi-bg: #ffffff;
  --emi-surface: #f8fafc;
  --emi-border: #e2e8f0;
  --emi-text: #0f172a;
  --emi-muted: #64748b;
  --emi-primary: #2563eb;
  --emi-primary-soft: #eff6ff;
  --emi-accent: #0f766e;
  --emi-danger: #dc2626;
  --emi-danger-soft: #fef2f2;

  background: var(--emi-bg);
  color: var(--emi-text);
  border: 1px solid var(--emi-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  max-width: 720px;
  width: 100%;
  box-sizing: border-box;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.emi-card[data-theme="dark"] {
  --emi-bg: #0f172a;
  --emi-surface: #1e293b;
  --emi-border: #334155;
  --emi-text: #f8fafc;
  --emi-muted: #94a3b8;
  --emi-primary: #3b82f6;
  --emi-primary-soft: rgba(59, 130, 246, 0.14);
  --emi-accent: #14b8a6;
  --emi-danger: #f87171;
  --emi-danger-soft: rgba(248, 113, 113, 0.12);
}

.emi-card *,
.emi-card *::before,
.emi-card *::after {
  box-sizing: border-box;
}

.emi-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
}

.emi-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.emi-subtitle {
  margin: 4px 0 0;
  font-size: 0.875rem;
  color: var(--emi-muted);
}

.emi-badge {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--emi-primary-soft);
  color: var(--emi-primary);
  white-space: nowrap;
}

.emi-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 24px;
  align-items: stretch;
}

@media (max-width: 640px) {
  .emi-grid {
    grid-template-columns: 1fr;
  }
}

.emi-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.emi-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.emi-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.emi-label {
  font-size: 0.875rem;
  font-weight: 600;
}

.emi-hint {
  font-size: 0.75rem;
  color: var(--emi-muted);
}

.emi-input-group {
  display: flex;
  align-items: stretch;
  border: 1px solid var(--emi-border);
  border-radius: 10px;
  background: var(--emi-surface);
  overflow: hidden;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.emi-input-group:focus-within {
  border-color: var(--emi-primary);
  box-shadow: 0 0 0 3px var(--emi-primary-soft);
}

.emi-input-group.is-invalid {
  border-color: var(--emi-danger);
  background: var(--emi-danger-soft);
}

.emi-input {
  width: 100%;
  border: none;
  background: transparent;
  color: var(--emi-text);
  font-size: 0.95rem;
  font-weight: 600;
  padding: 10px 12px;
  outline: none;
  font-variant-numeric: tabular-nums;
}

.emi-addon {
  display: inline-flex;
  align-items: center;
  padding: 0 12px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--emi-muted);
  border-left: 1px solid var(--emi-border);
  background: transparent;
}

.emi-addon--prefix {
  border-left: none;
  border-right: 1px solid var(--emi-border);
}

.emi-unit-toggle {
  display: inline-flex;
  border-left: 1px solid var(--emi-border);
}

.emi-unit-btn {
  border: none;
  background: transparent;
  color: var(--emi-muted);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0 10px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.emi-unit-btn[aria-pressed="true"] {
  background: var(--emi-primary);
  color: #ffffff;
}

.emi-range {
  width: 100%;
  accent-color: var(--emi-primary);
  cursor: pointer;
  margin-top: 2px;
}

.emi-error {
  font-size: 0.78rem;
  color: var(--emi-danger);
  font-weight: 500;
}

.emi-results {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  background: var(--emi-surface);
  border: 1px solid var(--emi-border);
  border-radius: 12px;
  padding: 20px;
}

.emi-primary-metric {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--emi-border);
}

.emi-metric-label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--emi-muted);
}

.emi-metric-value {
  margin-top: 6px;
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--emi-primary);
  font-variant-numeric: tabular-nums;
}

.emi-breakdown {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.emi-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 0.875rem;
}

.emi-row-label {
  color: var(--emi-muted);
}

.emi-row-value {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.emi-row-value--interest {
  color: var(--emi-accent);
}

.emi-bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.emi-bar {
  display: flex;
  height: 8px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--emi-border);
}

.emi-bar-principal {
  background: var(--emi-primary);
  transition: width 0.2s ease;
}

.emi-bar-interest {
  background: var(--emi-accent);
  transition: width 0.2s ease;
}

.emi-bar-legend {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--emi-muted);
}

.emi-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  margin-right: 5px;
}

.emi-dot--principal {
  background: var(--emi-primary);
}

.emi-dot--interest {
  background: var(--emi-accent);
}

.emi-invalid-notice {
  font-size: 0.82rem;
  color: var(--emi-danger);
  background: var(--emi-danger-soft);
  border-radius: 8px;
  padding: 10px 12px;
}
`;
