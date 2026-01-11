import React, { useRef } from 'react';

/**
 * Composant montrant comment accéder directement à un élément du DOM.
 */
function ChampFocus() {
    // Création de la référence vers l'input
    const refSaisie = useRef(null);

    const mettreLeFocus = () => {
        // Accès direct à la méthode .focus() du DOM
        refSaisie.current.focus();
    };

    return (
        <div className="composant-demo">
            <h3>Accès au DOM via useRef</h3>
            <input
                ref={refSaisie}
                type="text"
                placeholder="Cliquez sur le bouton pour me focuser..."
            />
            <button onClick={mettreLeFocus}>Mettre le Focus</button>
        </div>
    );
}

export default ChampFocus;
