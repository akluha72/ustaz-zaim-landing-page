// =============================================
// NAVBAR.JS — Shared navbar logic
// =============================================

// Scrolled class
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// Hamburger menu
const hamburger = document.getElementById('navbar-hamburger');
const navbarActions = document.getElementById('navbar-actions');

if (hamburger && navbarActions) {
  const closeMenu = () => {
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    navbarActions.classList.remove('is-open');
  };

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navbarActions.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navbarActions.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) closeMenu();
  });
}
