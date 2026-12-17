require("dotenv").config();
const express = require("express");
const path = require("path");
const { createServer } = require("node:http");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const { clerkMiddleware } = require("@clerk/express");
const cron = require("node-cron");
const connectDB = require("./config/db");
const initializeSocket = require("./lib/socket");
const fs = require("fs");
const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 5000;

initializeSocket(server);

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(
  clerkMiddleware({
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
    secretKey: process.env.CLERK_SECRET_KEY,
  }),
);
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: path.join(__dirname, "temp"),
    createParentPath: true,
    limits: {
      fileSize: 10 * 1024 * 1024,
    },
  }),
);

const tempDir = path.join(__dirname, "temp");
cron.schedule("0 * * * *", () => {
  if (fs.existsSync(tempDir)) {
    fs.readdir(tempDir, (err, files) => {
      if (err) {
        console.log("error", err);
        return;
      }
      for (const file of files) {
        fs.unlink(path.join(tempDir, file), (err) => {});
      }
    });
  }
});
app.use("/api/users", require("./routes/user"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/songs", require("./routes/songs"));
app.use("/api/albums", require("./routes/albums"));
app.use("/api/stats", require("./routes/stats"));

const frontendDist = path.join(__dirname, "../../frontend/dist");

if (process.env.NODE_ENV === "production") {
  app.use(express.static(frontendDist));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}
app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
});

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
