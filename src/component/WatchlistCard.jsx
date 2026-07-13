import { useNavigate } from "react-router";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w780";

const WatchListCard = ({ movie }) => {
  const navigate = useNavigate();

  const movieName = movie.title || movie.name || "Untitled movie";
  const releaseDate =
    movie.release_date || movie.first_air_date || "Release date not available";
  const imagePath = movie.backdrop_path || movie.poster_path;
  const imageUrl = imagePath ? `${IMAGE_BASE_URL}${imagePath}` : "";
  const rating =
    typeof movie.vote_average === "number" ? movie.vote_average.toFixed(1) : "N/A";

  const showMovieDetailsHandler = () => {
    navigate(`/movies/${movie.id}`);
  };

  return (
    <article
      onClick={showMovieDetailsHandler}
      className="group grid cursor-pointer overflow-hidden rounded-lg border border-imdb-border bg-imdb-card shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-imdb-yellow/50 hover:shadow-imdb-yellow/10 md:grid-cols-[minmax(220px,320px)_minmax(0,1fr)]"
    >
      <div className="relative h-48 w-full overflow-hidden bg-black/30 sm:h-56 md:h-full md:min-h-52">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={movieName}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-gray-500">
            Image not available
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-6">
        <div className="min-w-0">
          <h2 className="break-words text-xl font-bold leading-tight text-white transition-colors group-hover:text-imdb-yellow sm:text-2xl">
            {movieName}
          </h2>

          <p className="mt-3 line-clamp-3 break-words text-sm leading-6 text-gray-300 sm:line-clamp-4">
            {movie.overview || "No overview available for this movie."}
          </p>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <span className="max-w-full rounded-md border border-imdb-border px-3 py-1 font-medium text-gray-300">
            Release Date: {releaseDate}
          </span>
          <span className="max-w-full rounded-md border border-imdb-border px-3 py-1 font-medium text-gray-300">
            Rating: {rating}
          </span>
        </div>
      </div>
    </article>
  );
};

export default WatchListCard;
