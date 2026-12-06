import { useEffect, useState } from "react";

function useFavorites() {
    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");

        if(savedFavorites) {
            try {
                return JSON.parse(savedFavorites)
            } catch (error) {
                return [];
            }
        }

        return [];
    });

    useEffect(() => {
        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);

    function isFavorite(listingId) {
        return favorites.some(
            (property) => property.L_ListingID === listingId
        );
    }

    function addFavorite(property) {
        setFavorites((previousFavorites) => [
            ...previousFavorites,
            property
        ]);
    }

    function removeFavorite(listingId) {
        setFavorites((previousFavorites) =>
            previousFavorites.filter(
                (property) =>
                    property.L_ListingID !== listingId
            )
        );
    }

    function toggleFavorite(property) {
        if (isFavorite(property.L_ListingID)) {
            removeFavorite(property.L_ListingID);
        } else {
            addFavorite(property);
        }
    }

    return {
        favorites,
        isFavorite,
        toggleFavorite
    };
}

export default useFavorites;