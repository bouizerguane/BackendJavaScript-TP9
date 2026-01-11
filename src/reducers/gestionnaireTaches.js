// Actions possibles pour le gestionnaire de tâches
export const AJOUTER_TACHE = 'AJOUTER_TACHE';
export const BASCULER_TACHE = 'BASCULER_TACHE';
export const SUPPRIMER_TACHE = 'SUPPRIMER_TACHE';
export const MODIFIER_TACHE = 'MODIFIER_TACHE';

/**
 * Fonction réductrice pour gérer l'état de la liste des tâches.
 * @param {Array} etat - L'état actuel (liste de tâches).
 * @param {Object} action - L'action à effectuer (type et payload).
 */
export function gestionnaireTaches(etat, action) {
    switch (action.type) {
        case AJOUTER_TACHE:
            return [
                ...etat,
                {
                    id: Date.now(),
                    texte: action.payload,
                    completee: false
                }
            ];

        case BASCULER_TACHE:
            return etat.map(tache =>
                tache.id === action.payload
                    ? { ...tache, completee: !tache.completee }
                    : tache
            );

        case SUPPRIMER_TACHE:
            return etat.filter(tache => tache.id !== action.payload);

        case MODIFIER_TACHE:
            return etat.map(tache =>
                tache.id === action.payload.id
                    ? { ...tache, texte: action.payload.texte }
                    : tache
            );

        default:
            return etat;
    }
}
