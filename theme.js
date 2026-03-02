document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Theme Management
    const currentTheme = localStorage.getItem('theme');
    const isDarkMode = currentTheme === 'dark';

    if (isDarkMode) {
        body.classList.add('dark-mode');
        if (themeToggle) {
            updateToggleText(true);
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isNowDark = body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isNowDark ? 'dark' : 'light');
            updateToggleText(isNowDark);
        });
    }

    function updateToggleText(isDark) {
        const lang = document.documentElement.lang;
        if (lang === 'ko') {
            themeToggle.textContent = isDark ? '화이트 모드' : '다크 모드';
        } else {
            themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        }
    }
});
