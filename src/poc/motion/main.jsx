import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { initI18n } from '../../i18n';
import { markReducedMotion } from './env';
import MotionPoc from './MotionPoc';

// Entrada da POC de motion (poc/motion.html). Usa o CSS global, o i18n e os
// dados do site como estão; nada daqui é importado pelo App.
async function bootstrap() {
  markReducedMotion();
  try {
    await initI18n();
  } catch (error) {
    console.error('Failed to initialize i18n', error);
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <MotionPoc />
    </StrictMode>,
  );
}

bootstrap();
