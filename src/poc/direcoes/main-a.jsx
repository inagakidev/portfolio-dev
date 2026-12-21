import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { initI18n } from '../../i18n';
import { markReducedMotion } from '../motion/env';
import DirecaoA from './DirecaoA';
import { applyPrototypeCopy } from './copy';

async function bootstrap() {
  markReducedMotion();
  try {
    await initI18n();
  } catch (error) {
    console.error('Failed to initialize i18n', error);
  }
  applyPrototypeCopy({ chapterAsIndex: true });
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <DirecaoA />
    </StrictMode>,
  );
}

bootstrap();
