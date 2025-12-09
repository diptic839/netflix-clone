import React from "react";
import Row from "../components/Row";
import requests from "../requests";

function NewPopular() {
  return (
    <div style={{ marginTop: "80px" }}>
      <h2 className="page__title">New & Popular</h2>
      <Row title="Now Playing" fetchUrl={requests.fetchNowPlaying} />
      <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
      <Row title="Trending This Week" fetchUrl={requests.fetchTrending} />
    </div>
  );
}

export default NewPopular;
