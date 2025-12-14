// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const sequelize = require("./config/db");

// // Import models BEFORE syncing
// const User = require("./models");
// const Like = require("./models/Like");

// const app = express();

// app.use(express.json());
// app.use(cors());

// (async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("MySQL connected");
//     await sequelize.sync();
//     console.log("Tables synced");
//   } catch (err) {
//     console.error("DB connection failed:", err.message || err);
//     console.warn(
//       "Server will continue running but database features will not work.\nAdd a .env file with DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_PORT to connect."
//     );
//   }
// })();

// process.on('unhandledRejection', (reason) => {
//   console.error('Unhandled Rejection at:', reason);
// });

// // Routes - with error handling
// try {
//   console.log("Loading routes...");
//   const authRoutes = require("./routes/auth");
//   console.log("✓ Auth routes loaded");
//   app.use(express.json());
//   app.use("/api/auth", authRoutes);
  
//   const userRoutes = require("./routes/user");
//   console.log("✓ User routes loaded");
//   app.use("/api/users", userRoutes);
  
//   const postRoutes = require("./routes/post");
//   console.log("✓ Post routes loaded");
//   app.use("/api/posts", postRoutes);
  
//   const commentRoutes = require("./routes/comment");
//   console.log("✓ Comment routes loaded");
//   app.use("/api/comments", commentRoutes);
  
//   console.log("All routes loaded successfully!");
// } catch (err) {
//   console.error("Error loading routes:", err);
//   process.exit(1);
// }

// app.get("/", (req, res) => {
//   res.send("MySQL API running");
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/db");

// Load models (IMPORTANT)
require("./models/User");

const authRoutes = require("./routes/auth");

const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Database Connection */
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ MySQL connected");

    await sequelize.sync({ alter: true });
    console.log("✅ Tables synced");
  } catch (error) {
    console.error("❌ Database error:", error.message);
    process.exit(1);
  }
})();

/* Routes */
app.get("/", (req, res) => {
  res.send("Instagram Mini Clone API running 🚀");
});

app.use("/api/auth", authRoutes);

/* Server */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
