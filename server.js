// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '.')));

// In-memory database (in a real app, use a proper database)
let users = [
    { id: 1, name: 'Alex Starlight', email: 'alex@socialsky.com', username: 'alexstarlight', bio: 'Space enthusiast • Astrophotographer', followers: [2, 3], following: [2, 3, 4, 5] },
    { id: 2, name: 'Nova Explorer', email: 'nova@socialsky.com', username: 'nova', bio: 'Space photographer | Cosmic dreamer', followers: [1, 3], following: [1] },
    { id: 3, name: 'Orion Stardust', email: 'orion@socialsky.com', username: 'orion', bio: 'Astronomer | Star gazer', followers: [1, 4], following: [1, 4] },
    { id: 4, name: 'Luna Shimmer', email: 'luna@socialsky.com', username: 'luna', bio: 'Moon enthusiast | Night sky lover', followers: [1, 3], following: [1, 3] },
    { id: 5, name: 'Cosmo Voyager', email: 'cosmo@socialsky.com', username: 'cosmo', bio: 'Interstellar traveler | Future astronaut', followers: [1], following: [1, 2] }
];

let posts = [
    { 
        id: 1, 
        userId: 2, 
        content: 'Just witnessed the most spectacular meteor shower last night! The Perseids never disappoint. Managed to capture a few shots with my telescope. #MeteorShower #Astrophotography',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: [1, 3, 4],
        comments: [
            { id: 1, userId: 1, content: 'Amazing shot! What camera settings did you use?', timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
            { id: 2, userId: 3, content: 'Absolutely breathtaking! ✨', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() }
        ]
    },
    { 
        id: 2, 
        userId: 4, 
        content: 'Thinking about the vastness of the universe always puts things into perspective. We\'re just tiny specks on a pale blue dot, floating in an infinite cosmic ocean. 🌌 #CosmicPerspective #Space',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        likes: [1, 2, 3, 5],
        comments: [
            { id: 1, userId: 1, content: 'So true! It really humbles you.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() }
        ]
    }
];

let notifications = [
    { id: 1, userId: 1, fromUserId: 2, type: 'like', postId: 1, read: false, timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
    { id: 2, userId: 1, fromUserId: 3, type: 'follow', read: false, timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
    { id: 3, userId: 1, fromUserId: 4, type: 'comment', postId: 2, read: true, timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() }
];

// Routes

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Get all users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Get all posts
app.get('/api/posts', (req, res) => {
    const postsWithUserInfo = posts.map(post => {
        const user = users.find(u => u.id === post.userId);
        return {
            ...post,
            userName: user ? user.name : 'Unknown User',
            userAvatar: `https://i.pravatar.cc/150?img=${post.userId}`
        };
    });
    res.json(postsWithUserInfo);
});

// Get posts for a specific user
app.get('/api/users/:id/posts', (req, res) => {
    const userPosts = posts.filter(post => post.userId === parseInt(req.params.id));
    const user = users.find(u => u.id === parseInt(req.params.id));
    
    const postsWithUserInfo = userPosts.map(post => ({
        ...post,
        userName: user ? user.name : 'Unknown User',
        userAvatar: `https://i.pravatar.cc/150?img=${post.userId}`
    }));
    
    res.json(postsWithUserInfo);
});

// Create a new post
app.post('/api/posts', (req, res) => {
    const { userId, content } = req.body;
    
    if (!userId || !content) {
        return res.status(400).json({ error: 'User ID and content are required' });
    }
    
    const newPost = {
        id: posts.length + 1,
        userId: parseInt(userId),
        content,
        timestamp: new Date().toISOString(),
        likes: [],
        comments: []
    };
    
    posts.unshift(newPost); // Add to beginning of array
    
    // Create notifications for followers
    const user = users.find(u => u.id === parseInt(userId));
    if (user && user.followers) {
        user.followers.forEach(followerId => {
            const newNotification = {
                id: notifications.length + 1,
                userId: followerId,
                fromUserId: userId,
                type: 'post',
                postId: newPost.id,
                read: false,
                timestamp: new Date().toISOString()
            };
            notifications.push(newNotification);
        });
    }
    
    res.status(201).json(newPost);
});

// Like a post
app.post('/api/posts/:id/like', (req, res) => {
    const postId = parseInt(req.params.id);
    const { userId } = req.body;
    
    const post = posts.find(p => p.id === postId);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }
    
    // Check if user already liked the post
    const likeIndex = post.likes.indexOf(userId);
    
    if (likeIndex === -1) {
        // Add like
        post.likes.push(userId);
        
        // Create notification for post owner if not liking own post
        if (post.userId !== userId) {
            const newNotification = {
                id: notifications.length + 1,
                userId: post.userId,
                fromUserId: userId,
                type: 'like',
                postId: postId,
                read: false,
                timestamp: new Date().toISOString()
            };
            notifications.push(newNotification);
        }
        
        res.json({ liked: true, likes: post.likes.length });
    } else {
        // Remove like
        post.likes.splice(likeIndex, 1);
        res.json({ liked: false, likes: post.likes.length });
    }
});

// Add a comment to a post
app.post('/api/posts/:id/comments', (req, res) => {
    const postId = parseInt(req.params.id);
    const { userId, content } = req.body;
    
    const post = posts.find(p => p.id === postId);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }
    
    if (!content) {
        return res.status(400).json({ error: 'Comment content is required' });
    }
    
    const newComment = {
        id: post.comments.length + 1,
        userId: parseInt(userId),
        content,
        timestamp: new Date().toISOString()
    };
    
    post.comments.push(newComment);
    
    // Create notification for post owner if not commenting on own post
    if (post.userId !== userId) {
        const newNotification = {
            id: notifications.length + 1,
            userId: post.userId,
            fromUserId: userId,
            type: 'comment',
            postId: postId,
            read: false,
            timestamp: new Date().toISOString()
        };
        notifications.push(newNotification);
    }
    
    res.status(201).json(newComment);
});

// Follow a user
app.post('/api/users/:id/follow', (req, res) => {
    const userIdToFollow = parseInt(req.params.id);
    const { followerId } = req.body;
    
    const userToFollow = users.find(u => u.id === userIdToFollow);
    const follower = users.find(u => u.id === followerId);
    
    if (!userToFollow || !follower) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    // Check if already following
    if (userToFollow.followers.includes(followerId)) {
        // Unfollow
        userToFollow.followers = userToFollow.followers.filter(id => id !== followerId);
        follower.following = follower.following.filter(id => id !== userIdToFollow);
        
        res.json({ following: false, followers: userToFollow.followers.length });
    } else {
        // Follow
        userToFollow.followers.push(followerId);
        follower.following.push(userIdToFollow);
        
        // Create notification
        const newNotification = {
            id: notifications.length + 1,
            userId: userIdToFollow,
            fromUserId: followerId,
            type: 'follow',
            read: false,
            timestamp: new Date().toISOString()
        };
        notifications.push(newNotification);
        
        res.json({ following: true, followers: userToFollow.followers.length });
    }
});

// Get notifications for a user
app.get('/api/users/:id/notifications', (req, res) => {
    const userId = parseInt(req.params.id);
    const userNotifications = notifications.filter(n => n.userId === userId);
    
    // Add user info to notifications
    const notificationsWithUserInfo = userNotifications.map(notification => {
        const fromUser = users.find(u => u.id === notification.fromUserId);
        return {
            ...notification,
            fromUserName: fromUser ? fromUser.name : 'Unknown User',
            fromUserAvatar: `https://i.pravatar.cc/150?img=${notification.fromUserId}`
        };
    });
    
    res.json(notificationsWithUserInfo);
});

// Mark notification as read
app.put('/api/notifications/:id/read', (req, res) => {
    const notificationId = parseInt(req.params.id);
    const notification = notifications.find(n => n.id === notificationId);
    
    if (!notification) {
        return res.status(404).json({ error: 'Notification not found' });
    }
    
    notification.read = true;
    res.json({ success: true });
});

// Get user suggestions (users not followed)
app.get('/api/users/:id/suggestions', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    // Get users not followed by the current user
    const suggestions = users.filter(u => 
        u.id !== userId && 
        !user.following.includes(u.id)
    ).slice(0, 5); // Limit to 5 suggestions
    
    res.json(suggestions);
});

// Start server
app.listen(PORT, () => {
    console.log(`SocialSky server is running on http://localhost:${PORT}`);
    console.log('Explore the cosmos of social networking!');
});