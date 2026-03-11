# My Portfolio Website

A professional, interactive portfolio website built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB.

## Features

### Frontend
- 🎨 Modern, responsive design
- 🌓 Dark mode toggle with localStorage persistence
- ⚡ Smooth animations and transitions
- 📱 Mobile-friendly hamburger menu
- 🎯 Interactive skill progress bars
- 🔍 Project modals with detailed information
- ✅ Real-time form validation
- 🎪 Scroll-triggered animations

### Backend
- 🚀 Express.js server
- 📧 Email notifications (Nodemailer)
- 💾 MongoDB database integration
- 📝 Blog management system
- 💬 Contact form with validation
- 🔐 Input validation and sanitization
- 📊 Message tracking and analytics

## Tech Stack

**Frontend:**
- HTML5
- CSS3 (with CSS Grid & Flexbox)
- Vanilla JavaScript
- Font Awesome Icons

**Backend:**
- Node.js
- Express.js
- MongoDB & Mongoose
- Nodemailer
- Express Validator
- CORS

## Project Structure

```
my-portfolio/
├── index.html              # Main HTML file
├── style.css              # Styling
├── script.js              # Frontend JavaScript
├── server.js              # Express server entry point
├── package.json           # Node dependencies
├── .env                   # Environment variables
├── .gitignore            # Git ignore file
│
├── config/
│   └── emailConfig.js    # Email configuration
│
├── models/
│   ├── ContactMessage.js # Contact message schema
│   └── BlogPost.js       # Blog post schema
│
├── controllers/
│   ├── contactController.js  # Contact form logic
│   └── blogController.js     # Blog logic
│
└── routes/
    ├── contact.js        # Contact API routes
    └── blog.js          # Blog API routes
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Install Dependencies:**
```bash
npm install
```

2. **Configure Environment Variables:**
   - Copy `.env` file and update with your settings:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Email Configuration (Optional - for contact form emails)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

3. **MongoDB Setup:**
   - Create a MongoDB Atlas account (free tier available)
   - Create a cluster and get connection string
   - Update `MONGODB_URI` in `.env`

4. **Email Setup (Optional):**
   - Enable 2-factor authentication on Gmail
   - Generate an [App Password](https://myaccount.google.com/apppasswords)
   - Update `EMAIL_USER` and `EMAIL_PASS` in `.env`

5. **Start the Server:**

   **For Development (with auto-reload):**
   ```bash
   npm run dev
   ```

   **For Production:**
   ```bash
   npm start
   ```

   Server will run at: `http://localhost:5000`

## API Documentation

### Contact Form API

**Submit Contact Form**
```
POST /api/contact/submit
```
Request Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'd like to discuss a project..."
}
```

Response:
```json
{
  "status": "success",
  "message": "Message received successfully!",
  "data": {
    "id": "ObjectId",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Get All Messages** (Admin)
```
GET /api/contact/all?page=1&limit=10
```

**Get Single Message**
```
GET /api/contact/:id
```

**Delete Message** (Admin)
```
DELETE /api/contact/:id
```

---

### Blog API

**Get All Published Posts**
```
GET /api/blog?page=1&limit=10&category=Technology&search=query
```

**Get Single Post**
```
GET /api/blog/post/:slug
```

**Get Posts by Category**
```
GET /api/blog/category/:category
```

**Like a Post**
```
POST /api/blog/like/:slug
```

**Create Post** (Admin)
```
POST /api/blog/create
```
Request Body:
```json
{
  "title": "My Blog Post",
  "content": "Post content here...",
  "excerpt": "Short excerpt",
  "category": "Technology",
  "tags": ["nodejs", "express"],
  "featured_image": "image_url"
}
```

**Update Post** (Admin)
```
PUT /api/blog/:id
```

**Delete Post** (Admin)
```
DELETE /api/blog/:id
```

## Health Check

```
GET /api/health
```

Returns:
```json
{
  "status": "success",
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Database Models

### ContactMessage Model
```
- name (String, required)
- email (String, required, unique Email)
- subject (String)
- message (String, required)
- status (String: 'new', 'read', 'replied')
- priority (String: 'low', 'medium', 'high')
- ip_address (String)
- user_agent (String)
- createdAt (Date)
- updatedAt (Date)
```

### BlogPost Model
```
- title (String, required)
- slug (String, unique)
- author (String)
- content (String, required)
- excerpt (String)
- category (String)
- tags (Array of Strings)
- featured_image (String)
- published (Boolean)
- views (Number)
- likes (Number)
- createdAt (Date)
- updatedAt (Date)
- publishedAt (Date)
```

## Development Tips

1. **Testing the Contact Form:**
   - Use Postman or curl to test API endpoints
   - Check server logs for any errors
   - Verify MongoDB connection

2. **Email Testing:**
   - Use MailHog or similar for local email testing
   - Check spam folder if using real Gmail

3. **Frontend Testing:**
   - Open browser console (F12) for logs
   - Use dark mode toggle to verify persistence
   - Test form validation with various inputs

## Deployment

### Deploy to Heroku/Railway

1. Update `package.json` scripts if needed
2. Connect to Git repository
3. Deploy using Heroku/Railway CLI or dashboard
4. Set environment variables in deployment platform
5. Verify MongoDB connection from production

### Environment Variables for Production

Ensure these are set in your deployment platform:
- `MONGODB_URI` (MongoDB Atlas connection)
- `EMAIL_USER` and `EMAIL_PASS`
- `NODE_ENV=production`
- `CORS_ORIGIN` (your domain)

## Future Enhancements

- [ ] Admin dashboard for managing messages and posts
- [ ] User authentication and authorization
- [ ] Comments system for blog posts
- [ ] Image upload functionality
- [ ] Email newsletter subscription
- [ ] Search functionality with Elasticsearch
- [ ] Database backups automation
- [ ] Analytics and statistics
- [ ] Multi-language support
- [ ] Social media integration

## Troubleshooting

**MongoDB Connection Error:**
- Check internet connection
- Verify connection string in `.env`
- Ensure IP address is whitelisted in MongoDB Atlas

**Email Not Working:**
- Verify credentials in `.env`
- Check "Less Secure Apps" settings (or use App Passwords)
- Look at server logs for SMTP errors

**CORS Error:**
- Update `CORS_ORIGIN` in `.env` with your frontend URL
- For development, you can use `*` (not recommended for production)

**Form Submission Fails:**
- Check that server is running (`npm run dev`)
- Verify API endpoint URL in frontend
- Check browser console and server logs for errors

## Security Considerations

- ✅ Input validation on both frontend and backend
- ✅ CORS enabled for specific origins
- ✅ Environment variables for sensitive data
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Add authentication for admin routes
- ⚠️ TODO: Add HTTPS in production

## License

MIT License - feel free to use this for your own portfolio!

## Support

For issues or questions, feel free to:
- Check the troubleshooting section
- Review API documentation
- Check server logs
- Verify .env configuration

## Author

Your Name - Your Portfolio

---

**Last Updated:** March 4, 2026
