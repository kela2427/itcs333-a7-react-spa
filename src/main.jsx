import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { installDevApi } from './mocks/devApi.js';

// `npm run dev` has no backend, so serve a small in-memory fake API.
if (import.meta.env.DEV) installDevApi();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);