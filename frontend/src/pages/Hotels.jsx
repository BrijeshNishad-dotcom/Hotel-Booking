import { useContext, useState } from "react";
import HotelsHero from "../components/HotelsHero";
import SearchBox from "../components/SearchBox";
import HotelCard from "../components/HotelCard";
import "./Hotels.css";
import Filters from "../components/Filters";
import { HotelDataProvider } from "../context/HotelsDataContext";

function Hotels() {
    const { hotels, pagination, searchParams, setSearchParams } = useContext(HotelDataProvider);
    const [sortBy, setSortBy] = useState("default");

    let pages = Math.max(0, Number(pagination?.totalPages) || 0);
    let currentPage = Number(pagination?.page) || 1;

    function handlePageChange(newPage) {
        if (newPage >= 1 && newPage <= pages) {
            searchParams.set("page", newPage);
            setSearchParams(searchParams);
            window.scrollTo({ top: 400, behavior: "smooth" });
        }
    }

    // Sort displayed hotels according to user selection
    const sortedHotels = [...(hotels || [])].sort((a, b) => {
        if (sortBy === "price-low") return (a.price || 0) - (b.price || 0);
        if (sortBy === "price-high") return (b.price || 0) - (a.price || 0);
        if (sortBy === "rating") return (b.star_rating || b.rating || 0) - (a.star_rating || a.rating || 0);
        return 0;
    });

    return (
        <>
            <HotelsHero />
            <SearchBox />
            <main className="hotels-main-container">
                <Filters />
                <div className="hotels-grid-container">
                    <div className="hotels-header">
                        <h2 className="number-of-hotels">{pagination?.total ?? sortedHotels.length} Results Found</h2>
                        <div className="hotels-sort">
                            <label htmlFor="sort-hotels">Sort Hotels</label>
                            <select 
                                id="sort-hotels" 
                                className="sort-hotels" 
                                value={sortBy} 
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Recommended</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                        </div>
                    </div>

                    <div className="hotels-card-container">
                        {
                            sortedHotels.length > 0 ? (
                                sortedHotels.map((hotel, index) => {
                                    return <HotelCard data={hotel} key={hotel._id || hotel.id || index} />
                                })
                            ) : (
                                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "40px", color: "var(--gray)" }}>
                                    <h3>No hotels found matching your search.</h3>
                                    <p style={{ marginTop: "8px" }}>Try adjusting your filters or search terms.</p>
                                </div>
                            )
                        }
                    </div>

                    {pages > 1 && (
                        <div className="hotels-pagination">
                            {
                                Array.from({ length: pages }, (_, ix) => {
                                    const pageNum = ix + 1;
                                    return (
                                        <button 
                                            key={ix} 
                                            type="button"
                                            className={`${pageNum === currentPage ? "active-btn" : ""}`}
                                            onClick={() => handlePageChange(pageNum)}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })
                            }
                            {currentPage < pages && (
                                <div className="next-btn" onClick={() => handlePageChange(currentPage + 1)}>
                                    Next &rarr;
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}

export default Hotels;