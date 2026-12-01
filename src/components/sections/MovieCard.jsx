
import { Link } from "react-router";
import { useFavoritesStore } from "../../store/favoritesStore";

const MovieCard = ({ movie }) => {
  const isFavorite = useFavoritesStore((state) =>
    state.favorites.some((favorite) => favorite.id === movie.id)
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  return (
    <div className="bg-white dark:bg-[#302438] rounded-2xl overflow-hidden border border-[#F0D8CC] dark:border-[#493747] shadow-md hover:shadow-xl hover:shadow-[#FF8659]/15 hover:border-[#FF8659]/60 hover:-translate-y-2 transition-all duration-300 group">

      {/* Movie Poster */}
      <div className="overflow-hidden relative">

        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={`${movie.title} poster`}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-80 flex items-center justify-center bg-[#FFE0D1] dark:bg-[#493747] text-[#725F69] dark:text-[#D0B9C1]">
            No poster available
          </div>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => toggleFavorite(movie)}
          aria-label={
            isFavorite
              ? `Remove ${movie.title} from favorites`
              : `Add ${movie.title} to favorites`
          }
          aria-pressed={isFavorite}
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className={`absolute top-3 right-3 z-10 w-11 h-11 rounded-full ${
            isFavorite
              ? "bg-[#FF8659] text-[#241A2B]"
              : "bg-black/65 hover:bg-[#FF8659] text-white hover:text-[#241A2B]"
          } text-2xl flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF8659]`}
        >
          <span aria-hidden="true">
            {isFavorite ? "♥" : "♡"}
          </span>
        </button>

        <div className="absolute inset-0 bg-linea-to-t from-black/40 via-transparent to-transparent opacity-70 pointer-events-none" />

      </div>

      {/* Movie Info */}
      <div className="p-5">

        <h2 className="text-xl font-bold mb-3 text-[#241A2B] dark:text-[#FFF0E8] line-clamp-1 group-hover:text-[#FF8659] transition-colors duration-300">
          {movie.title}
        </h2>

        <p className="text-[#725F69] dark:text-[#D0B9C1] text-sm leading-7 line-clamp-3 mb-6">
          {movie.overview || "No description available."}
        </p>

        <Link
          to={`/movies/${movie.id}`}
          className="inline-flex items-center justify-center bg-[#FF8659] hover:bg-[#F47749] text-[#241A2B] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#FF8659]/20"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default MovieCard;
