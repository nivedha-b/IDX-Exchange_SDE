function Pagination({ currentPage, totalPages, onPageChange }) {
    const pages = [];

    if(totalPages <= 1) { // hide pagination when there is one page
        return null;
    } else if(totalPages <= 7) { // small numbers of pages: show all pages
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
    } else if(currentPage <= 3) { // near beginning
        pages.push(1, 2, 3, 4, "...", totalPages);
    } else if(currentPage >= totalPages - 2) { // near end
        pages.push(
            1,
            "...",
            totalPages - 3,
            totalPages - 2,
            totalPages - 1,
            totalPages
        )
    } else { // in middle
        pages.push(
            1,
            "...", 
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalPages
        )
    }

    return (
        <nav className="pagination" aria-label="Property results pages">
            
            <button className="pagination-arrow"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Previous
            </button>

            {pages.map((page, index) => (
                page === "..." ? (
                    <span className="pagination-ellipsis" key={`ellipsis-${index}`}>
                        ...
                    </span>
                ) : (
                    <button
                        className={page === currentPage ? "active" : ""}
                        aria-current={page === currentPage ? "page" : undefined}
                        key={page}
                        onClick={() => onPageChange(page)}
                    >
                        {page}
                    </button>
                )
            ))}

            <button className="pagination-arrow"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next
            </button>

        </nav>
    );
}

export default Pagination;
