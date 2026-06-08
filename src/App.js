import { useState, useEffect } from "react";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch Pokémon list");
        }
        return response.json();
      })
      .then((data) => {
        setPokemonList(data.results);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  const getPokemonDetails = async (name) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch Pokémon details");
      }

      const data = await response.json();
      setSelectedPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#e63946"
        }}
      >
        Pokédex App
      </h1>

      <h2>Pokémon List</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "20px"
        }}
      >
        {pokemonList.map((pokemon) => (
          <button
            key={pokemon.name}
            onClick={() => getPokemonDetails(pokemon.name)}
            style={{
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor: "#457b9d",
              color: "white"
            }}
          >
            {pokemon.name}
          </button>
        ))}
      </div>

      {loading && (
        <h3 style={{ color: "blue" }}>
          Loading Pokémon...
        </h3>
      )}

      {error && (
        <h3 style={{ color: "red" }}>
          {error}
        </h3>
      )}

      {selectedPokemon && (
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
          }}
        >
          <h2>Pokémon Details</h2>

          <h3>
            {selectedPokemon.name.toUpperCase()}
          </h3>

          <p>
            <strong>ID:</strong> {selectedPokemon.id}
          </p>

          <img
            src={selectedPokemon.sprites.front_default}
            alt={selectedPokemon.name}
            style={{
              width: "150px"
            }}
          />

          <h3>Types</h3>
          <ul>
            {selectedPokemon.types.map((type) => (
              <li key={type.type.name}>
                {type.type.name}
              </li>
            ))}
          </ul>

          <h3>Abilities</h3>
          <ul>
            {selectedPokemon.abilities.map((ability) => (
              <li key={ability.ability.name}>
                {ability.ability.name}
              </li>
            ))}
          </ul>

          <h3>Base Stats</h3>
          <ul>
            {selectedPokemon.stats.map((stat) => (
              <li key={stat.stat.name}>
                {stat.stat.name}: {stat.base_stat}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;