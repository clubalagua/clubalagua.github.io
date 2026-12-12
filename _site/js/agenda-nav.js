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
const languageSelect = document.getElementById('site-language');

function updateMenuLayout() {
  setMenu(false);
  if (!languageSelect) return;

  if (mobileNav.matches) {
    navigation.append(languageSelect);
  } else {
    menuToggle.before(languageSelect);
  }
}

mobileNav.addEventListener('change', updateMenuLayout);
updateMenuLayout();
mast.classList.add('nav-ready');

function resizeHeader() {
  const isCompact = mast.classList.contains('mast-compact');
  // Changing the sticky header's height can also shift the scroll position.
  const threshold = isCompact ? 60 : 120;
  mast.classList.toggle('mast-compact', window.scrollY > threshold);
}

window.addEventListener('scroll', resizeHeader, { passive: true });
resizeHeader();
