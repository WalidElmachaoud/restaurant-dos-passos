import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 global quota & auth failure guard for Google Maps Platform
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((arg) => String(arg)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

// Content copy protection (keeps form fields and explicit .allow-select elements usable)
const isEditableTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('input, textarea, select, [contenteditable="true"], .allow-select')
  );
};

document.addEventListener('copy', (event) => {
  if (!isEditableTarget(event.target)) {
    event.preventDefault();
  }
});

document.addEventListener('cut', (event) => {
  if (!isEditableTarget(event.target)) {
    event.preventDefault();
  }
});

document.addEventListener('contextmenu', (event) => {
  if (!isEditableTarget(event.target)) {
    event.preventDefault();
  }
});

document.addEventListener('dragstart', (event) => {
  if (event.target instanceof HTMLImageElement) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(<App />);
