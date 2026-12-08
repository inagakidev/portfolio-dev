import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import './scrapbook.css';
import ScrapbookNav from '../components/Scrapbook/ScrapbookNav';
import AboutScrapbook from '../components/Scrapbook/AboutScrapbook';

// Página do protótipo "About Me · Japanese Digital Scrapbook" (about.html).
// Fica separada do site principal até a seção ser aprovada.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <a className="skip-link" href="#sobre">
      Pular para o conteúdo
    </a>
    <div className="scrapbook scrapbook-page">
      <ScrapbookNav />
      <main>
        <AboutScrapbook />
      </main>
    </div>
  </StrictMode>,
);
