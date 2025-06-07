import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import Background from './ui/Background';
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div>Chargement...</div>}>
        <Background />
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
