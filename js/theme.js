{
  const key = 'orze.theme';
  const themes = new Set(['teal', 'indigo', 'plum', 'amber', 'dark']);
  const root = document.documentElement;
  let selected = 'teal';

  try {
    const saved = localStorage.getItem(key);
    if (themes.has(saved)) selected = saved;
  } catch {
    // Storage can be unavailable for local files or restricted origins.
  }
  root.dataset.theme = selected;

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    const options = picker.querySelectorAll('input[name="theme"]');

    function syncSelection() {
      for (const option of options) option.checked = option.value === selected;
    }

    syncSelection();
    picker.disabled = false;
    window.addEventListener('pageshow', syncSelection);
    picker.addEventListener('change', (event) => {
      if (!themes.has(event.target.value)) return;
      selected = event.target.value;
      root.dataset.theme = selected;
      syncSelection();
      try {
        localStorage.setItem(key, selected);
      } catch {
        // The current page can still use the selected theme.
      }
    });
  }, { once: true });
}
