// Fade-in sections on scroll
const sections = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      section.classList.add('visible');
    }
  });
});

// Animate skill bars
const skillBars = document.querySelectorAll('.skill-bar span');
window.addEventListener('scroll', () => {
  skillBars.forEach(bar => {
    const barTop = bar.getBoundingClientRect().top;
    if (barTop < window.innerHeight - 50) {
      bar.style.width = bar.dataset.skill + '%';
    }
  });
});
