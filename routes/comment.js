const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Comment = require("../models/Comment");
const Post = require("../models/Post");
const User = require("../models/User");

const router = express.Router();

// Create a comment
router.post("/:postId", authMiddleware, async (req, res) => {
  try {
    const postId = parseInt(req.params.postId);
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Comment text is required" });
    }

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const comment = await Comment.create({
      postId,
      userId: req.user.id,
      text,
    });

    const commentWithUser = await Comment.findByPk(comment.id, {
      include: [{ model: User, attributes: ["id", "username"] }],
    });

    res.status(201).json(commentWithUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get comments for a post
router.get("/:postId", authMiddleware, async (req, res) => {
  try {
    const postId = parseInt(req.params.postId);

    const comments = await Comment.findAll({
      where: { postId },
      include: [{ model: User, attributes: ["id", "username"] }],
      order: [["createdAt", "DESC"]],
    });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
