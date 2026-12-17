const { getAuth, clerkClient } = require("@clerk/express");

const protectRoute = (req, res, next) => {
  const auth = getAuth(req);

  if (!auth?.userId) {
    console.log("401 DEBUG:", {
      url: req.originalUrl,
      hasAuthHeader: Boolean(req.headers.authorization),
      reason: auth?.reason || "No userId returned by clerkMiddleware",
    });
    return res
      .status(401)
      .json({ message: "Unauthorized - you must be logged in" });
  }

  req.userId = auth.userId;
  next();
};

const requireAdmin = async (req, res, next) => {
  try {
    const auth = getAuth(req);
    const currentUser = await clerkClient.users.getUser(auth.userId);

    const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const clerkEmail = currentUser.primaryEmailAddress?.emailAddress
      ?.trim()
      .toLowerCase();

    if (!envEmail || envEmail !== clerkEmail) {
      return res
        .status(403)
        .json({ message: "Unauthorized - you must be an admin" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { protectRoute, requireAdmin };
