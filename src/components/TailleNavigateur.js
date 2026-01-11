import React, { useState, useEffect } from 'react';

/**
 * Composant qui affiche les dimensions de la fenêtre du navigateur.
 * Démontre l'utilisation de useEffect avec des écouteurs d'événements DOM.
 */
function TailleNavigateur() {
    const [dimensions, setDimensions] = useState({
        largeur: window.innerWidth,
        hauteur: window.innerHeight
    });

    useEffect(() => {
        // Fonction appelée lors du redimensionnement
        const gererRedimensionnement = () => {
            setDimensions({
                largeur: window.innerWidth,
                hauteur: window.innerHeight
            });
        };

        // Ajout de l'écouteur d'événement sur l'objet global window
        window.addEventListener('resize', gererRedimensionnement);

        // Nettoyage de l'écouteur lors du démontage du composant
        return () => {
            window.removeEventListener('resize', gererRedimensionnement);
        };
    }, []);

    return (
        <div className="composant-demo">
            <h3>Dimensions de l'Écran</h3>
            <p>Largeur : {dimensions.largeur}px</p>
            <p>Hauteur : {dimensions.hauteur}px</p>
        </div>
    );
}

export default TailleNavigateur;
