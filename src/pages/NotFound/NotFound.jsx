import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import translations from '../../data/translations';
import './NotFound.css';

// Fixed sequin particles — module-level so they're stable across renders
const PARTICLES = [
    { id: 0,  size: 7,  x: 4,   y: 12,  delay: 0,    dur: 3.2, shape: 'diamond' },
    { id: 1,  size: 11, x: 12,  y: 72,  delay: 0.6,  dur: 2.7, shape: 'circle'  },
    { id: 2,  size: 5,  x: 22,  y: 35,  delay: 1.1,  dur: 3.8, shape: 'diamond' },
    { id: 3,  size: 9,  x: 30,  y: 88,  delay: 0.3,  dur: 2.4, shape: 'circle'  },
    { id: 4,  size: 6,  x: 40,  y: 20,  delay: 1.5,  dur: 3.1, shape: 'diamond' },
    { id: 5,  size: 12, x: 50,  y: 55,  delay: 0.8,  dur: 4.0, shape: 'circle'  },
    { id: 6,  size: 5,  x: 58,  y: 10,  delay: 0.2,  dur: 2.9, shape: 'diamond' },
    { id: 7,  size: 8,  x: 65,  y: 80,  delay: 1.2,  dur: 3.5, shape: 'circle'  },
    { id: 8,  size: 10, x: 75,  y: 40,  delay: 0.7,  dur: 2.6, shape: 'diamond' },
    { id: 9,  size: 6,  x: 82,  y: 65,  delay: 1.8,  dur: 3.3, shape: 'circle'  },
    { id: 10, size: 14, x: 90,  y: 25,  delay: 0.4,  dur: 4.2, shape: 'diamond' },
    { id: 11, size: 7,  x: 96,  y: 90,  delay: 0.9,  dur: 2.8, shape: 'circle'  },
    { id: 12, size: 5,  x: 8,   y: 55,  delay: 1.4,  dur: 3.6, shape: 'diamond' },
    { id: 13, size: 9,  x: 18,  y: 92,  delay: 0.1,  dur: 3.0, shape: 'circle'  },
    { id: 14, size: 11, x: 45,  y: 78,  delay: 1.7,  dur: 2.5, shape: 'diamond' },
    { id: 15, size: 6,  x: 70,  y: 5,   delay: 0.5,  dur: 3.9, shape: 'circle'  },
    { id: 16, size: 8,  x: 88,  y: 48,  delay: 1.0,  dur: 3.4, shape: 'diamond' },
    { id: 17, size: 5,  x: 35,  y: 60,  delay: 1.6,  dur: 2.3, shape: 'circle'  },
    { id: 18, size: 13, x: 55,  y: 30,  delay: 0.3,  dur: 4.1, shape: 'diamond' },
    { id: 19, size: 7,  x: 78,  y: 95,  delay: 1.3,  dur: 3.7, shape: 'circle'  },
];

export default function NotFound() {
    const { language } = useLanguage();
    const t = translations[language] || translations.en;

    useEffect(() => {
        document.title = '404 — Page Not Found | Airwall';
    }, []);

    return (
        <main className="not-found">
            {/* Floating sequin particles */}
            <div className="not-found__particles" aria-hidden="true">
                {PARTICLES.map((p) => (
                    <span
                        key={p.id}
                        className={`not-found__particle not-found__particle--${p.shape}`}
                        style={{
                            '--nf-size':  `${p.size}px`,
                            '--nf-x':     `${p.x}%`,
                            '--nf-y':     `${p.y}%`,
                            '--nf-delay': `${p.delay}s`,
                            '--nf-dur':   `${p.dur}s`,
                        }}
                    />
                ))}
            </div>

            {/* Shimmer overlay */}
            <div className="not-found__shimmer" aria-hidden="true" />

            <div className="not-found__content">
                {/* Giant 404 */}
                <motion.div
                    className="not-found__code"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                    aria-label="404"
                >
                    <span className="not-found__digit">4</span>
                    <span className="not-found__digit not-found__digit--gold">0</span>
                    <span className="not-found__digit">4</span>
                </motion.div>

                {/* Decorative sequin row */}
                <motion.div
                    className="not-found__sequins"
                    aria-hidden="true"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                >
                    {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="not-found__seq" style={{ '--seq-i': i }} />
                    ))}
                </motion.div>

                <motion.h1
                    className="not-found__title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {t.notfound_title}
                </motion.h1>

                <motion.p
                    className="not-found__desc"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                >
                    {t.notfound_desc}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                >
                    <Link to="/" className="not-found__btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        {t.notfound_btn}
                    </Link>
                </motion.div>
            </div>
        </main>
    );
}
