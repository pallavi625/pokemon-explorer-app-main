import { useEffect, useRef } from 'react';

const PokemonModal = ({ pokemon, isOpen, onClose }) => {
  const modalRef = useRef(null);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !pokemon) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div
        ref={modalRef}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="relative">
          {/* Modal header */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-center">
              <img
                src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-32 h-32 object-contain mr-6"
              />

              <div>
                <p className="text-gray-200 text-lg">#{String(pokemon.id).padStart(3, '0')}</p>
                <h2 id="modal-title" className="text-3xl font-bold capitalize">{pokemon.name}</h2>

                <div className="flex mt-2 space-x-2">
                  {pokemon.types.map(typeInfo => (
                    <span
                      key={typeInfo.type.name}
                      className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm"
                    >
                      {typeInfo.type.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Modal body */}
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Base Stats</h3>

                {pokemon.stats?.map(stat => (
                  <div key={stat.stat.name} className="mb-2">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300 capitalize">
                        {stat.stat.name.replace('-', ' ')}
                      </span>
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        {stat.base_stat}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Info</h3>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Height</p>
                    <p className="font-medium text-gray-800 dark:text-white">{(pokemon.height || 0) / 10} m</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Weight</p>
                    <p className="font-medium text-gray-800 dark:text-white">{(pokemon.weight || 0) / 10} kg</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Base Experience</p>
                    <p className="font-medium text-gray-800 dark:text-white">{pokemon.base_experience || 'Unknown'}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Abilities</p>
                    <ul className="list-disc list-inside">
                      {pokemon.abilities?.map(ability => (
                        <li key={ability.ability.name} className="text-gray-800 dark:text-white capitalize">
                          {ability.ability.name.replace('-', ' ')}
                          {ability.is_hidden && (
                            <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">(Hidden)</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
