const TYPE_COLORS = {
  normal: 'bg-poke-normal',
  fire: 'bg-poke-fire',
  water: 'bg-poke-water',
  grass: 'bg-poke-grass',
  electric: 'bg-poke-electric',
  ice: 'bg-poke-ice',
  fighting: 'bg-poke-fighting',
  poison: 'bg-poke-poison',
  ground: 'bg-poke-ground',
  flying: 'bg-poke-flying',
  psychic: 'bg-poke-psychic',
  bug: 'bg-poke-bug',
  rock: 'bg-poke-rock',
  ghost: 'bg-poke-ghost',
  dragon: 'bg-poke-dragon',
  dark: 'bg-poke-dark',
  steel: 'bg-poke-steel',
  fairy: 'bg-poke-fairy',
};

const TypeFilter = ({ selectedTypes, onTypeChange, types }) => {
  // Helper to toggle type selection
  const handleTypeClick = (type) => {
    if (selectedTypes.includes(type)) {
      // Remove type
      onTypeChange(type);
    } else {
      // Add type
      onTypeChange(type);
    }
  };

  // Since onTypeChange only accepts a single type string,
  // we assume the parent component handles toggling the selectedTypes array.
  // So here we just call onTypeChange with the clicked type.

  // For "Clear all" button, we want to clear all selected types.
  // But onTypeChange only accepts a single type string.
  // So we need a way to clear all selections.
  // Since the original code calls onTypeChange for each selected type on clear,
  // but that would toggle each type individually, effectively clearing all.
  // We'll keep that behavior.

  return (
    <div className="space-y-2">
      <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2">
        Filter by Type
      </label>
      <div className="flex flex-wrap gap-2">
        {types.map((type) => {
          const isSelected = selectedTypes.includes(type);
          const baseClasses = `px-3 py-1.5 rounded-full text-sm font-medium text-white capitalize transition-all`;
          const typeColorClass = TYPE_COLORS[type] || 'bg-gray-500';

          return (
            <button
              key={type}
              className={`
                ${baseClasses}
                ${isSelected ? `${typeColorClass} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 ring-blue-400` : `${typeColorClass} opacity-60 hover:opacity-100`}
              `}
              onClick={() => handleTypeClick(type)}
              aria-pressed={isSelected}
              type="button"
            >
              {type}
            </button>
          );
        })}
      </div>

      {selectedTypes.length > 0 && (
        <div className="mt-2 flex justify-between items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {selectedTypes.length} type{selectedTypes.length !== 1 ? 's' : ''} selected
          </span>
          <button
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            onClick={() => selectedTypes.forEach(type => onTypeChange(type))}
            type="button"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default TypeFilter;
