const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
const Follow = require("../models/Follow");
const Post = require("../models/Post");

const router = express.Router();

// Follow a user
router.post("/follow/:id", authMiddleware, async (req, res) => {
  try {
    const followingId = parseInt(req.params.id);
    const followerId = req.user.id;

    if (followerId === followingId) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    const userToFollow = await User.findByPk(followingId);
    if (!userToFollow) {
      return res.status(404).json({ error: "User not found" });
    }

    const existingFollow = await Follow.findOne({
      where: { followerId, followingId },
    });

    if (existingFollow) {
      return res.status(400).json({ error: "Already following this user" });
    }

    await Follow.create({ followerId, followingId });

    res.json({ message: "User followed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Unfollow a user
router.post("/unfollow/:id", authMiddleware, async (req, res) => {
  try {
    const followingId = parseInt(req.params.id);
    const followerId = req.user.id;

    const follow = await Follow.findOne({
      where: { followerId, followingId },
    });

    if (!follow) {
      return res.status(400).json({ error: "Not following this user" });
    }

    await follow.destroy();
    res.json({ message: "User unfollowed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user profile
router.get("/profile/:id", authMiddleware, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const followersCount = await Follow.count({
      where: { followingId: userId },
    });
    const followingCount = await Follow.count({
      where: { followerId: userId },
    });
    const postsCount = await Post.count({ where: { userId } });

    const isFollowing = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: userId,
      },
    });

    res.json({
      user,
      followersCount,
      followingCount,
      postsCount,
      isFollowing: !!isFollowing,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;



