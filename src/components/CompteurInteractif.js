import React, { useState } from 'react';

/**
 * Composant de compteur utilisant l'état local avec le hook useState.
 */
function CompteurInteractif() {
    // Déclaration de l'état "compte" initialisé à 0
    const [compte, setCompte] = useState(0);

    // Fonctions de mise à jour utilisant la forme fonctionnelle pour plus de sécurité
    const incrementer = () => setCompte(prevCompte => prevCompte + 1);
    const decrementer = () => setCompte(prevCompte => prevCompte - 1);
    const reinitialiser = () => setCompte(0);

    return (
        <div className="composant-demo">
            <h3>Compteur Local : {compte}</h3>
            <div className="boutons-groupe">
                <button onClick={incrementer}>Incrémenter (+)</button>
                <button onClick={decrementer}>Décrémenter (-)</button>
                <button onClick={reinitialiser}>Remettre à zéro</button>
            </div>
        </div>
    );
}

export default CompteurInteractif;
