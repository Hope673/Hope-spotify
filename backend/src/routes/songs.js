const express = require("express");
const router = express.Router();
const {
  getAllSongs,
  getFeauturedSongs,
  getMadeForYou,
  getTrendingSongs,
} = require("../controllers/song");
router.get("/", getAllSongs);
router.get("/feautured", getFeauturedSongs);
router.get("/made-for-you", getMadeForYou);
router.get("/trending", getTrendingSongs);

module.exports = router;
