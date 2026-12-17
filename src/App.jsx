import { useTranslation } from 'react-i18next';
import IntroScreen from './components/IntroScreen/IntroScreen';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Stack from './components/Stack/Stack';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';

export default function App() {
  const { t } = useTranslation();

  return (
    <>
      <IntroScreen />
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
