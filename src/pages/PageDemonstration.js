import React from 'react';
import { Link } from 'react-router-dom';
import CompteurInteractif from '../components/CompteurInteractif';
import HorlogeDigitale from '../components/HorlogeDigitale';
import CalculIntensif from '../components/CalculIntensif';
import ChronoPerformance from '../components/ChronoPerformance';
import BoiteMesuree from '../components/BoiteMesuree';
import DemoImperative from '../components/DemoImperative';
import RechercheOptimisee from '../components/RechercheOptimisee';
import DemoValeurDifferee from '../components/DemoValeurDifferee';
import VisualisationHooks from '../components/VisualisationHooks';
import IndicateurReseau from '../components/IndicateurReseau';
import ChampFocus from '../components/ChampFocus';

/**
 * Page listant toutes les démonstrations techniques des Hooks React.
 */
function PageDemonstration() {
    return (
        <div className="page-contenu">
            <h2>Démonstrations des Hooks</h2>
            <Link to="/" className="bouton-nav">Retour à l'Accueil</Link>

            <div className="grille-hooks">
                <CompteurInteractif />
                <HorlogeDigitale />
                <IndicateurReseau />
                <ChampFocus />
                <CalculIntensif />
                <ChronoPerformance />
                <BoiteMesuree />
                <DemoImperative />
                <RechercheOptimisee />
                <DemoValeurDifferee />
                <VisualisationHooks />
            </div>
        </div>
    );
}

export default PageDemonstration;
