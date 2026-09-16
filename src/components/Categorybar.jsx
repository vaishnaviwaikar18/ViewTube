function CategoryBar() {
  const categories = [
    "All",
    "Music",
    "Gaming",
    "Technology",
    "Education",
    "Sports",
  ];

  return (
    <nav className="category-bar" aria-label="Video categories">
      {categories.map((category) => (
        <button key={category}>{category}</button>
      ))}
    </nav>
  );
}

export default CategoryBar;