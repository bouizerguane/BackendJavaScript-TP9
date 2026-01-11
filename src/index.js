import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

// Initialisation du rendu React dans l'élément 'root'
const racine = ReactDOM.createRoot(document.getElementById('root'));

racine.render(
  <React.StrictMode>
    {/* Enveloppement de l'application dans le routeur pour la navigation */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
