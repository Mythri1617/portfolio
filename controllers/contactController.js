const { validationResult } = require('express-validator');
const ContactMessage = require('../models/ContactMessage');
const { sendEmail, emailTemplates } = require('../config/emailConfig');

// ===== Submit Contact Form =====
exports.submitContact = async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { name, email, subject, message } = req.body;

        // Create new contact message
        const contactMessage = new ContactMessage({
            name,
            email,
            subject,
            message,
            ip_address: req.ip,
            user_agent: req.get('user-agent')
        });

        // Save to database
        await contactMessage.save();

        // Send confirmation email to user
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                await sendEmail({
                    to: email,
                    subject: 'Message Received - Portfolio',
                    html: emailTemplates.contactConfirmation(name, message)
                });

                // Send notification email to portfolio owner
                await sendEmail({
                    to: process.env.EMAIL_USER,
                    subject: `New Contact Form Submission from ${name}`,
                    html: emailTemplates.contactNotification(name, email, message)
                });
            } catch (emailError) {
                console.error('Email sending failed:', emailError);
                // Don't block the response if email fails
            }
        }

        res.status(201).json({
            status: 'success',
            message: 'Message received successfully! I will get back to you soon.',
            data: {
                id: contactMessage._id,
                name: contactMessage.name,
                email: contactMessage.email
            }
        });
    } catch (error) {
        console.error('Contact submission error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to submit message. Please try again later.'
        });
    }
};

// ===== Get All Messages (Admin Only) =====
exports.getAllMessages = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const messages = await ContactMessage.find()
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip);

        const total = await ContactMessage.countDocuments();

        res.json({
            status: 'success',
            data: messages,
            pagination: {
                total,
                page,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve messages'
        });
    }
};

// ===== Get Single Message =====
exports.getMessage = async (req, res) => {
    try {
        const message = await ContactMessage.findById(req.params.id);

        if (!message) {
            return res.status(404).json({
                status: 'error',
                message: 'Message not found'
            });
        }

        // Mark as read
        message.status = 'read';
        await message.save();

        res.json({
            status: 'success',
            data: message
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve message'
        });
    }
};

// ===== Delete Message =====
exports.deleteMessage = async (req, res) => {
    try {
        const message = await ContactMessage.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({
                status: 'error',
                message: 'Message not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Message deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to delete message'
        });
    }
};
