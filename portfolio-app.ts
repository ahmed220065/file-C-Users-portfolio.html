// ===========================
// TYPESCRIPT PORTFOLIO APP
// Ahmed Farhat - Advanced Features
// ===========================

// ===========================
// TYPE DEFINITIONS
// ===========================

interface Project {
    id: string;
    title: string;
    description: string;
    category: 'web' | 'data' | 'network';
    technologies: string[];
    imageUrl?: string;
    liveUrl?: string;
    githubUrl?: string;
    featured: boolean;
}

interface Skill {
    name: string;
    category: 'language' | 'web' | 'data' | 'network';
    proficiency: number;
    icon: string;
}

interface Experience {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
    responsibilities: string[];
    technologies: string[];
}

interface ContactMessage {
    name: string;
    email: string;
    subject: string;
    message: string;
    timestamp: string;
}

interface AppState {
    currentSection: string;
    theme: 'light' | 'dark';
    isMenuOpen: boolean;
    projects: Project[];
    skills: Skill[];
    experiences: Experience[];
    messages: ContactMessage[];
}

type ToastType = 'success' | 'error' | 'info' | 'warning';

// ===========================
// PORTFOLIO DATA MANAGER
// ===========================

class PortfolioDataManager {
    private projects: Project[] = [];
    private skills: Skill[] = [];
    private experiences: Experience[] = [];
    
    constructor() {
        this.loadData();
    }
    
    private loadData(): void {
        this.projects = this.loadProjects();
        this.skills = this.loadSkills();
        this.experiences = this.loadExperiences();
    }
    
    private loadProjects(): Project[] {
        return [
            {
                id: 'ecommerce-platform',
                title: 'E-Commerce Platform',
                description: 'A fully functional e-commerce platform built with React, Node.js, and MongoDB.',
                category: 'web',
                technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
                featured: true,
                liveUrl: 'https://example.com',
                githubUrl: 'https://github.com'
            },
            {
                id: 'data-dashboard',
                title: 'Data Analytics Dashboard',
                description: 'Interactive dashboard for visualizing complex datasets.',
                category: 'data',
                technologies: ['Python', 'Pandas', 'Plotly', 'SQL'],
                featured: true
            },
            {
                id: 'network-monitor',
                title: 'Network Monitoring System',
                description: 'Real-time network monitoring tool with automated alerts.',
                category: 'network',
                technologies: ['Python', 'Linux', 'SNMP', 'Docker'],
                featured: true
            }
        ];
    }
    
    private loadSkills(): Skill[] {
        return [
            { name: 'Java', category: 'language', proficiency: 85, icon: 'fab fa-java' },
            { name: 'Python', category: 'language', proficiency: 90, icon: 'fab fa-python' },
            { name: 'C++', category: 'language', proficiency: 80, icon: 'fas fa-copyright' },
            { name: 'JavaScript', category: 'web', proficiency: 88, icon: 'fab fa-js' },
            { name: 'React', category: 'web', proficiency: 85, icon: 'fab fa-react' },
            { name: 'SQL', category: 'data', proficiency: 85, icon: 'fas fa-database' },
            { name: 'CCNA', category: 'network', proficiency: 88, icon: 'fas fa-network-wired' },
            { name: 'Linux', category: 'network', proficiency: 86, icon: 'fab fa-linux' }
        ];
    }
    
    private loadExperiences(): Experience[] {
        return [
            {
                id: 'freelance-dev',
                title: 'Full Stack Developer',
                company: 'Freelance',
                location: 'Remote',
                startDate: '2021',
                current: true,
                description: 'Developing custom web applications for clients worldwide.',
                responsibilities: [
                    'Built 30+ responsive websites and web applications',
                    'Implemented RESTful APIs and microservices architecture',
                    'Optimized application performance and scalability'
                ],
                technologies: ['React', 'Node.js', 'MongoDB', 'PostgreSQL']
            },
            {
                id: 'network-intern',
                title: 'Network Engineer Intern',
                company: 'Tech Solutions Co.',
                location: 'Alexandria, Egypt',
                startDate: '2022',
                endDate: '2023',
                current: false,
                description: 'Assisted in designing and implementing network infrastructure.',
                responsibilities: [
                    'Configured and maintained Cisco routers and switches',
                    'Implemented network security protocols and VPN solutions',
                    'Performed network troubleshooting and optimization'
                ],
                technologies: ['Cisco IOS', 'VPN', 'VLAN', 'OSPF']
            }
        ];
    }
    
    public getProjects(filter?: 'web' | 'data' | 'network'): Project[] {
        if (!filter) return this.projects;
        return this.projects.filter(p => p.category === filter);
    }
    
    public getSkillsByCategory(category: Skill['category']): Skill[] {
        return this.skills.filter(s => s.category === category);
    }
    
    public getFeaturedProjects(): Project[] {
        return this.projects.filter(p => p.featured);
    }
}

// ===========================
// ANALYTICS MANAGER
// ===========================

class AnalyticsManager {
    private events: Map<string, number> = new Map();
    
    public trackEvent(eventName: string, data?: any): void {
        const count = this.events.get(eventName) || 0;
        this.events.set(eventName, count + 1);
        
        console.log(`📊 Event: ${eventName}`, data);
        
        // Store in localStorage
        this.saveToStorage();
    }
    
    public trackPageView(sectionName: string): void {
        this.trackEvent('page_view', { section: sectionName });
    }
    
    public trackButtonClick(buttonName: string): void {
        this.trackEvent('button_click', { button: buttonName });
    }
    
    public getEventCount(eventName: string): number {
        return this.events.get(eventName) || 0;
    }
    
    public getAllEvents(): Map<string, number> {
        return new Map(this.events);
    }
    
    private saveToStorage(): void {
        const eventsArray = Array.from(this.events.entries());
        localStorage.setItem('portfolio_analytics', JSON.stringify(eventsArray));
    }
    
    private loadFromStorage(): void {
        const stored = localStorage.getItem('portfolio_analytics');
        if (stored) {
            const eventsArray = JSON.parse(stored);
            this.events = new Map(eventsArray);
        }
    }
    
    constructor() {
        this.loadFromStorage();
    }
}

// ===========================
// PERFORMANCE MONITOR
// ===========================

class PerformanceMonitor {
    private metrics: Map<string, number> = new Map();
    
    public measureTime(label: string, fn: () => void): void {
        const start = performance.now();
        fn();
        const end = performance.now();
        const duration = end - start;
        
        this.metrics.set(label, duration);
        console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`);
    }
    
    public async measureAsyncTime(label: string, fn: () => Promise<void>): Promise<void> {
        const start = performance.now();
        await fn();
        const end = performance.now();
        const duration = end - start;
        
        this.metrics.set(label, duration);
        console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`);
    }
    
    public getMetrics(): Map<string, number> {
        return new Map(this.metrics);
    }
    
    public reportPerformance(): void {
        console.group('📈 Performance Metrics');
        this.metrics.forEach((value, key) => {
            console.log(`${key}: ${value.toFixed(2)}ms`);
        });
        console.groupEnd();
    }
}

// ===========================
// ANIMATION CONTROLLER
// ===========================

class AnimationController {
    public fadeIn(element: HTMLElement, duration: number = 300): Promise<void> {
        return new Promise((resolve) => {
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let start: number | null = null;
            
            const animate = (timestamp: number) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.min(progress / duration, 1);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            
            requestAnimationFrame(animate);
        });
    }
    
    public fadeOut(element: HTMLElement, duration: number = 300): Promise<void> {
        return new Promise((resolve) => {
            let start: number | null = null;
            
            const animate = (timestamp: number) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.max(1 - (progress / duration), 0);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.display = 'none';
                    resolve();
                }
            };
            
            requestAnimationFrame(animate);
        });
    }
    
    public slideIn(element: HTMLElement, direction: 'left' | 'right' | 'up' | 'down' = 'up'): void {
        const translations = {
            left: 'translateX(-100%)',
            right: 'translateX(100%)',
            up: 'translateY(-100%)',
            down: 'translateY(100%)'
        };
        
        element.style.transform = translations[direction];
        element.style.opacity = '0';
        element.style.display = 'block';
        
        requestAnimationFrame(() => {
            element.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
            element.style.transform = 'translate(0, 0)';
            element.style.opacity = '1';
        });
    }
    
    public pulse(element: HTMLElement, scale: number = 1.1, duration: number = 300): void {
        element.style.transition = `transform ${duration}ms ease`;
        element.style.transform = `scale(${scale})`;
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, duration);
    }
}

// ===========================
// LOCAL STORAGE MANAGER
// ===========================

class StorageManager {
    public set<T>(key: string, value: T): void {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }
    
    public get<T>(key: string): T | null {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    }
    
    public remove(key: string): void {
        localStorage.removeItem(key);
    }
    
    public clear(): void {
        localStorage.clear();
    }
    
    public has(key: string): boolean {
        return localStorage.getItem(key) !== null;
    }
}

// ===========================
// NOTIFICATION SYSTEM
// ===========================

class NotificationSystem {
    private container: HTMLElement;
    
    constructor(containerId: string = 'toastContainer') {
        let container = document.getElementById(containerId);
        if (!container) {
            container = document.createElement('div');
            container.id = containerId;
            document.body.appendChild(container);
        }
        this.container = container;
    }
    
    public show(type: ToastType, message: string, duration: number = 4000): void {
        const toast = this.createToast(type, message);
        this.container.appendChild(toast);
        
        setTimeout(() => {
            this.remove(toast);
        }, duration);
    }
    
    private createToast(type: ToastType, message: string): HTMLElement {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icons: Record<ToastType, string> = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle',
            warning: 'fa-exclamation-triangle'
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
            border-left: 4px solid var(--primary-cyan);
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-dark);
            animation: slideInRight 0.3s ease;
            margin-bottom: 1rem;
        `;
        
        return toast;
    }
    
    private remove(toast: HTMLElement): void {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }
    
    public success(message: string): void {
        this.show('success', message);
    }
    
    public error(message: string): void {
        this.show('error', message);
    }
    
    public info(message: string): void {
        this.show('info', message);
    }
    
    public warning(message: string): void {
        this.show('warning', message);
    }
}

// ===========================
// MAIN APP CLASS
// ===========================

class PortfolioApp {
    private dataManager: PortfolioDataManager;
    private analytics: AnalyticsManager;
    private performance: PerformanceMonitor;
    private animations: AnimationController;
    private storage: StorageManager;
    private notifications: NotificationSystem;
    
    constructor() {
        this.dataManager = new PortfolioDataManager();
        this.analytics = new AnalyticsManager();
        this.performance = new PerformanceMonitor();
        this.animations = new AnimationController();
        this.storage = new StorageManager();
        this.notifications = new NotificationSystem();
        
        this.initialize();
    }
    
    private initialize(): void {
        console.log('🚀 Portfolio TypeScript App Initialized');
        
        // Track initial page view
        this.analytics.trackPageView('home');
        
        // Measure initialization performance
        this.performance.measureTime('App Initialization', () => {
            this.setupEnhancedFeatures();
        });
    }
    
    private setupEnhancedFeatures(): void {
        // Add keyboard shortcuts
        this.setupKeyboardShortcuts();
        
        // Add scroll progress indicator
        this.addScrollProgressIndicator();
        
        // Enable advanced logging
        this.enableDevelopmentMode();
    }
    
    private setupKeyboardShortcuts(): void {
        document.addEventListener('keydown', (e) => {
            // Alt + 1-6 for navigation
            if (e.altKey && e.key >= '1' && e.key <= '6') {
                const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
                const index = parseInt(e.key) - 1;
                this.navigateToSection(sections[index]);
            }
            
            // Alt + T for theme toggle
            if (e.altKey && e.key === 't') {
                document.getElementById('themeToggle')?.click();
            }
        });
    }
    
    private navigateToSection(sectionId: string): void {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            this.analytics.trackPageView(sectionId);
        }
    }
    
    private addScrollProgressIndicator(): void {
        const indicator = document.createElement('div');
        indicator.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-cyan), var(--primary-magenta));
            z-index: 10000;
            transition: width 0.1s;
        `;
        document.body.appendChild(indicator);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            indicator.style.width = scrolled + '%';
        });
    }
    
    private enableDevelopmentMode(): void {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('%c 🔧 Development Mode Enabled ', 'background: #ffbe0b; color: #000; font-size: 14px; padding: 5px;');
            
            // Add performance reporting
            setTimeout(() => {
                this.performance.reportPerformance();
            }, 2000);
        }
    }
    
    // Public API
    public getProjects(filter?: 'web' | 'data' | 'network'): Project[] {
        return this.dataManager.getProjects(filter);
    }
    
    public showNotification(type: ToastType, message: string): void {
        this.notifications.show(type, message);
    }
    
    public trackEvent(eventName: string, data?: any): void {
        this.analytics.trackEvent(eventName, data);
    }
}

// ===========================
// INITIALIZE APP
// ===========================

declare global {
    interface Window {
        portfolioTS: PortfolioApp;
        PortfolioApp: typeof PortfolioApp;
        AnalyticsManager: typeof AnalyticsManager;
        NotificationSystem: typeof NotificationSystem;
    }
}

// Initialize when DOM is ready
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        window.portfolioTS = new PortfolioApp();
        window.PortfolioApp = PortfolioApp;
        window.AnalyticsManager = AnalyticsManager;
        window.NotificationSystem = NotificationSystem;
        
        console.log('%c ✨ TypeScript Modules Loaded ', 'background: #3ddc84; color: #000; font-size: 14px; padding: 5px;');
    });
}

export {
    PortfolioApp,
    PortfolioDataManager,
    AnalyticsManager,
    PerformanceMonitor,
    AnimationController,
    StorageManager,
    NotificationSystem
};
