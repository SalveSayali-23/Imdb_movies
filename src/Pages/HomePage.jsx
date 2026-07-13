import React, { useEffect, useState } from "react";
import axios from "axios";
import Movie from "../component/Movie";
import Banner from "../component/Banner";
// const url='https://api.themoviedb.org/3/movie/popular?language=en-US&page=1'

const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const IMDB_READ_ACCESS_TOKEN=import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN
// console.log(import.meta.env);
// console.log(import.meta.env.VITE_TMDB_BASE_URL);
// console.log(import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN);
const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    axios
      .get(`${TMDB_BASE_URL}/movie/popular?language=en-US&page=${pageNo}`, {
        headers: {
          accept: "application/json",
          Authorization:
            `Bearer ${IMDB_READ_ACCESS_TOKEN}`,
        },
      })
      .then((res) => {
        // console.log(res);
        setMovies(res.data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, [pageNo]);
  const handlePrevPage = () => {
    if (pageNo <= 0) {
      return;
    }
    setPageNo((prevState) => prevState - 1);
  };
  const handleNextPage = () => {
    setPageNo((prevState) => prevState + 1);
  };
  return (
    <div>
      <Banner />

      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Trending Movies
        </h1>
        <p className="mt-1 text-gray-400 text-sm sm:text-base">
          Discover what&apos;s popular right now
        </p>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-10 h-10 border-4 border-imdb-yellow border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading movies...</p>
        </div>
      )}

      {movies && movies.length && (
        <section>
          <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5 justify-items-center">
            {movies.map((movie) => {
              return <Movie key={movie.id} movie={movie} />;
            })}
          </section>
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={handlePrevPage}
              className="px-5 py-2 rounded-md bg-imdb-card border border-imdb-border text-sm font-medium text-gray-300 hover:border-imdb-yellow hover:text-imdb-yellow transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <span className="min-w-[2.5rem] text-center text-sm font-semibold text-imdb-yellow bg-imdb-card border border-imdb-border rounded-md px-3 py-2">
              {pageNo}
            </span>
            <button
              onClick={handleNextPage}
              className="px-5 py-2 rounded-md bg-imdb-card border border-imdb-border text-sm font-medium text-gray-300 hover:border-imdb-yellow hover:text-imdb-yellow transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
