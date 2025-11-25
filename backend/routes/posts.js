// routes/posts.js
import express from 'express';
const router = express.Router();
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  incrementViews,
  incrementLikes
} from '../models/postModel.js';

// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single post
router.get('/:id', async (req, res) => {
  try {
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create post
router.post('/', async (req, res) => {
  try {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
      return res.status(400).json({ error: 'title, content, author required' });
    }
    const post = await createPost({ title, content, author });
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update post
router.put('/:id', async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const updated = await updatePost(req.params.id, { title, content, author });
    if (!updated) return res.status(404).json({ error: 'Post not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete post
router.delete('/:id', async (req, res) => {
  try {
    await deletePost(req.params.id);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Increment views
router.post('/:id/view', async (req, res) => {
  try {
    const result = await incrementViews(req.params.id);
    if (!result) return res.status(404).json({ error: 'Post not found' });
    res.json({ views: result.views });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Increment likes
router.post('/:id/like', async (req, res) => {
  try {
    const result = await incrementLikes(req.params.id);
    if (!result) return res.status(404).json({ error: 'Post not found' });
    res.json({ likes: result.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
