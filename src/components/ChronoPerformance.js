import React, { useState, useRef, useEffect } from 'react';

/**
 * Composant de chronomètre utilisant useRef pour les timers et temps de référence.
 */
function ChronoPerformance() {
    const [enCours, setEnCours] = useState(false);
    const [tempsEcoule, setTempsEcoule] = useState(0);

    // useRef stocke des données qui persistent sans provoquer de rendu lors de leur modification
    const refIntervalle = useRef(null);
    const refTempsDepart = useRef(0);
    const refTempsPrecedent = useRef(0);

    const basculerChrono = () => {
        if (enCours) {
            // Arrêt du chronomètre
            clearInterval(refIntervalle.current);
            refTempsPrecedent.current = tempsEcoule;
        } else {
            // Démarrage du chronomètre
            refTempsDepart.current = Date.now() - refTempsPrecedent.current;
            refIntervalle.current = setInterval(() => {
                setTempsEcoule(Date.now() - refTempsDepart.current);
            }, 10);
        }
        setEnCours(!enCours);
    };

    const reinitialiser = () => {
        clearInterval(refIntervalle.current);
        setTempsEcoule(0);
        refTempsPrecedent.current = 0;
        if (enCours) setEnCours(false);
    };

    useEffect(() => {
        // Nettoyage au démontage
        return () => clearInterval(refIntervalle.current);
    }, []);

    const formaterTemps = (ms) => {
        const minutes = Math.floor(ms / 60000);
        const secondes = Math.floor((ms % 60000) / 1000);
        const milli = Math.floor((ms % 1000) / 10);
        return `${minutes.toString().padStart(2, '0')}:${secondes.toString().padStart(2, '0')}:${milli.toString().padStart(2, '0')}`;
    };

    return (
        <div className="composant-demo">
            <h3>Chronomètre de Précision</h3>
            <div style={{ fontSize: '32px', fontFamily: 'monospace', margin: '10px 0' }}>
                {formaterTemps(tempsEcoule)}
            </div>
            <button onClick={basculerChrono}>
                {enCours ? 'Pause' : 'Démarrer'}
            </button>
            <button onClick={reinitialiser}>Réinitialiser</button>
        </div>
    );
}

export default ChronoPerformance;
