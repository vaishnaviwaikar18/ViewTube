const Video = require("../models/Video");

async function healthCheck(req, res) {
  res.json({
    success: true,
    message: "Video API is working",
  });
}

async function createVideo(req, res) {
  try {
    const video = await Video.create(req.body);

    res.status(201).json({
      success: true,
      message: "Video created successfully",
      data: video,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create video",
      error: error.message,
    });
  }
}

async function getVideos(req, res) {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: videos.length,
      data: videos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch videos",
      error: error.message,
    });
  }
}

async function getVideoById(req, res) {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid video ID",
      error: error.message,
    });
  }
}


async function updateVideo(req, res) {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Video updated successfully",
      data: video,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update video",
      error: error.message,
    });
  }
}

async function deleteVideo(req, res) {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Video deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to delete video",
      error: error.message,
    });
  }
}

module.exports = {
  healthCheck,
  createVideo,
  getVideos,
  getVideoById,
  updateVideo,
  deleteVideo,
};