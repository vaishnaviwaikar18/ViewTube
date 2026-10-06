import CategoryBar from "../components/CategoryBar";
import VideoCard from "../components/VideoCard";

function Home({ searchTerm }) {
  const videos = [
    {
      id: 1,
      title: "Learn React JS From Scratch",
      channel: "Code Academy",
      views: "125K",
      uploaded: "2 days ago",
      thumbnail: "React JS",
    },
    {
      id: 2,
      title: "JavaScript Projects for Beginners",
      channel: "Dev World",
      views: "89K",
      uploaded: "5 days ago",
      thumbnail: "JavaScript",
    },
    {
      id: 3,
      title: "How Does the Internet Work?",
      channel: "Tech Explained",
      views: "210K",
      uploaded: "1 week ago",
      thumbnail: "Technology",
    },
    {
      id: 4,
      title: "Build Your First Website",
      channel: "Web School",
      views: "56K",
      uploaded: "3 days ago",
      thumbnail: "Web Development",
    },
    {
      id: 5,
      title: "Python Programming Basics",
      channel: "Code Academy",
      views: "178K",
      uploaded: "4 days ago",
      thumbnail: "Python",
    },
    {
      id: 6,
      title: "Git and GitHub Complete Guide",
      channel: "Developer Hub",
      views: "94K",
      uploaded: "1 week ago",
      thumbnail: "Git & GitHub",
    },
  ];

  const filteredVideos = videos.filter((video) => {
    const query = searchTerm.toLowerCase().trim();

    return (
      video.title.toLowerCase().includes(query) ||
      video.channel.toLowerCase().includes(query) ||
      video.thumbnail.toLowerCase().includes(query)
    );
  });

  return (
    <main className="home">
      <CategoryBar />

      <section className="video-grid" aria-label="Recommended videos">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </section>

      {filteredVideos.length === 0 && (
        <p className="no-results">No videos found.</p>
      )}
    </main>
  );
}

export default Home;