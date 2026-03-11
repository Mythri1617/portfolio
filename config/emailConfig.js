const nodemailer = require('nodemailer');

// ===== Email Configuration =====
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ===== Send Email Function =====
const sendEmail = async (options) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: options.to,
            subject: options.subject,
            html: options.html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('📧 Email sent:', info.messageId);
        return info;
    } catch (error) {
        console.error('❌ Email error:', error);
        throw error;
    }
};

// ===== Email Templates =====
const emailTemplates = {
    contactConfirmation: (name, message) => {
        return `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Thank you for contacting me, ${name}!</h2>
                <p>I've received your message and will get back to you as soon as possible.</p>
                <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <p><strong>Your Message:</strong></p>
                    <p>${message}</p>
                </div>
                <p>Best regards,<br>Your Portfolio Team</p>
            </div>
        `;
    },

    contactNotification: (name, email, message) => {
        return `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>New Contact Form Submission</h2>
                <p><strong>From:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <p>${message}</p>
                </div>
                <p style="color: #999; font-size: 12px;">Submitted at: ${new Date().toLocaleString()}</p>
            </div>
        `;
    }
};

module.exports = { sendEmail, emailTemplates };
