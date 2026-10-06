import { useState } from "react";

function Navbar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(searchTerm);
  }

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu" aria-label="Open menu">
          ☰
        </button>

        <a href="/" className="navbar__logo">
          <span className="navbar__logo-icon">▶</span>
          <span>ViewTube</span>
        </a>
      </div>

      <form className="navbar__search" onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Search"
          aria-label="Search videos"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <button type="submit" aria-label="Search">
          🔍
        </button>
      </form>

      <div className="navbar__actions">
        <button aria-label="Create">＋</button>
        <button aria-label="Notifications">🔔</button>
        <button aria-label="Profile">👤</button>
      </div>
    </header>
  );
}

export default Navbar;