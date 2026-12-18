import { useEffect, useState } from "react";
import { fetchProperties } from "../api/client";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";
import Pagination from "../components/Pagination";

function ListingsPage({ isFavorite, toggleFavorite} ) {
    
    const [properties, setProperties] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(20);
    const [activeFilters, setActiveFilters] = useState({}); // store active filters from PropertyFilters

    // calculate the page count and visible result range for text such as
    // "Showing 21-40 of 150 properties" without exceeding the total result count
    const totalPages = Math.ceil(total / itemsPerPage);
    const startItem = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, total);

    useEffect(() => {
        async function loadInitialProperties() {
            try {
                setLoading(true);
                setError(null);

                const data = await fetchProperties({
                    limit: itemsPerPage,
                    offset: 0
                });

                setProperties(data.results);
                setTotal(data.total);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadInitialProperties();
    }, [itemsPerPage]);


    async function loadProperties(filters = {}, page = 1) {
        try {
            setLoading(true);
            setError(null);

            // convert the UI's 1-based page number into the row offset expected by the API
            const offset = (page - 1) * itemsPerPage;

            const data = await fetchProperties({
                ...filters,
                limit: itemsPerPage,
                offset: offset
            });

            setProperties(data.results);
            setTotal(data.total);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleSearch(filters) {
        setActiveFilters(filters);
        setCurrentPage(1);

        await loadProperties(filters, 1);
    }

    async function handleClear() {
        setActiveFilters({});
        setCurrentPage(1);

        await loadProperties({}, 1)
    }

    async function handlePageChange(page) {
        setCurrentPage(page);

        await loadProperties(activeFilters, page);
        window.scrollTo(0, 0);
    }

    return (
        <main className="page-shell listings-page">
            <h1>Properties</h1>

            <PropertyFilters
                onSearch={handleSearch}
                onClear={handleClear}
            />

            {loading ? (
                <p>Loading properties...</p>
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <>
                    <p className="results-summary">
                        Showing {startItem}-{endItem} of {total} properties
                    </p>

                    {properties.length === 0 ? (
                        <div className="empty-state">
                            <h2>No properties found</h2>
                            <p>Try adjusting your search filters.</p>
                        </div>
                    ) : (
                        <>
                            <div className="property-grid">
                                {properties.map((property) => (
                                    <PropertyCard
                                        key={property.L_ListingID}
                                        property={property}
                                        isFavorite={isFavorite}
                                        toggleFavorite={toggleFavorite}
                                    />
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            )}
                        </>
                    )}
                </>
            )}
        </main>
    );
}

export default ListingsPage;
