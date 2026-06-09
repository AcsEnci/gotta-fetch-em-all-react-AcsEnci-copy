import React, { useState } from "react";
import Logic from "./Logic";

const Locations = ({ data, Pictures, victory, chosenStats }) => {
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [pokemonFound, setPokemonFound] = useState([]);
    const [selectedPicture, setSelectedPicture] = useState(null);

    const handleLocationClick = async (locationName, locationUrl, locationIndex) => {
        try {
            const response = await fetch(locationUrl);
            const locationData = await response.json();

            const areaUrls = locationData.areas ? locationData.areas.map(area => area.url) : [];

            const areaDetails = await Promise.all(areaUrls.map(async (areaUrl) => {
                const areaResponse = await fetch(areaUrl);
                const areaData = await areaResponse.json();

                const pokemonEncounterDetails = await Promise.all(
                    areaData.pokemon_encounters?.map(async (encounter) => {
                        const pokemonUrl = encounter.pokemon.url;
                        const pokemonResponse = await fetch(pokemonUrl);
                        const pokemonData = await pokemonResponse.json();

                        const pokeItems = pokemonData.sprites.other.showdown;

                        const fetchPromises = Object.values(pokeItems)
                            .filter(item => typeof item === 'string')
                            .map(url => fetch(url));

                        await Promise.all(fetchPromises);

                        return {
                            name: pokemonData.name,
                            url: pokemonUrl,
                            sprites: pokeItems,
                            stats: pokemonData.stats
                        };
                    }) || []
                );

                return { ...areaData, pokemon_encounters: pokemonEncounterDetails };
            }));

            setSelectedLocation(locationName);
            setPokemonFound(areaDetails);
            setSelectedPicture(Pictures[locationIndex + 20]);

        } catch (error) {
            console.error("Error fetching location data:", error);
        }
    };

    const handleBackToLocations = () => {
        setSelectedLocation(null);
        setPokemonFound([]);
        setSelectedPicture(null);
    };

    return (
        <div id="locations">
            {selectedLocation === null ? (
                <div className="location-container">
                    {data && data.length ? (
                        data.map((location, index) => (
                            <div key={location.name || index}>
                                <button className = 'location-button' onClick={() => handleLocationClick(location.name, location.url, index)}>
                                    <img
                                        src={Pictures[index]}
                                        alt={location.name}
                                        style={{ width: "200px", height: "200px", objectFit: "cover" }}
                                    />
                                    <p>{location.name}</p>
                                </button>
                            </div>
                        ))
                    ) : (
                        <p>Loading...</p>
                    )}
                </div>
            ) : (
                <div
                    className="background-container"
                    style={{ backgroundImage: `url(${selectedPicture})` }}
                >
                    <Logic pokeList={pokemonFound} handleBackToLocations={handleBackToLocations} victory={victory} chosenStats = {chosenStats}/>
                </div>
            )}
        </div>
    );
};

export default Locations;
