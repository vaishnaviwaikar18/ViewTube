
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function VideoDetails() {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  // Fetch selected video from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    async function fetchVideo() {
      try {
        setLoading(true);
        setError("");
        setVideo(null);

        const response = await fetch(
          `http://localhost:5000/api/videos/${videoId}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Video not found");
        }

        setVideo(result.data);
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

    fetchVideo();

    return () => controller.abort();
  }, [videoId]);

  function handleLike() {
    setLiked((previous) => !previous);
    setDisliked(false);
  }

  function handleDislike() {
    setDisliked((previous) => !previous);
    setLiked(false);
  }

  if (loading) {
    return (
      <main className="video-details">
        <p>Loading video...</p>
      </main>
    );
  }

  if (error || !video) {
    return (
      <main className="video-details">
        <h1>{error || "Video not found"}</h1>
        <Link to="/" className="video-details__back">
          Back to Home
        </Link>
      </main>
    );
  }

  function formatViews(views) {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }

    if (views >= 1000) {
      return `${Math.round(views / 1000)}K`;
    }

    return String(views);
  }

  return (
    <main className="video-details">
      <div className="video-details__player">
        {video.videoUrl ? (
          <video
            key={video._id}
            className="video-player"
            controls
            playsInline
            preload="metadata"
            poster={video.thumbnail}
          >
            <source src={video.videoUrl} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        ) : (
          <div className="video-player__error">
            Video is currently unavailable.
          </div>
        )}
      </div>

      <h1>{video.title}</h1>

      <div className="video-details__actions">
        <div className="video-details__channel">
          <div className="video-details__avatar">
            {video.channel.charAt(0)}
          </div>
          <strong>{video.channel}</strong>
        </div>

        <div className="video-details__buttons">
          <button
            type="button"
            className={liked ? "selected" : ""}
            onClick={handleLike}
          >
            {liked ? "👍 Liked" : "👍 Like"}
          </button>

          <button
            type="button"
            className={disliked ? "selected" : ""}
            onClick={handleDislike}
          >
            👎 Dislike
          </button>
        </div>
      </div>

      <p className="video-details__stats">
        {formatViews(video.views)} views • {video.uploaded}
      </p>

      <div className="video-details__description">
        <h3>Description</h3>
        <p>{video.description}</p>
      </div>

      <Link to="/" className="video-details__back">
        ← Back to Home
      </Link>
    </main>
  );
}

export default VideoDetails;
