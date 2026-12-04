let saved;
try { saved = localStorage.getItem('theme'); } catch {}
if (saved) {
  const radio = document.getElementById(saved);
  if (radio) radio.checked = true;
}
document.querySelectorAll('input[name="theme"]').forEach(radio => {
  radio.addEventListener('change', () => {
    try { localStorage.setItem('theme', radio.id); } catch {}
  });
});

// Highlight current section
const links = document.querySelectorAll('.nav__links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a =>
      a.classList.toggle('is-active', a.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));
