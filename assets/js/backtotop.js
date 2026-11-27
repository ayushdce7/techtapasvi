/* ---------- Navbar shadow + back-to-top ---------- */
const nav = document.getElementById('mainNav');
const toTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));