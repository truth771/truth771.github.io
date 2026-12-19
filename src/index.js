import React from 'react';
import ReactDOM from 'react-dom';
// Self-hosted fonts (bundled with the site, no Google Fonts request)
import '@fontsource/ibm-plex-serif/400.css';
import '@fontsource/ibm-plex-serif/600.css';
import '@fontsource/ibm-plex-serif/700.css';
import '@fontsource/titillium-web/400.css';
import '@fontsource/titillium-web/600.css';
import './index.css';
import App from './App.tsx';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const renderApp = () => root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Wait for the fonts before drawing the page, so text never shows in a fallback font and then swaps.
// If they fail or take longer than 1.5s, draw anyway (the fallback fonts are used until they arrive).
const fontsReady = document.fonts
  ? Promise.all([
      '400 1em "IBM Plex Serif"',
      '600 1em "IBM Plex Serif"',
      '700 1em "IBM Plex Serif"',
      '400 1em "Titillium Web"',
      '600 1em "Titillium Web"',
    ].map((font) => document.fonts.load(font))).catch(() => {})
  : Promise.resolve();
const timeout = new Promise((resolve) => setTimeout(resolve, 1500));
Promise.race([fontsReady, timeout]).then(renderApp);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
