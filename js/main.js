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
  initContactForm();
  initScrollAnimations();
  initQuickCV();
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

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = tab.getAttribute('data-tab');
      Object.keys(bodies).forEach(key => {
        if (bodies[key]) {
          bodies[key].style.display = (key === targetId) ? 'block' : 'none';
        }
      });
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
   6. INTERACTIVE CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.');
      return;
    }

    // Compose mailto link so the user can send directly from their mail client if needed
    const mailtoUrl = `mailto:khader.ballout16@gmail.com?subject=${encodeURIComponent(subject || 'Inquiry from Portfolio')}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    // Show instant success feedback
    showToast(`Thank you, ${name}! Launching email client...`);

    setTimeout(() => {
      window.location.href = mailtoUrl;
      form.reset();
    }, 1200);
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
   8. QUICK CV VIEW / DOWNLOAD MODAL
   ========================================================================== */
function initQuickCV() {
  const cvBtn = document.getElementById('btn-quick-cv');
  if (!cvBtn) return;

  cvBtn.addEventListener('click', () => {
    // Create an elegant print-ready preview window or offer PDF print
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow popups to view & print your CV.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Khader Ballout - CV / Resume</title>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: 'Plus Jakarta Sans', sans-serif; color: #1e293b; background: #fff; padding: 2.5rem; line-height: 1.6; }
          .header { border-bottom: 2px solid #0284c7; padding-bottom: 1.5rem; margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: flex-end; }
          h1 { font-size: 2.2rem; color: #0f172a; text-transform: uppercase; letter-spacing: -0.02em; }
          .subtitle { font-size: 1.1rem; color: #0284c7; font-weight: 700; margin-top: 0.25rem; }
          .contact { font-size: 0.9rem; color: #475569; text-align: right; line-height: 1.6; }
          .section { margin-bottom: 1.8rem; }
          h2 { font-size: 1.15rem; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.35rem; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; }
          .job { margin-bottom: 1.2rem; }
          .job-head { display: flex; justify-content: space-between; font-weight: 700; font-size: 1rem; color: #0f172a; }
          .job-meta { color: #0284c7; font-weight: 600; font-size: 0.92rem; margin-bottom: 0.4rem; }
          ul { padding-left: 1.25rem; font-size: 0.9rem; color: #334155; }
          li { margin-bottom: 0.35rem; }
          .badge { display: inline-block; background: #e0f2fe; color: #0369a1; padding: 0.2rem 0.55rem; border-radius: 4px; font-size: 0.85rem; font-family: 'JetBrains Mono', monospace; font-weight: 600; margin: 0.2rem; }
          @media print {
            body { padding: 1.5cm; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 1.5rem; display: flex; gap: 1rem; align-items: center;">
          <button onclick="window.print()" style="background: #0284c7; color: #fff; padding: 0.6rem 1.2rem; border-radius: 6px; border: none; font-weight: 700; cursor: pointer;">Print / Save as PDF</button>
          <span style="font-size: 0.9rem; color: #64748b;">Use browser "Save as PDF" to download a clean resume file.</span>
        </div>

        <div class="header">
          <div>
            <h1>Khader Ballout</h1>
            <div class="subtitle">Software Engineer &amp; DevOps Specialist</div>
            <div style="font-size: 0.9rem; color: #64748b; margin-top: 0.25rem;">Certified Kubernetes Administrator (CKA) | CompTIA Security+</div>
          </div>
          <div class="contact">
            <div>+970 568 198 635</div>
            <div>khader.ballout16@gmail.com</div>
            <div>linkedin.com/in/khader-ballout-8944891b2</div>
            <div>Bethlehem, Palestine</div>
          </div>
        </div>

        <div class="section">
          <h2>Professional Summary</h2>
          <p style="font-size: 0.92rem; color: #334155;">
            Experienced Software and DevOps Engineer with deep expertise across AWS, Microsoft Azure, Kubernetes container orchestration, and GitOps deployments. Proven track record in system hardening (CIS, Vault, OPA Gatekeeper), continuous observability (Prometheus, Grafana, OpenTelemetry), and integrating Agentic AI tools to automate complex engineering operations.
          </p>
        </div>

        <div class="section">
          <h2>Work Experience</h2>
          
          <div class="job">
            <div class="job-head">
              <span>DevOps Engineer</span>
              <span>October/2025 - Present</span>
            </div>
            <div class="job-meta">R365 - Remote (Through Foothills)</div>
            <ul>
              <li>Managed multi-cloud environments across AWS and Microsoft Azure.</li>
              <li>Orchestrated GitLab CI/CD pipelines and declarative GitOps workflows with ArgoCD and Helm.</li>
              <li>Architected comprehensive observability stacks utilizing Prometheus, Grafana, OpenTelemetry, OpenSearch, and Elasticsearch.</li>
              <li>Configured Secret Store CSI with Azure Key Vault for enterprise-grade secret isolation.</li>
              <li>Implemented Kubernetes Application Gateway for high-availability ingress.</li>
              <li>Deployed Kagent AI agents in Kubernetes clusters and leveraged Claude &amp; OpenCode for automated workflows.</li>
            </ul>
          </div>

          <div class="job">
            <div class="job-head">
              <span>DevOps Engineer</span>
              <span>August/2022 - September/2025</span>
            </div>
            <div class="job-meta">Nokia - Remote (Through Exalt)</div>
            <ul>
              <li>Contributed to Nokia Container Services (NCS) with system hardening and secure Linux engineering.</li>
              <li>Enforced CIS Benchmarks and conducted vulnerability analysis with Nmap.</li>
              <li>Automated TLS encryption and certificate lifecycles via cert-manager.</li>
              <li>Secured ETCD secrets with HashiCorp Vault; enforced compliance policies via OPA Gatekeeper.</li>
              <li>Built and managed CI/CD pipelines with Jenkins, ArgoCD, and Ansible automation.</li>
            </ul>
          </div>

          <div class="job">
            <div class="job-head">
              <span>Advanced Python Training</span>
              <span>April/2023 - May/2023</span>
            </div>
            <div class="job-meta">Gaza Sky Geeks</div>
            <ul>
              <li>Advanced Object-Oriented Programming (OOP), modular design, and custom decorators.</li>
              <li>Data manipulation and analysis using NumPy and pandas.</li>
            </ul>
          </div>

          <div class="job">
            <div class="job-head">
              <span>DevOps Engineer Internship</span>
              <span>June/2021 - August/2021</span>
            </div>
            <div class="job-meta">Exalt Technologies</div>
            <ul>
              <li>Built GitHub-triggered Jenkins CI/CD deployment pipelines.</li>
              <li>Developed custom Python modules integrated with Ansible playbooks for automated server fleets.</li>
            </ul>
          </div>
        </div>

        <div class="section">
          <h2>Certifications</h2>
          <div>
            <span class="badge">CKA (Certified Kubernetes Administrator) - CNCF / Linux Foundation</span>
            <span class="badge">CompTIA Security+ - CompTIA</span>
          </div>
        </div>

        <div class="section">
          <h2>Education</h2>
          <div class="job">
            <div class="job-head">
              <span>Bethlehem University - Palestine, Bethlehem</span>
              <span>2018 - 2022</span>
            </div>
            <div class="job-meta">Bachelor of Software Engineering (Cum GPA: 3.69 / 4.00)</div>
          </div>
          <div class="job">
            <div class="job-head">
              <span>Terra Sancta School - Palestine, Bethlehem</span>
              <span>2011 - 2018</span>
            </div>
            <div class="job-meta">High School / Al Enjaz (89.6%)</div>
          </div>
        </div>

        <div class="section">
          <h2>Publication</h2>
          <p style="font-size: 0.9rem; color: #334155;">
            <strong>Odeh, S., Al Rajab, M., Natsheh, J., Zahran, I., Ballout, K., &amp; Obaid, M. (2025).</strong> LEADOW: An empowering indoor navigation system for individuals with visual impairments using Bluetooth beacons and audio guidance. In <em>Optimization and Data Science in Industrial Engineering (ODSIE 2023)</em> (pp. 52–66). Springer.
          </p>
        </div>

        <div class="section">
          <h2>Key Skills &amp; Technologies</h2>
          <p style="font-size: 0.88rem; color: #475569; line-height: 1.8;">
            <strong>Cloud &amp; Orchestration:</strong> Kubernetes, Docker, Helm, AWS, Microsoft Azure, ArgoCD, GitOps<br>
            <strong>CI/CD &amp; Config:</strong> GitLab CI, Jenkins, Ansible, Bash Scripting, Linux System Administration<br>
            <strong>Security:</strong> HashiCorp Vault, OPA Gatekeeper, cert-manager, Secret Store CSI, CIS Benchmarks<br>
            <strong>Observability:</strong> Prometheus, Grafana, OpenTelemetry, OpenSearch, Elasticsearch, CloudWatch<br>
            <strong>AI &amp; Automation:</strong> Agentic AI (Claude, OpenCode, Kagent AI), n8n Automation Workflows<br>
            <strong>Languages:</strong> Python, Bash, English (Fluent), Arabic (Native)
          </p>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    showToast('CV preview loaded in a new tab.');
  });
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
