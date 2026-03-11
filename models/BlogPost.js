const mongoose = require('mongoose');

// ===== Blog Post Schema =====
const blogPostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: 5,
        maxlength: 200
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true
    },
    author: {
        type: String,
        default: 'Your Name'
    },
    content: {
        type: String,
        required: [true, 'Content is required'],
        minlength: 20
    },
    excerpt: {
        type: String,
        maxlength: 500
    },
    category: {
        type: String,
        enum: ['Technology', 'Tutorial', 'Project', 'Career', 'News', 'Other'],
        default: 'Other'
    },
    tags: [String],
    featured_image: {
        type: String,
        default: null
    },
    published: {
        type: Boolean,
        default: false
    },
    views: {
        type: Number,
        default: 0
    },
    likes: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    publishedAt: {
        type: Date,
        default: null
    }
});

// Generate slug from title before saving
blogPostSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('BlogPost', blogPostSchema);
