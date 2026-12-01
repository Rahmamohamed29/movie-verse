import { useEffect, useState } from "react";

import Loading from "../components/shared/Loading";
import MovieCard from "../components/sections/MovieCard";
import GenreFilter from "../components/sections/GenreFilter";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [categoryMovies, setCategoryMovies] = useState([]);

  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(null);

  // Sorting & Filtering
  const [sortBy, setSortBy] = useState("popularity");
  const [minRating, setMinRating] = useState("0");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Loading States
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(false);

  // Error States
  const [error, setError] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [categoryError, setCategoryError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;
  const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

  const headers = {
    Authorization: `Bearer ${API_TOKEN}`,
    accept: "application/json",
  };

  // Handle Search
  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    setCurrentPage(1);

    setLoading(false);
    setPageLoading(false);
    setSearchLoading(false);
    setCategoryLoading(false);
  };

  // Handle Genre Selection
  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    setCurrentPage(1);

    setLoading(false);
    setPageLoading(false);
    setSearchLoading(false);
    setCategoryLoading(false);
  };

  // Fetch Popular Movies
  useEffect(() => {
    if (query.trim() || selectedGenre !== null) return;

    const controller = new AbortController();

    async function fetchMovies() {
      try {
        setPageLoading(true);

        const params = new URLSearchParams({
          page: String(currentPage),
        });

        const res = await fetch(
          `${API_URL}/movie/popular?${params.toString()}`,
          {
            headers,
            signal: controller.signal,
          },
        );

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();

        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
        setError(null);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setPageLoading(false);
          setLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [API_URL, API_TOKEN, currentPage, query, selectedGenre]);

  // Search Movies
  useEffect(() => {
    const searchQuery = query.trim();

    if (!searchQuery) {
      setSearchResults([]);
      setSearchError(null);
      setSearchLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);
        setSearchError(null);

        const params = new URLSearchParams({
          query: searchQuery,
          include_adult: "false",
          page: String(currentPage),
        });

        const res = await fetch(
          `${API_URL}/search/movie?${params.toString()}`,
          {
            headers,
            signal: controller.signal,
          },
        );

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();

        setSearchResults(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        if (err.name !== "AbortError") {
          setSearchError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, API_URL, API_TOKEN, currentPage]);

  // Fetch Movies by Category
  useEffect(() => {
    if (selectedGenre === null || query.trim()) {
      setCategoryMovies([]);
      setCategoryError(null);
      setCategoryLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchCategoryMovies() {
      try {
        setCategoryLoading(true);
        setCategoryError(null);

        const params = new URLSearchParams({
          with_genres: String(selectedGenre),
          sort_by: "popularity.desc",
          include_adult: "false",
          page: String(currentPage),
        });

        const res = await fetch(
          `${API_URL}/discover/movie?${params.toString()}`,
          {
            headers,
            signal: controller.signal,
          },
        );

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();

        setCategoryMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        if (err.name !== "AbortError") {
          setCategoryError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCategoryLoading(false);
        }
      }
    }

    fetchCategoryMovies();

    return () => controller.abort();
  }, [selectedGenre, API_URL, API_TOKEN, currentPage, query]);

  // Initial Loading
  if (loading) {
    return <Loading />;
  }

  // Main API Error
  if (error && !query.trim() && selectedGenre === null) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center bg-[#FFF0E8] dark:bg-[#241A2B] px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#241A2B] dark:text-[#FFF0E8] mb-3">
            Something went wrong
          </h2>

          <p className="text-[#725F69] dark:text-[#D0B9C1]">Error: {error}</p>
        </div>
      </main>
    );
  }

  // Determine Current Movies
  const isSearching = query.trim().length > 0;

  let displayedMovies = isSearching
    ? searchResults
    : selectedGenre !== null
      ? categoryMovies
      : movies;

  // Filter Search Results by Genre
  if (isSearching && selectedGenre !== null) {
    displayedMovies = displayedMovies.filter((movie) =>
      movie.genre_ids?.includes(selectedGenre),
    );
  }

  // Minimum Rating Filter
  displayedMovies = displayedMovies.filter(
    (movie) => movie.vote_average >= Number(minRating),
  );

  // Sorting
  displayedMovies = [...displayedMovies].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.vote_average - a.vote_average;

      case "release":
        return new Date(b.release_date || 0) - new Date(a.release_date || 0);

      case "title":
        return (a.title || "").localeCompare(b.title || "");

      case "popularity":
      default:
        return b.popularity - a.popularity;
    }
  });

  // Current Loading
  const isCurrentLoading = pageLoading || searchLoading || categoryLoading;

  // Current Error
  const currentError = isSearching
    ? searchError
    : selectedGenre !== null
      ? categoryError
      : error;

  // Page Title
  const pageTitle = isSearching
    ? "Search Results"
    : selectedGenre !== null
      ? "Category Movies"
      : "Popular Movies";

  // Reset Filters
  const resetFilters = () => {
    setSortBy("popularity");
    setMinRating("0");
    setCurrentPage(1);
  };

  // Pagination
  const goToPreviousPage = () => {
    if (currentPage > 1 && !isCurrentLoading) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages && !isCurrentLoading) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF0E8] dark:bg-[#241A2B] text-[#241A2B] dark:text-[#FFF0E8] transition-colors duration-300">
      <div className="container mx-auto px-4 py-10">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#D0B9C1] mb-3">
            Discover your next favorite
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#241A2B] dark:text-[#FFF0E8]">
            {pageTitle}
          </h1>

          <div className="w-16 h-1 bg-[#FF8659] rounded-full mt-4" />
        </div>

        {/* Search Bar */}
        <div className="mb-10 max-w-2xl">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search for a movie..."
              aria-label="Search movies"
              className="w-full px-5 py-4 pl-12 rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] text-[#241A2B] dark:text-[#FFF0E8] placeholder-[#B49A9F] focus:outline-none focus:ring-2 focus:ring-[#FF8659] transition-all duration-300"
            />

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF8659] text-xl">
              ⌕
            </span>
          </div>
        </div>

        {/* Unified Filters Bar */}
        <div className="mb-8 rounded-2xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] p-4 sm:p-5 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
            {/* Categories */}
            <GenreFilter
              selectedGenre={selectedGenre}
              onGenreChange={handleGenreChange}
            />

            {/* Sort By */}
            <div>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-[#FFF0E8] dark:bg-[#241A2B] px-4 py-3 text-sm text-[#241A2B] dark:text-[#FFF0E8] outline-none focus:ring-2 focus:ring-[#FF8659]"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="release">Newest First</option>
                <option value="title">Movie Name (A-Z)</option>
              </select>
            </div>

            {/* Minimum Rating */}
            <div>
              <select
                id="minRating"
                value={minRating}
                onChange={(e) => {
                  setMinRating(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-[#FFF0E8] dark:bg-[#241A2B] px-4 py-3 text-sm text-[#241A2B] dark:text-[#FFF0E8] outline-none focus:ring-2 focus:ring-[#FF8659]"
              >
                <option value="0">All Ratings</option>
                <option value="5">5+ Stars</option>
                <option value="6">6+ Stars</option>
                <option value="7">7+ Stars</option>
                <option value="8">8+ Stars</option>
              </select>
            </div>
          </div>

          {/* Results Count & Reset */}
          <div className="mt-4 pt-4 border-t border-[#F0D8CC] dark:border-[#493747] flex flex-wrap justify-between items-center gap-3">
            <p className="text-sm text-[#725F69] dark:text-[#D0B9C1]">
              {isCurrentLoading
                ? "Updating movies..."
                : `${displayedMovies.length} movies found`}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-[#B45E42] dark:text-[#FF8659] hover:text-[#F47749] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Loading */}
        {isCurrentLoading && (
          <div className="text-center py-10">
            <p className="text-[#B47B68] dark:text-[#D0B9C1] animate-pulse">
              Loading movies...
            </p>
          </div>
        )}

        {/* Errors */}
        {currentError && !isCurrentLoading && (
          <p className="text-center text-red-500 py-6">
            Something went wrong: {currentError}
          </p>
        )}

        {/* Movies Grid */}
        {!isCurrentLoading && !currentError && (
          <>
            {displayedMovies.length > 0 ? (
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayedMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </section>
            ) : (
              <div className="text-center py-16">
                <h2 className="text-2xl font-bold text-[#241A2B] dark:text-[#FFF0E8] mb-3">
                  No Movies Found
                </h2>

                <p className="text-[#725F69] dark:text-[#D0B9C1]">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </>
        )}

        {/* Pagination */}
        {!isCurrentLoading && !currentError && totalPages > 1 && (
          <div className="mt-12 flex flex-wrap justify-center items-center gap-4">
            <button
              type="button"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] px-5 py-3 text-sm font-semibold text-[#241A2B] dark:text-[#FFF0E8] transition hover:bg-[#FFE0D1] dark:hover:bg-[#493747] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>

            <div className="text-sm font-medium text-[#725F69] dark:text-[#D0B9C1]">
              Page{" "}
              <span className="text-[#FF8659] font-bold">{currentPage}</span> of{" "}
              <span className="text-[#FF8659] font-bold">{totalPages}</span>
            </div>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages}
              className="rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] px-5 py-3 text-sm font-semibold text-[#241A2B] dark:text-[#FFF0E8] transition hover:bg-[#FFE0D1] dark:hover:bg-[#493747] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
