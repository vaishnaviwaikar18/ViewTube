function Sidebar() {
  return (
    <aside className="sidebar">
      <nav aria-label="Main navigation">
        <ul className="sidebar__list">
          <li>
            <a href="/">Home</a>
          </li>

          <li>
            <a href="/trending">Trending</a>
          </li>

          <li>
            <a href="/subscriptions">Subscriptions</a>
          </li>

          <li>
            <a href="/history">History</a>
          </li>

          <li>
            <a href="/liked">Liked Videos</a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;