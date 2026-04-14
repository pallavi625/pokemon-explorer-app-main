const API_BASE_URL = 'https://pokeapi.co/api/v2';
// The total number of available Pokémon in the API (approximately 1025 as of May 2025)
const TOTAL_POKEMONS = 1025;

/**
 * Fetches the list of Pokémon with pagination
 */
export async function getPokemonList(limit = 20, offset = 0) {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon list: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokémon list:', error);
    throw error;
  }
}

/**
 * Fetches detailed information about a specific Pokémon by URL or name
 */
export async function getPokemonDetails(urlOrName) {
  try {
    // If a full URL is provided, use it; otherwise, construct the URL from the name
    const url = urlOrName.startsWith('http') ? urlOrName : `${API_BASE_URL}/pokemon/${urlOrName}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon details: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokémon details:', error);
    throw error;
  }
}

/**
 * Fetches details for multiple Pokémon efficiently
 */
export async function getBatchPokemonDetails(urls) {
  try {
    const promises = urls.map(url => getPokemonDetails(url));
    return await Promise.all(promises);
  } catch (error) {
    console.error('Error fetching batch Pokémon details:', error);
    throw error;
  }
}

/**
 * Fetches a random Pokémon
 */
export async function getRandomPokemon() {
  try {
    // Generate a random ID between 1 and TOTAL_POKEMONS
    const randomId = Math.floor(Math.random() * TOTAL_POKEMONS) + 1;
    return await getPokemonDetails(`${randomId}`);
  } catch (error) {
    console.error('Error fetching random Pokémon:', error);
    throw error;
  }
}

/**
 * Fetches all available Pokémon types
 */
export async function getPokemonTypes() {
  try {
    const response = await fetch(`${API_BASE_URL}/type`);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon types: ${response.status}`);
    }

    const data = await response.json();
    return data.results.map((type) => type.name);
  } catch (error) {
    console.error('Error fetching Pokémon types:', error);
    throw error;
  }
}

/**
 * Fetches species information for a Pokémon
 */
export async function getPokemonSpecies(pokemonId) {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon-species/${pokemonId}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon species: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokémon species:', error);
    throw error;
  }
}

/**
 * Fetches evolution chain data
 */
export async function getEvolutionChain(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch evolution chain: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching evolution chain:', error);
    throw error;
  }
}
