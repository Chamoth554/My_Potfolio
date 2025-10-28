// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Parallax effect for orbs
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// Add stagger animation to skill cards
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// Add stagger animation to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
});

// Project Data with Details
const projectDetails = {
    'digital-logbook': {
        title: 'Digital Logbook System',
        description: 'A comprehensive internship and training tracking platform designed to streamline progress monitoring, task management, and performance analytics. This system provides a centralized hub for students to log their daily activities, tasks, and achievements while enabling supervisors to track progress, provide feedback, and generate detailed reports.',
        tags: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind', 'Next.js'],
        screenshots: [
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop'
        ],
        features: [
            'Real-time task tracking and progress monitoring',
            'Interactive dashboard with analytics and charts',
            'Role-based access control for students and supervisors',
            'Automated report generation and export functionality',
            'Comment and feedback system for collaboration',
            'Attendance tracking with calendar integration',
            'Document upload and management system',
            'Email notifications for important updates'
        ]
    },
    'bus-booking': {
        title: 'Bus Booking System',
        description: 'An online bus ticket reservation platform that revolutionizes the way passengers book their journeys. The system features real-time seat availability, intelligent route management, and seamless payment gateway integration to provide users with a hassle-free booking experience.',
        tags: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
        screenshots: [
            'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&h=400&fit=crop'
        ],
        features: [
            'Real-time seat selection with interactive seating chart',
            'Multiple payment options including credit card and mobile wallets',
            'Route search with filters for date, time, and bus type',
            'Dynamic pricing based on demand and availability',
            'Booking history and ticket management',
            'QR code based ticket verification',
            'SMS and email confirmation of bookings',
            'Admin panel for bus operators to manage routes and schedules'
        ]
    },
    'school-management': {
        title: 'School Management System',
        description: 'A complete ERP solution designed specifically for educational institutions. This comprehensive platform manages every aspect of school operations including student enrollment, teacher management, class scheduling, attendance tracking, grade management, and parent-teacher communication.',
        tags: ['React', 'Node.js', 'Docker', 'MongoDB', 'Express'],
        screenshots: [
            'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop'
        ],
        features: [
            'Student information management with enrollment tracking',
            'Teacher and staff management module',
            'Automated attendance tracking with biometric integration',
            'Grade and exam management system',
            'Timetable generation and class scheduling',
            'Parent portal for monitoring student progress',
            'Fee management and payment tracking',
            'Library management with book issuing system',
            'Transport management for school buses',
            'Event calendar and announcement system'
        ]
    }
};

// Toggle between Ongoing and Finished Projects
const toggleButtons = document.querySelectorAll('.toggle-btn');
const allProjectCards = document.querySelectorAll('.project-card');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        toggleButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        // Filter projects
        allProjectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Modal Functionality
const modal = document.getElementById('projectModal');
const closeModal = document.querySelector('.close-modal');

// Open modal when "View Details" is clicked
document.querySelectorAll('.view-details-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const projectCard = e.target.closest('.project-card');
        const projectId = projectCard.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project) {
            // Populate modal with project details
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            
            // Add tags
            const tagsContainer = document.getElementById('modalTags');
            tagsContainer.innerHTML = '';
            project.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = tag;
                tagsContainer.appendChild(tagElement);
            });
            
            // Add screenshots
            const screenshotsGrid = document.getElementById('screenshotsGrid');
            screenshotsGrid.innerHTML = '';
            project.screenshots.forEach(screenshot => {
                const screenshotItem = document.createElement('div');
                screenshotItem.className = 'screenshot-item';
                screenshotItem.innerHTML = `<img src="${screenshot}" alt="Project Screenshot">`;
                screenshotsGrid.appendChild(screenshotItem);
            });
            
            // Add features
            const detailsContainer = document.getElementById('modalDetails');
            detailsContainer.innerHTML = '<h3>Key Features</h3><ul></ul>';
            const featuresList = detailsContainer.querySelector('ul');
            project.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });
            
            // Show modal
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});