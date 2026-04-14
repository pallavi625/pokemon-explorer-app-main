import { useState, useEffect } from 'react';

export const useEvolutionChain = (pokemonId) => {
  const [evolutionChain, setEvolutionChain] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvolutionChain = async () => {
      if (!pokemonId) return;

      setLoading(true);
      setError(null);

      try {
        // First, get the species data to find the evolution chain URL
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}/`);
        if (!speciesResponse.ok) {
          throw new Error(`Failed to fetch species data: ${speciesResponse.status}`);
        }

        const speciesData = await speciesResponse.json();
        const evolutionChainUrl = speciesData.evolution_chain.url;

        // Then fetch the evolution chain data
        const evolutionResponse = await fetch(evolutionChainUrl);
        if (!evolutionResponse.ok) {
          throw new Error(`Failed to fetch evolution chain: ${evolutionResponse.status}`);
        }

        const evolutionData = await evolutionResponse.json();

        // Process the evolution chain data
        const processedChain = processEvolutionChain(evolutionData.chain);
        setEvolutionChain(processedChain);
      } catch (err) {
        console.error('Error fetching evolution chain:', err);
        setError('Failed to load evolution data');
      } finally {
        setLoading(false);
      }
    };

    fetchEvolutionChain();
  }, [pokemonId]);

  return { evolutionChain, loading, error };
};

// Helper function to process the evolution chain data
const processEvolutionChain = (chain) => {
  const result = [];

  // Process the base Pokemon
  const basePokemon = extractPokemonFromSpecies(chain.species);
  result.push([basePokemon]);

  // Process the evolution stages
  let currentEvolutions = chain.evolves_to;

  while (currentEvolutions.length > 0) {
    const stagePokemons = [];

    for (const evolution of currentEvolutions) {
      const evolutionDetails = evolution.evolution_details[0] || {};
      const pokemon = extractPokemonFromSpecies(evolution.species);

      // Add evolution details
      if (evolutionDetails.min_level) {
        pokemon.min_level = evolutionDetails.min_level;
      }

      stagePokemons.push(pokemon);
    }

    if (stagePokemons.length > 0) {
      result.push(stagePokemons);
    }

    // Move to the next evolution stage
    currentEvolutions = currentEvolutions.flatMap(evolution => evolution.evolves_to);
  }

  return result;
};

// Extract Pokemon information from species data
const extractPokemonFromSpecies = (species) => {
  // Extract the Pokemon ID from the URL
  const urlParts = species.url.split('/');
  const id = Number.parseInt(urlParts[urlParts.length - 2], 10);

  return {
    id,
    name: species.name,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
  };
};

export default useEvolutionChain;
