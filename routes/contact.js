const express = require('express');
const { body } = require('express-validator');
const contactController = require('../controllers/contactController');

const router = express.Router();

// ===== Validation Middleware =====
const validateContact = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email')
        .trim()
        .isEmail().withMessage('Please provide a valid email address')
        .normalizeEmail(),
    body('message')
        .trim()
        .notEmpty().withMessage('Message is required')
        .isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
        .isLength({ max: 5000 }).withMessage('Message cannot exceed 5000 characters'),
    body('subject')
        .optional()
        .trim()
];

// ===== Routes =====

// Submit contact form
router.post('/submit', validateContact, contactController.submitContact);

// Get all messages (Admin)
router.get('/all', contactController.getAllMessages);

// Get single message
router.get('/:id', contactController.getMessage);

// Delete message
router.delete('/:id', contactController.deleteMessage);

module.exports = router;
