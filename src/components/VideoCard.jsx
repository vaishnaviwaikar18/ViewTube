
import { Link } from "react-router-dom";

function VideoCard({ video }) {
  return (
    <article className="video-card">
      <Link
        to={`/video/${video.id}`}
        className="video-card__link"
        aria-label={`Watch ${video.title}`}
      >
        <div className="video-card__thumbnail">
          <img
            src={video.image}
            alt={video.title}
            loading="lazy"
          />
          <span className="video-card__duration">
            {video.duration}
          </span>
        </div>

        <div className="video-card__details">
          <div className="video-card__avatar">
            {video.channel.charAt(0)}
          </div>

          <div className="video-card__info">
            <h2>{video.title}</h2>
            <p>{video.channel}</p>
            <p>
              {video.views} views • {video.uploaded}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default VideoCard;
