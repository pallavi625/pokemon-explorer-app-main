const SortSelector = ({
  value,
  onChange,
  className = ''
}) => {
  return (
    <div className={`flex items-center ${className}`}>
      <label htmlFor="sortSelector" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">
        Sort by:
      </label>
      <div className="relative">
        <select
          id="sortSelector"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none block w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="id-asc">ID (Lowest First)</option>
          <option value="id-desc">ID (Highest First)</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SortSelector;
