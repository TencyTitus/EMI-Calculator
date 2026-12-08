import { EmiCalculator } from './components/EmiCalculator';

export function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        margin: 0,
        padding: '40px 20px',
        background: '#f1f5f9',
        color: '#0f172a',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '720px' }}>
        <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700 }}>
          Small Loan EMI Calculator
        </h1>
      </div>

      <EmiCalculator
        defaultAmount={10000}
        defaultRate={8.5}
        defaultTenure={24}
        defaultTenureUnit="months"
        currency="INR"
        locale="en-IN"
      />
    </main>
  );
}
