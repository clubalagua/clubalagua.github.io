const mast = document.querySelector('.mast');
const menuToggle = mast.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

mast.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

const mobileNav = window.matchMedia('(max-width: 860px)');
mobileNav.addEventListener('change', () => setMenu(false));
mast.classList.add('nav-ready');

function resizeHeader() {
  mast.classList.toggle('mast-compact', window.scrollY > 100);
}

window.addEventListener('scroll', resizeHeader, { passive: true });
resizeHeader();
