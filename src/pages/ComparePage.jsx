import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../contexts/ThemeContext';

// Since we don't have the actual context yet, we'll create stub versions
// Stub implementations for the missing context
const usePokemon = () => {
  return {
    comparisonPokemons: [],
    removeFromComparison: (id) => console.log('Removing', id),
    clearComparison: () => console.log('Clearing comparison'),
    addToComparison: () => console.log('Adding to comparison')
  };
};

const ComparePage = () => {
  const { comparisonPokemons, removeFromComparison, clearComparison } = usePokemon();
  const [searchId, setSearchId] = useState('');
  const navigate = useNavigate();
  const theme = useContext(ThemeContext);
  const isDark = theme?.isDark || false;

  const handleAddToComparison = () => {
    if (!searchId) return;

    const id = Number.parseInt(searchId, 10);
    if (Number.isNaN(id) || id < 1) {
      alert('Please enter a valid Pokémon ID');
      return;
    }

    navigate(`/pokemon/${id}?compare=true`);
  };

  const renderStatBar = (baseStat, color) => {
    const maxStat = 255; // Max possible base stat
    const percentage = Math.min(100, (baseStat / maxStat) * 100);

    return (
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className={`${color} h-4 rounded-full`}
          style={{ width: `${percentage}%` }}
        >
          <span className="pl-2 text-xs text-white font-bold">{baseStat}</span>
        </div>
      </div>
    );
  };

  const renderPokemonStats = (pokemon, index) => {
    const colors = ['bg-blue-500', 'bg-red-500'];

    return (
      <div className={`bg-white rounded-lg shadow-md p-4 ${isDark ? 'bg-gray-800' : 'bg-white'}`} key={pokemon.id}>
        <div className="flex flex-col items-center mb-4">
          <div className="relative">
            <button
              onClick={() => removeFromComparison(pokemon.id)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
              aria-label="Remove from comparison"
            >
              ×
            </button>

            <img
              src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
              className="w-32 h-32 object-contain"
            />
          </div>

          <h3 className="text-xl font-semibold capitalize mt-2">{pokemon.name}</h3>
          <p className="text-gray-500">#{String(pokemon.id).padStart(3, '0')}</p>

          <div className="flex flex-wrap gap-1 mt-2 justify-center">
            {pokemon.types.map((typeInfo) => (
              <span
                key={typeInfo.type.name}
                className={`px-2 py-1 rounded-full text-xs text-white bg-type-${typeInfo.type.name}`}
              >
                {typeInfo.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <h4 className="font-semibold mb-2">Base Stats</h4>

          {pokemon.stats.map((stat) => (
            <div className="mb-2" key={stat.stat.name}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium capitalize">
                  {stat.stat.name.replace('-', ' ')}
                </span>
              </div>
              {renderStatBar(stat.base_stat, colors[index % colors.length])}
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h4 className="font-semibold mb-2">Abilities</h4>
          <ul className="list-disc pl-5">
            {pokemon.abilities.map((ability) => (
              <li key={ability.ability.name} className="text-sm capitalize">
                {ability.ability.name.replace('-', ' ')}
                {ability.is_hidden && <span className="text-xs text-gray-500 ml-1">(Hidden)</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Compare Pokémon</h1>

        <div className="flex space-x-2">
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded"
          >
            Back to Home
          </button>

          <button
            onClick={clearComparison}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Add new Pokemon form */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="number"
            min="1"
            placeholder="Enter Pokémon ID"
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />

          <button
            onClick={handleAddToComparison}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Add to Comparison
          </button>
        </div>
      </div>

      {/* Comparison area */}
      {comparisonPokemons.length === 0 ? (
        <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">No Pokémon added to compare yet.</p>
          <p className="text-gray-500 dark:text-gray-400">Add Pokémon by ID or from detail pages.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comparisonPokemons.map((pokemon, index) => renderPokemonStats(pokemon, index))}
        </div>
      )}
    </div>
  );
};

export default ComparePage;
