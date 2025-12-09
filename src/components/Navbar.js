// src/components/Navbar.js
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNoti, setShowNoti] = useState(false); // ✅ Notification toggle

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--black" : ""}`}>
      <div className="nav__left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Logo"
          className="nav__logo"
        />

        <ul className="nav__links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>Home</NavLink></li>
          <li><NavLink to="/tv" className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>TV Shows</NavLink></li>
          <li><NavLink to="/movies" className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>Movies</NavLink></li>
          <li><NavLink to="/new" className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>New & Popular</NavLink></li>
          <li><NavLink to="/mylist" className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>My List</NavLink></li>
        </ul>
      </div>

      <div className="nav__right">

        {/* 🔍 SEARCH */}
        <button
          className="nav__icon"
          aria-label="search"
          onClick={() => setShowSearch(!showSearch)}
        >
          🔍
        </button>

        {showSearch && (
          <input
            type="text"
            className="nav__search"
            placeholder="Search titles…"
          />
        )}

        {/* 🔔 NOTIFICATIONS */}
        <button
          className="nav__icon"
          aria-label="notifications"
          onClick={() => setShowNoti(!showNoti)}
        >
          🔔
        </button>

        {showNoti && (
          <div className="nav__notifications">
            <p>No new notifications</p>
          </div>
        )}

        {/* Avatar */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="avatar"
          className="nav__avatar"
        />
      </div>
    </nav>
  );
}
