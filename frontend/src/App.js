import './App.css';
import ListingsPage from "./pages/ListingsPage";
import PropertyDetailPage from './pages/PropertyDetailPage';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import useFavorites from './hooks/useFavorites';
import FavoritesPage from './pages/FavoritesPage';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const {
    favorites,
    isFavorite,
    toggleFavorite,
  } = useFavorites();

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <header className="site-header">
          <div className="site-header-inner">
            <nav className="site-nav" aria-label="Main navigation">
              <Link className="site-nav-link" to="/">Properties</Link>
              <Link className="site-nav-link" to="/favorites">
                Favorites ({favorites.length})
              </Link>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<ListingsPage isFavorite={isFavorite} toggleFavorite={toggleFavorite}/>} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage favorites={favorites} isFavorite={isFavorite} toggleFavorite={toggleFavorite}/>} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
