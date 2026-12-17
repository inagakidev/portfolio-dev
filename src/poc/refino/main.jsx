import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import './poc.css';
import { initI18n } from '../../i18n';
import RefinoApp from './RefinoApp.jsx';

// Entrada isolada da POC de refino (poc/refino.html). Usa os mesmos dados,
// assets, i18n e componentes do site; só as peças em src/poc/refino mudam.
// O site em produção (index.html → src/main.jsx) não importa nada daqui.
async function bootstrap() {
  try {
    await initI18n();
  } catch (error) {
    console.error('Failed to initialize i18n', error);
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RefinoApp />
    </StrictMode>,
  );
}

bootstrap();
