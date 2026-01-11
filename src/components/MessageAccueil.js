import React from 'react';

/**
 * Composant simple qui affiche un message de bienvenue.
 * @param {string} nom - Le nom de la personne à saluer.
 */
function MessageAccueil({ nom }) {
    return (
        <div className="composant-demo">
            <h2>Bonjour, {nom} !</h2>
            <p>Bienvenue sur votre tableau de bord.</p>
        </div>
    );
}

export default MessageAccueil;
