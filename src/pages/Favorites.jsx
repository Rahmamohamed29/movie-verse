
import { Link } from "react-router";
import MovieCard from "../components/sections/MovieCard";
import { useFavoritesStore } from "../store/favoritesStore";

const Favorites = () => {
  const favorites = useFavoritesStore(
    (state) => state.favorites
  );

  return (
    <main className="min-h-screen bg-[#FFF0E8] dark:bg-[#241A2B] text-[#241A2B] dark:text-[#FFF0E8] transition-colors duration-300">

      <div className="container mx-auto px-4 py-10">

        {/* Page Heading */}
        <div className="mb-10">

          <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#D0B9C1] mb-3">
            Your personal collection
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            My Favorites
          </h1>

          <div className="w-16 h-1 bg-[#FF8659] rounded-full mt-4" />

        </div>

        {/* Favorites Movies */}
        {favorites.length > 0 ? (
          <>

            <p className="text-[#725F69] dark:text-[#D0B9C1] mb-6">
              {favorites.length}{" "}
              {favorites.length === 1 ? "movie" : "movies"} saved
            </p>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {favorites.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}

            </section>

          </>
        ) : (

          /* Empty Favorites */
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-[#E6A17E] dark:border-[#493747] bg-white/50 dark:bg-[#302438]/50">

            <p
              className="text-6xl text-[#FF8659] mb-4"
              aria-hidden="true"
            >
              ♡
            </p>

            <h2 className="text-2xl font-semibold mb-3 text-[#241A2B] dark:text-[#FFF0E8]">
              Your favorites list is empty
            </h2>

            <p className="text-[#725F69] dark:text-[#D0B9C1] mb-6">
              Browse movies and tap the heart to save the ones you like.
            </p>

            <Link
              to="/"
              className="inline-flex items-center justify-center bg-[#FF8659] hover:bg-[#F47749] text-[#241A2B] font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#FF8659]/20"
            >
              Discover Movies
            </Link>

          </div>
        )}

      </div>

    </main>
  );
};

export default Favorites;
