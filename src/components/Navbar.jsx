
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("user")));
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("authChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(searchTerm);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu" aria-label="Open menu">
          ☰
        </button>

        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">▶</span>
          <span>ViewTube</span>
        </Link>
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
        {user ? (
          <>
            <Link to="/upload" title="Upload video">＋</Link>
            <span className="navbar__username">
              Hi, {user.name}
            </span>
            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
