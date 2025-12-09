import React, { useEffect, useState } from "react";
import axios from "../axios";
import requests from "../requests";
import "./Banner.css";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);

      const results = request.data.results;

      const randomMovie =
        results[Math.floor(Math.random() * results.length)];

      setMovie(randomMovie);
    }
    fetchData();
  }, []);

  const backgroundImage = movie?.backdrop_path
    ? `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`
    : "none";

  return (
    <header
      className="banner"
      style={{
        backgroundImage,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.name || movie?.title || movie?.original_name}
        </h1>

        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button banner__button--muted">
            More Info
          </button>
        </div>

        <p className="banner__description">
          {movie?.overview?.slice(0, 150)}...
        </p>
      </div>

      <div className="banner__fadeBottom"></div>
    </header>
  );
}

export default Banner;
