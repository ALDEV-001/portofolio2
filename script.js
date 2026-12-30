document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. Menu mobile
  --------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     2. Délai des lignes du schéma héro (data-delay -> --d)
  --------------------------------------------------------- */
  document.querySelectorAll('.wire').forEach(wire => {
    const delay = wire.getAttribute('data-delay') || 0;
    wire.style.setProperty('--d', delay);
  });

  /* ---------------------------------------------------------
     3. Révélation au défilement
  --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    '.section > .eyebrow, .section > h2, .apropos-grid, .skill-card, .project-card, ' +
    '.timeline li, .experience-item, .badge-card, .contact-info, .contact-form'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     4. Barres de compétences animées
  --------------------------------------------------------- */
  const skillItems = document.querySelectorAll('.skill-bars li');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillItems.forEach(item => skillObserver.observe(item));

  /* ---------------------------------------------------------
     5. Lien de navigation actif selon la section visible
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => navObserver.observe(section));

  /* ---------------------------------------------------------
     6. Formulaire de contact (validation front-end uniquement)
  --------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      feedback.textContent = 'Merci de remplir tous les champs.';
      feedback.style.color = '#F2A93C';
      return;
    }
    if (!emailPattern.test(email)) {
      feedback.textContent = "Merci d'indiquer une adresse email valide.";
      feedback.style.color = '#F2A93C';
      return;
    }

    // Aucun back-end n'est branché ici : à connecter à votre service d'envoi
    // (formulaire mailto, API, service tiers type Formspree, etc.)
    feedback.textContent = `Merci ${name}, votre message a bien été préparé. (Branchez un service d'envoi pour le transmettre réellement.)`;
    feedback.style.color = '#7CC98A';
    form.reset();
  });

});
