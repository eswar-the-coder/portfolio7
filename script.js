const toggleButton = document.getElementById('menu-toggle');
const nav = document.getElementById('site-nav');
const year = document.getElementById('year');

if (toggleButton && nav) {
  toggleButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}
