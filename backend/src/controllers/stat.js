const Song = require("../models/song");
const User = require("../models/user");
const Album = require("../models/album");

const getStat = async (req, res, next) => {
  try {
    const [totalSongs, totalAlbums, totalUsers, uniqueArtists] =
      await Promise.all([
        Song.countDocuments(),
        Album.countDocuments(),
        User.countDocuments(),
        Song.aggregate([
          {
            $unionWith: {
              coll: "albums",
              pipeline: [],
            },
          },
          {
            $group: {
              _id: "$artist",
            },
          },
          {
            $count: "count",
          },
        ]),
      ]);

    res.status(200).json({
      totalAlbums,
      totalUsers,
      totalSongs,
      totalArtists: uniqueArtists[0]?.count || 0,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = getStat;
