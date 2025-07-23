const express = require("express");
const multer = require("multer");
const path = require("path");
const { register, login, getProfile } = require("../controllers/auth");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images allowed"), false);
    }
  },
});

router.post("/register", upload.single("image"), register);
router.post("/login", login);
router.get("/profile", authenticate, getProfile);

module.exports = router;
