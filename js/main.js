/**
 * KHADER BALLOUT - PORTFOLIO INTERACTIVITY & ANIMATIONS
 * Professional DevOps & Software Engineering Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initTypingAnimation();
  initTerminalTabs();
  initSkillsFilter();
  initCopyButtons();
  initScrollAnimations();
  initBackToTop();
});

/* ==========================================================================
   0. DARK / LIGHT THEME
   ========================================================================== */
function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const media = window.matchMedia('(prefers-color-scheme: light)');

  const apply = (theme) => {
    root.setAttribute('data-theme', theme);
    if (btn) {
      btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
  };

  apply(root.getAttribute('data-theme') || (media.matches ? 'light' : 'dark'));

  if (btn) {
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.classList.add('theme-transition');
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
      setTimeout(() => root.classList.remove('theme-transition'), 350);
    });
  }

  // Follow the OS setting until the visitor picks a theme manually
  media.addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (!saved) apply(e.matches ? 'light' : 'dark');
  });
}

/* ==========================================================================
   1. NAVBAR & MOBILE DRAWER
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Navbar on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking outside or clicking a nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
      }
    });
  }

  // ScrollSpy Active Link Tracking
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (matchingLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  });
}

/* ==========================================================================
   2. HERO TYPING EFFECT ANIMATION
   ========================================================================== */
function initTypingAnimation() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Kubernetes Architecture (CKA)',
    'Multi-Cloud AWS & Azure',
    'GitOps & Automated CI/CD',
    'Zero-Trust Security & Hardening',
    'Agentic AI Cluster Operations',
    'Full-Stack Observability (SRE)'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 85;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 85;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1800; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. HERO TERMINAL / DEVOPS WIDGET INTERACTION
   ========================================================================== */
function initTerminalTabs() {
  const tabs = document.querySelectorAll('.terminal-tabs .t-tab');
  const bodies = {
    'tab-cli': document.getElementById('tab-cli'),
    'tab-nodes': document.getElementById('tab-nodes'),
    'tab-ai': document.getElementById('tab-ai')
  };

  const tabList = Array.from(tabs);

  function activate(tab, focus) {
    tabList.forEach(t => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
    if (focus) tab.focus();

    const targetId = tab.getAttribute('data-tab');
    Object.keys(bodies).forEach(key => {
      if (bodies[key]) {
        bodies[key].style.display = (key === targetId) ? 'block' : 'none';
      }
    });
  }

  tabList.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tab, false));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabList[(i + 1) % tabList.length];
      else if (e.key === 'ArrowLeft') next = tabList[(i - 1 + tabList.length) % tabList.length];
      else if (e.key === 'Home') next = tabList[0];
      else if (e.key === 'End') next = tabList[tabList.length - 1];
      if (next) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });

  // Dynamic blinking live cursor text in CLI tab
  const liveCursor = document.getElementById('terminal-live-cursor');
  if (liveCursor) {
    const commands = [
      'kubectl get nodes -o wide',
      'argocd app sync production',
      'vault status --tls-skip-verify=false',
      'kagent run cluster-health-check'
    ];
    let cmdIdx = 0;
    setInterval(() => {
      cmdIdx = (cmdIdx + 1) % commands.length;
      liveCursor.textContent = commands[cmdIdx];
    }, 4500);
  }
}

/* ==========================================================================
   4. SKILLS FILTER MATRIX
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skills-grid .skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   5. COPY TO CLIPBOARD WITH TOAST NOTIFICATION
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast-notice');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
          btn.style.borderColor = 'var(--accent-emerald)';
          setTimeout(() => {
            btn.style.borderColor = '';
          }, 1500);
        }).catch(() => {
          // Fallback
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showToast(`Copied: ${textToCopy}`);
        });
      }
    });
  });
}

/* ==========================================================================
   7. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Animate level fill bars if present in the card
          const fills = entry.target.querySelectorAll('.skill-level-fill');
          fills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0';
            setTimeout(() => {
              fill.style.width = targetWidth;
            }, 100);
          });
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    elements.forEach(el => el.classList.add('revealed'));
  }
}

/* ==========================================================================
   9. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
