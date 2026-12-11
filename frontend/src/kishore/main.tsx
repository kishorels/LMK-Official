import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import portfolioDocument from '../../kishore/index.html?raw';
import JellyText from './components/JellyText';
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
      void document.fonts.ready.then(() => {
        if (active) document.documentElement.removeAttribute('data-loading-portfolio');
      });
    };
    if (!video || video.error || video.readyState >= 3) reveal();
    video?.addEventListener('canplay', reveal, { once: true });
    video?.addEventListener('error', reveal, { once: true });
    return () => {
      active = false;
      video?.removeEventListener('canplay', reveal);
      video?.removeEventListener('error', reveal);
    };
  }, []);
  return null;
}

createRoot(document.getElementById('root')!).render(
  <>
    <a className="skip" href="#main"><JellyText>Skip to content</JellyText></a>
    <Portfolio />
    <PortfolioReady />
  </>,
);
