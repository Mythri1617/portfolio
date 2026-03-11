const { validationResult } = require('express-validator');
const BlogPost = require('../models/BlogPost');

// ===== Get All Published Posts =====
exports.getAllPosts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const category = req.query.category;
        const search = req.query.search;

        let query = { published: true };

        if (category) {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { content: { $regex: search, $options: 'i' } },
                { excerpt: { $regex: search, $options: 'i' } }
            ];
        }

        const posts = await BlogPost.find(query)
            .sort({ publishedAt: -1 })
            .limit(limit)
            .skip(skip)
            .select('-content');

        const total = await BlogPost.countDocuments(query);

        res.json({
            status: 'success',
            data: posts,
            pagination: {
                total,
                page,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve posts'
        });
    }
};

// ===== Get Single Post =====
exports.getPost = async (req, res) => {
    try {
        const post = await BlogPost.findOneAndUpdate(
            { slug: req.params.slug, published: true },
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!post) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found'
            });
        }

        res.json({
            status: 'success',
            data: post
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve post'
        });
    }
};

// ===== Create New Post (Admin) =====
exports.createPost = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { title, content, excerpt, category, tags, featured_image } = req.body;

        const post = new BlogPost({
            title,
            content,
            excerpt: excerpt || content.substring(0, 500),
            category,
            tags: tags || [],
            featured_image,
            published: false
        });

        await post.save();

        res.status(201).json({
            status: 'success',
            message: 'Post created successfully',
            data: post
        });
    } catch (error) {
        console.error('Post creation error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to create post'
        });
    }
};

// ===== Update Post (Admin) =====
exports.updatePost = async (req, res) => {
    try {
        const { title, content, excerpt, category, tags, featured_image, published } = req.body;

        let post = await BlogPost.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found'
            });
        }

        // Update fields
        if (title) post.title = title;
        if (content) post.content = content;
        if (excerpt) post.excerpt = excerpt;
        if (category) post.category = category;
        if (tags) post.tags = tags;
        if (featured_image) post.featured_image = featured_image;

        if (typeof published === 'boolean' && published && !post.published) {
            post.published = true;
            post.publishedAt = Date.now();
        } else if (typeof published === 'boolean') {
            post.published = published;
        }

        await post.save();

        res.json({
            status: 'success',
            message: 'Post updated successfully',
            data: post
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to update post'
        });
    }
};

// ===== Delete Post (Admin) =====
exports.deletePost = async (req, res) => {
    try {
        const post = await BlogPost.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Post deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to delete post'
        });
    }
};

// ===== Like Post =====
exports.likePost = async (req, res) => {
    try {
        const post = await BlogPost.findOneAndUpdate(
            { slug: req.params.slug },
            { $inc: { likes: 1 } },
            { new: true }
        );

        if (!post) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Post liked successfully',
            data: { likes: post.likes }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to like post'
        });
    }
};

// ===== Get Posts by Category =====
exports.getCategory = async (req, res) => {
    try {
        const category = req.params.category;
        const posts = await BlogPost.find({ category, published: true })
            .sort({ publishedAt: -1 })
            .select('-content');

        res.json({
            status: 'success',
            category,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve posts'
        });
    }
};
