import { Link, useParams } from "react-router-dom";
import { videos } from "../data/videos";

function VideoDetails() {
  const { videoId } = useParams();

  const video = videos.find(
    (item) => item.id === Number(videoId)
  );

  if (!video) {
    return (
      <main className="video-details">
        <h1>Video not found</h1>
        <p>The video you are looking for does not exist.</p>

        <Link to="/" className="video-details__back">
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="video-details">
      <div className="video-details__player">
        <span>{video.thumbnail}</span>
      </div>

      <h1>{video.title}</h1>

      <p className="video-details__channel">
        {video.channel}
      </p>

      <p className="video-details__stats">
        {video.views} views • {video.uploaded}
      </p>

      <p className="video-details__description">
        {video.description}
      </p>

      <Link to="/" className="video-details__back">
        ← Back to Home
      </Link>
    </main>
  );
}

export default VideoDetails;