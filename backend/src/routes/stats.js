const express = require("express");
const { protectRoute, requireAdmin } = require("../middleware/auth");
const getStat = require("../controllers/stat");
const router = express.Router();

router.get("/", protectRoute, requireAdmin, getStat);

module.exports = router;
