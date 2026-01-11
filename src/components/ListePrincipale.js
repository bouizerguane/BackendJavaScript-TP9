import React, { useReducer, useState } from 'react';
import {
    gestionnaireTaches,
    AJOUTER_TACHE,
    BASCULER_TACHE,
    SUPPRIMER_TACHE,
    MODIFIER_TACHE
} from '../reducers/gestionnaireTaches';
import { useApparence } from '../contexts/ContexteApparence';

/**
 * Composant de gestion de liste de tâches utilisant useReducer.
 */
function ListePrincipale() {
    const [texteSaisi, setTexteSaisi] = useState('');
    const [idEdition, setIdEdition] = useState(null);
    const [texteEdition, setTexteEdition] = useState('');

    // Utilisation de useReducer pour gérer l'état complexe des tâches
    const [taches, dispatch] = useReducer(gestionnaireTaches, []);

    const { apparence } = useApparence();

    // Style de l'item basé sur le thème
    const styleItem = {
        backgroundColor: apparence === 'sombre' ? '#444' : '#fff',
        color: apparence === 'sombre' ? '#fff' : '#333',
        border: `1px solid ${apparence === 'sombre' ? '#666' : '#ddd'}`,
        padding: '10px',
        margin: '10px 0',
        display: 'flex',
        justifyContent: 'space-between',
        borderRadius: '4px'
    };

    const soumettreAjout = (e) => {
        e.preventDefault();
        if (texteSaisi.trim()) {
            dispatch({ type: AJOUTER_TACHE, payload: texteSaisi });
            setTexteSaisi('');
        }
    };

    const soumettreModification = (e) => {
        e.preventDefault();
        if (texteEdition.trim()) {
            dispatch({
                type: MODIFIER_TACHE,
                payload: { id: idEdition, texte: texteEdition }
            });
            setIdEdition(null);
        }
    };

    return (
        <div className="composant-demo">
            <h2>Liste des Tâches</h2>

            {/* Formulaire d'ajout de tâche */}
            <form onSubmit={soumettreAjout}>
                <input
                    type="text"
                    value={texteSaisi}
                    onChange={(e) => setTexteSaisi(e.target.value)}
                    placeholder="Nouvelle tâche..."
                />
                <button type="submit">Ajouter</button>
            </form>

            {/* Affichage de la liste */}
            <div style={{ marginTop: '20px' }}>
                {taches.length === 0 ? (
                    <p>Aucune tâche pour le moment.</p>
                ) : (
                    taches.map(tache => (
                        <div key={tache.id} style={styleItem}>
                            {idEdition === tache.id ? (
                                <form onSubmit={soumettreModification} style={{ display: 'flex', width: '100%' }}>
                                    <input
                                        type="text"
                                        value={texteEdition}
                                        onChange={(e) => setTexteEdition(e.target.value)}
                                        style={{ flex: 1 }}
                                    />
                                    <button type="submit">OK</button>
                                    <button onClick={() => setIdEdition(null)}>Annuler</button>
                                </form>
                            ) : (
                                <>
                                    <span
                                        style={{
                                            textDecoration: tache.completee ? 'line-through' : 'none',
                                            cursor: 'pointer',
                                            flex: 1,
                                            textAlign: 'left'
                                        }}
                                        onClick={() => dispatch({ type: BASCULER_TACHE, payload: tache.id })}
                                    >
                                        {tache.texte}
                                    </span>
                                    <div>
                                        <button onClick={() => {
                                            setIdEdition(tache.id);
                                            setTexteEdition(tache.texte);
                                        }}>✏️</button>
                                        <button onClick={() => dispatch({ type: SUPPRIMER_TACHE, payload: tache.id })}>🗑️</button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default ListePrincipale;
