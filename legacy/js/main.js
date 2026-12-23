document.addEventListener('DOMContentLoaded', function () {
  // Theme persistence
  const saveTheme = (theme) => {
    localStorage.setItem('tcira-theme', theme);
    document.documentElement.dataset.theme = theme;
  };

  const loadTheme = () => {
    const savedTheme = localStorage.getItem('tcira-theme') || 'paper';
    document.documentElement.dataset.theme = savedTheme;
    return savedTheme;
  };

  // Apply saved theme on load
  const savedTheme = loadTheme();

  // Force re-apply to ensure CSS variables are resolved
  document.documentElement.dataset.theme = savedTheme;

  // Theme toggle handler
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = document.documentElement.dataset.theme;
      const newTheme = currentTheme === 'paper' ? 'winter' : 'paper';
      saveTheme(newTheme);
    });
  }

  // Waveform draw logic
  const waveformPath = document.querySelector('.waveform-path');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && waveformPath) {
    // Trigger the waveform animation on load
    waveformPath.style.strokeDashoffset = '1000';
    // Force reflow to start animation
    waveformPath.style.animationPlayState = 'running';
  }

  // Intersection Observer for scroll reveal
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
});