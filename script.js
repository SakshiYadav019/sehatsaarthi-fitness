// SehatSathi - Health & Fitness Website JavaScript

// Global Variables
let currentSection = 'landing';
let currentLanguage = 'en';
let timer = null;
let timerSeconds = 0;
let isTimerRunning = false;
let isAppStarted = false;

// Data Storage Keys
const STORAGE_KEYS = {
    workouts: 'sehatsathi_workouts',
    progress: 'sehatsathi_progress',
    goals: 'sehatsathi_goals',
    user: 'sehatsathi_user',
    activities: 'sehatsathi_activities',
    language: 'sehatsathi_language'
};

// Multilingual Translations
const translations = {
    en: {
        'welcome-title': 'Welcome to <span class="brand-highlight">SehatSathi</span>',
        'hero-subtitle': 'Your Health Companion',
        'motivation-quote': '"The groundwork for all happiness is good health. Your body can stand almost anything. It\'s your mind you have to convince."',
        'quote-author': '- Health & Wellness',
        'explore-button': 'Start Your Health Journey',
        'users': 'Users',
        'workouts': 'Workouts',
        'goals-achieved': 'Goals Achieved',
        'track-progress': 'Track Progress',
        'custom-workouts': 'Custom Workouts',
        'health-tools': 'Health Tools',
        'achievements': 'Achievements',
        'day-streak': 'Day Streak',
        'nav-dashboard': 'Dashboard',
        'nav-workouts': 'Workouts',
        'nav-exercises': 'Exercises',
        'nav-progress': 'Progress',
        'nav-tools': 'Tools',
        'dashboard-welcome': 'Welcome Back!',
        'dashboard-subtitle': 'Your fitness journey continues here'
    },
    hi: {
        'welcome-title': '<span class="brand-highlight">सेहतसाथी</span> में आपका स्वागत है',
        'hero-subtitle': 'आपका स्वास्थ्य साथी',
        'motivation-quote': '"सभी खुशियों की नींव अच्छी सेहत है। आपका शरीर लगभग कुछ भी सह सकता है। आपको अपने मन को मनाना होगा।"',
        'quote-author': '- स्वास्थ्य एवं कल्याण',
        'explore-button': 'अपनी स्वास्थ्य यात्रा शुरू करें',
        'users': 'उपयोगकर्ता',
        'workouts': 'व्यायाम',
        'goals-achieved': 'लक्ष्य पूर्ण',
        'track-progress': 'प्रगति ट्रैक करें',
        'custom-workouts': 'कस्टम व्यायाम',
        'health-tools': 'स्वास्थ्य उपकरण',
        'achievements': 'उपलब्धियां',
        'day-streak': 'दिन की लकीर',
        'nav-dashboard': 'डैशबोर्ड',
        'nav-workouts': 'व्यायाम',
        'nav-exercises': 'अभ्यास',
        'nav-progress': 'प्रगति',
        'nav-tools': 'उपकरण',
        'dashboard-welcome': 'वापसी पर स्वागत है!',
        'dashboard-subtitle': 'आपकी फिटनेस यात्रा यहाँ जारी रहती है'
    }
};

// Exercise Database
const exerciseDatabase = [
    {
        id: 1,
        name: 'Push-ups',
        category: 'strength',
        muscleGroup: 'chest',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Classic upper body exercise targeting chest, shoulders, and triceps.',
        instructions: ['Start in plank position', 'Lower body to ground', 'Push back up', 'Repeat'],
        icon: 'fas fa-hand-rock'
    },
    {
        id: 2,
        name: 'Squats',
        category: 'strength',
        muscleGroup: 'legs',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Fundamental lower body exercise for legs and glutes.',
        instructions: ['Stand with feet shoulder-width apart', 'Lower into sitting position', 'Return to standing', 'Repeat'],
        icon: 'fas fa-angle-down'
    },
    {
        id: 3,
        name: 'Plank',
        category: 'strength',
        muscleGroup: 'core',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Core strengthening exercise that targets abs and stability.',
        instructions: ['Start in push-up position', 'Hold body straight', 'Keep core engaged', 'Breathe normally'],
        icon: 'fas fa-minus'
    },
    {
        id: 4,
        name: 'Jumping Jacks',
        category: 'cardio',
        muscleGroup: 'cardio',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Full-body cardio exercise to increase heart rate.',
        instructions: ['Stand with feet together', 'Jump while spreading legs and arms', 'Return to starting position', 'Repeat quickly'],
        icon: 'fas fa-running'
    },
    {
        id: 5,
        name: 'Burpees',
        category: 'hiit',
        muscleGroup: 'cardio',
        equipment: 'bodyweight',
        difficulty: 'advanced',
        description: 'High-intensity full-body exercise combining strength and cardio.',
        instructions: ['Start standing', 'Drop to squat and place hands down', 'Jump back to plank', 'Do push-up', 'Jump feet back to squat', 'Jump up with arms overhead'],
        icon: 'fas fa-fire'
    },
    {
        id: 6,
        name: 'Dumbbell Bench Press',
        category: 'strength',
        muscleGroup: 'chest',
        equipment: 'dumbbells',
        difficulty: 'intermediate',
        description: 'Classic chest exercise using dumbbells for upper body strength.',
        instructions: ['Lie on bench with dumbbells', 'Press weights up from chest', 'Lower with control', 'Repeat'],
        icon: 'fas fa-dumbbell'
    },
    {
        id: 7,
        name: 'Deadlift',
        category: 'strength',
        muscleGroup: 'back',
        equipment: 'barbell',
        difficulty: 'intermediate',
        description: 'Compound exercise targeting posterior chain muscles.',
        instructions: ['Stand with feet hip-width apart', 'Grip barbell with both hands', 'Lift by extending hips and knees', 'Lower with control'],
        icon: 'fas fa-weight-hanging'
    },
    {
        id: 8,
        name: 'Mountain Climbers',
        category: 'hiit',
        muscleGroup: 'core',
        equipment: 'bodyweight',
        difficulty: 'intermediate',
        description: 'Dynamic core and cardio exercise.',
        instructions: ['Start in plank position', 'Alternate bringing knees to chest', 'Keep core engaged', 'Move quickly'],
        icon: 'fas fa-mountain'
    },
    {
        id: 9,
        name: 'Yoga Flow',
        category: 'flexibility',
        muscleGroup: 'core',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Gentle stretching and flexibility routine.',
        instructions: ['Begin in mountain pose', 'Flow through various poses', 'Focus on breathing', 'Hold each pose 30 seconds'],
        icon: 'fas fa-leaf'
    },
    {
        id: 10,
        name: 'Running',
        category: 'cardio',
        muscleGroup: 'cardio',
        equipment: 'bodyweight',
        difficulty: 'beginner',
        description: 'Classic cardiovascular exercise for endurance.',
        instructions: ['Start with warm-up walk', 'Maintain steady pace', 'Land on midfoot', 'Cool down with walking'],
        icon: 'fas fa-running'
    }
];

// Workout Programs
const workoutPrograms = [
    {
        id: 1,
        name: 'Beginner Full Body',
        category: 'strength',
        duration: 30,
        difficulty: 'beginner',
        description: 'Perfect starting workout for fitness beginners',
        exercises: [
            { exerciseId: 1, sets: 3, reps: 10, rest: 60 },
            { exerciseId: 2, sets: 3, reps: 15, rest: 60 },
            { exerciseId: 3, sets: 3, duration: 30, rest: 30 },
            { exerciseId: 4, sets: 3, duration: 60, rest: 30 }
        ]
    },
    {
        id: 2,
        name: 'HIIT Fat Burner',
        category: 'hiit',
        duration: 20,
        difficulty: 'intermediate',
        description: 'High-intensity interval training for fat loss',
        exercises: [
            { exerciseId: 5, sets: 4, reps: 10, rest: 30 },
            { exerciseId: 8, sets: 4, duration: 30, rest: 30 },
            { exerciseId: 4, sets: 4, duration: 45, rest: 30 },
            { exerciseId: 1, sets: 4, reps: 15, rest: 30 }
        ]
    },
    {
        id: 3,
        name: 'Strength Builder',
        category: 'strength',
        duration: 45,
        difficulty: 'intermediate',
        description: 'Build muscle and strength with this routine',
        exercises: [
            { exerciseId: 6, sets: 4, reps: 8, rest: 90 },
            { exerciseId: 7, sets: 4, reps: 6, rest: 120 },
            { exerciseId: 2, sets: 3, reps: 12, rest: 60 },
            { exerciseId: 1, sets: 3, reps: 12, rest: 60 }
        ]
    },
    {
        id: 4,
        name: 'Cardio Blast',
        category: 'cardio',
        duration: 25,
        difficulty: 'beginner',
        description: 'Cardiovascular workout to improve endurance',
        exercises: [
            { exerciseId: 10, sets: 1, duration: 300, rest: 120 },
            { exerciseId: 4, sets: 3, duration: 60, rest: 30 },
            { exerciseId: 8, sets: 3, duration: 30, rest: 30 },
            { exerciseId: 10, sets: 1, duration: 180, rest: 0 }
        ]
    },
    {
        id: 5,
        name: 'Flexibility & Recovery',
        category: 'flexibility',
        duration: 20,
        difficulty: 'beginner',
        description: 'Gentle stretching and recovery session',
        exercises: [
            { exerciseId: 9, sets: 1, duration: 600, rest: 60 },
            { exerciseId: 3, sets: 2, duration: 60, rest: 30 }
        ]
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadLanguage();
    setupLanguageButtons();
    setupNavigation();
    updateHeaderStreak();
    loadUserData();
    updateDashboard();
    loadWorkouts();
    loadExercises();
    loadProgress();
    loadTools();
    setupEventListeners();
}

// Language Functions
function loadLanguage() {
    const savedLanguage = localStorage.getItem(STORAGE_KEYS.language);
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    }
    updateLanguage();
}

function setupLanguageButtons() {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            switchLanguage(lang);
        });
        
        // Set active button
        if (btn.getAttribute('data-lang') === currentLanguage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem(STORAGE_KEYS.language, lang);
    
    // Update button states
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    updateLanguage();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.innerHTML = translations[currentLanguage][key];
        }
    });
}

// Landing Page Functions
function startJourney() {
    isAppStarted = true;
    
    // Hide landing page
    const landingSection = document.getElementById('landing');
    landingSection.style.display = 'none';
    
    // Show navbar and main content
    const navbar = document.querySelector('.navbar');
    const mainContent = document.querySelector('.main-content');
    
    navbar.style.display = 'block';
    mainContent.style.display = 'block';
    
    // Show dashboard by default
    showSection('dashboard');
    
    // Add welcome activity
    addActivity('Journey Started', 'Welcome to SehatSathi! Your health journey begins now.', 'fas fa-star');
    
    // Update dashboard with fresh data
    updateDashboard();
}

// Profile Functions
function toggleProfile() {
    // Simple profile menu for now
    const options = [
        'View Profile',
        'Settings', 
        'Reset Data',
        'About SehatSathi'
    ];
    
    const choice = prompt('Profile Menu:\n1. View Profile\n2. Settings\n3. Reset Data\n4. About SehatSathi\n\nEnter your choice (1-4):');
    
    switch(choice) {
        case '1':
            showProfile();
            break;
        case '2':
            showSettings();
            break;
        case '3':
            resetData();
            break;
        case '4':
            showAbout();
            break;
        default:
            break;
    }
}

function showProfile() {
    const userData = JSON.parse(localStorage.getItem(STORAGE_KEYS.user) || '{}');
    const workouts = getStoredData(STORAGE_KEYS.workouts);
    const activities = getStoredData(STORAGE_KEYS.activities);
    
    const profileInfo = `
Profile Information:
Name: ${userData.name || 'Not set'}
Age: ${userData.age || 'Not set'}
Total Workouts: ${workouts.length}
Current Streak: ${calculateStreak(activities)} days
Member Since: ${userData.joinDate || 'Today'}
    `;
    
    alert(profileInfo);
}

function showSettings() {
    showNotification('Settings panel coming soon!', 'info');
}

function resetData() {
    if (confirm('Are you sure you want to reset all your data? This action cannot be undone.')) {
        // Clear all stored data
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        
        // Reset global variables
        currentLanguage = 'en';
        isAppStarted = false;
        
        // Reload page
        location.reload();
    }
}

function showAbout() {
    const aboutText = `
SehatSathi - Your Health Companion

Version: 1.0.0
Developed with ❤️ for your health and wellness

Features:
• Workout tracking and planning
• Progress monitoring
• Health tools and calculators
• Goal setting and achievements
• Multilingual support (English/Hindi)

Stay healthy, stay happy! 💪
    `;
    
    alert(aboutText);
}

function updateHeaderStreak() {
    const activities = getStoredData(STORAGE_KEYS.activities);
    const streak = calculateStreak(activities);
    const headerStreak = document.getElementById('header-streak');
    if (headerStreak) {
        headerStreak.textContent = streak;
    }
}

// Navigation Functions
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
    }
}

// Data Management Functions
function loadUserData() {
    const userData = localStorage.getItem(STORAGE_KEYS.user);
    if (userData) {
        const user = JSON.parse(userData);
        updateUserDisplay(user);
    }
}

function saveUserData(userData) {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(userData));
}

function getStoredData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Dashboard Functions
function updateDashboard() {
    const workouts = getStoredData(STORAGE_KEYS.workouts);
    const activities = getStoredData(STORAGE_KEYS.activities);
    const progress = getStoredData(STORAGE_KEYS.progress);

    // Update stats
    document.getElementById('total-workouts').textContent = workouts.length;
    
    const totalTime = workouts.reduce((sum, workout) => sum + (workout.duration || 0), 0);
    document.getElementById('total-time').textContent = totalTime;
    
    // Calculate streak
    const streak = calculateStreak(activities);
    document.getElementById('streak').textContent = streak;
    
    // Current weight
    const weightEntries = progress.filter(p => p.type === 'weight');
    const currentWeight = weightEntries.length > 0 ? 
        weightEntries[weightEntries.length - 1].value + ' kg' : '--';
    document.getElementById('current-weight').textContent = currentWeight;
    
    // Update recent activities
    updateRecentActivities(activities);
}

function calculateStreak(activities) {
    if (activities.length === 0) return 0;
    
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);
    
    while (true) {
        const dateStr = currentDate.toDateString();
        const hasActivity = activities.some(activity => 
            new Date(activity.date).toDateString() === dateStr
        );
        
        if (hasActivity) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }
    
    return streak;
}

function updateRecentActivities(activities) {
    const container = document.getElementById('recent-activities');
    
    if (activities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-dumbbell"></i>
                <p>No recent activity. Start your first workout!</p>
            </div>
        `;
        return;
    }
    
    const recent = activities.slice(-5).reverse();
    container.innerHTML = recent.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="${activity.icon || 'fas fa-dumbbell'}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
                <small>${formatDate(activity.date)}</small>
            </div>
        </div>
    `).join('');
}

// Quick Action Functions
function startQuickWorkout() {
    showSection('workouts');
    // Highlight first workout
    const firstWorkout = document.querySelector('.workout-card');
    if (firstWorkout) {
        firstWorkout.scrollIntoView({ behavior: 'smooth' });
        firstWorkout.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
        setTimeout(() => {
            firstWorkout.style.boxShadow = '';
        }, 2000);
    }
}

function logWeight() {
    const weight = prompt('Enter your current weight (kg):');
    if (weight && !isNaN(weight)) {
        const progress = getStoredData(STORAGE_KEYS.progress);
        progress.push({
            type: 'weight',
            value: parseFloat(weight),
            date: new Date().toISOString(),
            id: Date.now()
        });
        saveData(STORAGE_KEYS.progress, progress);
        
        // Add activity
        addActivity('Weight Logged', `Recorded weight: ${weight} kg`, 'fas fa-weight');
        
        updateDashboard();
        showNotification('Weight logged successfully!', 'success');
    }
}

function viewProgress() {
    showSection('progress');
}

function calculateBMI() {
    showSection('tools');
    setTimeout(() => {
        document.getElementById('height').focus();
    }, 300);
}

// Workout Functions
function loadWorkouts() {
    const workoutGrid = document.getElementById('workout-grid');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    // Category filter functionality
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            filterWorkouts(category);
        });
    });
    
    // Initial load
    renderWorkouts(workoutPrograms);
}

function filterWorkouts(category) {
    const filtered = category === 'all' 
        ? workoutPrograms 
        : workoutPrograms.filter(workout => workout.category === category);
    
    renderWorkouts(filtered);
}

function renderWorkouts(workouts) {
    const workoutGrid = document.getElementById('workout-grid');
    
    workoutGrid.innerHTML = workouts.map(workout => `
        <div class="workout-card" onclick="openWorkoutModal(${workout.id})">
            <div class="workout-image">
                <i class="${getWorkoutIcon(workout.category)}"></i>
            </div>
            <div class="workout-content">
                <h3>${workout.name}</h3>
                <div class="workout-meta">
                    <span><i class="fas fa-clock"></i> ${workout.duration} min</span>
                    <span><i class="fas fa-signal"></i> ${workout.difficulty}</span>
                </div>
                <p class="workout-description">${workout.description}</p>
                <span class="difficulty ${workout.difficulty}">${workout.difficulty}</span>
            </div>
        </div>
    `).join('');
}

function getWorkoutIcon(category) {
    const icons = {
        strength: 'fas fa-dumbbell',
        cardio: 'fas fa-heartbeat',
        hiit: 'fas fa-fire',
        flexibility: 'fas fa-leaf'
    };
    return icons[category] || 'fas fa-dumbbell';
}

function openWorkoutModal(workoutId) {
    const workout = workoutPrograms.find(w => w.id === workoutId);
    if (!workout) return;
    
    const modal = document.getElementById('workout-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    
    title.textContent = workout.name;
    
    const exercises = workout.exercises.map(ex => {
        const exercise = exerciseDatabase.find(e => e.id === ex.exerciseId);
        return { ...ex, ...exercise };
    });
    
    body.innerHTML = `
        <div class="workout-details">
            <div class="workout-info">
                <p><strong>Duration:</strong> ${workout.duration} minutes</p>
                <p><strong>Difficulty:</strong> ${workout.difficulty}</p>
                <p><strong>Category:</strong> ${workout.category}</p>
                <p><strong>Description:</strong> ${workout.description}</p>
            </div>
            
            <h3>Exercises:</h3>
            <div class="exercise-list">
                ${exercises.map(ex => `
                    <div class="exercise-item">
                        <div class="exercise-info">
                            <h4>${ex.name}</h4>
                            <p>
                                ${ex.sets} sets × 
                                ${ex.reps ? `${ex.reps} reps` : `${ex.duration}s`}
                                ${ex.rest ? `• Rest: ${ex.rest}s` : ''}
                            </p>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="workout-actions">
                <button class="btn-primary" onclick="startWorkout(${workoutId})">
                    <i class="fas fa-play"></i>
                    Start Workout
                </button>
                <button class="btn-secondary" onclick="closeModal()">
                    Cancel
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function startWorkout(workoutId) {
    const workout = workoutPrograms.find(w => w.id === workoutId);
    if (!workout) return;
    
    // Save workout to history
    const workouts = getStoredData(STORAGE_KEYS.workouts);
    workouts.push({
        id: Date.now(),
        workoutId: workoutId,
        name: workout.name,
        duration: workout.duration,
        date: new Date().toISOString(),
        completed: true
    });
    saveData(STORAGE_KEYS.workouts, workouts);
    
    // Add activity
    addActivity('Workout Completed', `Finished ${workout.name}`, 'fas fa-check-circle');
    
    closeModal();
    updateDashboard();
    showNotification(`Great job! You completed ${workout.name}!`, 'success');
}

function createCustomWorkout() {
    const workoutName = document.getElementById('workout-name').value;
    if (!workoutName.trim()) {
        showNotification('Please enter a workout name', 'error');
        return;
    }
    
    // This would typically open a more complex interface
    showNotification('Custom workout builder coming soon!', 'info');
}

// Exercise Functions
function loadExercises() {
    const exerciseGrid = document.getElementById('exercise-grid');
    const searchInput = document.getElementById('exercise-search');
    const muscleFilter = document.getElementById('muscle-filter');
    const equipmentFilter = document.getElementById('equipment-filter');
    
    // Search and filter functionality
    searchInput.addEventListener('input', filterExercises);
    muscleFilter.addEventListener('change', filterExercises);
    equipmentFilter.addEventListener('change', filterExercises);
    
    // Initial load
    renderExercises(exerciseDatabase);
}

function filterExercises() {
    const searchTerm = document.getElementById('exercise-search').value.toLowerCase();
    const muscleGroup = document.getElementById('muscle-filter').value;
    const equipment = document.getElementById('equipment-filter').value;
    
    let filtered = exerciseDatabase.filter(exercise => {
        const matchesSearch = exercise.name.toLowerCase().includes(searchTerm) ||
                            exercise.description.toLowerCase().includes(searchTerm);
        const matchesMuscle = !muscleGroup || exercise.muscleGroup === muscleGroup;
        const matchesEquipment = !equipment || exercise.equipment === equipment;
        
        return matchesSearch && matchesMuscle && matchesEquipment;
    });
    
    renderExercises(filtered);
}

function renderExercises(exercises) {
    const exerciseGrid = document.getElementById('exercise-grid');
    
    exerciseGrid.innerHTML = exercises.map(exercise => `
        <div class="exercise-card" onclick="openExerciseModal(${exercise.id})">
            <div class="exercise-header">
                <div class="exercise-icon">
                    <i class="${exercise.icon}"></i>
                </div>
                <div>
                    <h3>${exercise.name}</h3>
                    <span class="difficulty ${exercise.difficulty}">${exercise.difficulty}</span>
                </div>
            </div>
            <div class="exercise-meta">
                <span><i class="fas fa-muscle"></i> ${exercise.muscleGroup}</span>
                <span><i class="fas fa-tools"></i> ${exercise.equipment}</span>
            </div>
            <p class="exercise-description">${exercise.description}</p>
        </div>
    `).join('');
}

function openExerciseModal(exerciseId) {
    const exercise = exerciseDatabase.find(e => e.id === exerciseId);
    if (!exercise) return;
    
    const modal = document.getElementById('exercise-modal');
    const title = document.getElementById('exercise-modal-title');
    const body = document.getElementById('exercise-modal-body');
    
    title.textContent = exercise.name;
    
    body.innerHTML = `
        <div class="exercise-details">
            <div class="exercise-header">
                <div class="exercise-icon large">
                    <i class="${exercise.icon}"></i>
                </div>
                <div class="exercise-info">
                    <h3>${exercise.name}</h3>
                    <div class="exercise-tags">
                        <span class="tag">${exercise.category}</span>
                        <span class="tag">${exercise.muscleGroup}</span>
                        <span class="tag">${exercise.equipment}</span>
                        <span class="tag difficulty ${exercise.difficulty}">${exercise.difficulty}</span>
                    </div>
                </div>
            </div>
            
            <div class="exercise-content">
                <h4>Description</h4>
                <p>${exercise.description}</p>
                
                <h4>Instructions</h4>
                <ol>
                    ${exercise.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Progress Functions
function loadProgress() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Tab switching functionality
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${tabName}-tab`).classList.add('active');
            
            // Load tab-specific content
            loadTabContent(tabName);
        });
    });
    
    // Load initial tab content
    loadTabContent('weight');
}

function loadTabContent(tabName) {
    switch (tabName) {
        case 'weight':
            loadWeightProgress();
            break;
        case 'measurements':
            loadMeasurements();
            break;
        case 'goals':
            loadGoals();
            break;
        case 'achievements':
            loadAchievements();
            break;
    }
}

function loadWeightProgress() {
    const progress = getStoredData(STORAGE_KEYS.progress);
    const weightEntries = progress.filter(p => p.type === 'weight').sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const container = document.getElementById('weight-entries');
    
    if (weightEntries.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-weight"></i>
                <p>No weight entries yet. Add your first entry!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = weightEntries.map(entry => `
        <div class="progress-entry">
            <div class="entry-date">${formatDate(entry.date)}</div>
            <div class="entry-value">${entry.value} kg</div>
            <div class="entry-actions">
                <button class="btn-secondary" onclick="deleteProgressEntry('${entry.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Simple chart representation
    renderWeightChart(weightEntries);
}

function renderWeightChart(entries) {
    const chartContainer = document.querySelector('.chart-container');
    if (entries.length < 2) {
        chartContainer.innerHTML = '<p>Add more entries to see progress chart</p>';
        return;
    }
    
    // Simple text-based chart
    const latest = entries[entries.length - 1];
    const previous = entries[entries.length - 2];
    const change = latest.value - previous.value;
    const changeText = change > 0 ? `+${change.toFixed(1)}` : change.toFixed(1);
    const changeIcon = change > 0 ? 'fas fa-arrow-up' : 'fas fa-arrow-down';
    const changeColor = change > 0 ? '#ef4444' : '#10b981';
    
    chartContainer.innerHTML = `
        <div class="weight-chart-summary">
            <div class="chart-stat">
                <h3>Current Weight</h3>
                <p class="stat-value">${latest.value} kg</p>
            </div>
            <div class="chart-stat">
                <h3>Change</h3>
                <p class="stat-value" style="color: ${changeColor}">
                    <i class="${changeIcon}"></i>
                    ${changeText} kg
                </p>
            </div>
            <div class="chart-stat">
                <h3>Total Entries</h3>
                <p class="stat-value">${entries.length}</p>
            </div>
        </div>
    `;
}

function addWeightEntry() {
    const weight = prompt('Enter your weight (kg):');
    if (weight && !isNaN(weight)) {
        const progress = getStoredData(STORAGE_KEYS.progress);
        progress.push({
            type: 'weight',
            value: parseFloat(weight),
            date: new Date().toISOString(),
            id: Date.now()
        });
        saveData(STORAGE_KEYS.progress, progress);
        
        addActivity('Weight Logged', `Recorded weight: ${weight} kg`, 'fas fa-weight');
        
        loadWeightProgress();
        updateDashboard();
        showNotification('Weight entry added!', 'success');
    }
}

function addMeasurementEntry() {
    showNotification('Measurements tracking coming soon!', 'info');
}

function loadMeasurements() {
    const container = document.getElementById('measurements-grid');
    container.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-ruler"></i>
            <p>Measurements tracking coming soon!</p>
        </div>
    `;
}

function addGoal() {
    const goalText = prompt('Enter your fitness goal:');
    if (goalText && goalText.trim()) {
        const goals = getStoredData(STORAGE_KEYS.goals);
        goals.push({
            id: Date.now(),
            text: goalText.trim(),
            completed: false,
            date: new Date().toISOString()
        });
        saveData(STORAGE_KEYS.goals, goals);
        
        addActivity('Goal Set', goalText.trim(), 'fas fa-target');
        
        loadGoals();
        showNotification('Goal added successfully!', 'success');
    }
}

function loadGoals() {
    const goals = getStoredData(STORAGE_KEYS.goals);
    const container = document.getElementById('goals-list');
    
    if (goals.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-target"></i>
                <p>No goals set yet. Add your first fitness goal!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = goals.map(goal => `
        <div class="goal-item ${goal.completed ? 'completed' : ''}">
            <div class="goal-content">
                <h4>${goal.text}</h4>
                <p>Created: ${formatDate(goal.date)}</p>
            </div>
            <div class="goal-actions">
                <button class="btn-secondary" onclick="toggleGoal('${goal.id}')">
                    <i class="fas fa-${goal.completed ? 'undo' : 'check'}"></i>
                </button>
                <button class="btn-secondary" onclick="deleteGoal('${goal.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function toggleGoal(goalId) {
    const goals = getStoredData(STORAGE_KEYS.goals);
    const goal = goals.find(g => g.id == goalId);
    if (goal) {
        goal.completed = !goal.completed;
        saveData(STORAGE_KEYS.goals, goals);
        
        if (goal.completed) {
            addActivity('Goal Completed', goal.text, 'fas fa-trophy');
            showNotification('Congratulations! Goal completed!', 'success');
        }
        
        loadGoals();
    }
}

function deleteGoal(goalId) {
    if (confirm('Are you sure you want to delete this goal?')) {
        const goals = getStoredData(STORAGE_KEYS.goals);
        const filtered = goals.filter(g => g.id != goalId);
        saveData(STORAGE_KEYS.goals, filtered);
        loadGoals();
        showNotification('Goal deleted', 'info');
    }
}

function loadAchievements() {
    const container = document.getElementById('achievements-grid');
    const workouts = getStoredData(STORAGE_KEYS.workouts);
    const activities = getStoredData(STORAGE_KEYS.activities);
    
    const achievements = [
        {
            title: 'First Workout',
            description: 'Complete your first workout',
            icon: 'fas fa-star',
            unlocked: workouts.length >= 1
        },
        {
            title: 'Workout Warrior',
            description: 'Complete 10 workouts',
            icon: 'fas fa-fire',
            unlocked: workouts.length >= 10
        },
        {
            title: 'Consistency King',
            description: 'Maintain a 7-day streak',
            icon: 'fas fa-crown',
            unlocked: calculateStreak(activities) >= 7
        },
        {
            title: 'Goal Getter',
            description: 'Complete your first goal',
            icon: 'fas fa-trophy',
            unlocked: activities.some(a => a.title === 'Goal Completed')
        }
    ];
    
    container.innerHTML = achievements.map(achievement => `
        <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">
                <i class="${achievement.icon}"></i>
            </div>
            <div class="achievement-content">
                <h4>${achievement.title}</h4>
                <p>${achievement.description}</p>
                ${achievement.unlocked ? '<span class="achievement-status">Unlocked!</span>' : '<span class="achievement-status">Locked</span>'}
            </div>
        </div>
    `).join('');
}

// Tools Functions
function loadTools() {
    // Tools are already loaded in HTML, just need to add event listeners
    // Event listeners for tools are added in setupEventListeners
}

function calculateBMITool() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    
    if (!height || !weight || height <= 0 || weight <= 0) {
        showNotification('Please enter valid height and weight values', 'error');
        return;
    }
    
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category = '';
    let color = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3b82f6';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = '#10b981';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#f59e0b';
    } else {
        category = 'Obese';
        color = '#ef4444';
    }
    
    const resultDiv = document.getElementById('bmi-result');
    resultDiv.innerHTML = `
        <h4>Your BMI Result</h4>
        <div class="bmi-value" style="color: ${color}; font-size: 2rem; font-weight: bold;">
            ${bmi.toFixed(1)}
        </div>
        <p>Category: <strong style="color: ${color};">${category}</strong></p>
        <small>BMI is a general indicator and may not be accurate for athletes or individuals with high muscle mass.</small>
    `;
    
    resultDiv.style.display = 'block';
}

function calculateCalories() {
    const age = parseFloat(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    
    if (!age || !weight || !height || age <= 0 || weight <= 0 || height <= 0) {
        showNotification('Please enter valid values for all fields', 'error');
        return;
    }
    
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    const tdee = bmr * activity;
    
    const resultDiv = document.getElementById('calorie-result');
    resultDiv.innerHTML = `
        <h4>Your Daily Calorie Needs</h4>
        <div class="calorie-breakdown">
            <p><strong>BMR (Base Metabolic Rate):</strong> ${Math.round(bmr)} calories/day</p>
            <p><strong>TDEE (Total Daily Energy Expenditure):</strong> ${Math.round(tdee)} calories/day</p>
            <hr>
            <p><strong>To lose weight:</strong> ${Math.round(tdee - 500)} calories/day</p>
            <p><strong>To maintain weight:</strong> ${Math.round(tdee)} calories/day</p>
            <p><strong>To gain weight:</strong> ${Math.round(tdee + 500)} calories/day</p>
        </div>
    `;
    
    resultDiv.style.display = 'block';
}

function startTimer() {
    if (!isTimerRunning) {
        isTimerRunning = true;
        timer = setInterval(() => {
            timerSeconds++;
            updateTimerDisplay();
        }, 1000);
    }
}

function pauseTimer() {
    if (isTimerRunning) {
        isTimerRunning = false;
        clearInterval(timer);
    }
}

function resetTimer() {
    isTimerRunning = false;
    clearInterval(timer);
    timerSeconds = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('timer-display').textContent = display;
}

function calculateOneRM() {
    const weight = parseFloat(document.getElementById('lift-weight').value);
    const reps = parseInt(document.getElementById('lift-reps').value);
    
    if (!weight || !reps || weight <= 0 || reps <= 0 || reps > 30) {
        showNotification('Please enter valid weight and reps (1-30)', 'error');
        return;
    }
    
    // Epley formula
    const oneRM = weight * (1 + reps / 30);
    
    const resultDiv = document.getElementById('orm-result');
    resultDiv.innerHTML = `
        <h4>Your One Rep Max (1RM)</h4>
        <div class="orm-value" style="font-size: 2rem; font-weight: bold; color: var(--primary-color);">
            ${oneRM.toFixed(1)} kg
        </div>
        <div class="percentage-breakdown">
            <p><strong>90%:</strong> ${(oneRM * 0.9).toFixed(1)} kg</p>
            <p><strong>80%:</strong> ${(oneRM * 0.8).toFixed(1)} kg</p>
            <p><strong>70%:</strong> ${(oneRM * 0.7).toFixed(1)} kg</p>
            <p><strong>60%:</strong> ${(oneRM * 0.6).toFixed(1)} kg</p>
        </div>
        <small>Based on Epley formula. Results are estimates.</small>
    `;
    
    resultDiv.style.display = 'block';
}

// Utility Functions
function addActivity(title, description, icon) {
    const activities = getStoredData(STORAGE_KEYS.activities);
    activities.push({
        id: Date.now(),
        title: title,
        description: description,
        icon: icon,
        date: new Date().toISOString()
    });
    saveData(STORAGE_KEYS.activities, activities);
    
    // Update header streak
    updateHeaderStreak();
}

function deleteProgressEntry(entryId) {
    if (confirm('Are you sure you want to delete this entry?')) {
        const progress = getStoredData(STORAGE_KEYS.progress);
        const filtered = progress.filter(p => p.id != entryId);
        saveData(STORAGE_KEYS.progress, filtered);
        loadWeightProgress();
        updateDashboard();
        showNotification('Entry deleted', 'info');
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 48) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: var(--card-bg);
        color: var(--text-primary);
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        transform: translateX(400px);
        transition: var(--transition);
        border-left: 4px solid ${getNotificationColor(type)};
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// Modal Functions
function closeModal() {
    const modal = document.getElementById('workout-modal');
    modal.style.display = 'none';
}

function closeExerciseModal() {
    const modal = document.getElementById('exercise-modal');
    modal.style.display = 'none';
}

// Event Listeners
function setupEventListeners() {
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        const workoutModal = document.getElementById('workout-modal');
        const exerciseModal = document.getElementById('exercise-modal');
        
        if (e.target === workoutModal) {
            closeModal();
        }
        if (e.target === exerciseModal) {
            closeExerciseModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeExerciseModal();
        }
    });
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
