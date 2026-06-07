import BlogPost from '../models/BlogPost.js';

export const getAllPosts = async (req, res) => {
  const posts = await BlogPost.find().sort({ createdAt: -1 });
  res.json(posts);
};

export const getPostById = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    res.json(post);
  } catch {
    res.status(400).json({ message: 'Invalid ID' });
  }
};

export const searchPosts = async (req, res) => {
  const { q } = req.query;
  const posts = await BlogPost.find({
    $or: [
      { title: new RegExp(q, 'i') },
      { excerpt: new RegExp(q, 'i') },
      { tags: new RegExp(q, 'i') }
    ]
  }).sort({ createdAt: -1 });
  res.json(posts);
};
