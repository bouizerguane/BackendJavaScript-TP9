import React from 'react';
import { useApparence } from '../contexts/ContexteApparence';

/**
 * Bouton simple permettant de changer le thème global de l'application.
 */
function BoutonApparence() {
    const { apparence, basculerApparence } = useApparence();

    return (
        <button onClick={basculerApparence} style={{ margin: '10px' }}>
            Style actuel : {apparence === 'clair' ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
        </button>
    );
}

export default BoutonApparence;
