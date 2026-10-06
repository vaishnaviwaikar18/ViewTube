import { useState } from "react";
import CategoryBar from "../components/CategoryBar";
import VideoCard from "../components/VideoCard";
import { videos } from "../data/videos";

function Home({ searchTerm }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const videos = [

  {
    id: 1,
    title: "Learn React JS From Scratch",
    channel: "Code Academy",
    views: "125K",
    uploaded: "2 days ago",
    thumbnail: "React JS",
    category: "Education",
  },
  {
    id: 2,
    title: "JavaScript Projects for Beginners",
    channel: "Dev World",
    views: "89K",
    uploaded: "5 days ago",
    thumbnail: "JavaScript",
    category: "Education",
  },
  {
    id: 3,
    title: "How Does the Internet Work?",
    channel: "Tech Explained",
    views: "210K",
    uploaded: "1 week ago",
    thumbnail: "Technology",
    category: "Technology",
  },
  {
    id: 4,
    title: "Build Your First Website",
    channel: "Web School",
    views: "56K",
    uploaded: "3 days ago",
    thumbnail: "Web Development",
    category: "Education",
  },
  {
    id: 5,
    title: "Python Programming Basics",
    channel: "Code Academy",
    views: "178K",
    uploaded: "4 days ago",
    thumbnail: "Python",
    category: "Education",
  },
  {
    id: 6,
    title: "Git and GitHub Complete Guide",
    channel: "Developer Hub",
    views: "94K",
    uploaded: "1 week ago",
    thumbnail: "Git & GitHub",
    category: "Technology",
  },
];
  

 const filteredVideos = videos.filter((video) => {
  const query = searchTerm.toLowerCase().trim();

  const matchesSearch =
    video.title.toLowerCase().includes(query) ||
    video.channel.toLowerCase().includes(query) ||
    video.thumbnail.toLowerCase().includes(query);

  const matchesCategory =
    selectedCategory === "All" ||
    video.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  return (
    <main className="home">
    <CategoryBar
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
/>

      <section className="video-grid" aria-label="Recommended videos">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </section>

      {filteredVideos.length === 0 && (
        <p className="no-results">No videos found.</p>
      )}{filteredVideos.length === 0 && (
  <div className="no-results">
    <h2>No videos found</h2>

    <p>
      No videos match your current search and category filters.
    </p>

    <button
      type="button"
      onClick={() => {
        setSelectedCategory("All");
      }}
    >
      Clear category
    </button>
  </div>
)}
    </main>
  );
}

export default Home;