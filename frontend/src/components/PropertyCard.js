import { useNavigate } from "react-router-dom";
import PropertyImageCarousel from "./PropertyImageCarousel";
import PropTypes from "prop-types";

function PropertyCard({ property, isFavorite, toggleFavorite }) {

    const navigate = useNavigate();

    return (
        <article className="property-card" onClick={() => navigate(`/property/${property.L_ListingID}`)} tabIndex="0" role="button" onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                navigate(`/property/${property.L_ListingID}`);
            }
        }}>
            <PropertyImageCarousel photos={property.L_Photos} />
            <button
                className={`favorite-button ${
                    isFavorite(property.L_ListingID) ? "favorited" : ""
                }`}
                onClick={(event) => {
                    event.stopPropagation();
                    toggleFavorite(property);
                }}
                aria-label={
                    isFavorite(property.L_ListingID)
                        ? "Remove from favorites"
                        : "Add to favorites"
                }
            >
                <svg
                    className="heart-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"
                    />
                </svg>
            </button>
            <div className="property-card-body">
                <h2>${property.L_SystemPrice?.toLocaleString()}</h2>
                <p className="property-address">{property.L_Address}</p>
                <p className="property-location">{property.L_City}, {property.L_State}</p>
                <p className="property-stats"><span>{property.L_Keyword2} beds</span><span>{property.LM_Dec_3} baths</span><span>{property.LM_Int2_3 ?? "N/A"} sqft</span></p>
            </div>
        </article>
    );
}

PropertyCard.propTypes = {
    property: PropTypes.object.isRequired,
    isFavorite: PropTypes.func.isRequired,
    toggleFavorite: PropTypes.func.isRequired
};

export default PropertyCard;
