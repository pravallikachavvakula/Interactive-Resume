// Resume Interactive Features
class ResumeApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initDynamicGreeting();
        this.initStickyNavigation();
        this.initScrollAnimations();
        this.initTooltips();
        this.initEducationSort();
        this.initSkillsToggle();
        this.initProjectFilters();
        this.initInterestModals();
        this.initThemeSwitcher();
        this.initBackToTop();
        this.loadTheme();
    }

    setupEventListeners() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Scroll event listener
        window.addEventListener('scroll', () => {
            this.updateActiveNavigation();
            this.handleScrollAnimations();
            this.updateBackToTop();
        });

        // Resize event listener
        window.addEventListener('resize', () => {
            this.updateActiveNavigation();
        });
    }

    initDynamicGreeting() {
        const greetings = [
            "Hello! Welcome to my professional journey! 👋",
            "Greetings! Explore my data science adventure! 🚀",
            "Hi there! Let's dive into innovation together! 💡"
        ];
        
        const greetingElement = document.getElementById('dynamic-greeting');
        const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
        greetingElement.textContent = randomGreeting;
        
        // Animate the greeting
        setTimeout(() => {
            greetingElement.style.opacity = '1';
        }, 500);
    }

    initStickyNavigation() {
        const header = document.getElementById('header');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    updateActiveNavigation() {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('slide-in')) {
                        entry.target.classList.add('visible');
                    }
                    if (entry.target.classList.contains('skill-item')) {
                        entry.target.classList.add('animate');
                    }
                }
            });
        }, observerOptions);

        // Observe slide-in elements
        document.querySelectorAll('.slide-in').forEach(el => observer.observe(el));
        document.querySelectorAll('.skill-item').forEach(el => observer.observe(el));
    }

    handleScrollAnimations() {
        // This method is called on scroll for any additional scroll-based animations
    }

    initTooltips() {
        const tooltip = document.getElementById('tooltip');
        const tooltipElements = document.querySelectorAll('[data-tooltip]');

        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                const text = e.target.getAttribute('data-tooltip');
                tooltip.textContent = text;
                tooltip.classList.remove('hidden');
                tooltip.classList.add('visible');
                this.positionTooltip(e, tooltip);
            });

            element.addEventListener('mouseleave', () => {
                tooltip.classList.remove('visible');
                tooltip.classList.add('hidden');
            });

            element.addEventListener('mousemove', (e) => {
                this.positionTooltip(e, tooltip);
            });
        });
    }

    positionTooltip(event, tooltip) {
        const x = event.clientX;
        const y = event.clientY;
        
        tooltip.style.left = x + 10 + 'px';
        tooltip.style.top = y - 40 + 'px';
    }

    initEducationSort() {
        const sortButton = document.getElementById('sort-gpa');
        const tableBody = document.querySelector('#education-table tbody');
        let isAscending = false;

        sortButton.addEventListener('click', () => {
            const rows = Array.from(tableBody.querySelectorAll('tr'));
            
            rows.sort((a, b) => {
                const gpaA = parseFloat(a.getAttribute('data-gpa'));
                const gpaB = parseFloat(b.getAttribute('data-gpa'));
                
                return isAscending ? gpaA - gpaB : gpaB - gpaA;
            });

            // Clear table body
            tableBody.innerHTML = '';
            
            // Add sorted rows
            rows.forEach(row => tableBody.appendChild(row));
            
            // Update button text
            sortButton.textContent = isAscending ? 'Sort by GPA ↓' : 'Sort by GPA ↑';
            isAscending = !isAscending;

            // Add animation effect
            rows.forEach((row, index) => {
                row.style.animation = `fadeIn 0.3s ease-in-out ${index * 0.1}s forwards`;
            });
        });
    }

    initSkillsToggle() {
        const toggleButton = document.getElementById('skill-toggle');
        const skillsContainer = document.getElementById('skills-container');
        
        const skillsData = {
            beginner: [
                { name: 'HTML', level: 90 },
                { name: 'CSS', level: 85 }
            ],
            intermediate: [
                { name: 'JavaScript', level: 80 },
                { name: 'SQL', level: 85 }
            ],
            advanced: [
                { name: 'Python', level: 95 },
                { name: 'Machine Learning', level: 90 },
                { name: 'Data Analytics', level: 88 }
            ]
        };

        let currentLevel = 'advanced';

        const renderSkills = (level) => {
            const skills = skillsData[level];
            skillsContainer.innerHTML = '';

            skills.forEach((skill, index) => {
                const skillElement = document.createElement('div');
                skillElement.className = 'skill-item';
                skillElement.innerHTML = `
                    <div class="skill-header">
                        <span class="skill-name">${skill.name}</span>
                        <span class="skill-percentage">${skill.level}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-width: ${skill.level}%"></div>
                    </div>
                `;

                skillsContainer.appendChild(skillElement);

                // Animate progress bars
                setTimeout(() => {
                    const progressFill = skillElement.querySelector('.progress-fill');
                    progressFill.style.width = `${skill.level}%`;
                }, index * 200);
            });
        };

        toggleButton.addEventListener('click', () => {
            const levels = ['beginner', 'intermediate', 'advanced'];
            const currentIndex = levels.indexOf(currentLevel);
            const nextIndex = (currentIndex + 1) % levels.length;
            currentLevel = levels[nextIndex];

            const levelNames = {
                beginner: 'Beginner',
                intermediate: 'Intermediate', 
                advanced: 'Advanced'
            };

            toggleButton.textContent = `Show ${levelNames[levels[(nextIndex + 1) % levels.length]]} Skills`;
            renderSkills(currentLevel);
        });

        // Initial render
        renderSkills(currentLevel);
        toggleButton.textContent = 'Show Beginner Skills';
    }

    initProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filter projects
                projectCards.forEach(card => {
                    const technologies = card.getAttribute('data-technologies').toLowerCase();
                    
                    if (filter === 'all' || technologies.includes(filter.toLowerCase())) {
                        card.classList.remove('hidden');
                        card.style.animation = 'fadeIn 0.5s ease-in-out forwards';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    initInterestModals() {
        const interestItems = document.querySelectorAll('.interest-item');
        const modal = document.getElementById('interest-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const closeButton = document.querySelector('.modal-close');

        const interestData = {
            'machine-learning': {
                title: 'Machine Learning',
                description: 'Exploring cutting-edge ML algorithms and their applications in solving real-world problems. From neural networks to deep learning, I\'m passionate about understanding how machines can learn and make intelligent decisions.'
            },
            'data-visualization': {
                title: 'Data Visualization',
                description: 'Creating compelling visual narratives from complex datasets. I enjoy transforming raw data into meaningful insights through interactive charts, dashboards, and visual storytelling techniques.'
            },
            'web-development': {
                title: 'Web Development',
                description: 'Building interactive and responsive web applications using modern frameworks and technologies. I love creating user-friendly interfaces that provide seamless digital experiences.'
            }
        };

        interestItems.forEach(item => {
            item.addEventListener('click', () => {
                const interestKey = item.getAttribute('data-interest');
                const interest = interestData[interestKey];

                if (interest) {
                    modalTitle.textContent = interest.title;
                    modalDescription.textContent = interest.description;
                    modal.classList.remove('hidden');
                    modal.classList.add('visible');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        const closeModal = () => {
            modal.classList.remove('visible');
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };

        closeButton.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('visible')) {
                closeModal();
            }
        });
    }

    initThemeSwitcher() {
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = document.querySelector('.theme-icon');

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-color-scheme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            this.setTheme(newTheme);
        });
    }

    setTheme(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        
        document.documentElement.setAttribute('data-color-scheme', theme);
        localStorage.setItem('theme', theme);
        
        // Update theme icon
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        
        // Add transition effect
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
    }

    initBackToTop() {
        const backToTopButton = document.getElementById('back-to-top');

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    updateBackToTop() {
        const backToTopButton = document.getElementById('back-to-top');
        const scrollThreshold = 300;

        if (window.scrollY > scrollThreshold) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    }
}

// Additional utility functions

// Animate elements when they come into view
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.fade-in-element');
    const windowHeight = window.innerHeight;

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
};

// Typewriter effect for dynamic text
const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.innerHTML = '';
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
};

// Smooth reveal animation for cards
const revealCards = () => {
    const cards = document.querySelectorAll('.card, .project-card, .certification-item');
    
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
};

// Add hover sound effect (optional - commented out to avoid audio issues)
const addHoverEffects = () => {
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .project-card, .interest-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'scale(1)';
        });
    });
};

// Enhanced scroll performance
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

// Optimized scroll handler
const optimizedScrollHandler = throttle(() => {
    animateOnScroll();
}, 16); // ~60fps

// Add progress indicator for page scroll
const addScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: #FF6B00;
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// Enhanced accessibility features
const enhanceAccessibility = () => {
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid #FF6B00';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = '';
            element.style.outlineOffset = '';
        });
    });
    
    // Add keyboard navigation for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const modal = document.querySelector('.modal.visible');
            if (modal) {
                const focusableElements = modal.querySelectorAll('a, button, input, select, textarea, [tabindex]');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
            }
        }
    });
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new ResumeApp();
    
    // Add additional enhancements
    setTimeout(() => {
        addScrollProgress();
        addHoverEffects();
        enhanceAccessibility();
        revealCards();
    }, 100);
    
    // Add optimized scroll listener
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // Add loading animation completion
    document.body.classList.add('loaded');
    
    console.log('Resume application initialized successfully! 🚀');
});