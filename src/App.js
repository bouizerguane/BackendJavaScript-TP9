import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Import des contextes
import { FournisseurApparence, useApparence } from './contexts/ContexteApparence';

// Import des composants globaux
import BoutonApparence from './components/BoutonApparence';
import IndicateurReseau from './components/IndicateurReseau';

// Import des pages
import PageAccueil from './pages/PageAccueil';
import PageDemonstration from './pages/PageDemonstration';
import PageAPropos from './pages/PageAPropos';

/**
 * Conteneur principal qui réagit au contexte d'apparence.
 */
function ContenuApplication() {
  const { apparence } = useApparence();

  // Définition des styles dynamiques simples
  const styleGlobal = {
    backgroundColor: apparence === 'sombre' ? '#333' : '#f4f4f4',
    color: apparence === 'sombre' ? '#f4f4f4' : '#333',
    minHeight: '100vh',
    transition: 'background-color 0.3s ease'
  };

  const styleEntete = {
    backgroundColor: apparence === 'sombre' ? '#1a1a1a' : '#2c3e50',
    color: 'white',
    padding: '20px',
    borderRadius: '0 0 8px 8px'
  };

  return (
    <div style={styleGlobal}>
      <header style={styleEntete}>
        <h1>Gestionnaire de Tâches TP9</h1>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
          <BoutonApparence />
          <div style={{ transform: 'scale(0.8)' }}>
            <IndicateurReseau />
          </div>
        </div>
      </header>

      <main className="Application" style={{
        backgroundColor: apparence === 'sombre' ? '#2c2c2c' : '#ffffff',
        boxShadow: apparence === 'sombre' ? 'none' : '0 0 10px rgba(0,0,0,0.1)'
      }}>
        <Routes>
          <Route path="/" element={<PageAccueil />} />
          <Route path="/demonstrations" element={<PageDemonstration />} />
          <Route path="/a-propos" element={<PageAPropos />} />
          <Route path="/a-propos/:section" element={<PageAPropos />} />
        </Routes>
      </main>

      <footer style={{ padding: '20px', fontSize: '0.8em', opacity: 0.7 }}>
        © 2026 - TP9 Développement React Avancé
      </footer>
    </div>
  );
}

/**
 * Composant racine exporté.
 */
function App() {
  return (
    <FournisseurApparence>
      <ContenuApplication />
    </FournisseurApparence>
  );
}

export default App;
