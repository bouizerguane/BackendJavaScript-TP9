import React, { useState, useEffect } from 'react';

/**
 * Composant affichant l'heure en temps réel.
 * Démontre l'utilisation de useEffect pour gérer des abonnements (timers).
 */
function HorlogeDigitale() {
    const [heure, setHeure] = useState(new Date());

    useEffect(() => {
        // Effet : mise à jour de l'heure toutes les secondes
        const identifiantIntervalle = setInterval(() => {
            setHeure(new Date());
        }, 1000);

        // Fonction de nettoyage pour éviter les fuites de mémoire
        return () => {
            clearInterval(identifiantIntervalle);
        };
    }, []); // [] signifie que l'effet ne s'exécute qu'une fois au montage

    return (
        <div className="composant-demo">
            <h3>Horloge Digitale</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
                {heure.toLocaleTimeString()}
            </p>
        </div>
    );
}

export default HorlogeDigitale;
