import React from "react";
// import Card from './component/Card'
import HomePage from "./Pages/HomePage";
import WatchList from "./Pages/WatchList";
import {Route, Routes } from "react-router";
import Layout from "./component/Layout"; 
import MovieDetails from "./Pages/MovieDetails";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchList />} />
        <Route path='/movies/:id' element={<MovieDetails/>} />
      </Routes>
    </Layout>
  );
};

export default App;
