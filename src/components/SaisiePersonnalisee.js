import React, { forwardRef, useRef, useImperativeHandle } from 'react';

/**
 * Un composant de saisie qui expose des méthodes spécifiques à son parent.
 */
const SaisiePersonnalisee = forwardRef((props, ref) => {
    const refInterne = useRef(null);

    // Définit quelles propriétés ou méthodes seront accessibles via la ref parente
    useImperativeHandle(ref, () => ({
        focus: () => {
            refInterne.current.focus();
        },
        effacer: () => {
            refInterne.current.value = '';
        },
        definirValeur: (valeur) => {
            refInterne.current.value = valeur;
        }
    }));

    return (
        <input
            ref={refInterne}
            type="text"
            placeholder={props.placeholder}
            className="saisie-stylee"
        />
    );
});

export default SaisiePersonnalisee;
