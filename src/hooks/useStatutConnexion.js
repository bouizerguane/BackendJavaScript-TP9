import { useState, useEffect, useDebugValue } from 'react';

/**
 * Hook personnalisé pour suivre l'état de connexion internet de l'utilisateur.
 */
function useStatutConnexion() {
    const [estEnLigne, setEstEnLigne] = useState(navigator.onLine);

    // useDebugValue permet d'afficher une étiquette dans les React DevTools
    useDebugValue(estEnLigne ? 'Utilisateur Connecté' : 'Hors Ligne');

    useEffect(() => {
        const auRetourEnLigne = () => setEstEnLigne(true);
        const aLaCoupure = () => setEstEnLigne(false);

        window.addEventListener('online', auRetourEnLigne);
        window.addEventListener('offline', aLaCoupure);

        return () => {
            window.removeEventListener('online', auRetourEnLigne);
            window.removeEventListener('offline', aLaCoupure);
        };
    }, []);

    return estEnLigne;
}

export default useStatutConnexion;
