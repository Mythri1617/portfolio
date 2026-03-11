// Sample Data for Testing Blog Features
// You can use these curl commands to populate your database with test data

// ===== Sample Blog Posts =====

// 1. Create a Tutorial Post
curl -X POST http://localhost:5000/api/blog/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Getting Started with Node.js in 2024",
    "content": "Node.js is a powerful JavaScript runtime built on Chromes V8 JavaScript engine. In this tutorial, we will explore the fundamentals of Node.js and how to build scalable applications. Node.js uses an event-driven, non-blocking I/O model that makes it lightweight and efficient. Perfect for building real-time applications, APIs, and microservices. We will cover: 1. Installation and setup, 2. NPM basics, 3. Creating your first server, 4. Working with modules, 5. File system operations, 6. Building a simple API.",
    "excerpt": "Learn the fundamentals of Node.js and how to build scalable JavaScript applications",
    "category": "Tutorial",
    "tags": ["nodejs", "javascript", "backend", "tutorial"],
    "featured_image": "https://via.placeholder.com/600x400?text=Node.js"
  }'

// 2. Create a Project Showcase Post
curl -X POST http://localhost:5000/api/blog/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Building a Full-Stack Real-Time Chat Application",
    "content": "In this project showcase, we will explore how to build a real-time chat application using Socket.IO and MongoDB. The application demonstrates key concepts in full-stack development including WebSocket communication, database design, and user authentication. Technologies used: Node.js, Express, Socket.IO, MongoDB, React, and Docker. The project includes features like user authentication, room-based messaging, user online status, message history, and file sharing. This is a great example of how modern web applications work with WebSockets for real-time communication.",
    "excerpt": "Explore a complete real-time chat application built with Node.js, Socket.IO, and MongoDB",
    "category": "Project",
    "tags": ["nodejs", "socket.io", "mongodb", "realtime", "chat"],
    "featured_image": "https://via.placeholder.com/600x400?text=Chat+App"
  }'

// 3. Create a Technology News Post
curl -X POST http://localhost:5000/api/blog/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Future of Web Development: Trends and Technologies to Watch",
    "content": "As we move into 2024, the web development landscape continues to evolve rapidly. New frameworks emerge, best practices evolve, and the tools developers use continue to improve. Key trends include: 1. Edge Computing - Bringing computation closer to users for better performance, 2. AI Integration - Using AI models for code generation and optimization, 3. Web3 Development - Building decentralized applications, 4. Serverless Architecture - Reducing infrastructure complexity, 5. Performance Optimization - Making faster, more efficient applications, 6. Security First - Implementing security at every layer. These trends show how web development is becoming more efficient, secure, and user-focused.",
    "excerpt": "Explore the latest trends and technologies shaping web development in 2024 and beyond",
    "category": "Technology",
    "tags": ["webdev", "trends", "future", "technology"],
    "featured_image": "https://via.placeholder.com/600x400?text=Web+Trends"
  }'

// 4. Create a Career Development Post
curl -X POST http://localhost:5000/api/blog/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Career Transition: From Frontend to Full-Stack Developer",
    "content": "Making the transition from frontend development to full-stack development is an achievable goal that opens up new opportunities. This journey involves learning backend technologies, databases, and system design. Key steps include: 1. Master a backend language (Node.js, Python, or Go), 2. Learn database concepts and SQL, 3. Understand APIs and REST principles, 4. Study deployment and DevOps basics, 5. Build full-stack projects, 6. Learn from experienced developers. The transition typically takes 6-12 months of dedicated learning and practice. The key is consistency, building real projects, and not being afraid to struggle with new concepts. Resources include online courses, documentation, open-source projects, and mentorship.",
    "excerpt": "A practical guide to transitioning from frontend to full-stack development",
    "category": "Career",
    "tags": ["career", "learning", "fullstack", "development"],
    "featured_image": "https://via.placeholder.com/600x400?text=Career+Growth"
  }'

// ===== Commands to Test Featured Posts =====

// Get all blog posts
curl http://localhost:5000/api/blog?page=1&limit=10

// Get posts by category
curl http://localhost:5000/api/blog/category/Tutorial
curl http://localhost:5000/api/blog/category/Project

// Search for posts
curl "http://localhost:5000/api/blog?search=Node.js"

// Get a specific post (after noting the slug from list)
curl http://localhost:5000/api/blog/post/getting-started-with-nodejs-in-2024

// Like a post
curl -X POST http://localhost:5000/api/blog/like/getting-started-with-nodejs-in-2024

// Update a post to publish it
curl -X PUT http://localhost:5000/api/blog/{post_id} \
  -H "Content-Type: application/json" \
  -d '{
    "published": true
  }'

// ===== Sample Contact Messages =====

// Submit various contact messages
curl -X POST http://localhost:5000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Johnson",
    "email": "sarah@example.com",
    "subject": "Interested in Collaboration",
    "message": "Hi! I really enjoyed your portfolio and would love to discuss potential collaboration opportunities for an upcoming project."
  }'

curl -X POST http://localhost:5000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mike Chen",
    "email": "mike@company.com",
    "subject": "Job Opportunity",
    "message": "We have an exciting Full Stack Developer position available at our company. Your experience looks like a great fit. Lets discuss further!"
  }'

curl -X POST http://localhost:5000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Emma Wilson",
    "email": "emma@startup.io",
    "subject": "Project Inquiry",
    "message": "We are a startup looking for help building our MVP. We need a full-stack developer with Node.js and React experience. Would you be interested?"
  }'

// Get all contact messages
curl http://localhost:5000/api/contact/all

// Get a specific message
curl http://localhost:5000/api/contact/{message_id}

// ===== Database Health Checks =====

// Check server health
curl http://localhost:5000/api/health

// Check if MongoDB is connected
// Look at server console output for "✅ MongoDB connected successfully"

// ===== Notes =====
/*
- Replace {post_id} and {message_id} with actual IDs from responses
- All requests show response status and data
- Contact form emails will show in console (not actually sent if EMAIL_USER isn't configured)
- Blog posts are not published by default - update them to set published:true
- The slug is automatically generated from the title (spaces become hyphens, lowercase)
- These are just examples - modify data as needed for your testing
*/
