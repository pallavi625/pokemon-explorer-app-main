import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { usePokemon } from '../contexts/PokemonContext';
import { useEvolutionChain } from '../hooks/useEvolutionChain';
import { ThemeContext } from '../contexts/ThemeContext';

const DetailPage = () => {
  const { id: pokemonId } = useParams();
  const { fetchPokemonDetail, addToFavorites, removeFromFavorites, favorites, addToComparison } = usePokemon();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const theme = useContext(ThemeContext);
  const isDark = theme?.isDark || false;

  const id = Number.parseInt(pokemonId || '0', 10);
  const { evolutionChain, loading: evolutionLoading } = useEvolutionChain(id);

  const isFavorite = favorites.some(pokemon => pokemon.id === id);

  useEffect(() => {
    const loadPokemonDetail = async () => {
      if (!id || id < 1) {
        setError('Invalid Pokémon ID');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await fetchPokemonDetail(id);

        if (data) {
          setPokemon(data);

          // Check if we need to add this pokemon to comparison
          if (searchParams.get('compare') === 'true') {
            addToComparison(data);
            navigate('/compare');
          }
        } else {
          setError(`Failed to fetch Pokémon #${id}`);
        }
      } catch (err) {
        console.error('Error in DetailPage:', err);
        setError('An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };

    loadPokemonDetail();
  }, [id, fetchPokemonDetail, addToComparison, navigate, searchParams]);

  const toggleFavorite = () => {
    if (!pokemon) return;

    if (isFavorite) {
      removeFromFavorites(pokemon.id);
    } else {
      const simplifiedPokemon = {
        id: pokemon.id,
        name: pokemon.name,
        url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`,
        sprite: pokemon.sprites.front_default,
        types: pokemon.types.map(t => t.type.name)
      };
      addToFavorites(simplifiedPokemon);
    }
  };

  const handleAddToComparison = () => {
    if (pokemon) {
      addToComparison(pokemon);
      navigate('/compare');
    }
  };

  const handlePrevNext = (direction) => {
    const newId = direction === 'prev' ? id - 1 : id + 1;
    if (newId > 0) {
      navigate(`/pokemon/${newId}`);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64" role="status" aria-label="Loading">
        <div className="relative w-24 h-24">
          {/* Outer spinner */}
          <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-t-red-500 border-transparent animate-spin" />

          {/* Inner Pokéball */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <div className={`w-10 h-10 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-full border-2 ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }


  if (error || !pokemon) {
    return (
      <div className={`${isDark ? 'bg-red-900 border-red-700 text-red-200' : 'bg-red-100 border-red-400 text-red-700'} border px-4 py-3 rounded mb-4`}>
        <p>{error || 'Pokémon not found'}</p>
        <button
          onClick={() => navigate('/')}
          className={`mt-4 px-4 py-2 ${isDark ? 'bg-red-700 hover:bg-red-800' : 'bg-red-500 hover:bg-red-600'} text-white rounded-md`}
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => handlePrevNext('prev')}
          disabled={id <= 1}
          className={`px-4 py-2 rounded-md ${
            id <= 1
              ? `${isDark ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
              : `${isDark ? 'bg-blue-700 hover:bg-blue-800' : 'bg-blue-500 hover:bg-blue-600'} text-white`
          }`}
        >
          ← Previous
        </button>

        <button
          onClick={() => handlePrevNext('next')}
          className={`px-4 py-2 ${isDark ? 'bg-blue-700 hover:bg-blue-800' : 'bg-blue-500 hover:bg-blue-600'} text-white rounded-md`}
        >
          Next →
        </button>
      </div>

      {/* Pokemon Info */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md overflow-hidden`}>
        <div className="relative p-6 bg-gradient-to-b from-red-600 to-red-700 text-white">
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={toggleFavorite}
              className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>

            <button
              onClick={handleAddToComparison}
              className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
              aria-label="Add to comparison"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 flex justify-center">
              <img
                src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-64 h-64 object-contain"
              />
            </div>

            <div className="md:w-2/3 md:pl-6 mt-4 md:mt-0">
              <p className="text-gray-200 text-lg">#{String(pokemon.id).padStart(3, '0')}</p>
              <h1 className="text-3xl font-bold capitalize mb-2">{pokemon.name}</h1>

              <div className="flex flex-wrap gap-2 mb-4">
                {pokemon.types.map((typeInfo) => (
                  <span
                    key={typeInfo.type.name}
                    className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm"
                  >
                    {typeInfo.type.name}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-gray-200">Height</h3>
                  <p className="text-lg">{(pokemon.height / 10).toFixed(1)} m</p>
                </div>
                <div>
                  <h3 className="text-gray-200">Weight</h3>
                  <p className="text-lg">{(pokemon.weight / 10).toFixed(1)} kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats and Info Tabs */}
        <div className="p-6">
          <div className="mb-6">
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>Base Stats</h2>
            <div className="grid gap-3">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between mb-1">
                    <span className={`font-medium capitalize ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {stat.stat.name.replace('-', ' ')}
                    </span>
                    <span>{stat.base_stat}</span>
                  </div>
                  <div className={`w-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2.5`}>
                    <div
                      className="bg-red-500 h-2.5 rounded-full"
                      style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>Abilities</h2>
              <ul className="list-disc pl-5 space-y-1">
                {pokemon.abilities.map((ability) => (
                  <li key={ability.ability.name} className="capitalize">
                    {ability.ability.name.replace('-', ' ')}
                    {ability.is_hidden && (
                      <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} ml-2`}>
                        (Hidden)
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>Moves</h2>
              <div className="max-h-40 overflow-y-auto pr-2">
                <ul className="list-disc pl-5 space-y-1">
                  {pokemon.moves.slice(0, 10).map((moveData) => (
                    <li key={moveData.move.name} className="capitalize">
                      {moveData.move.name.replace('-', ' ')}
                    </li>
                  ))}
                  {pokemon.moves.length > 10 && (
                    <li className={`${isDark ? 'text-gray-400' : 'text-gray-500'} italic`}>
                      + {pokemon.moves.length - 10} more moves
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Evolution Chain */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md p-6`}>
        <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>Evolution Chain</h2>

        {evolutionLoading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-500" />
          </div>
        ) : evolutionChain.length > 0 ? (
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0">
            {evolutionChain.map((stage, stageIndex) => {
              // Create a stable key based on the Pokemon IDs in this stage
              const stageKey = `stage-${stage.map(p => p.id).join('-')}`;

              return (
                <React.Fragment key={stageKey}>
                  {stageIndex > 0 && (
                    <div className="px-4 hidden sm:block">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-6 h-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-4">
                    {stage.map((evolution) => (
                      <div
                        key={evolution.id}
                        className={`flex flex-col items-center p-4 border rounded-lg ${
                          isDark
                            ? 'border-gray-700 hover:bg-gray-700'
                            : 'border-gray-200 hover:bg-gray-50'
                        } cursor-pointer`}
                        onClick={() => navigate(`/pokemon/${evolution.id}`)}
                      >
                        <img src={evolution.sprite} alt={evolution.name} className="w-20 h-20 object-contain" />
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          #{String(evolution.id).padStart(3, '0')}
                        </p>
                        <p className="font-medium capitalize">{evolution.name}</p>
                        {evolution.min_level && (
                          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            Level {evolution.min_level}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <p className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            No evolution data available
          </p>
        )}
      </div>
    </div>
  );
};

export default DetailPage;
