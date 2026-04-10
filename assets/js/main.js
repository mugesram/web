/* ============================================
   NAVBAR — Scroll shadow + Active link
   ============================================ */
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-resume)');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');

// Shadow on scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// Active link based on current page
const currentPage = location.pathname.split('/').pop() || 'index.html';
navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('mobile-open');
  });

  // Close on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('mobile-open');
    });
  });
}

/* ============================================
   TYPING ANIMATION
   ============================================ */
function initTyping() {
  const el = document.querySelector('.typing-text');
  if (!el) return;

  const phrases = JSON.parse(el.dataset.phrases || '[]');
  if (phrases.length === 0) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex--);
    } else {
      el.textContent = current.substring(0, charIndex++);
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length + 1) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

initTyping();

/* ============================================
   SCROLL FADE-IN (IntersectionObserver)
   ============================================ */
const fadeElements = document.querySelectorAll('.fade-in');

if (fadeElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  fadeElements.forEach(el => observer.observe(el));
}

/* ============================================
   STATS COUNTER ANIMATION
   ============================================ */
const statNumbers = document.querySelectorAll('.stat-number');

if (statNumbers.length > 0) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          let current = 0;
          const duration = 1500;
          const step = Math.ceil(target / (duration / 30));

          const counter = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(counter);
            }
            el.textContent = current + '+';
          }, 30);

          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));
}

/* ============================================
   BACK TO TOP
   ============================================ */
const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   BIBTEX TOGGLE (Publications)
   ============================================ */
document.querySelectorAll('.btn-bibtex').forEach(btn => {
  btn.addEventListener('click', () => {
    const block = btn.closest('.pub-card').querySelector('.bibtex-block');
    if (block) {
      block.classList.toggle('show');
      btn.textContent = block.classList.contains('show') ? 'Hide BibTeX' : 'BibTeX';
    }
  });
});

/* ============================================
   PROJECT CATEGORY FILTER (Portfolio)
   ============================================ */
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.dataset.category;

    projectCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = '';
        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  });
});

/* ============================================
   CONTACT FORM (EmailJS placeholder)
   ============================================ */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.querySelector('.form-status');

    // TODO: Replace with actual EmailJS integration
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm, 'YOUR_PUBLIC_KEY')
    //   .then(() => { ... })
    //   .catch(() => { ... });

    // Demo success message
    status.textContent = 'Message sent successfully! I\'ll get back to you soon.';
    status.className = 'form-status success';
    contactForm.reset();

    setTimeout(() => { status.className = 'form-status'; }, 5000);
  });
}
