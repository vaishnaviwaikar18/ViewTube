
import { useEffect, useState } from "react";
import CategoryBar from "../components/Categorybar";
import VideoCard from "../components/VideoCard";

function Home({ searchTerm }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch videos from MongoDB through the backend API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchVideos() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/videos",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch videos");
        }

        const result = await response.json();

        const formattedVideos = result.data.map((video) => ({
          ...video,
          id: video._id,
          image: video.thumbnail,
          views: formatViews(video.views),
        }));

        setVideos(formattedVideos);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVideos();

    return () => controller.abort();
  }, []);

  // Format video views
  function formatViews(views) {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }

    if (views >= 1000) {
      return `${Math.round(views / 1000)}K`;
    }

    return String(views);
  }

  // Apply category and search filters
  const filteredVideos = videos.filter((video) => {
    const matchesCategory =
      selectedCategory === "All" ||
      video.category === selectedCategory;

    const search = (searchTerm || "").trim().toLowerCase();

    const matchesSearch =
      video.title.toLowerCase().includes(search) ||
      video.channel.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="home">
      <CategoryBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <section className="video-grid" aria-label="Recommended videos">
        {loading ? (
          <p>Loading videos...</p>
        ) : error ? (
          <div className="no-results">
            <h2>Unable to load videos</h2>
            <p>{error}. Please check whether your backend server is running.</p>
          </div>
        ) : filteredVideos.length > 0 ? (
          filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))
        ) : (
          <div className="no-results">
            <h2>No videos found</h2>
            <p>
              Try searching with a different title or selecting
              another category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
