/* ===============================
   CONFIG
================================ */
const FORM_ENDPOINT = "https://formspree.io/f/xdaeplwd";

// ============ CURSOR ============
const cursor = document.querySelector('.cursor');
const ring = document.querySelector('.cursor-ring');
if (cursor && ring) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top = e.clientY + 'px';
    }, 60);
  });
  document.querySelectorAll('a,button,.filter-btn,.gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '52px'; ring.style.height = '52px'; cursor.style.opacity = '0'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '32px'; ring.style.height = '32px'; cursor.style.opacity = '1'; });
  });
}

// ============ NAV SCROLL ============
const nav = document.querySelector('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  });
}

// ============ HAMBURGER ============
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ============ REVEAL ON SCROLL ============
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============ COUNTER ANIMATION ============
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      let start = 0;
      const duration = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ============ GALLERY FILTER ============
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.type === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ============ FORM SUBMIT ============


const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot anti-spam
    const honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value.trim() !== "") return;

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    // i18n safe (sans optional chaining pour compat)
    const lang = (window.I18N && I18N.current) ? I18N.current : 'fr';
    const t = (window.translations && window.translations[lang]) ? window.translations[lang] : null;
    const sentText = (t && t['btn.sent']) ? t['btn.sent'] : '✓ Envoyé!';
    const sendText = (t && t['btn.send']) ? t['btn.send'] : originalText;

    btn.disabled = true;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      });

      if (!res.ok) throw new Error("Form submit failed: " + res.status);

      btn.textContent = sentText;
      btn.style.background = '#4ade80';
      form.reset();
    } catch (err) {
      console.error(err);
      btn.textContent = "Erreur. Réessayer";
      btn.style.background = '#ff6b6b';
    } finally {
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = sendText;
        btn.style.background = '';
      }, 3000);
    }
  });
}

  function injectSharedComponents(activePage) {
  // Stop si déjà injecté
  if (document.body.dataset.sharedInjected === "1") return;
  document.body.dataset.sharedInjected = "1";

 
}

