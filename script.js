// ===== Dark Mode is enabled by default =====

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ===== Smooth Scrolling & Active Link =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Skill Progress Bar Animation =====
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');

    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

// Trigger animation when skills section is visible
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateProgressBars();
            skillsObserver.unobserve(skillsSection);
        }
    });
    skillsObserver.observe(skillsSection);
}

// ===== Project Modal Functionality =====
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

const projectDetails = {
    1: {
        title: 'Daily Life Tracker',
        description: 'A personal daily life tracker that helps you log habits, tasks, and moods. It supports customizable routines, streak tracking, and insights to help you stay consistent and productive.',
        technologies: ['React', 'Node.js', 'MongoDB'],
        features: ['Habit Tracking', 'Task Logging', 'Mood Journaling', 'Streaks & Insights', 'Customizable Routines', 'Responsive UI'],
        link: 'daily-tracker/'
    }
};

function openProjectModal(projectId) {
    const project = projectDetails[projectId];
    if (!project) return;

    modalBody.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--primary-color);">Technologies Used:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
            ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
        </div>
        <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--primary-color);">Key Features:</h4>
        <ul style="margin-left: 1.5rem; line-height: 1.8;">
            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        <a href="${project.link}" class="btn btn-primary" style="margin-top: 1.5rem; display: inline-block;">Visit Project</a>
    `;

    projectModal.classList.add('active');
}

function closeProjectModal() {
    projectModal.classList.remove('active');
}

if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
}

// ===== Enhanced Contact Form Validation =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const formMessage = document.getElementById('formMessage');

    const validateField = (input, type = 'text') => {
        const feedback = input.nextElementSibling;
        let isValid = false;
        let message = '';

        if (type === 'text') {
            if (input.value.trim().length < 2) {
                message = 'Name must be at least 2 characters';
            } else {
                isValid = true;
                message = '✓ Name looks good';
            }
        } else if (type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                message = 'Please enter a valid email address';
            } else {
                isValid = true;
                message = '✓ Email is valid';
            }
        } else if (type === 'message') {
            if (input.value.trim().length < 10) {
                message = 'Message must be at least 10 characters';
            } else {
                isValid = true;
                message = '✓ Message looks good';
            }
        }

        input.classList.toggle('valid', isValid);
        input.classList.toggle('invalid', !isValid && input.value.length > 0);

        if (feedback) {
            feedback.textContent = message;
            feedback.classList.toggle('success', isValid && input.value.length > 0);
            feedback.classList.toggle('error', !isValid && input.value.length > 0);
        }

        return isValid;
    };

    if (nameInput) {
        nameInput.addEventListener('blur', () => validateField(nameInput, 'text'));
        nameInput.addEventListener('input', () => {
            if (nameInput.value.length > 0) validateField(nameInput, 'text');
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', () => validateField(emailInput, 'email'));
        emailInput.addEventListener('input', () => {
            if (emailInput.value.length > 0) validateField(emailInput, 'email');
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', () => validateField(messageInput, 'message'));
        messageInput.addEventListener('input', () => {
            if (messageInput.value.length > 0) validateField(messageInput, 'message');
        });
    }

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const isNameValid = validateField(nameInput, 'text');
        const isEmailValid = validateField(emailInput, 'email');
        const isMessageValid = validateField(messageInput, 'message');

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please fill in all fields correctly';
            return;
        }

        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        try {
            // Send to backend API
            const response = await fetch('/api/contact/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value,
                    email: emailInput.value,
                    subject: 'Contact Form Submission',
                    message: messageInput.value
                })
            });

            const data = await response.json();

            if (response.ok) {
                formMessage.className = 'form-message success';
                formMessage.textContent = `Thank you ${nameInput.value}! Your message has been received. I'll get back to you soon.`;

                // Reset form
                setTimeout(() => {
                    contactForm.reset();
                    formMessage.className = 'form-message';
                    nameInput.classList.remove('valid');
                    emailInput.classList.remove('valid');
                    messageInput.classList.remove('valid');
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    document.querySelectorAll('.form-feedback').forEach(fb => {
                        fb.textContent = '';
                        fb.className = 'form-feedback';
                    });
                }, 3000);
            } else {
                formMessage.className = 'form-message error';
                formMessage.textContent = data.message || 'Failed to send message. Please try again.';
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        } catch (error) {
            console.error('Submit error:', error);
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Network error. Please check your connection and try again.';
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe skill and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    observer.observe(card);
});

// ===== Enhanced Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        navbar.style.padding = '0.2rem 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '0.5rem 0';
    }
});

// ===== Active Navigation Link on Scroll =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = '';
        }
    });
});

// ===== Keyboard Navigation Support =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (navMenu) navMenu.classList.remove('active');
        closeProjectModal();
    }
});

// ===== Page Load Feedback =====
window.addEventListener('load', () => {
    console.log('Welcome to my interactive portfolio! 👋');
    console.log('Features: Dark mode toggle, Form validation, Project modals, Skill animations');
});

// ===== Smooth Page Transitions =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
});

