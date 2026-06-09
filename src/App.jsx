import './App.css';
import React, { useState, useEffect } from 'react';
import Locations from './components/Locations';
import Pictures from './components/Pictures';
import Setter from './components/Setter';

function App() {
  const [data, setData] = useState([]);
  const pictures = Pictures();
  const [myPokemons, setMyPokemons] = useState([
    "https://pokeapi.co/api/v2/pokemon/bulbasaur",
    "https://pokeapi.co/api/v2/pokemon/charizard",
    "https://pokeapi.co/api/v2/pokemon/poliwhirl"
  ]);
  const [chosenStats, setChosenStats] = useState([]);

  function choosePokemon (stats) {
    setChosenStats(stats);
    //console.log(chosenStats);
    
  }

  function getNewPokemon(pokemonUrl) {
    setMyPokemons((prevPokemons) => [...prevPokemons, pokemonUrl]);
    console.log(myPokemons);
  }

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://pokeapi.co/api/v2/location');
      const jsonData = await response.json();
      setData(jsonData.results);
    };
    
    fetchData();
  }, []);

  return (
    <div>
      <Setter myPokemons={myPokemons} handleDecision={choosePokemon}/>
      <Locations data={data} Pictures={pictures} victory={getNewPokemon} chosenStats={chosenStats}/>
    </div>
  );
}

export default App;