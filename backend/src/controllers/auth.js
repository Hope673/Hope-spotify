const User = require("../models/user");

const authPost = async (req, res) => {
  try {
    const { id, fullName, imageUrl } = req.body;
    const safeName = fullName?.trim() || "Unknown User";

    const duplicate = await User.findOne({ clerkId: id });

    if (!duplicate) {
      await User.create({
        clerkId: id,
        fullName: safeName,
        imageUrl,
      });
    } else if (!duplicate.fullName || duplicate.fullName === "null null") {
      duplicate.fullName = safeName;
      duplicate.imageUrl = imageUrl;
      await duplicate.save();
    }

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ message: `Internal server error ${error.message}` });
  }
};

module.exports = authPost;
