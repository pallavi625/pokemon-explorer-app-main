import { useState, useCallback, useMemo } from 'react';

const DEFAULT_FILTER = {
  searchTerm: '',
  selectedTypes: [],
  sortOption: 'id-asc'
};

export function usePokeFilter({
  pokemons,
  initialFilter = {}
}) {
  const [filterState, setFilterState] = useState({
    ...DEFAULT_FILTER,
    ...initialFilter
  });

  // Update filter handlers
  const setSearchTerm = useCallback((term) => {
    setFilterState(prev => ({ ...prev, searchTerm: term }));
  }, []);

  const setSelectedTypes = useCallback((types) => {
    setFilterState(prev => ({ ...prev, selectedTypes: types }));
  }, []);

  const toggleTypeSelection = useCallback((type) => {
    setFilterState(prev => {
      const currentTypes = prev.selectedTypes;
      const newTypes = currentTypes.includes(type)
        ? currentTypes.filter(t => t !== type)
        : [...currentTypes, type];

      return { ...prev, selectedTypes: newTypes };
    });
  }, []);

  const setSortOption = useCallback((option) => {
    setFilterState(prev => ({ ...prev, sortOption: option }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilterState(DEFAULT_FILTER);
  }, []);

  // Apply filters and sorting to the Pokemon list
  const filteredPokemons = useMemo(() => {
    const { searchTerm, selectedTypes, sortOption } = filterState;

    // Filter by search term and selected types
    const filtered = pokemons.filter(pokemon => {
      // Filter by name
      const nameMatch = pokemon.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Filter by type (if any types are selected)
      const typeMatch = selectedTypes.length === 0 ||
        selectedTypes.every(filterType =>
          pokemon.types.some(pokemonType => pokemonType.type.name === filterType)
        );

      return nameMatch && typeMatch;
    });

    // Sort the filtered list
    const [sortField, sortDirection] = sortOption.split('-');

    const sortedPokemons = [...filtered].sort((a, b) => {
      let comparison = 0;

      if (sortField === 'id') {
        comparison = a.id - b.id;
      } else if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name);
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sortedPokemons;
  }, [pokemons, filterState]);

  return {
    filterState,
    filteredPokemons,
    setSearchTerm,
    setSelectedTypes,
    toggleTypeSelection,
    setSortOption,
    clearFilters
  };
}

export default usePokeFilter;
