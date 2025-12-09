// components/Row.js
import React, { useEffect, useState, useRef } from "react";
import axios from "../axios";
import "./Row.css";

const BASE_IMG = "https://image.tmdb.org/t/p/w500";

export default function Row({ title, fetchUrl, isLarge }) {
  const [items, setItems] = useState([]);
  const rowRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    async function fetchData() {
      try {
        const res = await axios.get(fetchUrl);
        if (mounted) setItems(res.data.results || []);
      } catch (err) {
        console.error("Row fetch error:", err);
        setItems([]);
      }
    }
    fetchData();
    return () => (mounted = false);
  }, [fetchUrl]);

  const scroll = (dir = "left") => {
    const el = rowRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth - 200;
    el.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="row__section">
      <div className="row__titleWrap">
        <h2 className="row__title">{title}</h2>
        <div className="row__actions">
          <button className="row__see">See All</button>
          <div className="row__arrows">
            <button onClick={() => scroll("left")} className="row__arrow">◀</button>
            <button onClick={() => scroll("right")} className="row__arrow">▶</button>
          </div>
        </div>
      </div>

      <div className={`row__posters ${isLarge ? "row__posters--large" : ""}`} ref={rowRef}>
        {items.map((m) => {
          const path = isLarge ? m.poster_path : m.backdrop_path || m.poster_path;
          if (!path) return null;
          return (
            <div className="posterCard" key={m.id}>
              <img
                className={`posterCard__img ${isLarge ? "posterCard__img--large" : ""}`}
                src={`${BASE_IMG}${path}`}
                alt={m.title || m.name}
                loading="lazy"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
