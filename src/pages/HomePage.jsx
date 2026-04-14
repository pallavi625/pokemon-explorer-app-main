import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemon } from '../contexts/PokemonContext';
import SearchBar from '../components/SearchBar';
import TypeFilter from '../components/TypeFilter';
import PokemonList from '../components/PokemonList';
import PokemonModal from '../components/PokemonModal';
import PaginationControls from '../components/PaginationControls';
import SortSelector from '../components/SortSelector';
import { useRandomPokemon } from '../hooks/useRandomPokemon';
import { getPokemonTypes } from '../services/pokemonService';

const HomePage = () => {
  const navigate = useNavigate();
  const {
    // Data
    allPokemon,
    isLoading,
    error,

    // Pagination
    pagination,
    setItemsPerPage,
    goToPage,

    // Filtering
    searchTerm,
    setSearchTerm,
    selectedTypes,
    toggleTypeSelection,
    sortOption,
    setSortOption,
    clearFilters,

    // Favorites
    addToFavorites,
    isFavorite,
    removeFromFavorites,

    // Data fetching
    fetchPokemonPage
  } = usePokemon();

  // Random Pokemon hook
  const {
    randomPokemon,
    isLoading: isRandomLoading,
    fetchRandomPokemon
  } = useRandomPokemon();

  // Local state
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Loading Pokémon...');
  const [types, setTypes] = useState([]);

  // When component mounts, ensure we fetch the first page if not already loaded
  useEffect(() => {
    if (allPokemon.length === 0 && !isLoading) {
      fetchPokemonPage(1);
    }
  }, [allPokemon.length, isLoading, fetchPokemonPage]);

  // When random pokemon loads, show it in the modal
  useEffect(() => {
    if (randomPokemon && !isRandomLoading) {
      setSelectedPokemon(randomPokemon);
      setIsModalOpen(true);
    }
  }, [randomPokemon, isRandomLoading]);

  // Update the loading message on a timer to make loading feel dynamic
  useEffect(() => {
    if (isLoading) {
      const messages = [
        'Loading Pokémon...',
        'Catching wild Pokémon...',
        'Searching the tall grass...',
        'Professor Oak is thinking...',
        'Almost ready...'
      ];

      let messageIndex = 0;
      const interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % messages.length;
        setLoadingMessage(messages[messageIndex]);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  // Fetch Pokemon types for the filter
  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const pokemonTypes = await getPokemonTypes();
        setTypes(pokemonTypes);
      } catch (error) {
        console.error('Error fetching Pokemon types:', error);
      }
    };

    fetchTypes();
  }, []);

  // Handlers
  const handleOpenPokemonDetails = (pokemon) => {
    navigate(`/pokemon/${pokemon.id}`);
  };

  const handleSelectPokemon = (pokemon) => {
    setSelectedPokemon(pokemon);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
  };

  const handleRandomPokemon = async () => {
    fetchRandomPokemon();
  };

  return (
    <div>
      {/* Search and Filter Controls */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold dark:text-white">Pokémon Explorer</h1>
          <button
            onClick={handleRandomPokemon}
            disabled={isRandomLoading}
            className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isRandomLoading ? (
              <>
                <span className="mr-2">Loading...</span>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </>
            ) : (
              "Random Pokémon"
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-8 gap-4">
          <div className="lg:col-span-5">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
          <div className="lg:col-span-3">
            <SortSelector value={sortOption} onChange={setSortOption} />
          </div>
        </div>

        <div className="mt-4">
          <TypeFilter
            selectedTypes={selectedTypes}
            onTypeChange={toggleTypeSelection}
            types={types}
          />
        </div>

        {/* Pagination Controls - Top */}
        {!isLoading && allPokemon.length > 0 && (
          <div className="mt-6">
            <PaginationControls
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              itemsPerPage={pagination.itemsPerPage}
              totalItems={pagination.totalItems}
              onPageChange={goToPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        )}
      </div>

      {/* Pokemon List */}
      <PokemonList
        pokemon={allPokemon}
        isLoading={isLoading}
        error={error}
        loadingMessage={loadingMessage}
        onSelectPokemon={handleSelectPokemon}
        onPokemonClick={handleOpenPokemonDetails}
        onToggleFavorite={(pokemon) => {
          if (isFavorite(pokemon.id)) {
            removeFromFavorites(pokemon.id);
          } else {
            addToFavorites({
              id: pokemon.id,
              name: pokemon.name,
              url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`,
              sprite: pokemon.sprites.front_default,
              types: pokemon.types.map(t => t.type.name)
            });
          }
        }}
        isFavorite={isFavorite}
      />

      {/* Pagination Controls - Bottom */}
      {!isLoading && !error && allPokemon.length > 0 && (
        <div className="mt-8">
          <PaginationControls
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            itemsPerPage={pagination.itemsPerPage}
            totalItems={pagination.totalItems}
            onPageChange={goToPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      )}

      {/* Pokemon Details Modal */}
      <PokemonModal
        pokemon={selectedPokemon}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default HomePage;
