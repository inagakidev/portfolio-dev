import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './scrapbook.css';
import ScrapbookAbout from './ScrapbookAbout';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ScrapbookAbout />
  </StrictMode>,
);
