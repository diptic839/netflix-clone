import "./pages.css";
import Card from "../components/Card";

const posters = [
  "https://image.tmdb.org/t/p/w300/9Zl6gSWK7QtXj2pC4L5Wv7waPdr.jpg",
  "https://image.tmdb.org/t/p/w300/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg",
  "https://image.tmdb.org/t/p/w300/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg",
  "https://image.tmdb.org/t/p/w300/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
];

export default function Movies() {
  return (
    <div className="page">
      <h1>Movies</h1>
      <div className="cardRow">
        {posters.map((p, i) => (
          <Card key={i} img={p} title="Movie" />
        ))}
      </div>
    </div>
  );
}
