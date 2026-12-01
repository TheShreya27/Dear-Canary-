import Post from "../models/Post.js";
import Comment from "../models/Comment.js";

// GET /api/community — list posts with optional category/search filters, paginated
export const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.search) {
      const regex = new RegExp(req.query.search, "i");
      filter.$or = [{ title: regex }, { content: regex }];
    }

    const total = await Post.countDocuments(filter);

    const posts = await Post.find(filter)
      .sort({ isPinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("author", "name");

    // Hide author info for anonymous posts
    const sanitized = posts.map((post) => {
      const obj = post.toObject();
      if (obj.isAnonymous) {
        obj.author = { name: "Anonymous" };
      }
      return obj;
    });

    res.json({
      posts: sanitized,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/community — create a new post (protected)
export const createPost = async (req, res) => {
  try {
    const { title, content, category, tags, isAnonymous } = req.body;

    const post = await Post.create({
      author: req.user._id,
      title,
      content,
      category,
      tags,
      isAnonymous: isAnonymous || false,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/community/:id — single post with comments
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const postObj = post.toObject();
    if (postObj.isAnonymous) {
      postObj.author = { name: "Anonymous" };
    }

    const comments = await Comment.find({ post: post._id })
      .sort({ createdAt: 1 })
      .populate("author", "name");

    const sanitizedComments = comments.map((c) => {
      const obj = c.toObject();
      if (obj.isAnonymous) {
        obj.author = { name: "Anonymous" };
      }
      return obj;
    });

    res.json({ post: postObj, comments: sanitizedComments });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/community/:id/like — toggle like (protected)
export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user._id;
    const alreadyLiked = post.likes.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      post.likes.push(userId);
    }

    post.likeCount = post.likes.length;
    await post.save();

    res.json({ liked: !alreadyLiked, likeCount: post.likeCount });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/community/:id — delete post (protected, author only)
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();
    await Comment.deleteMany({ post: post._id });

    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/community/:id/comments — add comment (protected)
export const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const { content, isAnonymous } = req.body;

    const comment = await Comment.create({
      post: post._id,
      author: req.user._id,
      content,
      isAnonymous: isAnonymous || false,
    });

    post.commentCount = (post.commentCount || 0) + 1;
    await post.save();

    const populated = await comment.populate("author", "name");
    const obj = populated.toObject();
    if (obj.isAnonymous) {
      obj.author = { name: "Anonymous" };
    }

    res.status(201).json(obj);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/community/:id/comments — get comments for a post
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .sort({ createdAt: 1 })
      .populate("author", "name");

    const sanitized = comments.map((c) => {
      const obj = c.toObject();
      if (obj.isAnonymous) {
        obj.author = { name: "Anonymous" };
      }
      return obj;
    });

    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/community/comments/:commentId/like — toggle comment like (protected)
export const toggleCommentLike = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const userId = req.user._id;
    const alreadyLiked = comment.likes.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadyLiked) {
      comment.likes = comment.likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      comment.likes.push(userId);
    }

    comment.likeCount = comment.likes.length;
    await comment.save();

    res.json({ liked: !alreadyLiked, likeCount: comment.likeCount });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
