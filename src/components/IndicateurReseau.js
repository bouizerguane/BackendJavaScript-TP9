import React from 'react';
import useStatutConnexion from '../hooks/useStatutConnexion';

/**
 * Composant affichant l'état de la connexion internet.
 */
function IndicateurReseau() {
    const estEnLigne = useStatutConnexion();

    return (
        <div className="composant-demo">
            <h3>Statut de Connexion</h3>
            <p style={{
                color: estEnLigne ? '#27ae60' : '#c0392b',
                fontWeight: 'bold',
                fontSize: '18px'
            }}>
                {estEnLigne ? '✅ Vous êtes actuellement EN LIGNE' : '❌ Vous êtes actuellement HORS LIGNE'}
            </p>
            <small>(Déconnectez votre wifi pour tester !)</small>
        </div>
    );
}

export default IndicateurReseau;
