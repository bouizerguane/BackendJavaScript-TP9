import React from 'react';
import { Link, useParams } from 'react-router-dom';

/**
 * Page d'information détaillée sur le projet et les technologies utilisées.
 */
function PageAPropos() {
    const { section } = useParams();

    const chargerContenu = () => {
        switch (section) {
            case 'hooks':
                return (
                    <div>
                        <h3>Les Hooks React</h3>
                        <p>Les Hooks sont arrivés avec React 16.8. Ils permettent de gérer l'état et le cycle de vie dans des composants fonctionnels.</p>
                    </div>
                );
            case 'routages':
                return (
                    <div>
                        <h3>Le Routage</h3>
                        <p>Nous utilisons React Router pour gérer la navigation sans recharger la page complète (SPA).</p>
                    </div>
                );
            default:
                return (
                    <div>
                        <h3>À propos du TP9</h3>
                        <p>Ce projet est une synthèse des connaissances sur React Moderne.</p>
                        <div style={{ marginTop: '20px' }}>
                            <Link to="/a-propos/hooks" className="bouton-nav">Détails Hooks</Link>
                            <Link to="/a-propos/routages" className="bouton-nav">Détails Routage</Link>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="page-contenu">
            <h2>Information</h2>
            <Link to="/" className="bouton-nav">Retour à l'Accueil</Link>

            <div style={{
                marginTop: '20px',
                padding: '20px',
                backgroundColor: '#f9f9f9',
                textAlign: 'left',
                borderLeft: '5px solid #3498db'
            }}>
                {chargerContenu()}
            </div>
        </div>
    );
}

export default PageAPropos;
