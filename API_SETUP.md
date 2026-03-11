# API Documentation & Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file with your settings:
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### 3. Start Server
```bash
npm run dev
```

Server runs at: http://localhost:5000

---

## API Endpoints Summary

### Contact Form
- `POST /api/contact/submit` - Submit contact form
- `GET /api/contact/all` - Get all messages (admin)
- `GET /api/contact/:id` - Get single message
- `DELETE /api/contact/:id` - Delete message

### Blog
- `GET /api/blog` - Get all published posts
- `GET /api/blog/post/:slug` - Get single post
- `GET /api/blog/category/:category` - Get posts by category
- `POST /api/blog/like/:slug` - Like a post
- `POST /api/blog/create` - Create post (admin)
- `PUT /api/blog/:id` - Update post (admin)
- `DELETE /api/blog/:id` - Delete post (admin)

### Server Health
- `GET /api/health` - Check if server is running

---

## Request/Response Examples

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "message": "This is a test message from my portfolio"
  }'
```

### Get All Blog Posts
```bash
curl http://localhost:5000/api/blog?page=1&limit=10
```

### Create Blog Post
```bash
curl -X POST http://localhost:5000/api/blog/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Getting Started with Node.js",
    "content": "Full blog post content here...",
    "category": "Tutorial",
    "tags": ["nodejs", "javascript"],
    "excerpt": "Learn Node.js basics"
  }'
```

---

## Setup Instructions

### MongoDB Atlas Setup
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster (M0 free tier)
4. Create database user
5. Whitelist IP address (allow all for development: 0.0.0.0/0)
6. Copy connection string
7. Replace in `.env`

### Email Configuration
1. Enable 2FA on Gmail account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Copy app password to `.env` EMAIL_PASS
4. Set EMAIL_USER to your full Gmail address

---

## Common Issues & Solutions

**MongoDB Connection Timeout**
- Check internet connection
- Verify IP is whitelisted in MongoDB Atlas
- Wait a few seconds for cluster to be ready

**Email Not Sending**
- Verify credentials
- Check app-specific password settings
- Review logs for SMTP errors
- Ensure email is enabled in .env

**Form Returns 400 Error**
- Check field validation (name, email, message)
- Ensure message is 10+ characters
- Verify email format is valid

---

## Development Workflow

1. Make changes to server.js or controllers
2. Server auto-restarts with nodemon
3. Check browser console for frontend errors
4. Check terminal for server logs
5. Test API endpoints with curl or Postman
6. Commit changes when working

---

## MongoDB Query Tips

### Check all messages:
```javascript
db.contactmessages.find().pretty()
```

### Get unread messages:
```javascript
db.contactmessages.find({ status: "new" })
```

### Get published blog posts:
```javascript
db.blogposts.find({ published: true })
```

---

## Next Steps

1. ✅ Run `npm install`
2. ✅ Setup `.env` file
3. ✅ Configure MongoDB
4. ✅ Configure email (optional)
5. ✅ Run `npm run dev`
6. ✅ Test with curl or Postman
7. ✅ Update frontend API URL if needed
8. ✅ Deploy when ready

---

Last Updated: March 4, 2026
