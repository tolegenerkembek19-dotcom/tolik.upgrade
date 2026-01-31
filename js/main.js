// REVEAL ANIMATION
const items = document.querySelectorAll('.reveal,.intro');
const obs = new IntersectionObserver(entries => {
  entries.forEach(i => { if(i.isIntersecting) i.target.classList.add('active'); });
}, {threshold:.2});
items.forEach(i => obs.observe(i));

// SCROLL PROGRESS BAR
const progress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progress.style.width = scrolled + '%';
});
