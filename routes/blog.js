const express = require('express');
const { body } = require('express-validator');
const blogController = require('../controllers/blogController');

const router = express.Router();

// ===== Validation Middleware =====
const validatePost = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 5 }).withMessage('Title must be at least 5 characters')
        .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('content')
        .trim()
        .notEmpty().withMessage('Content is required')
        .isLength({ min: 20 }).withMessage('Content must be at least 20 characters'),
    body('category')
        .optional()
        .isIn(['Technology', 'Tutorial', 'Project', 'Career', 'News', 'Other'])
        .withMessage('Invalid category'),
    body('tags')
        .optional()
        .isArray().withMessage('Tags must be an array'),
    body('excerpt')
        .optional()
        .trim()
        .isLength({ max: 500 }).withMessage('Excerpt cannot exceed 500 characters')
];

// ===== Public Routes =====

// Get all published posts
router.get('/', blogController.getAllPosts);

// Get posts by category
router.get('/category/:category', blogController.getCategory);

// Get single post by slug
router.get('/post/:slug', blogController.getPost);

// Like a post
router.post('/like/:slug', blogController.likePost);

// ===== Admin Routes =====

// Create new post (Admin)
router.post('/create', validatePost, blogController.createPost);

// Update post (Admin)
router.put('/:id', validatePost, blogController.updatePost);

// Delete post (Admin)
router.delete('/:id', blogController.deletePost);

module.exports = router;
