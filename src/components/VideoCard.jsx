function VideoCard({ video }) {
  return (
    <article className="video-card">
      <div className="video-card__thumbnail">
        <span>{video.thumbnail}</span>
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
    </article>
  );
}

export default VideoCard;