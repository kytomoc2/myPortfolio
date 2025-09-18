// Animate on scroll
function animateOnScroll() {
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    const position = el.getBoundingClientRect();
    if (position.top < window.innerHeight - 100) {
      el.classList.add('animated');
    }
  });
}

// Animate progress bars
function animateProgressBars() {
  document.querySelectorAll('.progress-bar').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = width; }, 300);
  });
}

// Navbar style on scroll
function updateNavbar() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-sm');
  } else {
    navbar.classList.remove('shadow-sm');
  }
}

// Initialize on load
window.addEventListener('load', () => {
  animateOnScroll();
  animateProgressBars();
  updateNavbar();
});

// On scroll
window.addEventListener('scroll', () => {
  animateOnScroll();
  updateNavbar();
});

// Smooth scrolling
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
