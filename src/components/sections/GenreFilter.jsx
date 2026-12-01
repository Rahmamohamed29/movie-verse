
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const GenreFilter = ({ selectedGenre, onGenreChange }) => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchGenres = async () => {
      try {
        const response = await fetch(
          `${API_URL}/genre/movie/list?language=en`,
          {
            headers: {
              Authorization: `Bearer ${API_TOKEN}`,
              accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load categories");
        }

        const data = await response.json();
        setGenres(data.genres || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchGenres();

    return () => controller.abort();
  }, []);

  return (
    <div className="w-full">

      <label
        htmlFor="genre"
        className="block text-sm font-semibold text-[#725F69] dark:text-[#D0B9C1] mb-2"
      >
        Categories
      </label>

      <select
        id="genre"
        value={selectedGenre ?? ""}
        disabled={loading || !!error}
        onChange={(e) =>
          onGenreChange(
            e.target.value === "" ? null : Number(e.target.value)
          )
        }
        className="w-full rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-[#FFF0E8] dark:bg-[#241A2B] px-4 py-3 text-sm text-[#241A2B] dark:text-[#FFF0E8] outline-none transition-all duration-300 focus:border-[#FF8659] focus:ring-2 focus:ring-[#FF8659]/30 disabled:opacity-60"
      >
        <option value="">
          {loading ? "Loading Categories..." : "All Categories"}
        </option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}

    </div>
  );
};

export default GenreFilter;
