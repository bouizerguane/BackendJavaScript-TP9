import React from 'react';
import useStockageLocal from '../hooks/useStockageLocal';
import useRequeteMedia from '../hooks/useRequeteMedia';
import useStatutConnexion from '../hooks/useStatutConnexion';

/**
 * Composant regroupant les démonstrations de nos hooks personnalisés.
 */
function VisualisationHooks() {
    const [nom, setNom] = useStockageLocal('nom-utilisateur', '');
    const estPetitEcran = useRequeteMedia('(max-width: 600px)');
    const estEnLigne = useStatutConnexion();

    return (
        <div className="composant-demo">
            <h3>Démonstration : Hooks Personnalisés</h3>

            <div style={{ border: '1px dashed #ccc', padding: '10px', marginBottom: '10px' }}>
                <h4>Stockage Local (persistant)</h4>
                <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Entrez votre nom..."
                />
                <p>Valeur en mémoire : {nom || '(vide)'}</p>
            </div>

            <div style={{ border: '1px dashed #ccc', padding: '10px', marginBottom: '10px' }}>
                <h4>Media Query React</h4>
                <p>Taille de l'écran : <strong>{estPetitEcran ? 'Mobile / Petit' : 'Ordinateur / Grand'}</strong></p>
            </div>

            <div style={{ border: '1px dashed #ccc', padding: '10px' }}>
                <h4>Statut Réseau</h4>
                <p>Connexion : <strong>{estEnLigne ? 'Connecté' : 'Déconnecté'}</strong></p>
            </div>
        </div>
    );
}

export default VisualisationHooks;
