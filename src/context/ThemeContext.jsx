import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('airwall-theme');
        return saved || 'dark';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('airwall-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        const root = document.documentElement;
        root.classList.add('theme-transition');
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
        const timer = setTimeout(() => root.classList.remove('theme-transition'), 350);
        return () => clearTimeout(timer);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
