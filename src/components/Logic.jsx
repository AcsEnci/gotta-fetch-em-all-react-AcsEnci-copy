import React, { useState, useEffect } from "react";
import BackButton from "./BackButton";
import BeginBattleButton from "./BeginBattleButton";

function Logic({ pokeList, handleBackToLocations, victory, chosenStats }) {
    const [encounter, setEncounter] = useState(null);

    useEffect(() => {
        if (pokeList.length > 0) {
            const foundSomething = Math.random() > 0.3;
            if (foundSomething) {
                let randomAreaIndex = Math.floor(Math.random() * pokeList.length);
                const pokemonsInArea = pokeList[randomAreaIndex]["pokemon_encounters"];
                let randomPokemonIndex = Math.floor(Math.random() * pokemonsInArea.length);
                const shownPokemon = pokemonsInArea[randomPokemonIndex];

                setEncounter(shownPokemon);
            } else {
                setEncounter(null);
            }
        }
    }, [pokeList]);

    return (
        <div>
            {encounter ? (
                <div>
                    <img
                        id="pokemon"
                        src={encounter.sprites["front_default"]}
                        alt={encounter.name}
                    />
                    <BeginBattleButton
                        myStat={chosenStats}
                        nmeStat={encounter.stats}
                        victory={victory}
                        shownPokemon={encounter}
                        handleBackToLocations={handleBackToLocations}
                    />
                </div>
            ) : (
                <div>
                    <h2>No pokemon found</h2>
                    <BackButton handleBackToLocations={handleBackToLocations} />
                </div>
            )}
            {chosenStats.fightGif ? (
                <img
                    id="fightPokemon"
                    src={chosenStats.fightGif}
                    alt={chosenStats.name}
                />
            ) : (
                <p></p>
            )}
        </div>
    );
}

export default Logic;
