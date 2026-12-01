import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getPosts,
  createPost,
  getPostById,
  deletePost,
  toggleLike,
  addComment,
  getComments,
  toggleCommentLike,
} from "../controllers/communityController.js";

const router = express.Router();

router.get("/", getPosts);
router.post("/", protect, createPost);
router.get("/:id", getPostById);
router.delete("/:id", protect, deletePost);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/comments", protect, addComment);
router.get("/:id/comments", getComments);
router.post("/comments/:commentId/like", protect, toggleCommentLike);

export default router;
