import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './theme.css';
import { countVisit } from './count';
import { ExperimentsPage } from './ExperimentsPage';

countVisit('experiments');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ExperimentsPage />
  </StrictMode>,
);
