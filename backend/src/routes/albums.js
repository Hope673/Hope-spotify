const express = require("express");
const router = express.Router();
const { getAllAlbums, getAlbumById } = require("../controllers/album");
router.get("/", getAllAlbums);
router.get("/:albumId", getAlbumById);

module.exports = router;
