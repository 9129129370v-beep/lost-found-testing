// TraceBack - App Logic

// --- State ---
const state = {
    currentUser: null,
    currentView: 'login', // login, home, report, item, messages, leaderboard
    homeMode: 'lost', // lost, found
    notifications: [],
    items: [
        {
            id: 1,
            type: 'lost',
            title: 'MacBook Pro 16"',
            category: 'Electronics',
            location: 'Central Library, 2nd Floor',
            time: '2 hours ago',
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            user: 'Alex Chen',
            karma: 150
        },
        {
            id: 2,
            type: 'found',
            title: 'Keys with Blue Carabiner',
            category: 'Accessories',
            location: 'Engineering Building Quad',
            time: '5 hours ago',
            image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            user: 'Sarah Jenkins',
            karma: 320
        },
        {
            id: 3,
            type: 'lost',
            title: 'Hydroflask Water Bottle',
            category: 'Personal',
            location: 'Gym Locker Room',
            time: '1 day ago',
            image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            user: 'Mike Ross',
            karma: 45
        },
        {
            id: 4,
            type: 'found',
            title: 'Sony WH-1000XM4 Headphones',
            category: 'Electronics',
            location: 'Coffee Shop Main St.',
            time: '3 hours ago',
            image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            user: 'Emma Watson',
            karma: 500,
            contact: 'emma@example.com'
        }
    ]
};

// --- Theme Logic ---
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    render(); // Re-render to update the icon
}

// --- Router ---
function navigate(view, params = {}) {
    state.currentView = view;
    if (params.id) {
        state.currentItemId = params.id;
    }
    render();
    window.scrollTo(0, 0);
}

// --- Components ---

function Navbar() {
    if (state.currentView === 'login') return '';

    const unreadCount = state.notifications.filter(n => !n.read).length;
    const badge = unreadCount > 0 ? `<span style="position: absolute; top: -5px; right: -5px; background: #ef4444; color: white; font-size: 0.7rem; border-radius: 50%; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-weight: bold;">${unreadCount}</span>` : '';

    return `
        <nav class="navbar animate-fade-in">
            <a href="#" class="nav-brand" onclick="event.preventDefault(); navigate('home')">
                <span class="material-symbols-rounded">radar</span>
                TraceBack
            </a>
            <div class="nav-links">
                <a href="#" class="nav-link ${state.currentView === 'home' ? 'active' : ''}" onclick="event.preventDefault(); navigate('home')">Home</a>
                <a href="#" class="nav-link ${state.currentView === 'report' ? 'active' : ''}" onclick="event.preventDefault(); navigate('report')">Report</a>
                <a href="#" class="nav-link ${state.currentView === 'leaderboard' ? 'active' : ''}" onclick="event.preventDefault(); navigate('leaderboard')">Karma Board</a>
                <a href="#" class="nav-link ${state.currentView === 'messages' ? 'active' : ''}" onclick="event.preventDefault(); navigate('messages')" style="position: relative; padding: 0.5rem;">
                    <span class="material-symbols-rounded" style="font-size: 1.5rem;">notifications</span>
                    ${badge}
                </a>
                <button class="btn btn-glass" onclick="navigate('login')" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Logout</button>
            </div>
        </nav>
    `;
}

function LoginView() {
    return `
        <div class="page-center animate-fade-in">
            <div class="glass-panel" style="width: 100%; max-width: 400px; padding: 2.5rem; text-align: center;">
                <span class="material-symbols-rounded" style="font-size: 3rem; color: var(--accent-blue); margin-bottom: 1rem;">radar</span>
                <h1 style="font-size: 2rem; margin-bottom: 0.5rem;">TraceBack</h1>
                <p style="color: var(--text-secondary); margin-bottom: 2rem;">Welcome back. Let's find what's yours.</p>
                
                <form onsubmit="event.preventDefault(); navigate('home');">
                    <div class="form-group" style="text-align: left;">
                        <label>Email</label>
                        <input type="email" class="form-control" value="demo@traceback.app" required>
                    </div>
                    <div class="form-group" style="text-align: left;">
                        <label>Password</label>
                        <input type="password" class="form-control" value="password" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Sign In</button>
                </form>
                
                <div style="margin-top: 2rem; font-size: 0.9rem; color: var(--text-secondary);">
                    Or continue with
                </div>
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    <button class="btn btn-glass" style="flex: 1;"><span class="material-symbols-rounded">login</span> Google</button>
                    <button class="btn btn-glass" style="flex: 1;"><span class="material-symbols-rounded">apple</span> Apple</button>
                </div>
            </div>
        </div>
    `;
}

function HomeView() {
    const filteredItems = state.items.filter(item => item.type === state.homeMode);

    // Segmented control logic handled via inline onclick
    return `
        <div class="container animate-fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2>Explore Database</h2>
                <button class="btn btn-primary" onclick="navigate('report')">
                    <span class="material-symbols-rounded">add</span> Report Item
                </button>
            </div>
            
            <div class="segmented-control">
                <div class="segment-indicator" style="transform: translateX(${state.homeMode === 'lost' ? '0' : '100%'}); width: 50%;"></div>
                <button class="segment-btn ${state.homeMode === 'lost' ? 'active' : ''}" style="width: 100px;" onclick="window.toggleHomeMode('lost')">Lost</button>
                <button class="segment-btn ${state.homeMode === 'found' ? 'active' : ''}" style="width: 100px;" onclick="window.toggleHomeMode('found')">Found</button>
            </div>
            
            <div class="masonry-grid">
                ${filteredItems.map(item => `
                    <div class="masonry-item glass-card" style="cursor: pointer;" onclick="navigate('item', {id: ${item.id}})">
                        <img src="${item.image}" alt="${item.title}" class="item-image">
                        <div class="item-content">
                            <span class="item-badge ${item.type === 'lost' ? 'badge-lost' : 'badge-found'}">
                                ${item.type.toUpperCase()}
                            </span>
                            <h3 class="item-title">${item.title}</h3>
                            <div class="item-meta">
                                <span class="material-symbols-rounded">category</span> ${item.category}
                            </div>
                            <div class="item-meta">
                                <span class="material-symbols-rounded">location_on</span> ${item.location}
                            </div>
                            <div class="item-meta">
                                <span class="material-symbols-rounded">schedule</span> ${item.time}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Attach toggle function to window for inline handlers
window.toggleHomeMode = (mode) => {
    state.homeMode = mode;
    render();
};

function ReportView() {
    return `
        <div class="container animate-fade-in">
            <h2>Report an Item</h2>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Provide details to help our AI match it with our database.</p>
            
            <div class="glass-panel" style="padding: 2rem;">
                <form onsubmit="window.handleReportSubmit(event)">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <div class="form-group">
                                <label>Upload High-Def Image</label>
                                <div style="border: 2px dashed rgba(255,255,255,0.2); border-radius: var(--radius-md); padding: 3rem; text-align: center; cursor: pointer; transition: border-color 0.3s;" onmouseover="this.style.borderColor='var(--accent-blue)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.2)'" onclick="document.getElementById('reportImage').click()">
                                    <span class="material-symbols-rounded" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;">cloud_upload</span>
                                    <p id="imagePreviewText">Click to select image</p>
                                    <p style="font-size: 0.8rem; color: var(--text-secondary);">Supports JPG, PNG up to 10MB</p>
                                    <input type="file" id="reportImage" accept="image/*" style="display: none;" onchange="document.getElementById('imagePreviewText').innerText = this.files[0].name">
                                </div>
                            </div>
                        </div>
                        <div>
                            <div class="form-group">
                                <label>Item Type</label>
                                <select id="reportType" class="form-control" style="appearance: none;">
                                    <option value="lost">I lost this item</option>
                                    <option value="found">I found this item</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Title</label>
                                <input type="text" id="reportTitle" class="form-control" placeholder="e.g. Leather Wallet" required>
                            </div>
                            <div class="form-group">
                                <label>Category</label>
                                <select id="reportCategory" class="form-control" style="appearance: none;">
                                    <option value="Electronics">Electronics</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Personal">Personal</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>GPS Location / Last Seen</label>
                                <div style="position: relative;">
                                    <input type="text" id="reportLocation" class="form-control" placeholder="Search map or use current location..." style="padding-left: 2.5rem;" required>
                                    <span class="material-symbols-rounded" style="position: absolute; left: 0.8rem; top: 0.8rem; color: var(--text-secondary);">my_location</span>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Contact Information</label>
                                <input type="text" id="reportContact" class="form-control" placeholder="Phone number or Email" required>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; justify-content: flex-end; margin-top: 2rem;">
                        <button type="submit" class="btn btn-primary">Submit Report</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

window.handleReportSubmit = function(event) {
    event.preventDefault();
    const type = document.getElementById('reportType').value;
    const title = document.getElementById('reportTitle').value;
    const category = document.getElementById('reportCategory').value;
    const location = document.getElementById('reportLocation').value;
    const contact = document.getElementById('reportContact').value;
    const fileInput = document.getElementById('reportImage');
    
    const file = fileInput.files[0];
    if (!file) {
        alert("Please select an image.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const newId = state.items.length ? Math.max(...state.items.map(i => i.id)) + 1 : 1;
        state.items.unshift({
            id: newId,
            type: type,
            title: title,
            category: category,
            location: location,
            time: 'Just now',
            image: e.target.result,
            user: 'Current User',
            karma: 0,
            contact: contact
        });
        navigate('home');
    };
    reader.readAsDataURL(file);
};

window.deleteItem = function(id) {
    if(confirm("Are you sure you want to delete this report?")) {
        state.items = state.items.filter(i => i.id !== id);
        navigate('home');
    }
};

window.sendContactMessage = function(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) return;
    
    // Simulate sending a message to the owner
    state.notifications.unshift({
        id: Date.now(),
        from: 'A User',
        message: `I have an update regarding your ${item.title}. Let's coordinate!`,
        itemId: id,
        read: false
    });
    
    alert(`Message sent to ${item.user}! They will receive a notification.`);
    render();
};

function ItemDetailView() {
    const item = state.items.find(i => i.id === state.currentItemId) || state.items[0];

    return `
        <div class="container animate-fade-in">
            <button class="btn btn-glass" style="margin-bottom: 2rem;" onclick="navigate('home')">
                <span class="material-symbols-rounded">arrow_back</span> Back
            </button>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;">
                <div>
                    <img src="${item.image}" alt="${item.title}" style="width: 100%; border-radius: var(--radius-lg); box-shadow: var(--shadow-soft);">
                </div>
                <div>
                    <span class="item-badge ${item.type === 'lost' ? 'badge-lost' : 'badge-found'}" style="font-size: 0.9rem; padding: 0.4rem 1rem;">${item.type.toUpperCase()} ITEM</span>
                    <h1 style="margin-top: 1rem;">${item.title}</h1>
                    <p style="color: var(--text-secondary); font-size: 1.1rem; margin-bottom: 2rem;">Reported by ${item.user}.</p>
                    
                    <div class="glass-panel" style="padding: 1.5rem; margin-bottom: 2rem;">
                        <h3 style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 1rem;">Metadata</h3>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="item-meta"><span class="material-symbols-rounded">category</span> ${item.category}</div>
                            <div class="item-meta"><span class="material-symbols-rounded">schedule</span> ${item.time}</div>
                            <div class="item-meta" style="grid-column: span 2;"><span class="material-symbols-rounded">location_on</span> ${item.location}</div>
                            ${item.contact ? `<div class="item-meta" style="grid-column: span 2;"><span class="material-symbols-rounded">contact_mail</span> Contact: ${item.contact}</div>` : ''}
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn btn-primary" style="flex: 1;" onclick="window.sendContactMessage(${item.id})">
                            <span class="material-symbols-rounded">chat</span> Contact ${item.type === 'lost' ? 'Owner' : 'Finder'}
                        </button>
                        <button class="btn btn-glass" onclick="window.deleteItem(${item.id})" style="color: #ef4444; border-color: rgba(239, 68, 68, 0.3);" title="Delete Report">
                            <span class="material-symbols-rounded">delete</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 4rem;">
                <h2 style="display: flex; align-items: center; gap: 0.5rem;">
                    <span class="material-symbols-rounded" style="color: var(--accent-blue);">auto_awesome</span>
                    AI-Powered Similarity Matches
                </h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Our system found potential matches based on image and description embeddings.</p>
                
                <div class="masonry-grid" style="column-count: 4;">
                    <div class="masonry-item glass-card" style="padding: 1rem; border-color: rgba(0, 229, 255, 0.3);">
                        <div style="position: absolute; top: 0.5rem; right: 0.5rem; background: var(--accent-blue); color: #000; padding: 0.2rem 0.5rem; border-radius: var(--radius-sm); font-size: 0.75rem; font-weight: bold;">
                            92% Match
                        </div>
                        <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3" style="width: 100%; border-radius: var(--radius-sm); margin-bottom: 0.5rem;">
                        <h4 style="font-size: 0.9rem;">Silver Laptop Found</h4>
                        <div class="item-meta" style="font-size: 0.75rem;"><span class="material-symbols-rounded" style="font-size: 0.9rem;">location_on</span> Library Front Desk</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function MessagesView() {
    // Mark all notifications as read when opening messages view
    state.notifications.forEach(n => n.read = true);

    return `
        <div class="container animate-fade-in" style="height: calc(100vh - 100px); display: flex; flex-direction: column;">
            <h2>Notifications & Messages</h2>
            <div class="glass-panel" style="flex: 1; display: flex; overflow: hidden; margin-top: 1rem;">
                <!-- Sidebar -->
                <div style="width: 300px; border-right: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column;">
                    <div style="padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1);">
                        <input type="text" class="form-control" placeholder="Search messages...">
                    </div>
                    <div style="flex: 1; overflow-y: auto;">
                        ${state.notifications.length === 0 ? `<div style="padding: 1rem; color: var(--text-secondary); text-align: center;">No messages yet.</div>` : ''}
                        ${state.notifications.map(n => `
                            <div style="padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.05); cursor: pointer;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                    <strong>${n.from}</strong>
                                    <span style="font-size: 0.75rem; color: var(--text-secondary);">Just now</span>
                                </div>
                                <div style="font-size: 0.85rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                    ${n.message}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <!-- Chat Area -->
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-secondary);">
                    <span class="material-symbols-rounded" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.5;">forum</span>
                    <p>Select a conversation to start messaging</p>
                </div>
            </div>
        </div>
    `;
}

function LeaderboardView() {
    // Sort items by karma desc
    const users = [...state.items].sort((a, b) => b.karma - a.karma);

    return `
        <div class="container animate-fade-in">
            <div style="text-align: center; margin-bottom: 3rem;">
                <span class="material-symbols-rounded" style="font-size: 4rem; color: #fbbf24; margin-bottom: 1rem; filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.5));">trophy</span>
                <h1>Community Karma</h1>
                <p style="color: var(--text-secondary); max-width: 600px; margin: 0 auto;">Top contributors who have successfully returned items. Earn karma by reporting found items and coordinating successful hand-offs.</p>
            </div>
            
            <div class="glass-panel" style="max-width: 800px; margin: 0 auto; overflow: hidden;">
                ${users.map((u, i) => `
                    <div style="display: flex; align-items: center; padding: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.05); ${i === 0 ? 'background: rgba(251, 191, 36, 0.05);' : ''}">
                        <div style="width: 40px; font-size: 1.2rem; font-weight: bold; color: ${i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#b45309' : 'var(--text-secondary)'};">
                            #${i + 1}
                        </div>
                        <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 1.5rem;">
                            ${u.user.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div style="flex: 1;">
                            <div style="font-size: 1.1rem; font-weight: 600;">${u.user}</div>
                            <div style="font-size: 0.85rem; color: var(--text-secondary);">Last return: ${u.time}</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.5rem; font-weight: bold; color: var(--accent-blue);">${u.karma}</div>
                            <div style="font-size: 0.75rem; color: var(--text-secondary);">Karma Points</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// --- Main Render Logic ---
function render() {
    const app = document.getElementById('app');

    let content = '';
    switch (state.currentView) {
        case 'login': content = LoginView(); break;
        case 'home': content = HomeView(); break;
        case 'report': content = ReportView(); break;
        case 'item': content = ItemDetailView(); break;
        case 'messages': content = MessagesView(); break;
        case 'leaderboard': content = LeaderboardView(); break;
        default: content = LoginView();
    }
    
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const themeToggleBtn = `
        <button class="theme-toggle-btn" onclick="toggleTheme()" title="Toggle Theme">
            <span class="material-symbols-rounded">${isLight ? 'dark_mode' : 'light_mode'}</span>
        </button>
    `;

    app.innerHTML = Navbar() + content + themeToggleBtn;
}

// Initial render
document.addEventListener('DOMContentLoaded', render);
