import { createRoot } from 'react-dom/client';
import JellyText from './components/JellyText';
import Portfolio from './Portfolio';
import './portfolio.css';

createRoot(document.getElementById('root')!).render(
  <>
    <a className="skip" href="#main"><JellyText>Skip to content</JellyText></a>
    <Portfolio />
  </>,
);
