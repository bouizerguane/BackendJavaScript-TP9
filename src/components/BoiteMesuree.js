import React, { useRef, useState, useLayoutEffect } from 'react';
import { useApparence } from '../contexts/ContexteApparence';

/**
 * Composant mesurant ses propres dimensions avant l'affichage à l'écran.
 */
function BoiteMesuree() {
    const refBoite = useRef(null);
    const [tailles, setTailles] = useState({ largeur: 0, hauteur: 0 });
    const [pourcentLargeur, setPourcentLargeur] = useState(50);
    const { apparence } = useApparence();

    // useLayoutEffect s'exécute de façon synchrone après les mutations DOM
    // Idéal pour les mesures qui doivent être connues avant le rendu visuel
    useLayoutEffect(() => {
        if (refBoite.current) {
            const { width, height } = refBoite.current.getBoundingClientRect();
            setTailles({ largeur: width, hauteur: height });
        }
    }, [pourcentLargeur]); // Se relance si le pourcentage de largeur change

    const styleBoite = {
        width: `${pourcentLargeur}%`,
        padding: '20px',
        margin: '10px auto',
        backgroundColor: apparence === 'sombre' ? '#555' : '#e0f7fa',
        border: '2px solid #00acc1',
        borderRadius: '8px',
        transition: 'width 0.3s ease'
    };

    return (
        <div className="composant-demo">
            <h3>Mesure Synchrone (useLayoutEffect)</h3>

            <div>
                <label>Ajuster la largeur : </label>
                <input
                    type="range"
                    min="10"
                    max="100"
                    value={pourcentLargeur}
                    onChange={(e) => setPourcentLargeur(parseInt(e.target.value))}
                    style={{ width: '200px' }}
                />
                <span>{pourcentLargeur}%</span>
            </div>

            <div ref={refBoite} style={styleBoite}>
                Boîte Flexible
            </div>

            <p>Dimensions mesurées : <strong>{Math.round(tailles.largeur)}px</strong> x <strong>{Math.round(tailles.hauteur)}px</strong></p>
        </div>
    );
}

export default BoiteMesuree;
