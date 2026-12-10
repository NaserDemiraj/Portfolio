import { inject } from '@vercel/analytics';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import './styles/global.css';

import App from './App';

// Anonymous visit counts (Vercel Web Analytics): no cookies, no personal data, one page view per visit with the
// country, device and where the visitor came from. It stays off in development and for people whose browser says
// "Do Not Track". Open the site once with ?notrack on your own devices to leave your own visits out (?track undoes it).
if (import.meta.env.PROD) {
  try {
    const flag = new URLSearchParams(window.location.search);
    if (flag.has('notrack')) localStorage.setItem('va-disable', 'true');
    if (flag.has('track')) localStorage.removeItem('va-disable');
  } catch {
    /* private mode: the flag cannot be saved, nothing else depends on it */
  }
  // The visit is dropped here, in our own code: Vercel's script ignores the saved flag on its own.
  const optedOut = () => {
    try {
      return navigator.doNotTrack === '1' || localStorage.getItem('va-disable') === 'true';
    } catch {
      return navigator.doNotTrack === '1';
    }
  };
  inject({ beforeSend: (event) => (optedOut() ? null : event) });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
