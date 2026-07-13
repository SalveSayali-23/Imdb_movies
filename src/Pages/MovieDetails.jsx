import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import axios from "axios";
import WatchlistContext from "../context/watch-list";

const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const IMDB_READ_ACCESS_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieDetails = () => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();
  const { addToWatchList, watchList } = useContext(WatchlistContext);
  
  useEffect(() => {
    setIsLoading(true);
    setError("");

    axios
      .get(`${TMDB_BASE_URL}/movie/${id}`, {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${IMDB_READ_ACCESS_TOKEN}`,
        },
      })
      .then((res) => {
        setMovie(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        // console.log(err);
        setError("Unable to load movie details. Please try again later.");
        setIsLoading(false);
      });
  }, [id]);

  const addToWatchlistHandler = () => {
    if (!movie) {
      return;
    }
    // const watchlist = JSON.parse(
    //   window.localStorage.getItem("watchlist") || "[]")

    // Avoid adding movie twice
    const isAlreadyPresent = watchList.some((item) => item.id === movie.id);
    if (isAlreadyPresent) {
      console.log("Movie already present");
      return;
    }
    // watchList.push(movie);
    // window.localStorage.setItem("watchlist", JSON.stringify(watchlist));
    addToWatchList(movie);
  };

  const formatMoney = (amount) => {
    if (!amount) {
      return "Not available";
    }

    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  };

  const formatRuntime = (minutes) => {
    if (!minutes) {
      return "Not available";
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  const posterUrl = movie?.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "";

  return (
    <div>
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-10 h-10 border-4 border-imdb-yellow border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading movie details...</p>
        </div>
      )}

      {error && !isLoading && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
          {error}
        </div>
      )}

      {movie && !isLoading && (
        <section className="grid gap-8 lg:grid-cols-[minmax(260px,340px)_1fr]">
          <div className="overflow-hidden rounded-lg border border-imdb-border bg-imdb-card shadow-xl shadow-black/20">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center bg-black/30 px-6 text-center text-sm text-gray-500">
                Poster not available
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
              {movie.title}
            </h1>

            <div className="mb-5 mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-imdb-yellow px-3 py-1 text-sm font-bold text-black">
                {movie.vote_average?.toFixed(1) || "N/A"} / 10
              </span>
              <span className="rounded-md border border-imdb-border bg-imdb-card px-3 py-1 text-sm text-gray-300">
                {movie.vote_count?.toLocaleString() || 0} votes
              </span>
              {movie.status && (
                <span className="rounded-md border border-imdb-border bg-imdb-card px-3 py-1 text-sm text-gray-300">
                  {movie.status}
                </span>
              )}
            </div>

            {movie.tagline && (
              <p className="mt-3 text-lg italic text-imdb-yellow">
                {movie.tagline}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-md border border-imdb-yellow/30 bg-imdb-yellow/10 px-3 py-1 text-sm font-medium text-imdb-yellow"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-gray-300 sm:text-base">
              {movie.overview || "No overview available."}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Release date
                </p>
                <p className="mt-1 font-semibold text-white">
                  {movie.release_date || "Not available"}
                </p>
              </div>
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Runtime
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatRuntime(movie.runtime)}
                </p>
              </div>
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Language
                </p>
                <p className="mt-1 font-semibold text-white">
                  {movie.spoken_languages?.[0]?.english_name ||
                    movie.original_language?.toUpperCase() ||
                    "Not available"}
                </p>
              </div>
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Budget
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatMoney(movie.budget)}
                </p>
              </div>
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Revenue
                </p>
                <p className="mt-1 font-semibold text-white">
                  {formatMoney(movie.revenue)}
                </p>
              </div>
              <div className="rounded-lg border border-imdb-border bg-imdb-card p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Popularity
                </p>
                <p className="mt-1 font-semibold text-white">
                  {movie.popularity?.toFixed(1) || "Not available"}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <h2 className="text-lg font-semibold text-white">Production</h2>
                <div className="mt-3 space-y-2 text-sm text-gray-300">
                  <p>
                    <span className="text-gray-500">Companies: </span>
                    {movie.production_companies?.length
                      ? movie.production_companies
                          .map((company) => company.name)
                          .join(", ")
                      : "Not available"}
                  </p>
                  <p>
                    <span className="text-gray-500">Countries: </span>
                    {movie.production_countries?.length
                      ? movie.production_countries
                          .map((country) => country.name)
                          .join(", ")
                      : "Not available"}
                  </p>
                  {movie.belongs_to_collection && (
                    <p>
                      <span className="text-gray-500">Collection: </span>
                      {movie.belongs_to_collection.name}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">Links</h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  {movie.homepage && (
                    <a
                      href={movie.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md bg-imdb-yellow px-4 py-2 text-sm font-bold text-black transition-opacity hover:opacity-90"
                    >
                      Official site
                    </a>
                  )}
                  <button
                    type="button"
                    className="rounded-md border border-imdb-border bg-imdb-card px-4 py-2 text-sm font-semibold text-gray-200 transition-colors hover:border-imdb-yellow hover:text-imdb-yellow"
                    onClick={addToWatchlistHandler}
                  >
                    Add to Watchlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default MovieDetails;
