import PropertyCard from "../components/PropertyCard";

function FavoritesPage({ favorites, isFavorite, toggleFavorite }) {
    return (
        <div>
            <h1>Favorites ({favorites.length})</h1>

            {favorites.length === 0 ? (
                <p>No favorite properties yet.</p>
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
        </div>
    );
}

export default FavoritesPage;