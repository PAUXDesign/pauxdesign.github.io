(() => {
  const stylesheet = document.getElementById('theme-dark-styles');
  const storageKey = 'paux-color-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  const buttons = [];
  let status;
  let storageError = false;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (error) {
    storageError = true;
    console.warn('Unable to read the saved color theme.', error);
  }

  function applyTheme() {
    stylesheet.media = preference === 'dark' ? 'screen' :
      preference === 'light' ? 'not all' : '(prefers-color-scheme: dark)';
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.theme === preference));
    });
  }

  function setTheme(theme) {
    preference = theme;
    applyTheme();
    try {
      localStorage.setItem(storageKey, theme);
      storageError = false;
    } catch (error) {
      storageError = true;
      console.warn('Unable to save the color theme.', error);
    }
    status.textContent = storageError ? 'Theme preference could not be saved.' : '';
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const footer = document.querySelector('.footer-right');
    if (!footer) return;

    const control = document.createElement('div');
    control.className = 'theme-control';
    const options = document.createElement('div');
    options.className = 'theme-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', 'Color theme');

    [
      ['light', 'Light mode', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'],
      ['dark', 'Dark mode', '<path d="M20.9 13A8.5 8.5 0 0 1 11 3.1a8.5 8.5 0 1 0 9.9 9.9Z"/>'],
      ['system', 'System mode', '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/>']
    ].forEach(([theme, label, icon]) => {
      const button = document.createElement('button');
      button.className = 'theme-toggle';
      button.type = 'button';
      button.dataset.theme = theme;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
      button.addEventListener('click', () => setTheme(theme));
      buttons.push(button);
      options.appendChild(button);
    });

    status = document.createElement('span');
    status.className = 'theme-status';
    status.setAttribute('role', 'status');
    status.textContent = storageError ? 'Theme preference could not be saved.' : '';
    control.append(options, status);
    footer.appendChild(control);
    applyTheme();
  });

  systemTheme.addEventListener('change', () => {
    if (preference === 'system') applyTheme();
  });

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'system';
    applyTheme();
  });
})();
