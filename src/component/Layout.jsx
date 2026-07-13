import React,{useContext} from "react";
import { Link, useLocation } from "react-router";
import WatchlistContext from "../context/watch-list";

const Layout = (props) => {
  const location = useLocation();

  const{watchList}=useContext(WatchlistContext)

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      location.pathname === path
        ? "bg-imdb-yellow text-black"
        : "text-gray-300 hover:text-imdb-yellow hover:bg-white/5"
    }`;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-imdb-card/95 backdrop-blur-sm border-b border-imdb-border shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-imdb-yellow font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
            >
              <span className="bg-imdb-yellow text-black px-2 py-0.5 rounded font-black text-lg">
                IMDb
              </span>
              <span className="hidden sm:inline text-white font-semibold">
                Movie App
              </span>
            </Link>
            <ul className="flex items-center gap-1 sm:gap-2">
              <li>
                <Link to="/" className={navLinkClass("/")}>
                  Trending Movies
                </Link>
              </li>
              <li>
                <Link to="/watchlist" className={navLinkClass("/watchlist")}>
                  Watch List <sup className="text-sm">{watchList.length}</sup>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {props.children}
      </main>

      <footer className="border-t border-imdb-border bg-imdb-card mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            &copy; 2026 Movie App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
