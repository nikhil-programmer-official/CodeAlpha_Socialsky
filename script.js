// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkLoginStatus();
    
    // Initialize the app
    initSocialSky();
    
    // Setup login functionality
    setupLoginSystem();
    
    // Navigation
    setupNavigation();
    
    // Create post functionality
    setupPostCreation();
    
    // Setup modal
    setupModal();
    
    // Load initial data if logged in
    if (isLoggedIn()) {
        loadInitialData();
    }
});

// Data Storage Functions
function getLocalStorage() {
    try {
        const data = localStorage.getItem('socialsky_data');
        return data ? JSON.parse(data) : {};
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return {};
    }
}

function saveLocalStorage(data) {
    try {
        localStorage.setItem('socialsky_data', JSON.stringify(data));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

function updateLocalStorage(key, value) {
    const data = getLocalStorage();
    data[key] = value;
    saveLocalStorage(data);
}

// Login System Functions
function isLoggedIn() {
    const data = getLocalStorage();
    return !!data.currentUser;
}

function getCurrentUser() {
    const data = getLocalStorage();
    return data.currentUser || null;
}

function checkLoginStatus() {
    if (isLoggedIn()) {
        // Show main app, hide login
        document.getElementById('login-page').classList.remove('active');
        document.getElementById('app-container').style.display = 'grid';
        
        // Update UI with current user info
        updateUserUI();
    } else {
        // Show login, hide main app
        document.getElementById('login-page').classList.add('active');
        document.getElementById('app-container').style.display = 'none';
    }
}

function setupLoginSystem() {
    const loginTabs = document.querySelectorAll('.login-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginSubmit = document.getElementById('login-form');
    const signupSubmit = document.getElementById('signup-form');
    const logoutBtn = document.getElementById('logout-btn');
    
    // Tab switching
    loginTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            loginTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            loginForm.classList.remove('active');
            signupForm.classList.remove('active');
            
            if (tabName === 'login') {
                loginForm.classList.add('active');
            } else {
                signupForm.classList.add('active');
            }
        });
    });
    
    // Login form submission
    loginSubmit.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const rememberMe = document.getElementById('remember-me').checked;
        
        // Get stored users
        const data = getLocalStorage();
        const users = data.users || getDefaultUsers();
        
        // Find user
        const user = users.find(u => 
            (u.username === username || u.email === username) && 
            u.password === password
        );
        
        if (user) {
            // Successful login
            loginUser(user, rememberMe);
            showNotification(`Welcome back, ${user.name}!`, 'success');
        } else {
            // Failed login
            showNotification('Invalid username or password', 'error');
            document.getElementById('login-password').value = '';
        }
    });
    
    // Signup form submission
    signupSubmit.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value;
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const bio = document.getElementById('signup-bio').value;
        
        // Get stored data
        const data = getLocalStorage();
        const users = data.users || getDefaultUsers();
        
        // Check if username or email already exists
        const existingUser = users.find(u => 
            u.username === username || u.email === email
        );
        
        if (existingUser) {
            showNotification('Username or email already exists', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name: name,
            username: username,
            email: email,
            password: password,
            bio: bio || 'Space enthusiast • Exploring the cosmos',
            avatar: `https://i.pravatar.cc/150?img=${users.length + 10}`,
            followers: [],
            following: [2, 3, 4], // Follow some default users
            createdAt: new Date().toISOString()
        };
        
        // Add user to storage
        users.push(newUser);
        updateLocalStorage('users', users);
        
        // Login the new user
        loginUser(newUser, true);
        showNotification(`Welcome to SocialSky, ${name}! Your cosmic journey begins now.`, 'success');
    });
    
    // Logout functionality
    logoutBtn.addEventListener('click', function() {
        logoutUser();
    });
    
    // Social login buttons (demo only)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Social login would be implemented in a production app', 'info');
        });
    });
}

function getDefaultUsers() {
    return [
        { 
            id: 1, 
            name: "Alex Starlight", 
            username: "alexstarlight", 
            email: "alex@socialsky.com", 
            password: "password123",
            bio: "Space enthusiast • Astrophotographer • Exploring the cosmos one post at a time",
            avatar: "https://i.pravatar.cc/150?img=1",
            followers: [2, 3, 4, 5],
            following: [2, 3, 4, 5]
        },
        { 
            id: 2, 
            name: "Nova Explorer", 
            username: "nova", 
            email: "nova@socialsky.com", 
            password: "password123",
            bio: "Space photographer | Cosmic dreamer",
            avatar: "https://i.pravatar.cc/150?img=5",
            followers: [1, 3],
            following: [1]
        },
        { 
            id: 3, 
            name: "Orion Stardust", 
            username: "orion", 
            email: "orion@socialsky.com", 
            password: "password123",
            bio: "Astronomer | Star gazer",
            avatar: "https://i.pravatar.cc/150?img=8",
            followers: [1, 4],
            following: [1, 4]
        },
        { 
            id: 4, 
            name: "Luna Shimmer", 
            username: "luna", 
            email: "luna@socialsky.com", 
            password: "password123",
            bio: "Moon enthusiast | Night sky lover",
            avatar: "https://i.pravatar.cc/150?img=11",
            followers: [1, 3],
            following: [1, 3]
        },
        { 
            id: 5, 
            name: "Cosmo Voyager", 
            username: "cosmo", 
            email: "cosmo@socialsky.com", 
            password: "password123",
            bio: "Interstellar traveler | Future astronaut",
            avatar: "https://i.pravatar.cc/150?img=12",
            followers: [1],
            following: [1, 2]
        }
    ];
}

function loginUser(user, rememberMe) {
    // Store user data (without password for security)
    const userData = {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        followers: user.followers || [],
        following: user.following || []
    };
    
    updateLocalStorage('currentUser', userData);
    
    // If remember me is checked, store for longer
    if (rememberMe) {
        updateLocalStorage('rememberMe', true);
    }
    
    // Initialize user's posts if not exists
    const data = getLocalStorage();
    if (!data.posts) {
        initializeUserPosts(user.id);
    }
    
    // Switch to main app
    checkLoginStatus();
}

function logoutUser() {
    // Clear current user
    updateLocalStorage('currentUser', null);
    
    // Show login page
    checkLoginStatus();
    
    // Reset forms
    document.getElementById('login-form').reset();
    document.getElementById('signup-form').reset();
    
    showNotification('Logged out successfully. See you among the stars!', 'info');
}

function updateUserUI() {
    const user = getCurrentUser();
    if (!user) return;
    
    // Update all user references in UI
    document.getElementById('current-user-name').textContent = user.name;
    document.getElementById('profile-user-name').textContent = user.name;
    document.getElementById('current-user-avatar').src = user.avatar;
    document.getElementById('current-user-avatar-small').src = user.avatar;
    document.getElementById('profile-avatar-large').src = user.avatar;
    document.getElementById('profile-bio').textContent = user.bio;
    
    // Update counts
    const data = getLocalStorage();
    const userPosts = (data.posts || []).filter(post => post.userId === user.id);
    document.getElementById('post-count').textContent = userPosts.length;
    document.getElementById('follower-count').textContent = user.followers.length;
    document.getElementById('following-count').textContent = user.following.length;
}

// Initialize default posts for a user
function initializeUserPosts(userId) {
    const defaultPosts = [
        { 
            id: 1, 
            userId: 2, 
            content: 'Just witnessed the most spectacular meteor shower last night! The Perseids never disappoint. Managed to capture a few shots with my telescope. #MeteorShower #Astrophotography',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            likes: [1, 3, 4],
            comments: [
                { id: 1, userId: 1, content: 'Amazing shot! What camera settings did you use?', timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), likes: [] },
                { id: 2, userId: 3, content: 'Absolutely breathtaking! ✨', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(), likes: [] }
            ]
        },
        { 
            id: 2, 
            userId: 4, 
            content: 'Thinking about the vastness of the universe always puts things into perspective. We\'re just tiny specks on a pale blue dot, floating in an infinite cosmic ocean. 🌌 #CosmicPerspective #Space',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            likes: [1, 2, 3, 5],
            comments: [
                { id: 1, userId: 1, content: 'So true! It really humbles you.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), likes: [] }
            ]
        },
        { 
            id: 3, 
            userId: 5, 
            content: 'Chasing the Northern Lights in Norway was a life-changing experience. The way they danced across the sky was pure magic. If you ever get the chance, don\'t hesitate! #AuroraBorealis #BucketList',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            likes: [1, 2, 3, 4],
            comments: [
                { id: 1, userId: 1, content: 'This is on my bucket list! Any tips?', timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(), likes: [] }
            ]
        }
    ];
    
    updateLocalStorage('posts', defaultPosts);
    updateLocalStorage('nextPostId', 4);
    updateLocalStorage('nextCommentId', 3);
}

function initSocialSky() {
    console.log('SocialSky initialized - Welcome to the cosmos!');
    
    // Create additional stars for background
    createStars();
    
    // Play subtle background sound on interaction
    document.addEventListener('click', function() {
        const clickSound = document.getElementById('click-sound');
        if (clickSound) {
            clickSound.volume = 0.2;
            clickSound.play().catch(e => console.log("Audio play failed:", e));
        }
    });
}

function createStars() {
    const starsContainer = document.getElementById('stars');
    if (!starsContainer) return;
    
    const starCount = 50;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.position = 'absolute';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.backgroundColor = '#fff';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.boxShadow = '0 0 10px #fff';
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite alternate`;
        
        starsContainer.appendChild(star);
    }
    
    // Add CSS for twinkling animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0% { opacity: 0.2; }
            100% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            const page = this.getAttribute('data-page');
            contentSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${page}-section`) {
                    section.classList.add('active');
                }
            });
            
            // Load data for the section
            if (!isLoggedIn()) return;
            
            switch(page) {
                case 'feed':
                    loadPosts();
                    break;
                case 'explore':
                    loadExploreUsers();
                    break;
                case 'profile':
                    loadUserProfile();
                    break;
                case 'notifications':
                    loadNotifications();
                    break;
            }
        });
    });
}

function setupPostCreation() {
    const publishBtn = document.getElementById('publish-post');
    const modalPublishBtn = document.getElementById('modal-publish-post');
    const postContent = document.getElementById('post-content');
    const modalPostContent = document.getElementById('modal-post-content');
    
    if (publishBtn) {
        publishBtn.addEventListener('click', function() {
            const content = postContent.value.trim();
            if (content) {
                createPost(content);
                postContent.value = '';
                
                // Show success animation
                this.innerHTML = '<i class="fas fa-check"></i> Posted!';
                this.style.background = 'linear-gradient(135deg, #4cc9f0, #3a8fb7)';
                
                setTimeout(() => {
                    this.innerHTML = 'Launch Post';
                    this.style.background = 'linear-gradient(135deg, var(--accent), var(--nebula-purple))';
                }, 2000);
            } else {
                // Shake animation for empty post
                postContent.style.animation = 'shake 0.5s';
                postContent.focus();
                
                setTimeout(() => {
                    postContent.style.animation = '';
                }, 500);
            }
        });
    }
    
    if (modalPublishBtn) {
        modalPublishBtn.addEventListener('click', function() {
            const content = modalPostContent.value.trim();
            if (content) {
                createPost(content);
                modalPostContent.value = '';
                document.getElementById('post-modal').classList.remove('active');
                
                // Show success animation
                this.innerHTML = '<i class="fas fa-check"></i> Posted!';
                setTimeout(() => {
                    this.innerHTML = 'Launch Post';
                }, 2000);
            }
        });
    }
    
    // Add shake animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}

function setupModal() {
    const createPostBtn = document.getElementById('create-post-btn');
    const modal = document.getElementById('post-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    
    if (createPostBtn) {
        createPostBtn.addEventListener('click', function() {
            modal.classList.add('active');
        });
    }
    
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            modal.classList.remove('active');
        });
    });
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

// Post Management Functions
function createPost(content) {
    const user = getCurrentUser();
    if (!user) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    const nextPostId = data.nextPostId || 1;
    
    const newPost = {
        id: nextPostId,
        userId: user.id,
        content: content,
        timestamp: new Date().toISOString(),
        likes: [],
        comments: []
    };
    
    // Add to posts
    posts.unshift(newPost);
    updateLocalStorage('posts', posts);
    updateLocalStorage('nextPostId', nextPostId + 1);
    
    // Update user's post count
    const userPosts = posts.filter(post => post.userId === user.id);
    document.getElementById('post-count').textContent = userPosts.length;
    
    // Add to UI
    if (document.getElementById('posts-container')) {
        const postsContainer = document.getElementById('posts-container');
        const postElement = createPostElement(newPost);
        postsContainer.prepend(postElement);
    }
    
    // Show notification
    showNotification('Your post has been launched into the cosmos!', 'success');
}

function loadPosts() {
    const postsContainer = document.getElementById('posts-container');
    if (!postsContainer) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    const users = data.users || getDefaultUsers();
    
    postsContainer.innerHTML = '';
    
    // Sort posts by timestamp (newest first)
    const sortedPosts = [...posts].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    sortedPosts.forEach(post => {
        const user = users.find(u => u.id === post.userId);
        if (user) {
            const postWithUser = {
                ...post,
                userName: user.name,
                userAvatar: user.avatar
            };
            const postElement = createPostElement(postWithUser);
            postsContainer.appendChild(postElement);
        }
    });
}

function createPostElement(post) {
    const currentUser = getCurrentUser();
    const isLiked = currentUser && post.likes.includes(currentUser.id);
    
    const postDiv = document.createElement('div');
    postDiv.className = 'post-card post-item';
    postDiv.innerHTML = `
        <div class="post-header">
            <img src="${post.userAvatar}" alt="${post.userName}" class="avatar">
            <div class="post-user-info">
                <h4>${post.userName}</h4>
                <p>${formatTime(post.timestamp)}</p>
            </div>
        </div>
        <div class="post-content">
            <p>${post.content}</p>
        </div>
        <div class="post-interactions">
            <button class="interaction-btn like-btn ${isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                <i class="fas fa-heart"></i> <span class="like-count">${post.likes.length}</span>
            </button>
            <button class="interaction-btn comment-btn" data-post-id="${post.id}">
                <i class="fas fa-comment"></i> <span class="comment-count">${post.comments.length}</span>
            </button>
            <button class="interaction-btn share-btn">
                <i class="fas fa-share"></i> <span>Share</span>
            </button>
        </div>
        <div class="comments-section" id="comments-${post.id}" style="display: none;">
            <div class="comment-input">
                <input type="text" placeholder="Add a comment..." class="comment-input-field" data-post-id="${post.id}">
                <button class="btn-primary post-comment-btn" data-post-id="${post.id}">Post</button>
            </div>
            <div class="comments-list" id="comments-list-${post.id}">
                <!-- Comments will be loaded here -->
            </div>
        </div>
    `;
    
    // Add event listeners for this post
    const likeBtn = postDiv.querySelector('.like-btn');
    likeBtn.addEventListener('click', function() {
        toggleLike(post.id, this);
    });
    
    const commentBtn = postDiv.querySelector('.comment-btn');
    commentBtn.addEventListener('click', function() {
        toggleComments(post.id);
    });
    
    const postCommentBtn = postDiv.querySelector('.post-comment-btn');
    postCommentBtn.addEventListener('click', function() {
        const input = postDiv.querySelector('.comment-input-field');
        addComment(post.id, input.value);
        input.value = '';
    });
    
    // Also allow pressing Enter to post comment
    const commentInput = postDiv.querySelector('.comment-input-field');
    commentInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addComment(post.id, this.value);
            this.value = '';
        }
    });
    
    return postDiv;
}

function toggleLike(postId, button) {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) return;
    
    const post = posts[postIndex];
    const likeIndex = post.likes.indexOf(currentUser.id);
    
    // Update in memory
    if (likeIndex === -1) {
        // Add like
        post.likes.push(currentUser.id);
    } else {
        // Remove like
        post.likes.splice(likeIndex, 1);
    }
    
    // Save to storage
    updateLocalStorage('posts', posts);
    
    // Update UI
    const likeCount = button.querySelector('.like-count');
    likeCount.textContent = post.likes.length;
    button.classList.toggle('liked');
    
    // Animation
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 300);
    
    // Sound effect
    const likeSound = document.getElementById('like-sound');
    if (likeSound) {
        likeSound.volume = 0.3;
        likeSound.play().catch(e => console.log("Audio play failed:", e));
    }
}

function toggleComments(postId) {
    const commentsSection = document.getElementById(`comments-${postId}`);
    const isVisible = commentsSection.style.display !== 'none';
    
    if (isVisible) {
        commentsSection.style.display = 'none';
    } else {
        commentsSection.style.display = 'block';
        loadComments(postId);
    }
}

function loadComments(postId) {
    const commentsList = document.getElementById(`comments-list-${postId}`);
    if (!commentsList) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    const users = data.users || getDefaultUsers();
    
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    commentsList.innerHTML = post.comments.map(comment => {
        const user = users.find(u => u.id === comment.userId);
        return `
            <div class="comment-item">
                <div class="comment-avatar">
                    <img src="${user ? user.avatar : 'https://i.pravatar.cc/30'}" alt="${user ? user.name : 'User'}">
                </div>
                <div class="comment-content">
                    <div class="comment-header">
                        <span class="comment-author">${user ? user.name : 'User'}</span>
                        <span class="comment-time">${formatTime(comment.timestamp)}</span>
                    </div>
                    <p class="comment-text">${comment.content}</p>
                </div>
            </div>
        `;
    }).join('');
}

function addComment(postId, content) {
    if (!content.trim()) return;
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) return;
    
    const nextCommentId = data.nextCommentId || 1;
    
    const newComment = {
        id: nextCommentId,
        userId: currentUser.id,
        content: content,
        timestamp: new Date().toISOString()
    };
    
    // Add comment to post
    posts[postIndex].comments.push(newComment);
    
    // Save to storage
    updateLocalStorage('posts', posts);
    updateLocalStorage('nextCommentId', nextCommentId + 1);
    
    // Update comment count in UI
    const commentBtn = document.querySelector(`.comment-btn[data-post-id="${postId}"] .comment-count`);
    if (commentBtn) {
        commentBtn.textContent = posts[postIndex].comments.length;
    }
    
    // Reload comments
    loadComments(postId);
    
    // Show notification
    showNotification('Comment added successfully!', 'success');
}

function loadInitialData() {
    loadPosts();
    loadFollowers();
    loadExploreUsers();
    loadNotifications();
    updateUserUI();
}

function loadFollowers() {
    const followersList = document.getElementById('followers-list');
    if (!followersList) return;
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const users = data.users || getDefaultUsers();
    
    // Get users that the current user follows (limited to 5)
    const followingUsers = users.filter(u => currentUser.following.includes(u.id)).slice(0, 5);
    
    followersList.innerHTML = followingUsers.map(user => `
        <div class="follower-item">
            <div class="follower-avatar">
                <img src="${user.avatar}" alt="${user.name}">
            </div>
            <div class="follower-info">
                <h4>${user.name}</h4>
                <p>${user.username}</p>
            </div>
        </div>
    `).join('');
}

function loadExploreUsers() {
    const exploreUsers = document.getElementById('explore-users');
    if (!exploreUsers) return;
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const users = data.users || getDefaultUsers();
    
    // Get users not followed by current user (excluding self)
    const suggestions = users.filter(u => 
        u.id !== currentUser.id && 
        !currentUser.following.includes(u.id)
    ).slice(0, 6);
    
    exploreUsers.innerHTML = suggestions.map(user => {
        const isFollowing = currentUser.following.includes(user.id);
        return `
            <div class="explore-user">
                <div class="explore-user-avatar">
                    <img src="${user.avatar}" alt="${user.name}">
                </div>
                <h4>${user.name}</h4>
                <p>${user.bio || 'Space enthusiast'}</p>
                <button class="follow-btn ${isFollowing ? 'following' : ''}" data-user-id="${user.id}">
                    ${isFollowing ? 'Following' : 'Follow'}
                </button>
            </div>
        `;
    }).join('');
    
    // Add follow button functionality
    const followBtns = document.querySelectorAll('.follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-user-id'));
            toggleFollow(userId, this);
        });
    });
}

function toggleFollow(userId, button) {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const users = data.users || getDefaultUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) return;
    
    const userToFollow = users[userIndex];
    const isFollowing = currentUser.following.includes(userId);
    
    // Update current user's following
    if (isFollowing) {
        // Unfollow
        currentUser.following = currentUser.following.filter(id => id !== userId);
        userToFollow.followers = userToFollow.followers.filter(id => id !== currentUser.id);
    } else {
        // Follow
        currentUser.following.push(userId);
        if (!userToFollow.followers.includes(currentUser.id)) {
            userToFollow.followers.push(currentUser.id);
        }
    }
    
    // Update in storage
    users[userIndex] = userToFollow;
    updateLocalStorage('users', users);
    updateLocalStorage('currentUser', currentUser);
    
    // Update UI
    if (isFollowing) {
        button.classList.remove('following');
        button.textContent = 'Follow';
        showNotification(`Unfollowed ${userToFollow.name}`, 'info');
    } else {
        button.classList.add('following');
        button.textContent = 'Following';
        showNotification(`Started following ${userToFollow.name}`, 'success');
        
        // Animation
        button.style.transform = 'scale(1.1)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Update follower count in profile
    document.getElementById('follower-count').textContent = currentUser.followers.length;
    document.getElementById('following-count').textContent = currentUser.following.length;
}

function loadUserProfile() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const data = getLocalStorage();
    const posts = data.posts || [];
    
    // Filter posts by current user
    const userPosts = posts.filter(post => post.userId === currentUser.id);
    
    // Sort by timestamp (newest first)
    const sortedPosts = [...userPosts].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    const profilePosts = document.getElementById('profile-posts');
    if (!profilePosts) return;
    
    profilePosts.innerHTML = sortedPosts.map(post => {
        const isLiked = post.likes.includes(currentUser.id);
        return `
            <div class="post-card post-item">
                <div class="post-header">
                    <img src="${currentUser.avatar}" alt="${currentUser.name}" class="avatar">
                    <div class="post-user-info">
                        <h4>${currentUser.name}</h4>
                        <p>${formatTime(post.timestamp)}</p>
                    </div>
                </div>
                <div class="post-content">
                    <p>${post.content}</p>
                </div>
                <div class="post-interactions">
                    <button class="interaction-btn like-btn ${isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                        <i class="fas fa-heart"></i> <span class="like-count">${post.likes.length}</span>
                    </button>
                    <button class="interaction-btn">
                        <i class="fas fa-comment"></i> <span>${post.comments.length}</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add event listeners for like buttons
    profilePosts.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const postId = parseInt(this.getAttribute('data-post-id'));
            toggleLike(postId, this);
        });
    });
}

function loadNotifications() {
    const notificationsContainer = document.getElementById('notifications-container');
    if (!notificationsContainer) return;
    
    // In a real app, this would come from the backend
    // For now, we'll create some mock notifications
    const notifications = [
        { id: 1, fromUserId: 2, fromUserName: "Nova Explorer", action: "liked your post", time: "10 min ago", type: "like" },
        { id: 2, fromUserId: 3, fromUserName: "Orion Stardust", action: "started following you", time: "1 hour ago", type: "follow" },
        { id: 3, fromUserId: 4, fromUserName: "Luna Shimmer", action: "commented on your post", time: "3 hours ago", type: "comment" },
        { id: 4, fromUserId: 5, fromUserName: "Cosmo Voyager", action: "mentioned you in a post", time: "1 day ago", type: "mention" }
    ];
    
    notificationsContainer.innerHTML = notifications.map(notification => {
        const userAvatar = `https://i.pravatar.cc/40?img=${notification.fromUserId + 3}`;
        return `
            <div class="notification-item">
                <div class="notification-avatar">
                    <img src="${userAvatar}" alt="${notification.fromUserName}">
                </div>
                <div class="notification-content">
                    <p><strong>${notification.fromUserName}</strong> ${notification.action}</p>
                    <span class="notification-time">${notification.time}</span>
                </div>
            </div>
        `;
    }).join('');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification-toast notification-${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles for the toast if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification-toast {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, var(--accent), var(--nebula-purple));
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(108, 99, 255, 0.4);
                z-index: 1000;
                animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
                max-width: 300px;
            }
            
            .notification-success {
                background: linear-gradient(135deg, #4cc9f0, #3a8fb7) !important;
            }
            
            .notification-error {
                background: linear-gradient(135deg, #ff4081, #c2185b) !important;
            }
            
            .notification-warning {
                background: linear-gradient(135deg, #ff9800, #f57c00) !important;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

function formatTime(timestamp) {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffMs = now - postTime;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return postTime.toLocaleDateString();
}

// Initialize cosmic facts
const cosmicFacts = [
    "There are more stars in the universe than grains of sand on all the beaches on Earth.",
    "A day on Venus is longer than a year on Venus.",
    "The Sun makes up 99.86% of the mass in our solar system.",
    "Neutron stars can spin at a rate of 600 rotations per second.",
    "The Hubble Space Telescope can see back in time by observing light that has traveled for billions of years.",
    "Space is completely silent because there's no air to carry sound.",
    "One million Earths could fit inside the Sun.",
    "The footprints on the Moon will stay there for 100 million years."
];

// Set a random cosmic fact
document.addEventListener('DOMContentLoaded', function() {
    const factElement = document.getElementById('cosmic-fact-text');
    if (factElement) {
        const randomFact = cosmicFacts[Math.floor(Math.random() * cosmicFacts.length)];
        factElement.textContent = randomFact;
    }
});