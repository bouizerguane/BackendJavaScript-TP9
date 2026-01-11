import { useState, useEffect } from 'react';

/**
 * Hook personnalisé pour détecter si une media query correspond à l'état actuel.
 * @param {string} requete - La requête média (ex: '(max-width: 600px)').
 */
function useRequeteMedia(requete) {
    const [correspondance, setCorrespondance] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(requete);

        // Définition initiale
        setCorrespondance(media.matches);

        // Écouteur de changement
        const ecouterChangement = (e) => setCorrespondance(e.matches);

        media.addEventListener('change', ecouterChangement);

        return () => media.removeEventListener('change', ecouterChangement);
    }, [requete]);

    return correspondance;
}

export default useRequeteMedia;
