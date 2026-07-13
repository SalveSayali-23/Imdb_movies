import React from "react";
import { useNavigate } from "react-router";
const Movie = ({ movie }) => {
   const navigate=useNavigate()
  const showMovieDetailsHandler=()=>{
   navigate(`/movies/${movie.id}`)
  }
  return (
    <figure onClick={showMovieDetailsHandler} className="group w-44 sm:w-48 bg-imdb-card rounded-lg overflow-hidden border border-imdb-border shadow-md hover:shadow-xl hover:shadow-imdb-yellow/10 hover:border-imdb-yellow/40 transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt=""
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 bg-imdb-yellow text-black text-xs font-bold px-2 py-1 rounded-md shadow">
          ★ {movie.vote_average}
        </span>
      </div>
      <figcaption className="p-3 space-y-1">
        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug">
          {movie.title}
        </h3>
        <h4 className="text-xs text-gray-400">
          Release Date: {movie.release_date}
        </h4>
      </figcaption>
    </figure>
  );
};

export default Movie;
