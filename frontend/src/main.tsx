import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AppPreloader from './components/AppPreloader';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppPreloader>
    <App />
    </AppPreloader>
  </StrictMode>
);
