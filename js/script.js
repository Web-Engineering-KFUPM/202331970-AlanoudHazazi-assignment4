document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode & LocalStorage
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Light Mode';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');

        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });

    // 2. Live Search & Filter Projects
    const searchInput = document.getElementById('project-search');
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-projects');
    const projectGrid = document.getElementById('project-grid');
    const noProjectsMsg = document.getElementById('no-projects-message');

    function filterAndSortProjects() {
        const query = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        const sortOrder = sortSelect.value;
        const cards = Array.from(projectGrid.querySelectorAll('.project-card'));

        cards.sort((a, b) => {
            const dateA = a.getAttribute('data-date');
            const dateB = b.getAttribute('data-date');
            return sortOrder === 'newest' 
                ? dateB.localeCompare(dateA) 
                : dateA.localeCompare(dateB);
        });

        let visibleCount = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const category = card.getAttribute('data-category');

            const matchesSearch = title.includes(query) || description.includes(query);
            const matchesCategory = (selectedCategory === 'all') || (category === selectedCategory);

            projectGrid.appendChild(card);

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (visibleCount === 0) {
            noProjectsMsg.classList.remove('hidden-message');
        } else {
            noProjectsMsg.classList.add('hidden-message');
        }
    }
    if (searchInput && categoryFilter && sortSelect) {
        searchInput.addEventListener('input', filterAndSortProjects);
        categoryFilter.addEventListener('change', filterAndSortProjects);
        sortSelect.addEventListener('change', filterAndSortProjects);
        filterAndSortProjects(); 
    }

// 3. GitHub REST API Integration (Safe DOM Construction)
    const githubUsername = 'pewvv';
    const githubContainer = document.getElementById('github-repos');
    const githubStatus = document.getElementById('github-status');

    async function fetchGitHubRepos() {
        try {
            const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
            if (!response.ok) {
                throw new Error(`GitHub API Error: ${response.status}`);
            }

            const repos = await response.json();
            if (repos.length === 0) {
                githubStatus.textContent = 'No public repositories found.';
                return;
            }

            githubStatus.classList.add('hidden-message');

            repos.forEach(repo => {
                const card = document.createElement('article');
                card.className = 'project-card';

                const infoWrapper = document.createElement('div');

                const titleEl = document.createElement('h3');
                titleEl.textContent = repo.name;

                const descEl = document.createElement('p');
                descEl.textContent = repo.description || 'No description provided for this repository.';

                infoWrapper.appendChild(titleEl);
                infoWrapper.appendChild(descEl);

                const footerWrapper = document.createElement('div');

                const metaEl = document.createElement('p');
                metaEl.className = 'repo-meta';
                const language = repo.language || 'Code';
                metaEl.textContent = `💻 ${language}  |  ⭐ ${repo.stargazers_count}`;

                const linkEl = document.createElement('a');
                linkEl.className = 'repo-link';
                linkEl.textContent = 'View on GitHub →';
                linkEl.target = '_blank';
                linkEl.rel = 'noopener noreferrer';

                if (repo.html_url && repo.html_url.startsWith('https://')) {
                    linkEl.href = repo.html_url;
                }

                footerWrapper.appendChild(metaEl);
                footerWrapper.appendChild(linkEl);

                card.appendChild(infoWrapper);
                card.appendChild(footerWrapper);
                githubContainer.appendChild(card);
            });
        } catch (error) {
            console.error('Failed to fetch GitHub repos:', error);
            githubStatus.textContent = '⚠️ Unable to load GitHub repositories right now. Please try again later.';
            githubStatus.classList.add('status-error');
        }
    }

    if (githubContainer) {
        fetchGitHubRepos();
    }

    
    // 4. Contact Form Validation & Feedback;
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    const formAlert = document.getElementById('form-alert');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            [nameError, emailError, messageError].forEach(el => el.textContent = '');
            [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('invalid'));
            formAlert.className = 'alert hidden-message';

            if (!nameInput.value.trim()) {
                nameError.textContent = 'Please enter your name.';
                nameInput.classList.add('invalid');
                isValid = false;
            }

            if (!emailInput.value.trim()) {
                emailError.textContent = 'Please enter your email address.';
                emailInput.classList.add('invalid');
                isValid = false;
            } else if (!validateEmail(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                emailInput.classList.add('invalid');
                isValid = false;
            }

            if (!messageInput.value.trim()) {
                messageError.textContent = 'Please enter a message.';
                messageInput.classList.add('invalid');
                isValid = false;
            }

            if (!isValid) {
                formAlert.textContent = 'Please fix the errors in the form above.';
                formAlert.className = 'alert alert-error';
                return;
            }

            submitBtn.disabled = true;
            btnText.textContent = 'Checking...';
            btnSpinner.classList.remove('hidden-message');
            setTimeout(() => {
                submitBtn.disabled = false;
                btnText.textContent = 'Validate Form';
                btnSpinner.classList.add('hidden-message');

                formAlert.textContent = 'Demo mode: Form validation passed! (No message was sent to a server.)';
                formAlert.className = 'alert alert-success';    

                contactForm.reset();
            }, 1500);
        });
    }
    
    
    // Visitor Time-on-Site Counter

    const timerDisplay = document.getElementById('visit-timer');
    let secondsElapsed = 0;

    if (timerDisplay) {
        setInterval(() => {
            secondsElapsed++;
            const minutes = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
            const seconds = (secondsElapsed % 60).toString().padStart(2, '0');
            timerDisplay.textContent = `${minutes}:${seconds}`;
        }, 1000);
    }

    // 6. Interactive Project Case-Study Modal (with Accessible Focus Management)
    const projectDetailsData = {
        silvernest: {
            category: 'Web Development • Oct 2026',
            title: 'SilverNest',
            problem: 'Independent seniors and busy family caregivers often struggle to coordinate reliable, non-medical daily errands and companionship.',
            solution: 'Built a collaborative web platform featuring structured task requests, proximity-based volunteer matching, and real-time status updates for family peace of mind.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express'],
            github: 'https://github.com/pewvv',
            linkLabel: 'Visit My GitHub Profile →'
        },
        clinic: {
            category: 'Java & Data Structures • Mar 2026',
            title: 'KFUPM Clinic System 2',
            problem: 'Managing patient queues, doctor schedules, and urgent medical cases requires fast lookup and strict priority handling.',
            solution: 'Engineered a Java command-line management system using custom Hash Tables for O(1) patient lookup, AVL Trees for sorted records, and Priority Heaps for urgent cases.',
            tech: ['Java', 'Hash Tables', 'AVL Trees', 'Priority Heaps', 'Queues'],
            github: 'https://github.com/pewvv',
            linkLabel: 'Visit My GitHub Profile →'
        },
        guardian: {
            category: 'AI & Data Validation • May 2026',
            title: 'Semantic Guardian 3',
            problem: 'Traditional form validation checks syntax (like empty fields) but misses logical contradictions across survey responses.',
            solution: 'Combined deterministic rule-based constraints with local LLM semantic reasoning to flag contradictory answers in real time.',
            tech: ['Python', 'Local LLM', 'Rule Engine', 'JSON Schema'],
            github: 'https://github.com/pewvv',
            linkLabel: 'Visit My GitHub Profile →'
        }
    };

    const modalOverlay = document.getElementById('project-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalProblem = document.getElementById('modal-problem');
    const modalSolution = document.getElementById('modal-solution');
    const modalTech = document.getElementById('modal-tech');
    const modalGithubLink = document.getElementById('modal-github-link');

    let previouslyFocusedElement = null;

    function openProjectModal(projectId) {
        const data = projectDetailsData[projectId];
        if (!data || !modalOverlay) return;

        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalProblem.textContent = data.problem;
        modalSolution.textContent = data.solution;
        modalGithubLink.href = data.github;
        modalGithubLink.textContent = data.linkLabel || 'Visit My GitHub Profile →';

        modalTech.textContent = '';
        data.tech.forEach(item => {
            const badge = document.createElement('span');
            badge.className = 'tech-tag';
            badge.textContent = item;
            modalTech.appendChild(badge);
        });

        previouslyFocusedElement = document.activeElement;

        modalOverlay.classList.remove('hidden-message');
        document.body.style.overflow = 'hidden';
        closeModalBtn.focus();
    }

    function closeProjectModal() {
        if (!modalOverlay) return;

        modalOverlay.classList.add('hidden-message');
        document.body.style.overflow = '';

        if (previouslyFocusedElement) {
            previouslyFocusedElement.focus();
        }
    }

    if (projectGrid) {
        projectGrid.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-project-id');
                if (projectId) {
                    openProjectModal(projectId);
                }
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeProjectModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modalOverlay || modalOverlay.classList.contains('hidden-message')) {
            return;
        }

        if (e.key === 'Escape') {
            closeProjectModal();
            return;
        }

        if (e.key === 'Tab') {
            const focusableElements = modalOverlay.querySelectorAll(
                'button:not([disabled]), a[href], input:not([disabled]), ' +
                'select:not([disabled]), textarea:not([disabled]), ' +
                '[tabindex]:not([tabindex="-1"])'
            );

            if (focusableElements.length === 0) {
                e.preventDefault();
                return;
            }

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
});