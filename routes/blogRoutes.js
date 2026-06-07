import express from 'express';
import { getAllPosts, getPostById, searchPosts } from '../controllers/blogController.js';
const router = express.Router();

router.get('/', getAllPosts);
router.get('/search', searchPosts);
router.get('/:id', getPostById);

export default router;
