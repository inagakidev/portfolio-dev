import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { markReducedMotion } from '../motion/env';
import MotionLab from './MotionLab';

markReducedMotion();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionLab />
  </StrictMode>,
);
