import { useState } from "react";

function PropertyImageCarousel({ photos }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // L_Photos is stored as a JSON-formatted string and may contain invalid data,
    // so parse it safely and fall back to an empty array instead of crashing the UI.
    let parsedPhotos = [];

    try {
        parsedPhotos = JSON.parse(photos || "[]");

        if(!Array.isArray(parsedPhotos)) {
            parsedPhotos = [];
        }
    } catch(error) {
        parsedPhotos = [];
    }

    function handlePrevious(event) {
        event.stopPropagation();
        setCurrentIndex((prevIndex) =>
            prevIndex === 0
                ? parsedPhotos.length - 1
                : prevIndex - 1
        );
    }

    function handleNext(event) {
        event.stopPropagation();
        setCurrentIndex((currentIndex + 1) % parsedPhotos.length);
    }

    if(parsedPhotos.length === 0) {
        return (
            <div className="property-image-carousel">
                <div className="image-placeholder">No image available</div>
            </div>
        );
    }

    return (
        <div className="property-image-carousel">
            <img src={parsedPhotos[currentIndex]} alt="Property"/>

            {parsedPhotos.length > 1 && (
                <>
                    <button className="carousel-button carousel-previous" aria-label="Previous property photo" onClick={handlePrevious}>
                        ‹
                    </button>

                    <button className="carousel-button carousel-next" aria-label="Next property photo" onClick={handleNext}>
                        ›
                    </button>
                </>
            )}

            <span className="photo-counter">
                {currentIndex + 1} / {parsedPhotos.length}
            </span>
        </div>
    );
}

export default PropertyImageCarousel;
