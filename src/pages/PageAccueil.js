import React from 'react';
import { Link } from 'react-router-dom';
import MessageAccueil from '../components/MessageAccueil';
import ListePrincipale from '../components/ListePrincipale';

/**
 * Page d'accueil présentant les fonctionnalités de base.
 */
function PageAccueil() {
    return (
        <div className="page-contenu">
            <MessageAccueil nom="Utilisateur" />

            <div className="section-info">
                <h3>Bienvenue dans le TP9</h3>
                <p>Cette application démontre l'utilisation avancée des Hooks React dans une architecture propre.</p>
                <div style={{ margin: '20px 0' }}>
                    <Link to="/demonstrations" className="bouton-nav">Explorer les Hooks</Link>
                    <Link to="/a-propos" className="bouton-nav">En savoir plus</Link>
                </div>
            </div>

            <ListePrincipale />
        </div>
    );
}

export default PageAccueil;
