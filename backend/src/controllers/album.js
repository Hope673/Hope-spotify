const mongoose = require("mongoose");
const Album = require("../models/album");

const getAllAlbums = async (req, res, next) => {
  try {
    const albums = await Album.find();
    // An empty array is a valid 200 OK response, not a 400 error
    res.status(200).json(albums);
  } catch (error) {
    next(error);
  }
};

const getAlbumById = async (req, res, next) => {
  try {
    const { albumId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(albumId)) {
      return res.status(404).json({ message: "Album not found" });
    }

    const album = await Album.findById(albumId).populate("songs");
    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }

    res.status(200).json(album);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllAlbums, getAlbumById };
