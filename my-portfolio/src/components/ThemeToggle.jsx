import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const readTheme = () =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

// Switches between the light and dark theme and remembers the choice.
const ThemeToggle = ({ size = 18 }) => {
    const [theme, setTheme] = useState(readTheme);
    const isDark = theme === 'dark';

    const toggle = () => {
        const next = isDark ? 'light' : 'dark';
        if (next === 'dark') document.documentElement.dataset.theme = 'dark';
        else delete document.documentElement.dataset.theme;
        try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
        setTheme(next);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            className="icon-btn"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
        >
            {isDark ? <Sun size={size} /> : <Moon size={size} />}
        </button>
    );
};

export default ThemeToggle;
