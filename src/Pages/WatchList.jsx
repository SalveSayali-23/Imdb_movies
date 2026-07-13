import { useContext, useState, useEffect } from "react";
import WatchListCard from "../component/WatchlistCard";
import WatchlistContext from "../context/watch-list";
import { FaArrowUp } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";
const WatchList = () => {
  const { watchList, sortWatchlistByRating } = useContext(WatchlistContext);
  const [searchInput, setSearchInput] = useState("");
  const [genreList, setGenreList] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All Genre");
  const searchInputHandler = (e) => {
    // Handle search input changes
    // console.log(e.target.value)
    setSearchInput(e.target.value);
  };
  const sortAscendingHandler = () => {
    sortWatchlistByRating(true);
  };

  const sortDescHandler = () => {
    sortWatchlistByRating(false);
  };
  
  useEffect(() => {
    const allGenres = watchList.map((movie) => {
      return movie.genres[0].name;
    });
    // setGenreList(['All Genre', ...new Set(allGenres)])
    const uniqueGenreList = ["All Genre", ...new Set(allGenres)];
    // console.log(uniqueGenreList)
    setGenreList(uniqueGenreList);
  }, [watchList]);
  
  const genreClickHandler = (genre) => {
    setSelectedGenre(genre);
  };
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          My Watch List
        </h1>
        <p className="mt-1 text-gray-400 text-sm sm:text-base">
          Your saved movies will appear here
        </p>
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-lg border border-imdb-border bg-imdb-card/50 p-3">
        {genreList.map((g, idx) => {
          return (
            <button
              onClick={() => genreClickHandler(g)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                selectedGenre === g
                  ? "border-imdb-yellow bg-imdb-yellow text-black shadow-md shadow-imdb-yellow/20"
                  : "border-imdb-border bg-black/20 text-gray-300 hover:border-imdb-yellow/60 hover:text-imdb-yellow"
              }`}
              key={idx}
            >
              {g}
            </button>
          );
        })}
      </div>
      <input
        type="text"
        placeholder="Search your watchlist..."
        className="w-100 my-5 p-2 bg-imdb-card/50 text-gray-400 placeholder:text-gray-500 border border-imdb-border focus:ring-2 focus:ring-blue-500 focus:outline-none"
        onChange={searchInputHandler}
      />
      <h4 className="text-lg font-semibold text-white mb-2 my-2 flex items-center gap-2 cursor-pointer">
        Sort by Rating <FaArrowUp onClick={sortAscendingHandler} />
        <FaArrowDown onClick={sortDescHandler} />
      </h4>
      {watchList.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-4 rounded-lg border border-dashed border-imdb-border bg-imdb-card/50">
          <div className="text-5xl mb-4 font-black text-imdb-yellow/40">
            IMDb
          </div>
          <p className="text-gray-400 text-center text-sm sm:text-base">
            This is Watchlist
          </p>
          <p className="text-gray-600 text-center text-xs sm:text-sm mt-2">
            No movies saved yet
          </p>
        </div>
      ) : (
        <section className="space-y-5">
          {watchList
            .filter((movie) => {
              if (selectedGenre === "All Genre") {
                return true;
              }
              return selectedGenre === movie.genres[0].name;
            })
            .filter((movie) =>
              movie.title
                .trim()
                .toLowerCase()
                .includes(searchInput.trim().toLowerCase()),
            )
            .map((movie) => {
              return <WatchListCard key={movie.id} movie={movie} />;
            })}
        </section>
      )}
    </div>
  );
};

export default WatchList;
