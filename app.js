
// Storage Keys
const ADMINS_KEY = 'quickcare_admins';
const HOSPITALS_KEY = 'quickcare_hospitals';
const CURRENT_USER_KEY = 'quickcare_current_user';

// Sample hospitals data - Dehradun
const defaultHospitals = [
    { name: 'Max Hospital', location: 'Dehradun', specialization: 'Multi-Specialty', beds: 250, rating: 4.8, cost: 6000 },
    { name: 'Himalayan Institute Hospital Trust (HIHT)', location: 'Dehradun', specialization: 'General & Cardiology', beds: 200, rating: 4.9, cost: 5500 },
    { name: 'Apollo Hospitals Dehradun', location: 'Dehradun', specialization: 'Multi-Specialty', beds: 180, rating: 4.7, cost: 7000 },
    { name: 'Columbia Asia Hospital', location: 'Dehradun', specialization: 'Orthopedics & Surgery', beds: 120, rating: 4.6, cost: 6500 },
    { name: 'Rajendra Hospital', location: 'Dehradun', specialization: 'General Medicine', beds: 100, rating: 4.5, cost: 4500 },
    { name: 'Shona Hospital', location: 'Dehradun', specialization: 'Pediatrics & Gynecology', beds: 90, rating: 4.8, cost: 5000 },
    { name: 'Batra Hospital Dehradun', location: 'Dehradun', specialization: 'Neurology & Cardiology', beds: 110, rating: 4.7, cost: 6800 },
    { name: 'Saptapadi Hospital', location: 'Dehradun', specialization: 'General & Emergency', beds: 150, rating: 4.6, cost: 5200 }
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    checkUserStatus();
});

function initializeApp() {
    // Always load fresh Dehradun hospitals data
    localStorage.setItem(HOSPITALS_KEY, JSON.stringify(defaultHospitals));
    
    // Initialize admin accounts
    if (!localStorage.getItem(ADMINS_KEY)) {
        const admins = [{ username: 'admin', password: 'admin', email: 'admin@quickcare.com' }];
        localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
    }
}

function checkUserStatus() {
    const currentUser = localStorage.getItem(CURRENT_USER_KEY);
    if (currentUser) {
        showApp();
        updateUserDisplay(currentUser);
    } else {
        showAuth();
    }
}

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

function toggleForms(e) {
    e.preventDefault();
    document.getElementById('loginForm').classList.toggle('active');
    document.getElementById('registerForm').classList.toggle('active');
    clearAuthError();
}

function clearAuthError() {
    const errorDiv = document.getElementById('authError');
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
}

function showAuthError(message) {
    const errorDiv = document.getElementById('authError');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    // Validation
    if (!username || !password) {
        showAuthError('⚠️ Please enter both username and password.');
        return;
    }

    // Check credentials
    const admins = JSON.parse(localStorage.getItem(ADMINS_KEY)) || [];
    const admin = admins.find(a => a.username === username && a.password === password);

    if (admin) {
        localStorage.setItem(CURRENT_USER_KEY, username);
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        clearAuthError();
        showApp();
        updateUserDisplay(username);
    } else {
        showAuthError('❌ Invalid username or password. Please try again.');
    }
}

function register() {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirmPassword = document.getElementById('regConfirmPassword').value.trim();
    const email = document.getElementById('regEmail').value.trim();

    // Validation
    if (!username || !password || !confirmPassword || !email) {
        showAuthError('⚠️ Please fill in all fields.');
        return;
    }

    if (username.length < 3) {
        showAuthError('❌ Username must be at least 3 characters long.');
        return;
    }

    if (password.length < 4) {
        showAuthError('❌ Password must be at least 4 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        showAuthError('❌ Passwords do not match.');
        return;
    }

    if (!validateEmail(email)) {
        showAuthError('❌ Please enter a valid email address.');
        return;
    }

    const admins = JSON.parse(localStorage.getItem(ADMINS_KEY)) || [];
    
    if (admins.some(a => a.username === username)) {
        showAuthError('❌ Username already exists. Please choose another.');
        return;
    }

    // Register new admin
    admins.push({ username, password, email });
    localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));

    // Auto-login after registration
    localStorage.setItem(CURRENT_USER_KEY, username);
    clearFormInputs();
    clearAuthError();

    // Switch to app
    showApp();
    updateUserDisplay(username);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem(CURRENT_USER_KEY);
        showAuth();
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('registerForm').classList.remove('active');
    }
}

// ============================================
// UI STATE FUNCTIONS
// ============================================

function showAuth() {
    document.getElementById('authSection').style.display = 'flex';
    document.getElementById('appSection').classList.add('hidden');
}

function showApp() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('appSection').classList.remove('hidden');
    loadAllHospitals();
}

function updateUserDisplay(username) {
    document.getElementById('sidebarUser').textContent = username;
    document.getElementById('headerWelcome').textContent = `Welcome, ${username}!`;
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const sectionMap = {
        'search': 'searchSection',
        'add': 'addSection',
        'results': 'resultsSection',
        'all': 'allSection'
    };

    if (sectionMap[sectionId]) {
        document.getElementById(sectionMap[sectionId]).classList.add('active');
    }

    // Add active class to clicked nav item
    event.target.classList.add('active');
}

// ============================================
// HOSPITAL SEARCH & DISPLAY
// ============================================

function searchHospitals() {
    const location = document.getElementById('searchLocation').value.trim().toLowerCase();
    const specialization = document.getElementById('searchSpecialization').value.trim().toLowerCase();

    if (!location && !specialization) {
        showMessage('resultArea', '⚠️ Please enter at least one search criteria.', 'error');
        return;
    }

    const hospitals = JSON.parse(localStorage.getItem(HOSPITALS_KEY)) || [];
    
    let results = hospitals.filter(h => {
        const locMatch = !location || h.location.toLowerCase().includes(location);
        const specMatch = !specialization || h.specialization.toLowerCase().includes(specialization);
        return locMatch && specMatch;
    });

    // Sort by rating (highest first)
    results.sort((a, b) => b.rating - a.rating);

    displaySearchResults(results);
    showSection('results');
}

function displaySearchResults(hospitals) {
    const resultArea = document.getElementById('resultArea');
    
    if (hospitals.length === 0) {
        resultArea.innerHTML = '<div class="placeholder">👀 No hospitals found. Try different search criteria.</div>';
        return;
    }

    let html = '';
    hospitals.forEach(h => {
        html += `
            <div class="result-card">
                <h3>🏥 ${h.name}</h3>
                <div class="result-details">
                    <div class="detail-item">
                        <span class="detail-label">📍 Location:</span>
                        <span class="detail-value">${h.location}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">🔬 Specialization:</span>
                        <span class="detail-value">${h.specialization}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">🛏️ Beds:</span>
                        <span class="detail-value hospital-beds">${h.beds}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">⭐ Rating:</span>
                        <span class="detail-value hospital-rating">${h.rating.toFixed(1)}/5</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">💰 Cost:</span>
                        <span class="detail-value hospital-cost">$${h.cost.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
    });

    resultArea.innerHTML = html;
}

function loadAllHospitals() {
    const hospitals = JSON.parse(localStorage.getItem(HOSPITALS_KEY)) || [];
    const grid = document.getElementById('hospitalsList');
    
    // Update stats
    document.getElementById('totalHospitals').textContent = hospitals.length;
    
    if (hospitals.length === 0) {
        grid.innerHTML = '<div class="placeholder" style="grid-column: 1/-1;">📭 No hospitals added yet.</div>';
        return;
    }

    grid.innerHTML = '';
    hospitals.forEach((h, index) => {
        const card = document.createElement('div');
        card.className = 'hospital-card';
        card.innerHTML = `
            <div class="hospital-card-header">
                <h3>${h.name}</h3>
                <div class="hospital-location">📍 ${h.location}</div>
            </div>
            <div class="hospital-card-body">
                <div class="hospital-info-row">
                    <span class="hospital-info-label">Specialization:</span>
                    <span class="hospital-info-value">${h.specialization}</span>
                </div>
                <div class="hospital-info-row">
                    <span class="hospital-info-label">Available Beds:</span>
                    <span class="hospital-info-value hospital-beds">${h.beds}</span>
                </div>
                <div class="hospital-info-row">
                    <span class="hospital-info-label">Rating:</span>
                    <span class="hospital-info-value hospital-rating">★ ${h.rating.toFixed(1)}/5</span>
                </div>
                <div class="hospital-info-row">
                    <span class="hospital-info-label">Treatment Cost:</span>
                    <span class="hospital-info-value hospital-cost">$${h.cost.toLocaleString()}</span>
                </div>
            </div>
            <div class="hospital-card-footer">
                <button onclick="deleteHospital(${index})" class="btn btn-secondary">🗑️ Delete</button>
            </div>
        `;
        grid.appendChild(card);
    });
}


function addHospital() {
    const name = document.getElementById('hospitalName').value.trim();
    const location = document.getElementById('hospitalLocation').value.trim();
    const spec = document.getElementById('hospitalSpec').value.trim();
    const beds = parseInt(document.getElementById('hospitalBeds').value);
    const rating = parseFloat(document.getElementById('hospitalRating').value);
    const cost = parseFloat(document.getElementById('hospitalCost').value);

    const errorDiv = document.getElementById('addError');
    errorDiv.classList.remove('show');

    // Validation
    if (!name || !location || !spec || !beds || !rating || !cost) {
        showMessage('addError', '⚠️ Please fill in all fields.', 'error');
        return;
    }

    if (isNaN(beds) || beds <= 0) {
        showMessage('addError', '❌ Beds must be a positive number.', 'error');
        return;
    }

    if (isNaN(rating) || rating < 0 || rating > 5) {
        showMessage('addError', '❌ Rating must be between 0 and 5.', 'error');
        return;
    }

    if (isNaN(cost) || cost <= 0) {
        showMessage('addError', '❌ Cost must be a positive number.', 'error');
        return;
    }

    // Add hospital
    const hospitals = JSON.parse(localStorage.getItem(HOSPITALS_KEY)) || [];
    hospitals.push({ name, location, specialization: spec, beds, rating, cost });
    localStorage.setItem(HOSPITALS_KEY, JSON.stringify(hospitals));

    // Clear form
    clearFormInputs();

    // Show success message
    showMessage('addError', `✅ Hospital "${name}" added successfully!`, 'success');

    // Reload all hospitals
    loadAllHospitals();
    
    // Auto-switch to all hospitals view
    setTimeout(() => {
        showSection('all');
    }, 1500);
}

function deleteHospital(index) {
    if (confirm('Are you sure you want to delete this hospital? This action cannot be undone.')) {
        const hospitals = JSON.parse(localStorage.getItem(HOSPITALS_KEY)) || [];
        const deletedName = hospitals[index].name;
        hospitals.splice(index, 1);
        localStorage.setItem(HOSPITALS_KEY, JSON.stringify(hospitals));
        
        // Show success feedback
        loadAllHospitals();
        showMessage('hospitalsList', `✅ "${deletedName}" has been deleted.`, 'success');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function clearFormInputs() {
    // Clear auth forms
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('regUsername').value = '';
    document.getElementById('regPassword').value = '';
    document.getElementById('regConfirmPassword').value = '';
    document.getElementById('regEmail').value = '';
    
    // Clear hospital form
    document.getElementById('hospitalName').value = '';
    document.getElementById('hospitalLocation').value = '';
    document.getElementById('hospitalSpec').value = '';
    document.getElementById('hospitalBeds').value = '';
    document.getElementById('hospitalRating').value = '';
    document.getElementById('hospitalCost').value = '';
    
    // Clear search
    document.getElementById('searchLocation').value = '';
    document.getElementById('searchSpecialization').value = '';
}

function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    if (type === 'error' || type === 'success') {
        element.textContent = message;
        element.classList.add('show');
        element.classList.add(`message-${type}`);
        element.classList.remove(`message-${type === 'error' ? 'success' : 'error'}`);
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            element.classList.remove('show');
        }, 5000);
    }
}
