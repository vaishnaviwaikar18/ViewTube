
const cloudinary = require("../config/cloudinary");
const Video = require("../models/Video");

// Upload a file to Cloudinary using its memory buffer


function uploadToCloudinary(file, resourceType, folder) {
  return new Promise((resolve, reject) => {
    const options = {
      resource_type: resourceType,
      folder,
      timeout: 120000,
    };

    const uploadStream =
      resourceType === "video"
        ? cloudinary.uploader.upload_chunked_stream(
            { ...options, chunk_size: 5 * 1024 * 1024 },
            (error, result) => {
              if (error) return reject(error);
              if (result?.done === false) return;
              resolve(result);
            }
          )
        : cloudinary.uploader.upload_stream(
            options,
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );

    uploadStream.end(file.buffer);
  });
}


// Format video duration as MM:SS
function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Upload video and thumbnail
async function uploadVideo(req, res) {
  try {
    const { title, channel, category, description } = req.body;

    const videoFile = req.files?.video?.[0];
    const thumbnailFile = req.files?.thumbnail?.[0];

    // Validate required information
    if (!title || !channel || !category || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all video details.",
      });
    }

    if (!videoFile || !thumbnailFile) {
      return res.status(400).json({
        success: false,
        message: "Please upload both video and thumbnail files.",
      });
    }

    // Upload files to Cloudinary
    console.log("Starting video upload to Cloudinary...");

const videoUpload = await uploadToCloudinary(
  videoFile, "video", "viewtube/videos"
);

console.log("Video uploaded successfully!");

console.log("Starting thumbnail upload to Cloudinary...");

const thumbnailUpload = await uploadToCloudinary(
  thumbnailFile, "image", "viewtube/thumbnails"
);

console.log("Thumbnail uploaded successfully!");

    // Save video information in MongoDB
    const video = await Video.create({
      title,
      channel,
      views: 0,
      uploaded: "Just now",
      thumbnail: thumbnailUpload.secure_url,
      videoUrl: videoUpload.secure_url,
      duration: formatDuration(videoUpload.duration || 0),
      category,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Video uploaded successfully!",
      data: video,
    });
  } catch (error) {
    console.error("Video upload error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Video upload failed.",
      error: error.message,
    });
  }
}

module.exports = { uploadVideo };
