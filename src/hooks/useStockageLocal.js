import { useState, useEffect } from 'react';

/**
 * Hook personnalisé pour persister un état dans le localStorage.
 * @param {string} cle - La clé de stockage.
 * @param {any} valeurInitiale - La valeur par défaut si rien n'est stocké.
 */
function useStockageLocal(cle, valeurInitiale) {
    // Récupération initiale de la valeur (exécutée une seule fois)
    const [valeurStockee, setValeurStockee] = useState(() => {
        try {
            const item = window.localStorage.getItem(cle);
            return item ? JSON.parse(item) : valeurInitiale;
        } catch (erreur) {
            console.error(erreur);
            return valeurInitiale;
        }
    });

    // Fonction pour mettre à jour l'état et le localStorage
    const setValeur = (valeur) => {
        try {
            // Supporte le passage d'une fonction comme pour useState
            const valeurAFixe = valeur instanceof Function ? valeur(valeurStockee) : valeur;
            setValeurStockee(valeurAFixe);
            window.localStorage.setItem(cle, JSON.stringify(valeurAFixe));
        } catch (erreur) {
            console.error(erreur);
        }
    };

    return [valeurStockee, setValeur];
}

export default useStockageLocal;
