import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import '../theme.css';
import App from '../App';
import { ContentContext } from '../useContent';
import { latest } from './latest';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContentContext.Provider value={latest}>
      <App />
    </ContentContext.Provider>
  </StrictMode>,
);
