import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { PokemonProvider } from './contexts/PokemonContext';
import ErrorBoundary from './components/ErrorBoundary';
import ThemeToggle from './components/ThemeToggle';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import ComparePage from './pages/ComparePage';
import FavoritesPage from './pages/FavoritesPage';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <PokemonProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
              <header className="fixed top-0 left-0 right-0 z-10 bg-white dark:bg-gray-800 shadow-md transition-colors duration-300">
                <div className="container mx-auto px-4">
                  <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                      <NavLink to="/" className="flex items-center">
                        <img
                          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
                          alt="Pokéball"
                          className="w-8 h-8 mr-2"
                        />
                        <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">Pokémon Explorer</h1>
                      </NavLink>
                    </div>

                    <nav className="flex items-center space-x-6">
                      <NavLink
                        to="/"
                        className={({ isActive }) =>
                          isActive
                            ? "font-medium text-red-600 dark:text-red-400"
                            : "font-medium text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400"
                        }
                        end
                      >
                        Home
                      </NavLink>
                      <NavLink
                        to="/favorites"
                        className={({ isActive }) =>
                          isActive
                            ? "font-medium text-red-600 dark:text-red-400"
                            : "font-medium text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400"
                        }
                      >
                        Favorites
                      </NavLink>
                      <NavLink
                        to="/compare"
                        className={({ isActive }) =>
                          isActive
                            ? "font-medium text-red-600 dark:text-red-400"
                            : "font-medium text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400"
                        }
                      >
                        Compare
                      </NavLink>
                      <div className="border-l border-gray-300 dark:border-gray-700 h-6 mx-2" />
                      <ThemeToggle className="text-gray-600 dark:text-gray-300" />
                    </nav>
                  </div>
                </div>
              </header>

              <main className="container mx-auto px-4 pt-24 pb-8 flex-grow">
                <ErrorBoundary>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/pokemon/:id" element={<DetailPage />} />
                    <Route path="/compare" element={<ComparePage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="*" element={
                      <div className="flex flex-col items-center justify-center p-8 bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Page Not Found</h2>
                        <p className="mb-4">Sorry, the page you're looking for doesn't exist.</p>
                        <NavLink to="/" className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md">
                          Return to Home
                        </NavLink>
                      </div>
                    } />
                  </Routes>
                </ErrorBoundary>
              </main>

              <footer className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-gray-800 dark:to-gray-900 text-white py-8 mt-12">
                <div className="container mx-auto px-4">
                  <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-bold mb-2">Pokémon Explorer</h3>
                      <p className="text-blue-100 dark:text-blue-200">A React application for exploring Pokémon data</p>
                    </div>
                    <div className="flex flex-col items-center md:items-end">
                      <p className="mb-2">Data provided by</p>
                      <a
                        href="https://pokeapi.co/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white dark:bg-gray-700 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 dark:hover:bg-gray-600 transition-colors duration-300"
                      >
                        <div className="flex items-center">
                          PokeAPI
                          <svg className="ml-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="mt-8 pt-4 border-t border-blue-500 dark:border-gray-700 text-center text-sm text-blue-200 dark:text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Pokémon Explorer. All Pokémon content belongs to The Pokémon Company.</p>
                  </div>
                </div>
              </footer>
            </div>
          </Router>
        </PokemonProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
