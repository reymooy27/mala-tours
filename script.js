// MALA Tours — script.js
document.addEventListener('DOMContentLoaded', () => {

  // NAV scroll effect
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  });

  // MOBILE nav toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('active');
  });

  // Close mobile nav on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('active');
    });
  });

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // CONTACT FORM → WhatsApp
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get('name') || '';
      const phone = fd.get('phone') || '';
      const pkg = fd.get('package') || '';
      const msg = fd.get('message') || '';

      let waMsg = `Halo MALA Tours! 👋\n\n`;
      waMsg += `Nama: ${name}\n`;
      if (phone) waMsg += `WA: ${phone}\n`;
      if (pkg) {
        const pkgNames = {
          diving: '🤿 Diving Adventure',
          island: '🏝️ Island Hopping',
          cultural: '🎭 Cultural Heritage',
          custom: '✨ Custom Trip'
        };
        waMsg += `Paket: ${pkgNames[pkg] || pkg}\n`;
      }
      if (msg) waMsg += `\n${msg}`;

      const encoded = encodeURIComponent(waMsg);
      window.open(`https://wa.me/6281289989898?text=${encoded}`, '_blank');
    });
  }

  // INTERSECTION OBSERVER — fade in on scroll
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply to sections
  document.querySelectorAll('.about, .packages, .gallery, .reviews, .contact').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

});
