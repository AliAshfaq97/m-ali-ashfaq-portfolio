(() => {
    const key = 'pak-byte-theme';
    let saved = 'dark';
    try { saved = localStorage.getItem(key) || 'dark'; } catch (_) { /* Storage may be unavailable. */ }
    document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('themeToggle');
        if (!button) return;

        function updateButton() {
            const light = document.documentElement.dataset.theme === 'light';
            const label = light ? 'Switch to dark mode' : 'Switch to light mode';
            button.setAttribute('aria-label', label);
            button.title = label;
            button.querySelector('.theme-label').textContent = light ? 'Dark mode' : 'Light mode';
            button.querySelector('.theme-icon').textContent = light ? '☾' : '☀';
        }

        button.addEventListener('click', () => {
            const light = document.documentElement.dataset.theme === 'light';
            const next = light ? 'dark' : 'light';
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem(key, next); } catch (_) { /* Keep this session's choice. */ }
            updateButton();
        });
        updateButton();
    });
})();
