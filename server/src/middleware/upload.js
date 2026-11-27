

const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (
    file.fieldname === "video" &&
    file.mimetype.startsWith("video/")
  ) {
    return cb(null, true);
  }

  if (
    file.fieldname === "thumbnail" &&
    file.mimetype.startsWith("image/")
  ) {
    return cb(null, true);
  }

  cb(new Error("Invalid file type"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB per file
    files: 2,
  },
});

module.exports = upload;
