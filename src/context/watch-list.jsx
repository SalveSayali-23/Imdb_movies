import React, { useEffect, useState } from "react";
import { createContext } from "react";

const WatchlistContext = createContext({
  watchList: [],
  addToWatchList: () => {},
  sortWatchlistByRating: () => {},
});
export const WatchlistContextProvider = (props) => {
  const initialWatchlist = JSON.parse(
    window.localStorage.getItem("watchList") || "[]",
  );
  const [watchList, setWatchList] = useState(initialWatchlist);
  const addToWatchList = (movie) => {
    setWatchList((prevState) => [...prevState, movie]);
  };
  const sortWatchlistByRating = (sortAscending = true) => {
    if (sortAscending) {
      const sortAsc = watchList.toSorted(
        (movieA, movieB) => movieA.vote_average - movieB.vote_average,
      );
      setWatchList(sortAsc);
      return;
    }
    const sortDesc = watchList.toSorted(
      (movieA, movieB) => movieB.vote_average - movieA.vote_average,
    );
    setWatchList(sortDesc);
  };

  const context = {
    watchList: watchList,
    addToWatchList: addToWatchList,
    sortWatchlistByRating: sortWatchlistByRating,
  };
  useEffect(() => {
    window.localStorage.setItem("watchList", JSON.stringify(watchList));
  }, [watchList]);

  return (
    <WatchlistContext.Provider value={context}>
      {props.children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistContext;
