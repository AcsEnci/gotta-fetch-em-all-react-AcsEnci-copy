import React, { useState, useEffect } from 'react';

const Setter = ({ myPokemons, handleDecision }) => {
  const [pokeList, setPokeList] = useState([]);
  
  useEffect(() => { 
    const fetchPokemon = async (pokemon) => {
      const pokeResult = await fetch(pokemon);
      const pokeData = await pokeResult.json();
      return { 
        name: pokeData.name, 
        stats: pokeData.stats, 
        gif: pokeData.sprites.other.showdown["front_default"],
        fightGif: pokeData.sprites.other.showdown["back_default"]
      };
    }

    const fetchAllPokemons = async () => {
      const pokemonList = await Promise.all(
        myPokemons.map(pokemon => fetchPokemon(pokemon))
      );
      setPokeList(pokemonList);
    }

    if (myPokemons.length > 0) {
      fetchAllPokemons();
    }
  }, [myPokemons]);

  return (
    <div id="myPokemons">
      <h2>My Pokemons</h2>
      <div className="pokemon-container">
        {pokeList.map((pokemon, index) => (
          <button id="pokeButton" key={index} onClick = {()=>{handleDecision(pokemon)}}>
            <img src={pokemon.gif} alt={pokemon.name} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Setter;


