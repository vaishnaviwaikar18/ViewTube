function Navbar() {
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

      <form className="navbar__search">
        <input
          type="search"
          placeholder="Search"
          aria-label="Search videos"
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