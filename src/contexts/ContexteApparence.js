import React, { createContext, useState, useContext } from 'react';

// Création du contexte avec des valeurs par défaut
const ContexteApparence = createContext({
    apparence: 'clair',
    setApparence: () => { }
});

/**
 * Hook personnalisé pour consommer facilement le contexte d'apparence.
 */
export function useApparence() {
    return useContext(ContexteApparence);
}

/**
 * Fournisseur de contexte qui englobe l'application pour partager l'état du thème.
 */
export function FournisseurApparence({ children }) {
    const [apparence, setApparence] = useState('clair');

    // Fonction pour basculer entre le mode clair et sombre
    const basculerApparence = () => {
        setApparence(prev => (prev === 'clair' ? 'sombre' : 'clair'));
    };

    const valeur = {
        apparence,
        basculerApparence
    };

    return (
        <ContexteApparence.Provider value={valeur}>
            {children}
        </ContexteApparence.Provider>
    );
}
