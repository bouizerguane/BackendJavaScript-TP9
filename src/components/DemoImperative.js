import React, { useRef } from 'react';
import SaisiePersonnalisee from './SaisiePersonnalisee';

/**
 * Composant de démonstration utilisant l'API impérative d'un enfant.
 */
function DemoImperative() {
    const refSaisie = useRef(null);

    return (
        <div className="composant-demo">
            <h3>Démonstration : useImperativeHandle</h3>
            <SaisiePersonnalisee
                ref={refSaisie}
                placeholder="Input avec API personnalisée..."
            />
            <div style={{ marginTop: '10px' }}>
                <button onClick={() => refSaisie.current.focus()}>Focus</button>
                <button onClick={() => refSaisie.current.effacer()}>Effacer</button>
                <button onClick={() => refSaisie.current.definirValeur('Texte auto !')}>Remplir</button>
            </div>
        </div>
    );
}

export default DemoImperative;
