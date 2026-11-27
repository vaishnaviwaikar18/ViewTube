
const express = require("express");

const upload = require("../middleware/upload");
const protect = require("../middleware/authMiddleware");

const {
  uploadVideo,
} = require("../controllers/uploadController");

const router = express.Router();

router.post(
  "/",
  protect,
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  uploadVideo
);

module.exports = router;
