SocialSky - Cosmic Social Media Platform
🌌 Overview
SocialSky is a unique cosmic-themed social media application that brings space enthusiasts together. With its stunning interstellar design, real-time interactions, and full user management system, SocialSky offers an immersive experience for astronomy lovers, astrophotographers, and anyone fascinated by the cosmos.
✨ Features
🚀 Core Features
•	User Authentication: Secure login/signup system with persistent sessions
•	Cosmic UI/UX: Stunning space-themed design with animated star backgrounds
•	User Profiles: Customizable profiles with stats, bio, and avatar
•	Post Creation: Share thoughts, images, and space discoveries
•	Like & Comment System: Interact with posts in real-time
•	Follow System: Connect with other space enthusiasts
•	Notifications: Real-time updates for likes, comments, and follows
•	Explore Page: Discover new users and trending space topics
🎨 Unique Design Elements
•	Animated starry background with twinkling effects
•	Cosmic color scheme (purples, blues, deep space blacks)
•	Glowing UI elements with smooth transitions
•	Responsive design for all device sizes
•	Space-themed icons and graphics
🏗️ Project Structure
text
socialsky/
├── index.html          # Main application interface
├── style.css           # Unique cosmic styling
├── script.js           # Frontend functionality & logic
├── server.js           # Express.js backend server
├── package.json        # Node.js dependencies
└── README.md           # This documentation
🚀 Quick Start
Prerequisites
•	Node.js (v14 or higher)
•	npm (Node Package Manager)
Installation
1.	Clone or download the project
bash
git clone https://github.com/nikhil-programmer-official/socialsky.git
cd socialsky
2.	Install dependencies
bash
npm install
3.	Start the application
bash
npm start
4.	Open your browser and navigate to:
text
http://localhost:3000
Development Mode
For development with auto-reload:
bash
npm run dev
🧑‍🚀 Default Accounts
For quick testing, use these pre-registered accounts:
Username	Email	Password
alexstarlight	alex@socialsky.com	password123
nova	nova@socialsky.com	password123
orion	orion@socialsky.com	password123
luna	luna@socialsky.com	password123
cosmo	cosmo@socialsky.com	password123
🔧 Technology Stack
Frontend
•	HTML5 - Semantic markup structure
•	CSS3 - Custom cosmic styling with animations
•	JavaScript (ES6+) - Client-side interactivity
•	Font Awesome - Icon library for space-themed icons
•	Google Fonts - Orbitron & Exo 2 for cosmic typography
Backend
•	Node.js - Runtime environment
•	Express.js - Web application framework
•	CORS - Cross-origin resource sharing
•	Body-Parser - Request body parsing middleware
Data Storage
•	LocalStorage - Client-side persistence (for demo)
•	In-memory storage - Server-side data (for demo)
•	Note: Production would require a database like MongoDB or PostgreSQL
📁 File Descriptions
index.html
The main HTML file containing:
•	Login/Signup page with scrollable content
•	Main application interface with cosmic design
•	Responsive layout structure
•	All UI components (posts, profiles, notifications)
style.css
Unique cosmic styling featuring:
•	Animated star background with multiple layers
•	Space-themed color palette (#0a0e29, #1a1f4b, #6c63ff)
•	Glowing effects and smooth transitions
•	Responsive grid layouts
•	Custom scrollbars and modal designs
script.js
Frontend JavaScript functionality:
•	User authentication system
•	Post creation and interaction
•	Like/comment/follow logic
•	LocalStorage management
•	Dynamic content loading
•	Notification system
•	Form validation
server.js
Express.js backend server with:
•	RESTful API endpoints
•	User authentication routes
•	Post management
•	Follow/unfollow functionality
•	Notification system
•	Static file serving
🔌 API Endpoints
Method	Endpoint	Description
GET	/api/users	Get all users
GET	/api/users/:id	Get specific user
POST	/api/login	User login
POST	/api/register	User registration
GET	/api/posts	Get all posts
POST	/api/posts	Create new post
POST	/api/posts/:id/like	Like/unlike post
POST	/api/posts/:id/comments	Add comment
POST	/api/users/:id/follow	Follow/unfollow user
GET	/api/users/:id/notifications	Get user notifications
🎯 Key Features Explained
1. Persistent Login System
•	Users stay logged in across sessions
•	Data persists in localStorage
•	Secure session management
2. Cosmic Design
•	Multi-layered animated star background
•	Nebula effect overlays
•	Glowing interactive elements
•	Space-themed color transitions
3. Real-time Interactions
•	Instant like/unlike updates
•	Live comment system
•	Dynamic follower counts
•	Real-time notifications
4. Responsive Layout
•	Adapts to mobile, tablet, and desktop
•	Collapsible navigation on small screens
•	Optimized touch interactions
•	Maintains cosmic aesthetic across devices
🛠️ Customization
Changing Color Theme
Modify CSS variables in style.css:
css
:root {
    --primary: #0a0e29;      /* Deep space blue */
    --secondary: #1a1f4b;    /* Nebula purple */
    --accent: #6c63ff;       /* Star bright purple */
    --text-primary: #ffffff; /* Pure white */
}
Adding New Features
1.	New UI Components: Add HTML structure in index.html
2.	Styling: Add corresponding CSS in style.css
3.	Functionality: Implement JavaScript in script.js
4.	Backend: Add API endpoints in server.js
🚨 Common Issues & Solutions
Issue: "Posts/likes not saving after refresh"
Solution: The app uses localStorage. Ensure cookies/localStorage is enabled in your browser.
Issue: "Server not starting"
Solution:
1.	Check if Node.js is installed: node --version
2.	Ensure dependencies are installed: npm install
3.	Check if port 3000 is available
Issue: "CSS animations not working"
Solution: Ensure your browser supports CSS animations (most modern browsers do).
📱 Browser Compatibility
•	✅ Chrome 60+
•	✅ Firefox 55+
•	✅ Safari 11+
•	✅ Edge 79+
•	✅ Opera 50+
🔒 Security Notes
⚠️ This is a demonstration project ⚠️
For production use, consider:
1.	Implementing proper password hashing (bcrypt)
2.	Adding HTTPS/SSL encryption
3.	Using a secure database (MongoDB, PostgreSQL)
4.	Implementing JWT tokens for authentication
5.	Adding input validation and sanitization
6.	Setting up CORS policies appropriately
📈 Future Enhancements
Planned features for future development:
1.	Real-time messaging between users
2.	Image upload for astrophotography
3.	Astronomy event calendar integration
4.	Live space feed from NASA/ESA APIs
5.	Dark/Light mode toggle
6.	Advanced search by location, telescope type, etc.
7.	User groups/communities for specific interests
8.	Mobile app version using React Native
👥 Contributing
1.	Fork the repository
2.	Create a feature branch: git checkout -b feature-name
3.	Commit changes: git commit -m 'Add feature'
4.	Push to branch: git push origin feature-name
5.	Submit a Pull Request
🙏 Acknowledgments
•	Icons by Font Awesome
•	Fonts by Google Fonts
•	Space imagery inspiration from NASA
•	Color palette inspired by deep space photography

👥 Contributors
•	Nikhilsuresh.S

📞 Support
For support, email nikhilsuresh482006@gmail.com or create an issue in the GitHub repository.________________________________________
Explore the cosmos, connect with the universe 🌠
