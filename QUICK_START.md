# 🚀 Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Set Up MongoDB

### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster (choose M0 free tier)
4. Create a database user
5. Whitelist all IPs (0.0.0.0/0) for development
6. Copy connection string

Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

### Option B: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Update `.env`:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
```

## Step 3: Configure Email (Optional)

For Gmail:
1. Enable 2-Factor Authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Update `.env`:
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## Step 4: Run the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Server will be available at: **http://localhost:5000**

## Step 5: Test the APIs

### Check Server Health
```bash
curl http://localhost:5000/api/health
```

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, this is a test message from my portfolio!"
  }'
```

### Get Blog Posts
```bash
curl http://localhost:5000/api/blog?page=1&limit=10
```

## File Structure at a Glance

```
my-portfolio/
├── index.html                 # Frontend
├── style.css                  # Styling
├── script.js                  # Frontend JavaScript (updated with API calls)
├── server.js                  # Express server
├── package.json               # Dependencies
├── .env                       # Environment config
├── .gitignore                # Git ignore
│
├── models/                   # MongoDB schemas
│   ├── ContactMessage.js
│   └── BlogPost.js
│
├── controllers/              # Business logic
│   ├── contactController.js
│   └── blogController.js
│
├── routes/                   # API routes
│   ├── contact.js
│   └── blog.js
│
├── config/                   # Configuration
│   └── emailConfig.js
│
├── README.md                 # Full documentation
└── API_SETUP.md             # API guide
```

## Key Features Implemented

### Frontend (Already Included)
✅ Dark mode toggle
✅ Interactive skill progress bars
✅ Project modals
✅ Real-time form validation
✅ Smooth animations
✅ Mobile responsive design

### Backend (New)
✅ Express.js server
✅ MongoDB integration with Mongoose
✅ Contact form API with validation
✅ Blog management system
✅ Email notifications (optional)
✅ CORS enabled for frontend
✅ Error handling
✅ Request validation

## API Endpoints Overview

### Contact
- `POST /api/contact/submit` - Submit contact form
- `GET /api/contact/all` - Get all messages
- `GET /api/contact/:id` - Get single message
- `DELETE /api/contact/:id` - Delete message

### Blog
- `GET /api/blog` - List posts
- `GET /api/blog/post/:slug` - Get single post
- `GET /api/blog/category/:category` - Filter by category
- `POST /api/blog/like/:slug` - Like a post
- `POST /api/blog/create` - Create post
- `PUT /api/blog/:id` - Update post
- `DELETE /api/blog/:id` - Delete post

## How It Works

1. **User submits form** → Frontend validates → Sends to `/api/contact/submit`
2. **Backend receives** → Validates again → Saves to MongoDB → Sends confirmation email
3. **User gets feedback** → Success message, form resets
4. **Admin can view** → Access `/api/contact/all` to see all submissions

## Common Commands

```bash
# Development
npm run dev

# Production
npm start

# Check if server is running
curl http://localhost:5000/api/health

# View node processes
npm ps aux | grep node

# Stop server
Ctrl + C
```

## Environment Variables Needed

Create `.env` file with these variables:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Email (Optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587

# Frontend
CORS_ORIGIN=http://localhost,http://localhost:3000
API_URL=http://localhost:5000
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `Cannot connect to MongoDB` | Check connection string, verify IP whitelisted |
| `Email not sending` | Verify credentials, check app password settings |
| `CORS error` | Update CORS_ORIGIN in .env with your frontend URL |
| `Port already in use` | Change PORT in .env or kill process using the port |
| `Module not found` | Run `npm install` again |

## Next Steps

1. ✅ Install dependencies
2. ✅ Setup `.env` with MongoDB
3. ✅ Setup email (optional)
4. ✅ Run `npm run dev`
5. ✅ Test API with curl
6. ✅ Verify form submissions work
7. ✅ Deploy to production

## Documentation Files

- **README.md** - Complete documentation
- **API_SETUP.md** - API reference & setup details
- **This File** - Quick start guide

## Support Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [Nodemailer Docs](https://nodemailer.com/)

---

**You're all set! 🎉 Your portfolio now has a full-featured backend with database and email capabilities!**

For detailed API documentation, see **API_SETUP.md**
For complete guide, see **README.md**
