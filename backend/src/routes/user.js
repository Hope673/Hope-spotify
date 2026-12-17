const express = require("express");
const router = express.Router();
const { protectRoute } = require("../middleware/auth");
const { getAllUsers, getMessages } = require("../controllers/user");

router.get("/", getAllUsers);
router.get("/messages/:userId", protectRoute, getMessages);

module.exports = router;
