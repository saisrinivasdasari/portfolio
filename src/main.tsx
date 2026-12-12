import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { HeroV2Preview } from './components/preview/HeroV2Preview.tsx';
import './index.css';

if (typeof window !== 'undefined' && window.location.pathname === '/hero-v2') {
  window.history.replaceState(null, '', '/');
}

const isLegacyV1 =
  typeof window !== 'undefined' &&
  (window.location.pathname === '/v1' ||
    new URLSearchParams(window.location.search).get('version') === 'v1');

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isLegacyV1 ? <App /> : <HeroV2Preview />}</StrictMode>
);
