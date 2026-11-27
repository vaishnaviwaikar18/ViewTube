
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Upload() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    channel: "",
    category: "Education",
    description: "",
  });

  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!videoFile || !thumbnailFile) {
      setMessage("Please select both a video and thumbnail.");
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append("video", videoFile);
    data.append("thumbnail", thumbnailFile);

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Upload failed");
      }

      setMessage("Video uploaded successfully!");

      navigate(`/video/${result.data._id}`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="upload-page">
      <h1>Upload Video</h1>
      <p>Share your videos with the ViewTube community.</p>

      <form onSubmit={handleSubmit} className="upload-form">
        <label>Video Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter video title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Channel Name</label>
        <input
          type="text"
          name="channel"
          placeholder="Enter channel name"
          value={formData.channel}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Education">Education</option>
          <option value="Technology">Technology</option>
          <option value="Music">Music</option>
          <option value="Gaming">Gaming</option>
          <option value="Sports">Sports</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Describe your video"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Choose Video</label>
        <input
          type="file"
          accept="video/*"
          onChange={(event) =>
            setVideoFile(event.target.files[0])
          }
          required
        />

        <label>Choose Thumbnail</label>
        <input
          type="file"
          accept="image/*"
          onChange={(event) =>
            setThumbnailFile(event.target.files[0])
          }
          required
        />

        {message && <p role="status">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Publish Video"}
        </button>
      </form>
    </main>
  );
}

export default Upload;
