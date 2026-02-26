import { useState, useEffect, useCallback } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import translations from '../../data/translations';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import './Header.css';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { language } = useLanguage();
    const t = translations[language] || translations.en;
    const location = useLocation();

    const navLinks = [
        { path: '/', label: t.nav_home },
        { path: '/about', label: t.nav_about },
        { path: '/gallery', label: t.nav_gallery },
        { path: '/pricing', label: t.nav_pricing },
        { path: '/contact', label: t.nav_contact },
    ];

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when menu open — use a class instead of inline style to avoid stacking issues
    useEffect(() => {
        if (isMenuOpen) {
            document.documentElement.classList.add('menu-open');
        } else {
            document.documentElement.classList.remove('menu-open');
        }
        return () => document.documentElement.classList.remove('menu-open');
    }, [isMenuOpen]);

    // Close menu on route change
    useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

    const closeMenu = useCallback(() => setIsMenuOpen(false), []);

    const handleLogoClick = useCallback(() => {
        closeMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [closeMenu]);

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <div className="header__inner container">
                <NavLink to="/" className="header__logo" onClick={handleLogoClick} aria-label="Airwall Home">
                    <svg className="header__logo-icon" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 0L17.5 10.5L28 14L17.5 17.5L14 28L10.5 17.5L0 14L10.5 10.5L14 0Z" fill="url(#logo-gradient)" />
                        <defs>
                            <linearGradient id="logo-gradient" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#d4b35a" />
                                <stop offset="0.5" stopColor="#e8cc78" />
                                <stop offset="1" stopColor="#c9a84c" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="header__logo-text">Airwall</span>
                </NavLink>

                <nav className="header__nav" aria-label="Main navigation">
                    <ul className="header__nav-list">
                        {navLinks.map(link => (
                            <li key={link.path} className="header__nav-item">
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                                    }
                                    end={link.path === '/'}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header__actions">
                    <LanguageSwitcher />
                    <ThemeToggle />
                    <button
                        className={`header__burger ${isMenuOpen ? 'header__burger--open' : ''}`}
                        onClick={() => setIsMenuOpen(prev => !prev)}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    >
                        <span className="header__burger-line" />
                        <span className="header__burger-line" />
                        <span className="header__burger-line" />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="header__mobile-menu"
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
                    >
                        {/* Decorative background shimmer */}
                        <div className="header__menu-shimmer" aria-hidden="true" />

                        {/* Logo inside menu */}
                        <div className="header__menu-logo">
                            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                                <path d="M14 0L17.5 10.5L28 14L17.5 17.5L14 28L10.5 17.5L0 14L10.5 10.5L14 0Z" fill="url(#menu-logo-grad)" />
                                <defs>
                                    <linearGradient id="menu-logo-grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#d4b35a" />
                                        <stop offset="0.5" stopColor="#e8cc78" />
                                        <stop offset="1" stopColor="#c9a84c" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span>Airwall</span>
                        </div>

                        <nav aria-label="Mobile navigation" className="header__menu-nav">
                            <ul className="header__mobile-list">
                                {navLinks.map((link, i) => (
                                    <motion.li
                                        key={link.path}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: 'easeOut' }}
                                    >
                                        <NavLink
                                            to={link.path}
                                            className={({ isActive }) =>
                                                `header__mobile-link ${isActive ? 'header__mobile-link--active' : ''}`
                                            }
                                            onClick={closeMenu}
                                            end={link.path === '/'}
                                        >
                                            <span className="header__mobile-link-num">0{i + 1}</span>
                                            {link.label}
                                        </NavLink>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>

                        {/* Bottom social strip */}
                        <motion.div
                            className="header__menu-footer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.4 }}
                        >
                            <a href="https://www.instagram.com/airwall_official_" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="header__menu-social">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>
                            </a>
                            <a href="https://www.tiktok.com/@airwall_official" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="header__menu-social">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.01-12.07z" /></svg>
                            </a>
                            <a href="https://www.facebook.com/profile.php?id=61553184104800" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="header__menu-social">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
