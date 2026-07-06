import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import useAuthStore from './store/authStore.js';

// Validate stored token against /api/auth/users/me on boot
useAuthStore.getState().initialize();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
