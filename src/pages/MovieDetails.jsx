
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import Loading from "../components/shared/Loading";

const IMAGE_URL = "https://image.tmdb.org/t/p/";
const API_URL = import.meta.env.VITE_API_URL;
const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [crew, setCrew] = useState([]);

  const [similarMovies, setSimilarMovies] = useState([]);
  const [similarLoading, setSimilarLoading] = useState(true);
  const [similarError, setSimilarError] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovie() {
      try {
        setLoading(true);
        setError(null);
        setMovie(null);
        setTrailer(null);
        setCast([]);
        setCrew([]);

        setSimilarMovies([]);
        setSimilarLoading(true);
        setSimilarError(null);

        const res = await fetch(
          `${API_URL}/movie/${id}?append_to_response=videos,credits`,
          {
            headers: {
              Authorization: `Bearer ${API_TOKEN}`,
              accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();

        setMovie(data);

        // Get Trailer
        const videos = data.videos?.results || [];

        const youtubeVideos = videos.filter(
          (video) =>
            video.site === "YouTube" &&
            video.key &&
            ["Trailer", "Teaser"].includes(video.type)
        );

        const selectedTrailer =
          youtubeVideos.find(
            (video) =>
              video.type === "Trailer" &&
              video.official === true
          ) ||
          youtubeVideos.find(
            (video) => video.type === "Trailer"
          ) ||
          youtubeVideos.find(
            (video) => video.type === "Teaser"
          );

        setTrailer(selectedTrailer || null);

        // Get Cast
        setCast(data.credits?.cast || []);

        // Get Crew
        setCrew(data.credits?.crew || []);

        // Get Similar Movies
        try {
          const similarRes = await fetch(
            `${API_URL}/movie/${id}/similar?language=en-US&page=1`,
            {
              headers: {
                Authorization: `Bearer ${API_TOKEN}`,
                accept: "application/json",
              },
              signal: controller.signal,
            }
          );

          if (!similarRes.ok) {
            throw new Error("Could not load similar movies.");
          }

          const similarData = await similarRes.json();

          setSimilarMovies(
            (similarData.results || []).filter(
              (similarMovie) => similarMovie.poster_path
            )
          );
        } catch (similarErr) {
          if (similarErr.name !== "AbortError") {
            setSimilarError(similarErr.message);
          }
        } finally {
          if (!controller.signal.aborted) {
            setSimilarLoading(false);
          }
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovie();

    return () => controller.abort();
  }, [id]);

  if (loading) return <Loading />;

  if (error) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center bg-[#FFF0E8] dark:bg-[#241A2B] px-4">
        <p className="text-[#725F69] dark:text-[#D0B9C1] text-lg">
          Error: {error}
        </p>
      </main>
    );
  }

  if (!movie) return null;

  // Get Director and Writer
  const director = crew.find(
    (person) => person.job === "Director"
  );

  const writers = crew.filter(
    (person) =>
      person.job === "Writer" ||
      person.job === "Screenplay"
  );

  const displayedCast = cast.slice(0, 10);

  return (
    <main className="min-h-screen bg-[#FFF0E8] dark:bg-[#241A2B] text-[#241A2B] dark:text-[#FFF0E8] transition-colors duration-300">
      <div className="container mx-auto px-4 py-12">

        {/* Movie Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Movie Poster */}
          <div className="flex justify-center">
            {movie.poster_path ? (
              <img
                src={`${IMAGE_URL}w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full max-w-sm rounded-2xl shadow-2xl shadow-[#B47B68]/20 dark:shadow-black/50 border border-[#F0D8CC] dark:border-[#493747]"
              />
            ) : (
              <div className="w-full max-w-sm aspect-[0.6666667] flex items-center justify-center rounded-2xl bg-[#F0D8CC] dark:bg-[#302438] text-[#725F69] dark:text-[#D0B9C1]">
                No Poster Available
              </div>
            )}
          </div>

          {/* Movie Information */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#E6A17E] mb-4">
              Movie Details
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#241A2B] dark:text-[#FFF0E8] mb-6 leading-tight">
              {movie.title}
            </h1>

            <div className="w-16 h-1 bg-[#FF8659] rounded-full mb-7" />

            <h2 className="text-xl font-semibold text-[#241A2B] dark:text-[#FFF0E8] mb-3">
              Overview
            </h2>

            <p className="text-[#725F69] dark:text-[#D0B9C1] leading-8 mb-8">
              {movie.overview || "No overview available."}
            </p>

            {/* Movie Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="bg-white dark:bg-[#302438] border border-[#F0D8CC] dark:border-[#493747] rounded-xl p-5">
                <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                  Release Date
                </p>
                <p className="text-lg font-semibold">
                  {movie.release_date || "Not available"}
                </p>
              </div>

              <div className="bg-white dark:bg-[#302438] border border-[#F0D8CC] dark:border-[#493747] rounded-xl p-5">
                <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                  Rating
                </p>
                <p className="text-lg font-semibold">
                  <span className="text-[#FF8659]">★</span>{" "}
                  {movie.vote_average?.toFixed(1) ?? "N/A"} / 10
                </p>
              </div>

              <div className="bg-white dark:bg-[#302438] border border-[#F0D8CC] dark:border-[#493747] rounded-xl p-5">
                <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                  Runtime
                </p>
                <p className="text-lg font-semibold">
                  {movie.runtime
                    ? `${movie.runtime} minutes`
                    : "Not available"}
                </p>
              </div>

              <div className="bg-white dark:bg-[#302438] border border-[#F0D8CC] dark:border-[#493747] rounded-xl p-5">
                <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                  Status
                </p>
                <p className="text-lg font-semibold">
                  {movie.status || "Not available"}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Cast & Crew */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#E6A17E] mb-3">
              People Behind The Movie
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Cast & Crew
            </h2>

            <div className="w-16 h-1 bg-[#FF8659] rounded-full mt-4" />
          </div>

          {/* Director & Writers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] p-5">
              <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                Director
              </p>
              <p className="text-lg font-semibold">
                {director?.name || "Not available"}
              </p>
            </div>

            <div className="rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] p-5">
              <p className="text-sm text-[#B47B68] dark:text-[#E6A17E] mb-2">
                Writer
              </p>
              <p className="text-lg font-semibold">
                {writers.length > 0
                  ? writers.map((writer) => writer.name).join(", ")
                  : "Not available"}
              </p>
            </div>
          </div>

          {/* Actors */}
          <h3 className="text-xl font-bold mb-6">
            Top Cast
          </h3>

          {displayedCast.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {displayedCast.map((person) => (
                <div
                  key={person.cast_id || person.credit_id}
                  className="overflow-hidden rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] transition-transform duration-300 hover:-translate-y-1"
                >
                  {person.profile_path ? (
                    <img
                      src={`${IMAGE_URL}w342${person.profile_path}`}
                      alt={person.name}
                      loading="lazy"
                      className="w-full aspect-[0.75] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[0.75] flex items-center justify-center bg-[#F0D8CC] dark:bg-[#493747] text-[#B47B68] dark:text-[#D0B9C1] text-4xl">
                      👤
                    </div>
                  )}

                  <div className="p-3">
                    <h4 className="font-semibold text-sm text-[#241A2B] dark:text-[#FFF0E8] line-clamp-1">
                      {person.name}
                    </h4>

                    <p className="text-xs text-[#725F69] dark:text-[#D0B9C1] mt-1 line-clamp-2">
                      {person.character || "Unknown Role"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#725F69] dark:text-[#D0B9C1]">
              Cast information is not available.
            </p>
          )}
        </section>

        {/* Movie Trailer */}
        <section className="mt-16">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#E6A17E] mb-3">
              Watch Now
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Movie Trailer
            </h2>

            <div className="w-16 h-1 bg-[#FF8659] rounded-full mt-4" />
          </div>

          {trailer ? (
            <div className="overflow-hidden rounded-2xl border border-[#F0D8CC] dark:border-[#493747] bg-black shadow-xl">
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                  title={`${movie.title} Trailer`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroVerse; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="p-4 bg-white dark:bg-[#302438]">
                <h3 className="font-semibold">
                  {trailer.name}
                </h3>

                <p className="text-sm text-[#725F69] dark:text-[#D0B9C1] mt-1">
                  {trailer.official
                    ? "Official Trailer"
                    : trailer.type}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] p-10 text-center">
              <p className="text-4xl mb-4">🎬</p>

              <h3 className="text-xl font-semibold mb-2">
                No Trailer Available
              </h3>

              <p className="text-[#725F69] dark:text-[#D0B9C1]">
                Sorry, there is no trailer available for this movie.
              </p>
            </div>
          )}
        </section>

        {/* Similar Movies */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[#B47B68] dark:text-[#E6A17E] mb-3">
              You May Also Like
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Similar Movies
            </h2>

            <div className="w-16 h-1 bg-[#FF8659] rounded-full mt-4" />
          </div>

          {similarLoading ? (
            <p className="text-[#725F69] dark:text-[#D0B9C1]">
              Loading similar movies...
            </p>
          ) : similarError ? (
            <p className="text-red-500">
              {similarError}
            </p>
          ) : similarMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {similarMovies.slice(0, 10).map((similarMovie) => (
                <Link
                  to={`/movies/${similarMovie.id}`}
                  key={similarMovie.id}
                  className="group overflow-hidden rounded-xl border border-[#F0D8CC] dark:border-[#493747] bg-white dark:bg-[#302438] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#B47B68]/10"
                >
                  <div className="overflow-hidden">
                    <img
                      src={`${IMAGE_URL}w342${similarMovie.poster_path}`}
                      alt={similarMovie.title}
                      loading="lazy"
                      className="w-full aspect-[0.75] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-3">
                    <h3 className="font-semibold text-sm line-clamp-2 text-[#241A2B] dark:text-[#FFF0E8] group-hover:text-[#FF8659] transition-colors">
                      {similarMovie.title}
                    </h3>

                    <div className="flex items-center justify-between gap-2 mt-3">
                      <span className="text-xs text-[#725F69] dark:text-[#D0B9C1]">
                        {similarMovie.release_date
                          ? similarMovie.release_date.slice(0, 4)
                          : "Unknown year"}
                      </span>

                      <span className="text-xs font-semibold text-[#FF8659]">
                        ★ {similarMovie.vote_average?.toFixed(1) || "N/A"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-[#725F69] dark:text-[#D0B9C1]">
              No similar movies available.
            </p>
          )}
        </section>

      </div>
    </main>
  );
};

export default MovieDetails;
