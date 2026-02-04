// ===========================
// AHMED FARHAT PORTFOLIO
// Full Stack Developer
// ===========================

// State Management
const state = {
    currentSection: 'home',
    theme: 'dark',
    isMenuOpen: false,
    projects: [],
    activeFilter: 'all'
};

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    animateOnScroll();
    setupIntersectionObserver();
    loadTheme();
    startCounters();
});

function initializeApp() {
    console.log('%c Ahmed Farhat Portfolio ', 'background: #00f3ff; color: #0a0e27; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c Full Stack Developer | Network Engineer ', 'background: #ff006e; color: #fff; font-size: 14px; padding: 5px;');
    
    // Set initial active section
    updateActiveSection();
}

// ===========================
// EVENT LISTENERS
// ===========================

function setupEventListeners() {
    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', handleNavClick);
    });
    
    // Mobile toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            state.isMenuOpen = !state.isMenuOpen;
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Project filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
}

// ===========================
// NAVIGATION
// ===========================

function handleNavClick(e) {
    e.preventDefault();
    
    const sectionId = e.currentTarget.getAttribute('data-section');
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
    
    // Show target section
    showSection(sectionId);
    
    // Close mobile menu
    if (state.isMenuOpen) {
        document.getElementById('navMenu').classList.remove('active');
        document.getElementById('mobileToggle').classList.remove('active');
        state.isMenuOpen = false;
    }
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active-section');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active-section');
        state.currentSection = sectionId;
        
        // Update URL hash
        history.pushState(null, null, `#${sectionId}`);
    }
}

function updateActiveSection() {
    const hash = window.location.hash.substring(1) || 'home';
    showSection(hash);
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('data-section') === hash) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Handle browser back/forward
window.addEventListener('popstate', updateActiveSection);

function handleNavbarScroll() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ===========================
// THEME MANAGEMENT
// ===========================

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    
    // Update icon
    const icon = document.querySelector('#themeToggle i');
    if (state.theme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    state.theme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update icon
    const icon = document.querySelector('#themeToggle i');
    if (savedTheme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

// ===========================
// COUNTER ANIMATION
// ===========================

function startCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ===========================
// PROJECT FILTERING
// ===========================

function handleFilterClick(e) {
    const filter = e.target.getAttribute('data-filter');
    state.activeFilter = filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Filter projects
    filterProjects(filter);
}

function filterProjects(filter) {
    const projects = document.querySelectorAll('.project-card');
    
    projects.forEach(project => {
        const category = project.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            project.style.display = 'block';
            project.style.animation = 'fadeInUp 0.5s ease';
        } else {
            project.style.display = 'none';
        }
    });
}

// ===========================
// SCROLL ANIMATIONS
// ===========================

function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `${entry.target.getAttribute('data-aos')} 0.8s ease`;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        observer.observe(el);
    });
}

function setupIntersectionObserver() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add any section-specific animations here
                const cards = entry.target.querySelectorAll('.skill-card, .project-card, .timeline-item');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = 'fadeInUp 0.5s ease forwards';
                    }, index * 100);
                });
            }
        });
    }, {
        threshold: 0.2
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===========================
// CONTACT FORM
// ===========================

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Validate
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showToast('error', 'Please fill in all fields');
        return;
    }
    
    if (!validateEmail(formData.email)) {
        showToast('error', 'Please enter a valid email address');
        return;
    }
    
    // Simulate sending (replace with actual API call)
    showToast('success', 'Message sent successfully! I\'ll get back to you soon.');
    
    // Reset form
    e.target.reset();
    
    // Store in localStorage (optional)
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({
        ...formData,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===========================
// TOAST NOTIFICATIONS
// ===========================

function showToast(type, message, duration = 4000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    toast.style.cssText = `
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 1.5rem;
        background: var(--bg-card);
        border-left: 4px solid ${type === 'success' ? 'var(--secondary-green)' : type === 'error' ? 'var(--primary-magenta)' : 'var(--primary-cyan)'};
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-dark);
        animation: slideInRight 0.3s ease;
        margin-bottom: 1rem;
    `;
    
    container.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, duration);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===========================
// TYPING EFFECT
// ===========================

function initTypingEffect() {
    const texts = [
        'Full Stack Developer',
        'Network Engineer',
        'Data Analyst',
        'Problem Solver'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.querySelector('.typing-text');
    
    if (!typingElement) return;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start typing effect after page load
    setTimeout(type, 1000);
}

// Initialize typing effect
initTypingEffect();

// ===========================
// CURSOR TRAIL EFFECT
// ===========================

function createCursorTrail() {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        // Create trail dot
        if (Math.random() > 0.95) {
            const dot = document.createElement('div');
            dot.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--primary-cyan);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${cursorX}px;
                top: ${cursorY}px;
                animation: fadeDot 1s ease forwards;
            `;
            document.body.appendChild(dot);
            
            setTimeout(() => dot.remove(), 1000);
        }
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
}

// Add cursor trail effect
createCursorTrail();

// Add CSS for cursor trail
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeDot {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ===========================
// PERFORMANCE MONITORING
// ===========================

if (window.performance) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`%c Page Load Time: ${pageLoadTime}ms `, 'background: #3ddc84; color: #000; padding: 5px;');
        }, 0);
    });
}

// ===========================
// EXPORT FOR TYPESCRIPT
// ===========================

window.portfolioApp = {
    state,
    showSection,
    toggleTheme,
    showToast,
    filterProjects
};

console.log('%c Portfolio Initialized Successfully! ', 'background: #3ddc84; color: #000; font-size: 16px; font-weight: bold; padding: 10px;');
