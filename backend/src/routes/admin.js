const express = require("express");
const router = express.Router();
const { protectRoute, requireAdmin } = require("../middleware/auth");
const {
  createSong,
  deleteSong,
  createAlbum,
  deleteAlbum,
  checkAdmin,
} = require("../controllers/admin");

router.use(protectRoute, requireAdmin);
router.get("/check", checkAdmin);
router.post("/songs", createSong);
router.delete("/songs:id", deleteSong);
router.post("/albums", createAlbum);
router.delete("/albums/:id", deleteAlbum);

module.exports = router;
