// Apply the saved preference before paint. Without JS the stylesheet follows the OS.
(() => {
  const sheet = document.getElementById('night');
  const system = matchMedia(sheet.media);
  const key = 'suraj-portfolio:appearance';
  const meta = document.querySelector('meta[name="theme-color"]');
  let dark;
  function render() {
    sheet.media = dark ? 'all' : 'not all';
    meta.content = dark ? '#10171f' : '#f9f8f4';
    const button = document.querySelector('.appearance');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Use light mode' : 'Use dark mode';
      button.hidden = false;
    }
  }
  function restore() {
    let choice;
    try {
      choice = localStorage.getItem(key);
    } catch {}
    dark = choice === 'dark' || (choice !== 'light' && system.matches);
    render();
  }
  restore();
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.appearance').addEventListener('click', () => {
      dark = !dark;
      render();
      try {
        if (dark === system.matches) localStorage.removeItem(key);
        else localStorage.setItem(key, dark ? 'dark' : 'light');
      } catch {}
    });
    render();
  });
  system.addEventListener('change', restore);
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
})();
