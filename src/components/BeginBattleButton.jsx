import { useState } from "react";
import FightResult from "./FightResult";

function BeginBattleButton ({myStat, nmeStat, victory, shownPokemon, handleBackToLocations}) {
    
    const [fightResult, setFightResult] = useState(false);

    function handleReadyButtonClick (event) {
        event.preventDefault();
        setFightResult(true);
    }

    return (
        <div>
            {fightResult? (
                <FightResult myStat={myStat} nmeStat={nmeStat} victory={victory} shownPokemon={shownPokemon} handleBackToLocations={handleBackToLocations}/>
            ):(
                <button id = 'fightButton' type="button" onClick={handleReadyButtonClick}>Ready to fight!</button>
            )}
        </div>
    )
}

export default BeginBattleButton;