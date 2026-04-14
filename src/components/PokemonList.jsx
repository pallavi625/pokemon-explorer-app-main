const PokemonList = ({
  pokemon,
  isLoading,
  error,
  loadingMessage = 'Loading Pokémon...',
  onSelectPokemon,
  onPokemonClick,
  onToggleFavorite,
  isFavorite
}) => {
  // Show loading state
  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <div className="relative w-24 h-24 mb-4">
          <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-t-red-500 border-transparent animate-spin" />
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full border-2 border-gray-300 dark:border-gray-700">
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 font-medium">{loadingMessage}</p>
        <span className="sr-only">Loading Pokémon...</span>
      </div>
    );
  }

  // Show error message
  if (error) {
    return (
      <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-500 text-red-700 dark:text-red-200 p-4 rounded">
        <p>{error}</p>
      </div>
    );
  }

  // Show empty state when no Pokémon match the filter
  if (pokemon.length === 0) {
    return (
      <div className="bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-500 text-blue-700 dark:text-blue-200 p-4 rounded">
        <p>No Pokémon found matching your search criteria.</p>
      </div>
    );
  }

  // Render the list of Pokémon
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {pokemon.map((poke) => (
        <div
          key={poke.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 cursor-pointer relative"
        >
          {/* Favorite Button */}
          {onToggleFavorite && isFavorite && (
            <button
              className={`absolute top-2 right-2 z-10 p-1.5 bg-white bg-opacity-80 dark:bg-gray-800 dark:bg-opacity-80 rounded-full transition-colors ${
                isFavorite(poke.id) ? 'text-red-500 hover:text-red-600' : 'text-gray-400 hover:text-red-500'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(poke);
              }}
              aria-label={isFavorite(poke.id) ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite(poke.id) ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              )}
            </button>
          )}

          {/* Pokemon Image */}
          <div
            className="bg-gray-100 dark:bg-gray-700 p-4 flex justify-center"
            onClick={() => onPokemonClick ? onPokemonClick(poke) : onSelectPokemon(poke)}
          >
            <img
              src={poke.sprites.other?.['official-artwork']?.front_default || poke.sprites.front_default}
              alt={poke.name}
              className="w-24 h-24 object-contain"
              loading="lazy"
            />
          </div>

          {/* Pokemon Info */}
          <div
            className="p-4"
            onClick={() => onPokemonClick ? onPokemonClick(poke) : onSelectPokemon(poke)}
          >
            <p className="text-gray-500 dark:text-gray-400 text-xs">#{String(poke.id).padStart(3, '0')}</p>
            <h3 className="text-lg font-semibold capitalize text-gray-800 dark:text-white mb-2">
              {poke.name}
            </h3>

            <div className="flex flex-wrap gap-1">
              {poke.types.map(typeInfo => (
                <span
                  key={typeInfo.type.name}
                  className={`inline-block px-2 py-1 text-xs text-white rounded-full bg-type-${typeInfo.type.name}`}
                >
                  {typeInfo.type.name}
                </span>
              ))}
            </div>

            {/* Stats preview */}
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-1 text-xs">
                {poke.stats?.slice(0, 4).map(stat => (
                  <div key={stat.stat.name} className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span className="capitalize">{stat.stat.name.replace('-', ' ')}</span>
                    <span className="font-semibold">{stat.base_stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex border-t border-gray-200 dark:border-gray-700 divide-x divide-gray-200 dark:divide-gray-700">
            <button
              className="flex-1 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
              onClick={() => onSelectPokemon(poke)}
            >
              Quick View
            </button>
            <button
              className="flex-1 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
              onClick={() => onPokemonClick ? onPokemonClick(poke) : onSelectPokemon(poke)}
            >
              Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PokemonList;
