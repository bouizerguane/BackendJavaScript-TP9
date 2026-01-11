import React, { useState, useMemo, useCallback } from 'react';

/**
 * Fonction simulant un calcul mathématique complexe (factorielle).
 */
function calculerFactorielle(n) {
    if (n <= 1) return 1;
    console.log(`Calcul de la factorielle pour ${n}...`);
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

/**
 * Composant démontrant l'optimisation avec useMemo et useCallback.
 */
function CalculIntensif() {
    const [nombre, setNombre] = useState(5);
    const [increment, setIncrement] = useState(1);

    // useMemo mémorise le résultat du calcul pour ne pas le refaire inutilement
    const factorielle = useMemo(() => {
        return calculerFactorielle(nombre);
    }, [nombre]); // Ne recalcule que si 'nombre' change

    // useCallback mémorise la définition de la fonction
    const incrementerNombre = useCallback(() => {
        setNombre(n => n + increment);
    }, [increment]); // Ne change que si 'increment' change

    const decrementerNombre = useCallback(() => {
        setNombre(n => Math.max(0, n - increment));
    }, [increment]);

    return (
        <div className="composant-demo">
            <h3>Calcul de Factorielle (Optimisé)</h3>

            <div>
                <label>Pas de changement : </label>
                <input
                    type="number"
                    value={increment}
                    onChange={(e) => setIncrement(parseInt(e.target.value) || 1)}
                    style={{ width: '60px' }}
                />
            </div>

            <div style={{ margin: '20px 0' }}>
                <button onClick={decrementerNombre}>-</button>
                <span style={{ margin: '0 20px', fontSize: '20px' }}>{nombre}</span>
                <button onClick={incrementerNombre}>+</button>
            </div>

            <p>Résultat (Factorielle de {nombre}) : <strong>{factorielle}</strong></p>
            <small>(Voir la console pour les logs de calcul)</small>
        </div>
    );
}

export default CalculIntensif;
