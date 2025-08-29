// Data from a JSON file (or a JS object for simplicity)
const portfolioData = {
    "projects": [
        {
            "title": "Pharma Life",
            "category": "web",
            "description": "A responsive Online pharmacy platform built with modern web technologies.",
            "techStack": ["HTML", "CSS", "PHP", "SQL",],
            "image": "app2.png",
            "github": "https://github.com/abdullah1211u ",
            "live": ""
        },
        {
            "title": "Medicare Pharmacy",
            "category": "mobile",
            "description": "A sleek mobile application for Online Pharmacy built with flutter.",
            "techStack": ["Flutter", "Firebase"],
            "image": "app.jpg",
            "github": "https://github.com/abdullah1211u",
            "live": null
        },
        {
            "title": "UI/UX Case Study",
            "category": "uiux",
            "description": "A comprehensive case study on redesigning a Pharmacy application's user interface.",
            "techStack": ["Figma", "Sketch", "Photoshop"],
            "image": "",
            "github": null,
            "live": "https://behance.net/yourprofile"
        }
    ],
    "skills": [
        {
            "name": "HTML5",
            "icon": "fab fa-html5",
            "progress": 95
        },
        {
            "name": "CSS3",
            "icon": "fab fa-css3-alt",
            "progress": 90
        },
        {
            "name": "JavaScript",
            "icon": "fab fa-js",
            "progress": 85
        },
        {
    "name": "Dart",
    "icon": "fas fa-code",
    "progress": 75
},
{
    "name": "Firebase",
    "icon": "fas fa-fire",
    "progress": 85
}
    ],
    "timeline": [
        {
            "year": "2025",
            "title": "Intern on Flutter",
            "company": "Appsticks Ltd.",
            "details": "Worked on building cross-platform mobile applications using Flutter and Dart."
        },
        {
            "year": "2022 - ----",
            "title": "B.S.C in Computer Science",
            "company": "Northern University of business and technology khulna",
            "details": "Ongoing with honors, focusing on web development and user experience design."
        }
    ]
};

// =======================================================
// General Utility Functions
// =======================================================
const select = (selector) => document.querySelector(selector);
const selectAll = (selector) => document.querySelectorAll(selector);

// =======================================================
// Theme Toggle
// =======================================================
const themeToggle = select('#theme-toggle');
const body = select('body');
const isDark = localStorage.getItem('theme') === 'dark';

if (isDark) {
    body.dataset.theme = 'dark';
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    body.dataset.theme = 'light';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

themeToggle.addEventListener('click', () => {
    if (body.dataset.theme === 'light') {
        body.dataset.theme = 'dark';
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        body.dataset.theme = 'light';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
});

// =======================================================
// Navbar & Smooth Scrolling
// =======================================================
const navbar = select('.navbar');
const navLinks = selectAll('.navbar-links a');
const sections = selectAll('section');
const hamburger = select('.hamburger');
const navMenu = select('.navbar-links');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    // Add 'scrolled' class to navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.href.includes(current)) {
            link.classList.add('active');
        }
    });
});

// =======================================================
// Hero Section: Typing Animation
// =======================================================
const typingTextElement = select('#typing-text');
const roles = ["Web Developer", "Front-End Engineer", "UI/UX Designer", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentRole = roles[roleIndex];
    const displayText = isDeleting
        ? currentRole.substring(0, charIndex--)
        : currentRole.substring(0, charIndex++);

    typingTextElement.textContent = displayText;

    if (!isDeleting && charIndex > currentRole.length) {
        setTimeout(() => isDeleting = true, 1500);
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
    }

    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(type, typingSpeed);
}
type();

// =======================================================
// Dynamic Content Loading from JSON
// =======================================================
function createProjectCard(project) {
    const card = document.createElement('div');
    card.classList.add('project-card');
    card.dataset.category = project.category;
    card.innerHTML = `
        <img src="${project.image}" alt="${project.title}">
        <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-stack">
                ${project.techStack.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                ${project.github ? `<a href="${project.github}" target="_blank">GitHub <i class="fab fa-github"></i></a>` : ''}
                ${project.live ? `<a href="${project.live}" target="_blank">Live Demo <i class="fas fa-external-link-alt"></i></a>` : ''}
            </div>
        </div>
    `;
    return card;
}

function loadProjects(category = 'all') {
    const container = select('#projects-container');
    container.innerHTML = '';
    const filteredProjects = category === 'all'
        ? portfolioData.projects
        : portfolioData.projects.filter(p => p.category === category);

    filteredProjects.forEach(project => {
        const card = createProjectCard(project);
        container.appendChild(card);
    });
}

function createSkillCard(skill) {
    const card = document.createElement('div');
    card.classList.add('skill-card');
    card.innerHTML = `
        <div class="skill-icon">
            <i class="${skill.icon}"></i>
        </div>
        <div class="skill-name">${skill.name}</div>
        <div class="progress-bar-container">
            <div class="progress-bar" style="--progress-width: ${skill.progress}%;"></div>
        </div>
    `;
    return card;
}

function loadSkills() {
    const container = select('#skills-container');
    container.innerHTML = '';
    portfolioData.skills.forEach(skill => {
        container.appendChild(createSkillCard(skill));
    });
}

function createTimelineItem(item, index) {
    const div = document.createElement('div');
    div.classList.add('timeline-item', index % 2 === 0 ? 'right' : 'left');
    div.innerHTML = `
        <div class="timeline-content">
            <h3>${item.title}</h3>
            <p class="timeline-year">${item.year}</p>
            <p class="timeline-company">${item.company}</p>
            <p class="timeline-details">${item.details}</p>
        </div>
    `;
    return div;
}

function loadTimeline() {
    const container = select('#timeline-container');
    container.innerHTML = '';
    portfolioData.timeline.forEach((item, index) => {
        container.appendChild(createTimelineItem(item, index));
    });
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadSkills();
    loadTimeline();
});

// Project Filtering
const filterButtons = selectAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        const filter = e.target.dataset.filter;
        loadProjects(filter);
    });
});

// =======================================================
// Contact Form Validation
// =======================================================
const contactForm = select('#contact-form');
const formStatus = select('#form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    const name = select('#name');
    const email = select('#email');
    const message = select('#message');

    // Simple validation checks
    if (name.value.trim() === '') {
        showError(name, 'Name is required.');
        isValid = false;
    } else {
        hideError(name);
    }

    if (email.value.trim() === '') {
        showError(email, 'Email is required.');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
    } else {
        hideError(email);
    }

    if (message.value.trim() === '') {
        showError(message, 'Message cannot be empty.');
        isValid = false;
    } else {
        hideError(message);
    }

    if (isValid) {
        // If validation passes, you would integrate EmailJS here
        // Example:
        // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
        //     .then(() => {
        //         formStatus.textContent = "Message sent successfully!";
        //         formStatus.style.color = '#27ae60';
        //         contactForm.reset();
        //     }, (error) => {
        //         formStatus.textContent = "Failed to send message. Please try again later.";
        //         formStatus.style.color = '#e74c3c';
        //         console.error('EmailJS Error:', error);
        //     });
        
        // Placeholder for successful form submission
        formStatus.textContent = "Message sent successfully! (Note: This is a placeholder. Integrate EmailJS for real functionality.)";
        formStatus.style.color = '#27ae60';
        contactForm.reset();
    }
});

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    input.classList.add('invalid');
}

function hideError(input) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
    input.classList.remove('invalid');
}

// Set current year in the footer
select('#current-year').textContent = new Date().getFullYear();