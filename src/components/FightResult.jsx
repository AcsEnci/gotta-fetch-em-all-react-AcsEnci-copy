import Battle from "./Battle";
import BackButton from "./BackButton";
import { useState } from "react";

function FightResult({ myStat, nmeStat, victory, shownPokemon, handleBackToLocations }) {
    const win = Battle(myStat.stats, nmeStat);
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);

    const handleButtonClick = () => {
        victory(shownPokemon.url);
        setIsButtonDisabled(true);
    };

    return (
        <div className="fight-result">
            {win ? (
                <div>
                    <h3>VICTORY :D</h3>
                    <button
                        onClick={handleButtonClick}
                        disabled={isButtonDisabled}
                        style={{
                            background: "none", 
                            border: "none", 
                            padding: 0, 
                            cursor: "pointer"
                        }}
                    >
                        <img
                            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
                            alt="Poké Ball"
                            style={{
                                width: "50px",
                                height: "50px",
                                pointerEvents: "none"
                            }}
                        />
                    </button>
                    <BackButton handleBackToLocations={handleBackToLocations} />
                </div>
            ) : (
                <div>
                    <h3>LOST :(</h3>
                    <BackButton handleBackToLocations={handleBackToLocations} />
                </div>
            )}
        </div>
    );
}

export default FightResult;
