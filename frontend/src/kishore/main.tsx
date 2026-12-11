import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import portfolioDocument from '../../kishore/index.html?raw';
import JellyText, { JellyTextProvider } from './components/JellyText';
import Portfolio from './Portfolio';
import './portfolio.css';

// Some static hosts return the company entry for an unrecognized clean URL.
if (document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.pathname !== '/kishore') {
  const portfolioHead = new DOMParser().parseFromString(portfolioDocument, 'text/html').head;
  const portfolioTags = 'title, meta[name="description"], meta[name="theme-color"], meta[property^="og:"], link[rel="canonical"], link[rel="icon"]';
  const companyTags = 'meta[name="title"], meta[name="keywords"], meta[name^="twitter:"], script[type="application/ld+json"]';
  document.head.querySelectorAll(portfolioTags + ', ' + companyTags).forEach(tag => tag.remove());
  document.head.append(...portfolioHead.querySelectorAll(portfolioTags));
}

function PortfolioReady() {
  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>('.hero-screen video');
    let active = true;
    const reveal = () => {
      if (active) document.documentElement.removeAttribute('data-loading-portfolio');
    };
    const poster = new Image();
    if (video?.poster) {
      poster.src = video.poster;
      void poster.decode().then(reveal, reveal);
      video.addEventListener('loadeddata', reveal, { once: true });
    } else {
      reveal();
    }
    return () => {
      active = false;
      video?.removeEventListener('loadeddata', reveal);
    };
  }, []);
  return null;
}

createRoot(document.getElementById('root')!).render(
  <JellyTextProvider>
    <a className="skip" href="#main"><JellyText>Skip to content</JellyText></a>
    <Portfolio />
    <PortfolioReady />
  </JellyTextProvider>,
);
