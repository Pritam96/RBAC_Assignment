const express = require("express");
const {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/users");
const { authenticate, authorize } = require("../middleware/auth");
const multer = require("multer");
const path = require("path");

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

router.use(authenticate);

router.post(
  "/",
  authorize(["super-admin", "admin"]),
  upload.single("image"),
  createUser
);

router.get("/", authorize(["super-admin", "admin", "manager"]), getUsers);

router.put(
  "/:id",
  authorize(["super-admin", "admin"]),
  upload.single("image"),
  updateUser
);

router.delete("/:id", authorize(["super-admin", "admin"]), deleteUser);

module.exports = router;
