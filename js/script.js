/* ==========================================================================
   Kanhaiya Portfolio — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initProjectFilter();
  initMoreProjectsPagination();
  initContactForm();
  initSubtleCursor();
});

/**
 * Sticky navbar transition & active section highlighting
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (window.scrollY > 16) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * Mobile dropdown navigation with accessible states
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!menuToggle || !mobileMenu) return;

  const mobileLinks = mobileMenu.querySelectorAll('a');

  const setMenuState = (open) => {
    menuToggle.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.classList.contains('is-open')) {
      setMenuState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && menuToggle.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

/**
 * Fade-in and slide-up animations on scroll
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up');
  if (!revealElements.length) return;

  // Apply subtle stagger to sibling cards in grids
  document.querySelectorAll('.skills-grid, .projects-grid').forEach((grid) => {
    const items = grid.querySelectorAll('.reveal-up');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 55, 280)}ms`;
    });
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Project category filter (Selected work & builds)
 */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/**
 * More Projects — 4-per-page pagination without page reload
 */
const MORE_PROJECTS_DATA = [
  {
    title: 'WeatherPulse Dashboard',
    year: '2025',
    desc: 'Minimal weather forecast app with city search, 5-day outlook cards, and unit toggle built with OpenWeather API.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'TaskFlow Kanban',
    year: '2025',
    desc: 'Lightweight task board supporting drag-and-drop columns, priority tags, and persistent localStorage state.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'FinTrack Expense UI',
    year: '2025',
    desc: 'Personal budget tracker with category filters, monthly spending summary, and clean responsive tables.',
    tech: ['HTML', 'Bootstrap', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'TypeSprint Speed Test',
    year: '2025',
    desc: 'Real-time typing speed and accuracy tester with WPM calculation, live error highlighting, and timer modes.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'NotePad Markdown',
    year: '2024',
    desc: 'Split-pane markdown editor with instant live preview, copy-to-clipboard, and auto-saved drafts.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'QuizCraft App',
    year: '2024',
    desc: 'Interactive timed quiz interface with progress bar, instant answer feedback, and final score breakdown.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'LinkVault Bookmarks',
    year: '2024',
    desc: 'Clean bookmark manager for saving developer resources with instant keyword search and tag filtering.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'StudioGrid Landing',
    year: '2024',
    desc: 'Editorial architecture studio landing page crafted with CSS Grid, fluid typography, and smooth scroll.',
    tech: ['HTML', 'CSS', 'jQuery'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'PassGen Vault',
    year: '2024',
    desc: 'Client-side password generator with customizable length, symbol rules, and strength meter.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'ColorBox Palette Tool',
    year: '2024',
    desc: 'Curated UI color palette generator with one-click HEX copy and WCAG contrast ratio preview.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'InvoiceLite Builder',
    year: '2024',
    desc: 'Browser-based freelance invoice generator with live tax calculation and clean print-ready PDF layout.',
    tech: ['HTML', 'Bootstrap', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
  {
    title: 'FocusTimer Pomodoro',
    year: '2024',
    desc: 'Distraction-free Pomodoro timer with custom work/break intervals, session counter, and audio chime.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://kanhaiyacodrr.github.io/',
    github: 'https://github.com/kanhaiyaCodrr',
  },
];

function initMoreProjectsPagination() {
  const grid = document.getElementById('moreProjectsGrid');
  const paginationEl = document.getElementById('moreProjectsPagination');
  const counterEl = document.getElementById('moreProjectsCounter');
  if (!grid || !paginationEl) return;

  const perPage = 4;
  const total = MORE_PROJECTS_DATA.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  let currentPage = 1;

  const createProjectCard = (item, index) => {
    const article = document.createElement('article');
    article.className = 'project-card is-visible is-page-enter';
    article.style.animationDelay = `${index * 60}ms`;

    const techItems = item.tech.map((t) => `<li>${t}</li>`).join('');

    article.innerHTML = `
      <div class="project-body">
        <div class="project-top">
          <h3 class="project-title">${item.title}</h3>
          <span class="project-year">${item.year}</span>
        </div>
        <p class="project-desc">${item.desc}</p>
        <ul class="tech-list" aria-label="Technologies used">${techItems}</ul>
        <div class="project-links">
          <a href="${item.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
            <span>Live Demo</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <a href="${item.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">
            <span>GitHub</span>
          </a>
        </div>
      </div>
    `;
    return article;
  };

  const renderPagination = () => {
    paginationEl.innerHTML = '';

    const createBtn = (label, page, { disabled = false, active = false, ariaLabel = '' } = {}) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `page-btn${active ? ' active' : ''}`;
      btn.textContent = label;
      btn.disabled = disabled;
      if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
      if (active) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', () => {
        if (page === currentPage || disabled) return;
        currentPage = page;
        renderPage(true);
      });
      return btn;
    };

    paginationEl.appendChild(
      createBtn('← Previous', currentPage - 1, {
        disabled: currentPage === 1,
        ariaLabel: 'Previous projects page',
      })
    );

    for (let p = 1; p <= totalPages; p += 1) {
      paginationEl.appendChild(
        createBtn(String(p), p, {
          active: p === currentPage,
          ariaLabel: `Projects page ${p}`,
        })
      );
    }

    paginationEl.appendChild(
      createBtn('Next →', currentPage + 1, {
        disabled: currentPage === totalPages,
        ariaLabel: 'Next projects page',
      })
    );
  };

  const renderPage = (scrollIntoView = false) => {
    const start = (currentPage - 1) * perPage;
    const end = Math.min(start + perPage, total);
    const items = MORE_PROJECTS_DATA.slice(start, end);

    grid.innerHTML = '';
    items.forEach((item, idx) => {
      grid.appendChild(createProjectCard(item, idx));
    });

    if (counterEl) {
      counterEl.textContent = `Showing ${start + 1}–${end} of ${total} projects`;
    }

    renderPagination();

    if (scrollIntoView) {
      const section = document.getElementById('more-projects');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  renderPage(false);
}

/**
 * Contact form validation & Netlify Forms submission
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    status.className = 'form-status';

    if (!name || !email || !message) {
      status.textContent = 'Please fill in your name, email, and message.';
      status.classList.add('is-error');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      status.textContent = 'Please enter a valid email address.';
      status.classList.add('is-error');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    status.textContent = 'Sending your message...';

    try {
      const formData = new FormData(form);
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      status.textContent = `Thanks, ${name}! Your message has been sent.`;
      status.classList.add('is-success');
      form.reset();
    } catch {
      status.textContent =
        'Could not send message right now. Please try Email Me or WhatsApp.';
      status.classList.add('is-error');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/**
 * Subtle custom cursor for desktop fine-pointer devices
 */
function initSubtleCursor() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let hasMoved = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    if (!hasMoved) {
      ringX = mouseX;
      ringY = mouseY;
      hasMoved = true;
      document.body.classList.add('cursor-visible');
    }
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible');
    hasMoved = false;
  });

  const interactiveSelector = 'a, button, input, textarea, .skill-card, .project-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  };

  requestAnimationFrame(animateRing);
}
