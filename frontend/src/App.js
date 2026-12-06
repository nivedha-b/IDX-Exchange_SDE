import logo from './logo.svg';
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

  console.log("App isFavorite:", isFavorite);

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <nav>
          <Link to="/">Properties</Link>
          {" | "}
          <Link to="/favorites">
            Favorites
          </Link>
        </nav>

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
