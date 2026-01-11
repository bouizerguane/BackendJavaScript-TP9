import React, { useState, useTransition, useMemo } from 'react';
import { useApparence } from '../contexts/ContexteApparence';

/**
 * Génère une liste de données fictives.
 */
const genererDonnees = (nombre) => {
    return Array.from({ length: nombre }, (_, i) => ({
        id: i,
        nom: `Élément ${i + 1}`,
        description: `Ceci est la description détaillée de l'élément numéro ${i + 1}.`
    }));
};

/**
 * Composant utilisant useTransition pour ne pas bloquer l'input pendant le filtrage.
 */
function RechercheOptimisee() {
    const [recherche, setRecherche] = useState('');
    const [enAttente, demarrerTransition] = useTransition();
    const { apparence } = useApparence();

    // Simulation d'une grosse base de données (10 000 entrées)
    const catalogue = useMemo(() => genererDonnees(10000), []);

    const [resultatsFiltres, setResultatsFiltres] = useState([]);

    const gererSaisie = (e) => {
        const valeur = e.target.value;
        setRecherche(valeur); // Mise à jour immédiate pour la réactivité de l'input

        // Transition pour le calcul lourd du filtrage
        demarrerTransition(() => {
            if (!valeur) {
                setResultatsFiltres([]);
                return;
            }
            const filtres = catalogue.filter(item =>
                item.nom.toLowerCase().includes(valeur.toLowerCase()) ||
                item.description.toLowerCase().includes(valeur.toLowerCase())
            );
            setResultatsFiltres(filtres);
        });
    };

    return (
        <div className="composant-demo">
            <h3>Recherche Fluide (useTransition)</h3>
            <input
                type="text"
                value={recherche}
                onChange={gererSaisie}
                placeholder="Rechercher parmi 10 000 éléments..."
            />

            {enAttente ? (
                <p><em>Mise à jour des résultats...</em></p>
            ) : (
                <ul style={{
                    maxHeight: '200px',
                    overflowY: 'auto',
                    textAlign: 'left',
                    listStyle: 'none',
                    padding: 0
                }}>
                    {resultatsFiltres.slice(0, 50).map(item => (
                        <li key={item.id} style={{
                            padding: '10px',
                            borderBottom: '1px solid #eee',
                            backgroundColor: apparence === 'sombre' ? '#444' : '#fff'
                        }}>
                            <strong>{item.nom}</strong>
                            <p style={{ margin: 0, fontSize: '0.9em' }}>{item.description}</p>
                        </li>
                    ))}
                    {resultatsFiltres.length > 50 && (
                        <li style={{ padding: '10px', fontStyle: 'italic' }}>
                            ... et {resultatsFiltres.length - 50} autres résultats.
                        </li>
                    )}
                </ul>
            )}
        </div>
    );
}

export default RechercheOptimisee;
