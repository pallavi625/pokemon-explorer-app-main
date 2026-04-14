import { createContext, useState, useContext, useCallback, useMemo } from 'react';
import {
  getPokemonDetails,
  getPokemonList,
  getBatchPokemonDetails,
  getRandomPokemon
} from '../services/pokemonService';

export const PokemonContext = createContext(null);

export const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error('usePokemon must be used within a PokemonProvider');
  }
  return context;
};

export const PokemonProvider = ({ children }) => {
  // Data state
  const [allPokemon, setAllPokemon] = useState([]);
  const [pokemonListData, setPokemonListData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    itemsPerPage: 20,
    totalItems: 0
  });

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [sortOption, setSortOption] = useState('id-asc');

  // Load favorites from localStorage
  const loadFavorites = () => {
    const storedFavorites = localStorage.getItem('pokemon_favorites');
    return storedFavorites ? JSON.parse(storedFavorites) : [];
  };

  const [favorites, setFavorites] = useState(loadFavorites);
  const [comparisonPokemons, setComparisonPokemons] = useState([]);

  // Pagination actions
  const setItemsPerPage = useCallback((size) => {
    setPagination(prev => {
      const firstItemIdx = (prev.currentPage - 1) * prev.itemsPerPage;
      const newPage = Math.floor(firstItemIdx / size) + 1;
      return {
        ...prev,
        currentPage: newPage,
        itemsPerPage: size,
        totalPages: Math.ceil(prev.totalItems / size)
      };
    });
    // Refetch with new pagination
    fetchPokemonPage(undefined, size);
  }, []);

  const goToPage = useCallback((page) => {
    setPagination(prev => ({
      ...prev,
      currentPage: Math.max(1, Math.min(page, prev.totalPages))
    }));
    // Refetch with new page
    fetchPokemonPage(page);
  }, []);

  const nextPage = useCallback(() => {
    setPagination(prev => {
      const newPage = Math.min(prev.currentPage + 1, prev.totalPages);
      return {
        ...prev,
        currentPage: newPage
      };
    });
    // Refetch with next page
    fetchPokemonPage(pagination.currentPage + 1);
  }, [pagination.currentPage]);

  const prevPage = useCallback(() => {
    setPagination(prev => {
      const newPage = Math.max(prev.currentPage - 1, 1);
      return {
        ...prev,
        currentPage: newPage
      };
    });
    // Refetch with previous page
    fetchPokemonPage(pagination.currentPage - 1);
  }, [pagination.currentPage]);

  // Filter actions
  const toggleTypeSelection = useCallback((type) => {
    setSelectedTypes(prev => {
      const currentTypes = [...prev];
      const typeIndex = currentTypes.indexOf(type);

      if (typeIndex === -1) {
        currentTypes.push(type);
      } else {
        currentTypes.splice(typeIndex, 1);
      }

      return currentTypes;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedTypes([]);
    setSortOption('id-asc');
  }, []);

  // Favorite actions
  const addToFavorites = useCallback((pokemon) => {
    setFavorites(prev => {
      const newFavorites = [...prev, pokemon];
      localStorage.setItem('pokemon_favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const removeFromFavorites = useCallback((id) => {
    setFavorites(prev => {
      const newFavorites = prev.filter(pokemon => pokemon.id !== id);
      localStorage.setItem('pokemon_favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((id) => {
    return favorites.some(pokemon => pokemon.id === id);
  }, [favorites]);

  // Data fetching
  const fetchPokemonPage = useCallback(async (page, itemsPerPage) => {
    try {
      setIsLoading(true);
      setError(null);

      const currentPage = page || pagination.currentPage;
      const limit = itemsPerPage || pagination.itemsPerPage;
      const offset = (currentPage - 1) * limit;

      // Fetch Pokemon list for this page
      const listData = await getPokemonList(limit, offset);
      setPokemonListData(listData);

      // Update pagination info
      setPagination(prev => ({
        ...prev,
        currentPage,
        totalPages: Math.ceil(listData.count / limit),
        itemsPerPage: limit,
        totalItems: listData.count
      }));

      // Fetch details for each Pokemon
      const detailsPromises = listData.results.map(pokemon => getPokemonDetails(pokemon.url));
      const pokemonDetails = await Promise.all(detailsPromises);

      setAllPokemon(pokemonDetails);
    } catch (err) {
      console.error('Error fetching Pokemon data:', err);
      setError('Failed to fetch Pokémon data. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [pagination.currentPage, pagination.itemsPerPage]);

  const fetchPokemonDetail = useCallback(async (id) => {
    try {
      return await getPokemonDetails(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    } catch (error) {
      console.error('Error fetching Pokemon detail:', error);
      return null;
    }
  }, []);

  const fetchRandomPokemon = useCallback(async () => {
    try {
      return await getRandomPokemon();
    } catch (error) {
      console.error('Error fetching random Pokemon:', error);
      return null;
    }
  }, []);

  // Comparison functions
  const addToComparison = useCallback((pokemon) => {
    // Only add if not already in comparison and limit to 4 max
    setComparisonPokemons(prev => {
      if (prev.length >= 4 || prev.some(p => p.id === pokemon.id)) {
        return prev;
      }
      return [...prev, pokemon];
    });
  }, []);

  const removeFromComparison = useCallback((id) => {
    setComparisonPokemons(prev => prev.filter(pokemon => pokemon.id !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setComparisonPokemons([]);
  }, []);

  // Initialize data on first load
  const initializeData = useCallback(async () => {
    await fetchPokemonPage(1);
  }, [fetchPokemonPage]);

  // On first mount, initialize data
  useState(() => {
    initializeData();
  });

  // Apply filters (search term and types) to the Pokemon list
  const filteredPokemon = useMemo(() => {
    if (searchTerm.trim() === '' && selectedTypes.length === 0) {
      return allPokemon;
    }

    return allPokemon.filter(pokemon => {
      // Filter by name
      const nameMatch = pokemon.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Filter by type (if any types are selected)
      const typeMatch = selectedTypes.length === 0 ||
        selectedTypes.every(filterType =>
          pokemon.types.some(pokemonType => pokemonType.type.name === filterType)
        );

      return nameMatch && typeMatch;
    });
  }, [allPokemon, searchTerm, selectedTypes]);

  // Apply sorting to the filtered list
  const sortedPokemon = useMemo(() => {
    const [sortField, sortDirection] = sortOption.split('-');

    return [...filteredPokemon].sort((a, b) => {
      let comparison = 0;

      if (sortField === 'id') {
        comparison = a.id - b.id;
      } else if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name);
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredPokemon, sortOption]);

  return (
    <PokemonContext.Provider
      value={{
        // Pokemon data
        allPokemon: sortedPokemon, // Return the filtered and sorted Pokemon
        pokemonListData,
        isLoading,
        error,

        // Pagination
        pagination,
        setItemsPerPage,
        goToPage,
        nextPage,
        prevPage,

        // Filtering and sorting
        searchTerm,
        setSearchTerm,
        selectedTypes,
        toggleTypeSelection,
        setSelectedTypes,
        sortOption,
        setSortOption,

        // Favorites
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,

        // Comparison
        comparisonPokemons,
        addToComparison,
        removeFromComparison,
        clearComparison,

        // Details
        fetchPokemonDetail,

        // Random Pokemon
        fetchRandomPokemon,

        // Data fetching
        fetchPokemonPage,
        clearFilters
      }}
    >
      {children}
    </PokemonContext.Provider>
  );
};

export default PokemonProvider;
