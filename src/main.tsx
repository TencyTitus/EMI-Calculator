import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './web-component';

const styleReset = document.createElement('style');
styleReset.textContent = 'body { margin: 0; }';
document.head.appendChild(styleReset);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
