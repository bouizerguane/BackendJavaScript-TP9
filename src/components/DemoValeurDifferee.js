import React, { useState, useDeferredValue, useMemo } from 'react';
import { useApparence } from '../contexts/ContexteApparence';

/**
 * Composant montrant comment différer le rendu d'une partie de l'interface.
 */
function DemoValeurDifferee() {
    const [texte, setTexte] = useState('');
    // useDeferredValue crée une version "retardée" de la valeur pour ne pas bloquer l'UI
    const texteDiffere = useDeferredValue(texte);
    const { apparence } = useApparence();

    // Simulation d'un rendu très lourd basé sur la valeur différée
    const interfaceLourde = useMemo(() => {
        // Boucle d'attente artificielle pour simuler de la lenteur (100ms)
        const debut = performance.now();
        while (performance.now() - debut < 100) { }

        return (
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: apparence === 'sombre' ? '#222' : '#eee',
                borderRadius: '4px'
            }}>
                <h4>Rendu "Lourd" (Différé)</h4>
                <p>Texte traité : {texteDiffere || '(en attente...)'}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {texteDiffere.split('').map((caractere, index) => (
                        <span key={index} style={{
                            padding: '5px',
                            background: '#3498db',
                            color: 'white',
                            borderRadius: '3px'
                        }}>
                            {caractere}
                        </span>
                    ))}
                </div>
            </div>
        );
    }, [texteDiffere, apparence]);

    // Indique si la version affichée est en retard par rapport à la saisie réelle
    const estEnRetard = texte !== texteDiffere;

    return (
        <div className="composant-demo">
            <h3>Interface Différée (useDeferredValue)</h3>
            <input
                type="text"
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                placeholder="Tapez rapidement ici..."
            />
            <p>Saisie en direct : {texte}</p>
            {estEnRetard && <p><small style={{ color: 'orange' }}>⏳ Calcul de l'interface lourde en cours...</small></p>}

            {interfaceLourde}
        </div>
    );
}

export default DemoValeurDifferee;
