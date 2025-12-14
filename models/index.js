const User = require("./User");
const Post = require("./Post");
const Comment = require("./Comment");
const Follow = require("./Follow");

// Associations are defined inside individual model files to avoid duplicate
// registrations when models are imported multiple times. Export models only.
module.exports = {
  User,
  Post,
  Comment,
  Follow,
};
