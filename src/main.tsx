import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import ThankYou from './pages/ThankYou.tsx';
import './index.css';

const isThankYou =
  window.location.pathname.replace(/\/+$/, '') === '/thank-you';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isThankYou ? <ThankYou /> : <App />}
  </StrictMode>,
);