import { useState, useCallback } from 'react';
import { getRandomPokemon } from '../services/pokemonService';

export function useRandomPokemon() {
  const [randomPokemon, setRandomPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRandomPokemon = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const pokemon = await getRandomPokemon();
      setRandomPokemon(pokemon);
    } catch (err) {
      setError('Failed to fetch a random Pokémon. Please try again.');
      console.error('Error fetching random Pokémon:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    randomPokemon,
    isLoading,
    error,
    fetchRandomPokemon
  };
}

export default useRandomPokemon;
