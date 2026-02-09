// API Configuration
const API_URL = 'http://localhost:5000/api';

// State Management
let isEditMode = false;
let isAdmin = false;
let currentResumeEditId = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    hideWelcomeModal();
});

// Hide welcome modal after 2 seconds
function hideWelcomeModal() {
    setTimeout(() => {
        const modal = document.getElementById('welcomeModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }, 2000);
}

// Initialize Application
async function initializeApp() {
    await loadProfileData();
    await loadResumeItems();
    checkAdminStatus();
}

// Setup Event Listeners
function setupEventListeners() {
    // Tab Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Admin Access
    document.querySelector('.admin-access').addEventListener('click', showLoginModal);

    // Login Form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('closeLogin').addEventListener('click', hideLoginModal);

    // Admin Controls
    document.getElementById('toggleEditMode').addEventListener('click', toggleEditMode);
    document.getElementById('saveChanges').addEventListener('click', saveAllChanges);
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Profile Image Upload
    document.getElementById('imageOverlay').addEventListener('click', () => {
        if (isAdmin && isEditMode) {
            document.getElementById('imageUpload').click();
        }
    });
    document.getElementById('imageUpload').addEventListener('change', handleImageUpload);

    // Contact Form
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);

    // Resume Modal
    document.getElementById('addResumeBtn').addEventListener('click', () => openResumeModal());
    document.getElementById('closeResumeModal').addEventListener('click', closeResumeModal);
    document.getElementById('resumeForm').addEventListener('submit', handleResumeSubmit);
    
    // Resume Image Preview
    document.getElementById('resumeImage').addEventListener('change', previewResumeImage);

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('login-modal')) hideLoginModal();
        if (e.target.classList.contains('resume-modal')) closeResumeModal();
        if (e.target.classList.contains('detail-modal')) closeDetailModal();
    });
}

// Tab Switching
function switchTab(tabName) {
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.nav-btn').classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
}

// Load Profile Data
async function loadProfileData() {
    try {
        const response = await fetch(`${API_URL}/profile`);
        const data = await response.json();

        if (data.success) {
            const profile = data.profile;
            
            // Update profile image
            if (profile.profile_image) {
                document.getElementById('profileImage').src = profile.profile_image;
            } else {
                document.getElementById('profileImage').src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect fill="%238b2fc9" width="200" height="200"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="white" font-size="80" font-family="Roboto">?</text></svg>';
            }

            // Update text fields
            document.getElementById('profileName').textContent = profile.name || 'Your Name';
            document.getElementById('profileBio').textContent = profile.bio || 'Short introduction...';
            document.getElementById('infoEmail').textContent = profile.email || 'email@example.com';
            document.getElementById('infoPhone').textContent = profile.phone || '+84 123 456 789';
            document.getElementById('infoBirthday').textContent = profile.birthday || '01/01/2000';
            document.getElementById('infoAddress').textContent = profile.address || 'Your Address';
            document.getElementById('aboutText').textContent = profile.about || 'Write your detailed introduction...';
            document.getElementById('contactIntro').textContent = profile.contact_intro || 'Feel free to reach out...';

            // Update navigation labels
            document.getElementById('navAbout').textContent = profile.nav_about || 'About';
            document.getElementById('navResume').textContent = profile.nav_resume || 'Resume';
            document.getElementById('navContact').textContent = profile.nav_contact || 'Contact';

            // Update section titles
            document.getElementById('titleAbout').textContent = profile.title_about || 'About Me';
            document.getElementById('titleResume').textContent = profile.title_resume || 'My Resume';
            document.getElementById('titleContact').textContent = profile.title_contact || 'Contact Me';

            // Update button labels
            document.getElementById('labelFullName').textContent = profile.label_fullname || 'Full Name';
            document.getElementById('labelEmail').textContent = profile.label_email || 'Email Address';
            document.getElementById('labelMessage').textContent = profile.label_message || 'Your Message';
            document.getElementById('btnSendMessage').textContent = profile.btn_send || 'Send Message';
            document.getElementById('btnAddResume').textContent = profile.btn_add_resume || 'Add New Item';
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Load Resume Items
async function loadResumeItems() {
    try {
        const response = await fetch(`${API_URL}/resume`);
        const data = await response.json();

        if (data.success) {
            const container = document.getElementById('resumeItems');
            container.innerHTML = '';

            // Sort by date (newest first)
            const sortedItems = data.items.sort((a, b) => {
                return new Date(b.created_at) - new Date(a.created_at);
            });

            sortedItems.forEach(item => {
                const itemEl = createResumeItemElement(item);
                container.appendChild(itemEl);
            });
        }
    } catch (error) {
        console.error('Error loading resume items:', error);
    }
}

// Create Resume Item Element
function createResumeItemElement(item) {
    const div = document.createElement('div');
    div.className = 'resume-item';
    div.dataset.id = item.id;

    let thumbnailHtml = '';
    if (item.image) {
        thumbnailHtml = `<img src="${item.image}" class="resume-thumbnail" alt="Thumbnail">`;
    }

    div.innerHTML = `
        <div class="resume-header">
            <h3 class="resume-title">${item.title}</h3>
            <span class="resume-date">${item.date}</span>
        </div>
        <p class="resume-description">${item.description}</p>
        ${thumbnailHtml}
        <div class="resume-actions">
            <button class="action-btn view-btn" onclick="viewResumeDetail(${item.id})">
                <i class="fas fa-eye"></i> View Detail
            </button>
            ${isAdmin ? `
                <button class="action-btn edit-btn" onclick="editResumeItem(${item.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="deleteResumeItem(${item.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            ` : ''}
        </div>
    `;

    return div;
}

// View Resume Detail
async function viewResumeDetail(id) {
    try {
        const response = await fetch(`${API_URL}/resume/${id}`);
        const data = await response.json();

        if (data.success) {
            const item = data.item;
            const modal = document.getElementById('detailModal');
            const content = document.getElementById('detailContent');

            let imageHtml = '';
            if (item.image) {
                imageHtml = `<img src="${item.image}" alt="${item.title}">`;
            }

            content.innerHTML = `
                <h3>${item.title}</h3>
                <p class="detail-date">${item.date}</p>
                ${imageHtml}
                <p>${item.description}</p>
            `;

            modal.style.display = 'flex';

            // Setup close button
            document.querySelector('.close-detail').onclick = closeDetailModal;
        }
    } catch (error) {
        console.error('Error loading detail:', error);
    }
}

// Close Detail Modal
function closeDetailModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// Handle Image Upload
async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async function(event) {
        const base64Image = event.target.result;
        document.getElementById('profileImage').src = base64Image;

        // Auto-save if in edit mode
        if (isAdmin && isEditMode) {
            await saveProfileImage(base64Image);
        }
    };
    reader.readAsDataURL(file);
}

// Save Profile Image
async function saveProfileImage(base64Image) {
    try {
        const response = await fetch(`${API_URL}/profile/image`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ image: base64Image })
        });

        const data = await response.json();
        if (data.success) {
            showNotification('Profile image updated!', 'success');
        }
    } catch (error) {
        console.error('Error saving image:', error);
        showNotification('Failed to save image', 'error');
    }
}

// Admin Login
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

function hideLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('adminPassword').value = '';
}

async function handleLogin(e) {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ password })
        });

        const data = await response.json();

        if (data.success) {
            isAdmin = true;
            localStorage.setItem('isAdmin', 'true');
            hideLoginModal();
            showAdminControls();
            showNotification('Login successful!', 'success');
            await loadResumeItems(); // Reload to show edit buttons
        } else {
            showNotification('Invalid password', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed', 'error');
    }
}

// Check Admin Status
function checkAdminStatus() {
    const adminStatus = localStorage.getItem('isAdmin');
    if (adminStatus === 'true') {
        isAdmin = true;
        showAdminControls();
    }
}

// Show Admin Controls
function showAdminControls() {
    document.getElementById('adminControls').style.display = 'flex';
    document.getElementById('addResumeBtn').style.display = 'flex';
}

// Toggle Edit Mode
function toggleEditMode() {
    isEditMode = !isEditMode;
    const btn = document.getElementById('toggleEditMode');
    const saveBtn = document.getElementById('saveChanges');

    if (isEditMode) {
        // Enable editing
        document.querySelectorAll('.editable-text').forEach(el => {
            el.setAttribute('contenteditable', 'true');
        });
        btn.querySelector('span').textContent = 'Edit Mode: ON';
        saveBtn.style.display = 'flex';
        showNotification('Edit mode enabled', 'info');
    } else {
        // Disable editing
        document.querySelectorAll('.editable-text').forEach(el => {
            el.setAttribute('contenteditable', 'false');
        });
        btn.querySelector('span').textContent = 'Edit Mode: OFF';
        saveBtn.style.display = 'none';
    }
}

// Save All Changes
async function saveAllChanges() {
    const profileData = {
        name: document.getElementById('profileName').textContent,
        bio: document.getElementById('profileBio').textContent,
        email: document.getElementById('infoEmail').textContent,
        phone: document.getElementById('infoPhone').textContent,
        birthday: document.getElementById('infoBirthday').textContent,
        address: document.getElementById('infoAddress').textContent,
        about: document.getElementById('aboutText').textContent,
        contact_intro: document.getElementById('contactIntro').textContent,
        nav_about: document.getElementById('navAbout').textContent,
        nav_resume: document.getElementById('navResume').textContent,
        nav_contact: document.getElementById('navContact').textContent,
        title_about: document.getElementById('titleAbout').textContent,
        title_resume: document.getElementById('titleResume').textContent,
        title_contact: document.getElementById('titleContact').textContent,
        label_fullname: document.getElementById('labelFullName').textContent,
        label_email: document.getElementById('labelEmail').textContent,
        label_message: document.getElementById('labelMessage').textContent,
        btn_send: document.getElementById('btnSendMessage').textContent,
        btn_add_resume: document.getElementById('btnAddResume').textContent
    };

    try {
        const response = await fetch(`${API_URL}/profile`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(profileData)
        });

        const data = await response.json();

        if (data.success) {
            showNotification('Changes saved successfully!', 'success');
        } else {
            showNotification('Failed to save changes', 'error');
        }
    } catch (error) {
        console.error('Error saving changes:', error);
        showNotification('Failed to save changes', 'error');
    }
}

// Logout
function logout() {
    isAdmin = false;
    isEditMode = false;
    localStorage.removeItem('isAdmin');
    document.getElementById('adminControls').style.display = 'none';
    document.getElementById('addResumeBtn').style.display = 'none';
    
    document.querySelectorAll('.editable-text').forEach(el => {
        el.setAttribute('contenteditable', 'false');
    });

    loadResumeItems(); // Reload to hide edit buttons
    showNotification('Logged out successfully', 'info');
}

// Resume Modal Functions
function openResumeModal(item = null) {
    const modal = document.getElementById('resumeModal');
    const form = document.getElementById('resumeForm');
    const title = document.getElementById('resumeModalTitle');

    if (item) {
        // Edit mode
        title.textContent = 'Edit Resume Item';
        document.getElementById('resumeTitle').value = item.title;
        document.getElementById('resumeDate').value = item.date;
        document.getElementById('resumeDescription').value = item.description;
        if (item.image) {
            document.getElementById('resumeImagePreview').src = item.image;
            document.getElementById('resumeImagePreview').style.display = 'block';
        }
        currentResumeEditId = item.id;
    } else {
        // Add mode
        title.textContent = 'Add Resume Item';
        form.reset();
        document.getElementById('resumeImagePreview').style.display = 'none';
        currentResumeEditId = null;
    }

    modal.style.display = 'flex';
}

function closeResumeModal() {
    document.getElementById('resumeModal').style.display = 'none';
    document.getElementById('resumeForm').reset();
    document.getElementById('resumeImagePreview').style.display = 'none';
    currentResumeEditId = null;
}

function previewResumeImage(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const preview = document.getElementById('resumeImagePreview');
            preview.src = event.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

async function handleResumeSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('resumeTitle').value;
    const date = document.getElementById('resumeDate').value;
    const description = document.getElementById('resumeDescription').value;
    const imageFile = document.getElementById('resumeImage').files[0];

    let imageBase64 = null;
    if (imageFile) {
        imageBase64 = await fileToBase64(imageFile);
    }

    const resumeData = {
        title,
        date,
        description,
        image: imageBase64
    };

    try {
        let response;
        if (currentResumeEditId) {
            // Update existing item
            response = await fetch(`${API_URL}/resume/${currentResumeEditId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(resumeData)
            });
        } else {
            // Create new item
            response = await fetch(`${API_URL}/resume`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(resumeData)
            });
        }

        const data = await response.json();

        if (data.success) {
            closeResumeModal();
            await loadResumeItems();
            showNotification('Resume item saved!', 'success');
        } else {
            showNotification('Failed to save item', 'error');
        }
    } catch (error) {
        console.error('Error saving resume item:', error);
        showNotification('Failed to save item', 'error');
    }
}

async function editResumeItem(id) {
    try {
        const response = await fetch(`${API_URL}/resume/${id}`);
        const data = await response.json();

        if (data.success) {
            openResumeModal(data.item);
        }
    } catch (error) {
        console.error('Error loading item:', error);
    }
}

async function deleteResumeItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        const response = await fetch(`${API_URL}/resume/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            await loadResumeItems();
            showNotification('Item deleted', 'success');
        } else {
            showNotification('Failed to delete item', 'error');
        }
    } catch (error) {
        console.error('Error deleting item:', error);
        showNotification('Failed to delete item', 'error');
    }
}

// Contact Form
async function handleContactSubmit(e) {
    e.preventDefault();

    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('emailAddress').value,
        message: document.getElementById('message').value
    };

    try {
        const response = await fetch(`${API_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            showNotification('Message sent successfully!', 'success');
            document.getElementById('contactForm').reset();
        } else {
            showNotification('Failed to send message', 'error');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        showNotification('Failed to send message', 'error');
    }
}

// Utility Functions
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 20px 30px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10001;
        animation: slideIn 0.3s ease;
        font-family: 'Roboto', sans-serif;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
