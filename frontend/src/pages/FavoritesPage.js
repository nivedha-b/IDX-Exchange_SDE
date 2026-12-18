import PropertyCard from "../components/PropertyCard";

function FavoritesPage({ favorites, isFavorite, toggleFavorite }) {
    return (
        <main className="page-shell favorites-page">
            <h1>Favorites ({favorites.length})</h1>

            {favorites.length === 0 ? (
                <div className="empty-state">
                    <h2>No favorite properties yet</h2>
                    <p>Save a property from the listings page and it will appear here.</p>
                </div>
            ) : (
                <div className="property-grid">
                    {favorites.map((property) => (
                        <PropertyCard
                            key={property.L_ListingID}
                            property={property}
                            isFavorite={isFavorite}
                            toggleFavorite={toggleFavorite}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}

export default FavoritesPage;
