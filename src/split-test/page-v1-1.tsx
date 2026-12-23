import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import '../theme.css';
import App from '../App';
import { ContentContext } from '../useContent';
import { v1_1 } from './v1-1';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContentContext.Provider value={v1_1}>
      <App />
    </ContentContext.Provider>
  </StrictMode>,
);
