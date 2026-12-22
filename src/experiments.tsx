import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './theme.css';
import { ExperimentsPage } from './ExperimentsPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ExperimentsPage />
  </StrictMode>,
);
