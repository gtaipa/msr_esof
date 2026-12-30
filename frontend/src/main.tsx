import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { OBRAS } from './data/acervo';
import { TesouroProvider } from './services/TesouroContext';
import { createIndexedDbTreasureService } from './services/indexedDbTreasureService';
import './styles.css';

// O progresso da caça ao tesouro é guardado no telemóvel (ADR-02).
const servicoTesouro = createIndexedDbTreasureService(new Set(OBRAS.map((o) => o.id)));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TesouroProvider servico={servicoTesouro}>
        <App />
      </TesouroProvider>
    </BrowserRouter>
  </StrictMode>,
);
