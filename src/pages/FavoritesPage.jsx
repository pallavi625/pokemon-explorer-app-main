import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemon } from '../contexts/PokemonContext';
import SortSelector from '../components/SortSelector';

const FavoritesPage = () => {
  const { favorites, removeFromFavorites } = usePokemon();
  const navigate = useNavigate();
  const [sortOption, setSortOption] = useState('id-asc');

  // Sort favorites based on selected option
  const sortedFavorites = [...favorites].sort((a, b) => {
    const [field, direction] = sortOption.split('-');
    const multiplier = direction === 'asc' ? 1 : -1;

    if (field === 'id') {
      return (a.id - b.id) * multiplier;
    } else {
      return a.name.localeCompare(b.name) * multiplier;
    }
  });

  const handlePokemonClick = (id) => {
    navigate(`/pokemon/${id}`);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">My Favorite Pokémon</h1>
        <SortSelector value={sortOption} onChange={setSortOption} />
      </div>

      {favorites.length === 0 ? (
        <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500 text-blue-700 dark:text-blue-300 p-4 rounded">
          <p className="font-medium">You haven't added any favorites yet.</p>
          <p className="mt-2">Visit the home page and click the heart icon on a Pokémon to add it to your favorites.</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
          >
            Browse Pokémon
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {sortedFavorites.map((pokemon) => (
              <div
                key={pokemon.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromFavorites(pokemon.id);
                    }}
                    className="absolute top-2 right-2 p-1.5 bg-white bg-opacity-80 dark:bg-gray-800 dark:bg-opacity-80 rounded-full text-red-500 hover:text-red-700 transition-colors"
                    aria-label="Remove from favorites"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <div
                    className="bg-gray-100 dark:bg-gray-700 p-4 flex justify-center cursor-pointer"
                    onClick={() => handlePokemonClick(pokemon.id)}
                  >
                    <img
                      src={pokemon.sprite}
                      alt={pokemon.name}
                      className="w-24 h-24 object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div
                  className="p-4 cursor-pointer"
                  onClick={() => handlePokemonClick(pokemon.id)}
                >
                  <p className="text-gray-500 dark:text-gray-400 text-xs">#{String(pokemon.id).padStart(3, '0')}</p>
                  <h3 className="text-lg font-semibold capitalize text-gray-800 dark:text-white mb-2">
                    {pokemon.name}
                  </h3>

                  <div className="flex flex-wrap gap-1">
                    {pokemon.types.map(type => (
                      <span
                        key={type}
                        className={`inline-block px-2 py-1 text-xs text-white rounded-full bg-type-${type}`}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {favorites.length > 0 && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors mr-4"
              >
                Browse More Pokémon
              </button>

              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to remove all favorites?')) {
                    favorites.forEach(p => removeFromFavorites(p.id));
                  }
                }}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
              >
                Clear All Favorites
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FavoritesPage;
