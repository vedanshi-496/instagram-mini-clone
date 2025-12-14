const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Post = require("../models/Post");
const User = require("../models/User");
const Comment = require("../models/Comment");
const Like = require("../models/Like");
const Follow = require("../models/Follow");

const router = express.Router();

// Create a post
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { imageUrl, caption } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: "Image URL is required" });
    }

    const post = await Post.create({
      userId: req.user.id,
      imageUrl,
      caption: caption || "",
    });

    const postWithUser = await Post.findByPk(post.id, {
      include: [{ model: User, attributes: ["id", "username"] }],
    });

    res.status(201).json(postWithUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get feed (posts from followed users)
router.get("/feed", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all users that the current user follows
    const follows = await Follow.findAll({
      where: { followerId: userId },
    });

    const followingIds = follows.map((f) => f.followingId);
    followingIds.push(userId); // Include own posts

    // Get posts from followed users
    const posts = await Post.findAll({
      where: {
        userId: followingIds,
      },
      include: [
        { model: User, attributes: ["id", "username"] },
        {
          model: Comment,
          include: [{ model: User, attributes: ["id", "username"] }],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    // Add like count and check if current user liked
    const postsWithLikes = await Promise.all(
      posts.map(async (post) => {
        const likesCount = await Like.count({ where: { postId: post.id } });
        const isLiked = await Like.findOne({
          where: { postId: post.id, userId },
        });

        return {
          ...post.toJSON(),
          likesCount,
          isLiked: !!isLiked,
        };
      })
    );

    res.json(postsWithLikes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Like a post
router.post("/like/:id", authMiddleware, async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user.id;

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const existingLike = await Like.findOne({ where: { postId, userId } });
    if (existingLike) {
      return res.status(400).json({ error: "Post already liked" });
    }

    await Like.create({ postId, userId });
    res.json({ message: "Post liked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Unlike a post
router.post("/unlike/:id", authMiddleware, async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user.id;

    const like = await Like.findOne({ where: { postId, userId } });
    if (!like) {
      return res.status(400).json({ error: "Post not liked" });
    }

    await like.destroy();
    res.json({ message: "Post unliked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;