// theme.js
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const body = document.body;
  const STORAGE_KEY = 'themePreference';

  const applyTheme = (theme) => {
    if (theme === 'light') {
      body.classList.add('light-mode');
    } else {
      body.classList.remove('light-mode');
    }
    // Swap icons: moon = dark, sun = light
    const sun = toggleBtn.querySelector('.sun');
    const moon = toggleBtn.querySelector('.moon');
    if (sun && moon) {
      sun.style.display = (theme === 'light') ? 'inline' : 'none';
      moon.style.display = (theme === 'dark') ? 'inline' : 'none';
    }
  };

  // Load saved / default to DARK
  let saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    saved = 'dark';
  }
  applyTheme(saved);


  toggleBtn.addEventListener('click', () => {
    const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
  });
});
