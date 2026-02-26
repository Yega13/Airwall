import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '../../hooks/useLanguage';
import translations from '../../data/translations';
import SkyBackground from '../../components/SkyBackground/SkyBackground';
import './Pricing.css';

const YEREVAN = [40.1872, 44.5152];

function PricingZoneMap() {
    const mapRef = useRef(null);
    const instanceRef = useRef(null);

    useEffect(() => {
        if (instanceRef.current || !mapRef.current) return;

        const map = L.map(mapRef.current, {
            center: YEREVAN,
            zoom: 7,
            scrollWheelZoom: false,
            attributionControl: false,
            zoomControl: false,
            dragging: false,
            touchZoom: false,
            doubleClickZoom: false,
            boxZoom: false,
            keyboard: false,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
        }).addTo(map);

        // Zone D — outermost ring (decorative large area)
        L.circle(YEREVAN, { radius: 140000, color: '#4a7c59', fillColor: '#4a7c59', fillOpacity: 0.07, weight: 1.5, dashArray: '6 4' }).addTo(map);
        // Zone C — 70km
        L.circle(YEREVAN, { radius: 70000, color: '#e8942a', fillColor: '#e8942a', fillOpacity: 0.1, weight: 2 }).addTo(map);
        // Zone B — 30km
        L.circle(YEREVAN, { radius: 30000, color: '#c9a84c', fillColor: '#c9a84c', fillOpacity: 0.14, weight: 2 }).addTo(map);
        // Zone A — Yerevan
        L.circle(YEREVAN, { radius: 8000, color: '#e84c4c', fillColor: '#e84c4c', fillOpacity: 0.22, weight: 2 }).addTo(map);

        // Zone labels
        const label = (coords, letter, cls) => L.marker(coords, {
            icon: L.divIcon({ className: `pricing-zone-label pricing-zone-label--${cls}`, html: letter, iconSize: [28, 28], iconAnchor: [14, 14] }),
            interactive: false,
        }).addTo(map);

        label(YEREVAN, 'A', 'a');
        label([YEREVAN[0] + 0.24, YEREVAN[1] + 0.18], 'B', 'b');
        label([YEREVAN[0] + 0.52, YEREVAN[1] + 0.45], 'C', 'c');
        label([YEREVAN[0] + 0.9, YEREVAN[1] + 0.7], 'D', 'd');

        instanceRef.current = map;
        return () => { map.remove(); instanceRef.current = null; };
    }, []);

    return <div ref={mapRef} className="pricing-zone-map" aria-label="Armenia delivery zones map" />;
}

const SIZES = [
    '1.5 × 1.5', '1.5 × 1.8', '1.5 × 2.1', '1.5 × 2.4', '1.5 × 2.7', '1.5 × 3',
    '1.8 × 1.8', '1.8 × 2.1', '1.8 × 2.4', '1.8 × 2.7', '1.8 × 3',
    '2.1 × 2.1', '2.1 × 2.4', '2.1 × 2.7', '2.1 × 3',
    '2.4 × 2.4', '2.4 × 2.7', '2.4 × 3',
    '2.7 × 2.7', '2.7 × 3',
    '3 × 3',
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
    }),
};

const sequinTypeIcons = [
    (<svg width="36" height="36" viewBox="0 0 24 24" fill="var(--color-accent-gold)" stroke="none"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" /></svg>),
    (<svg width="36" height="36" viewBox="0 0 24 24" fill="var(--color-accent-gold)" stroke="none"><rect x="2" y="2" width="20" height="20" rx="3" /></svg>),
    (<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="holo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ff6b9d" /><stop offset="33%" stopColor="#c9a84c" /><stop offset="66%" stopColor="#51c4d3" /><stop offset="100%" stopColor="#b76cfd" /></linearGradient></defs><polygon points="12,2 22,8 22,16 12,22 2,16 2,8" fill="url(#holo)" /></svg>),
    (<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e8e8e8" /><stop offset="50%" stopColor="#a0a0a0" /><stop offset="100%" stopColor="#e8e8e8" /></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="2" fill="url(#chrome)" /><line x1="6" y1="6" x2="18" y2="18" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" /><line x1="6" y1="10" x2="14" y2="18" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" /></svg>),
];

const sequinTypeColors = [
    ['#c9a84c', '#d4af37', '#f5d060', '#e6c35c'],
    ['#8b7355', '#a0522d', '#c9a84c', '#6b5b3e'],
    ['#ff6b9d', '#c9a84c', '#51c4d3', '#b76cfd'],
    ['#c0c0c0', '#e8e8e8', '#a0a0a0', '#d4d4d4'],
];

const ZONE_LABELS = { A: 'Yerevan', B: 'Up to 30 km', C: 'Up to 70 km', D: 'Long Distance' };
const WALL_LABELS = { color: 'Static Color', logo: 'Custom Logo' };
const CON_LABELS = { us: 'By Our Team', self: 'By Yourself' };

function PriceCalculator() {
    const [open, setOpen] = useState(false);
    const [sel, setSel] = useState({ size: null, wall: null, zone: null, constructor: null });
    const [result, setResult] = useState(null);
    const allSelected = sel.size && sel.wall && sel.zone && sel.constructor;

    const pick = (key, val) => {
        setSel(prev => ({ ...prev, [key]: val }));
        setResult(null);
    };

    return (
        <div className="pricing-calc">
            <div className="pricing-calc__trigger-wrap">
                <button
                    className="pricing-calc__trigger"
                    onClick={() => { setOpen(o => !o); setResult(null); }}
                >
                    {open ? 'Close Calculator ✕' : 'Calculate Your Price →'}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="pricing-calc__panel"
                        key="calc-panel"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 24 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                    >
                        {/* 1 — Size */}
                        <div className="pricing-calc__step">
                            <h4 className="pricing-calc__step-title">
                                <span className="pricing-calc__step-num">1</span>
                                Size <span className="pricing-calc__step-hint">(meters)</span>
                            </h4>
                            <div className="pricing-calc__size-grid">
                                {SIZES.map(s => (
                                    <button
                                        key={s}
                                        className={`pricing-calc__size-btn${sel.size === s ? ' active' : ''}`}
                                        onClick={() => pick('size', s)}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 2 — Wall */}
                        <div className="pricing-calc__step">
                            <h4 className="pricing-calc__step-title">
                                <span className="pricing-calc__step-num">2</span>
                                Wall Type
                            </h4>
                            <div className="pricing-calc__options">
                                {[
                                    { key: 'color', label: 'Static Color', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--color-accent-gold)" stroke="none"><circle cx="12" cy="12" r="10"/></svg> },
                                    { key: 'logo', label: 'Custom Logo', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M7 20c0-2.76 2.24-5 5-5s5 2.24 5 5"/></svg> },
                                ].map(w => (
                                    <button
                                        key={w.key}
                                        className={`pricing-calc__option${sel.wall === w.key ? ' active' : ''}`}
                                        onClick={() => pick('wall', w.key)}
                                    >
                                        {w.icon}
                                        {w.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 3 — Zone */}
                        <div className="pricing-calc__step">
                            <h4 className="pricing-calc__step-title">
                                <span className="pricing-calc__step-num">3</span>
                                Delivery Zone
                            </h4>
                            <div className="pricing-calc__options">
                                {['A', 'B', 'C', 'D'].map(z => (
                                    <button
                                        key={z}
                                        className={`pricing-calc__option pricing-calc__option--zone pricing-calc__option--zone-${z.toLowerCase()}${sel.zone === z ? ' active' : ''}`}
                                        onClick={() => pick('zone', z)}
                                    >
                                        <span className="pricing-calc__zone-badge">{z}</span>
                                        {ZONE_LABELS[z]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 4 — Constructor */}
                        <div className="pricing-calc__step">
                            <h4 className="pricing-calc__step-title">
                                <span className="pricing-calc__step-num">4</span>
                                Installation
                            </h4>
                            <div className="pricing-calc__options">
                                {[
                                    { key: 'us', label: 'By Our Team', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
                                    { key: 'self', label: 'By Yourself', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="2" strokeLinecap="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> },
                                ].map(c => (
                                    <button
                                        key={c.key}
                                        className={`pricing-calc__option${sel.constructor === c.key ? ' active' : ''}`}
                                        onClick={() => pick('constructor', c.key)}
                                    >
                                        {c.icon}
                                        {c.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            className={`pricing-calc__submit${allSelected ? '' : ' disabled'}`}
                            disabled={!allSelected}
                            onClick={() => setResult({ ...sel })}
                        >
                            Calculate →
                        </button>

                        <AnimatePresence>
                            {result && (
                                <motion.div
                                    className="pricing-calc__result"
                                    key="calc-result"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="pricing-calc__result-summary">
                                        <span><strong>Size:</strong> {result.size} m</span>
                                        <span><strong>Wall:</strong> {WALL_LABELS[result.wall]}</span>
                                        <span><strong>Zone:</strong> {result.zone} — {ZONE_LABELS[result.zone]}</span>
                                        <span><strong>Install:</strong> {CON_LABELS[result.constructor]}</span>
                                    </div>
                                    <p className="pricing-calc__result-note">
                                        Contact us with your selection and we'll give you the exact price!
                                    </p>
                                    <a href="/contact" className="pricing-calc__result-btn">Contact Us →</a>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function Pricing() {
    const { language } = useLanguage();
    const t = translations[language] || translations.en;
    const [sizesExpanded, setSizesExpanded] = useState(false);

    useEffect(() => {
        document.title = 'Pricing & Variety — Airwall | Sequin Wall Packages';
    }, []);

    const sequinTypes = [
        { name: t.pricing_type_classic, desc: t.pricing_type_classic_desc, icon: sequinTypeIcons[0], colors: sequinTypeColors[0] },
        { name: t.pricing_type_matte, desc: t.pricing_type_matte_desc, icon: sequinTypeIcons[1], colors: sequinTypeColors[1] },
        { name: t.pricing_type_holographic, desc: t.pricing_type_holographic_desc, icon: sequinTypeIcons[2], colors: sequinTypeColors[2] },
        { name: t.pricing_type_mirror, desc: t.pricing_type_mirror_desc, icon: sequinTypeIcons[3], colors: sequinTypeColors[3] },
    ];

    const plans = [
        {
            name: t.pricing_plan_starter,
            price: t.pricing_plan_starter_price,
            unit: t.pricing_plan_starter_unit,
            desc: t.pricing_plan_starter_desc,
            features: [t.pricing_plan_starter_f1, t.pricing_plan_starter_f2, t.pricing_plan_starter_f3, t.pricing_plan_starter_f4],
            badge: null,
            highlight: false,
        },
        {
            name: t.pricing_plan_pro,
            price: t.pricing_plan_pro_price,
            unit: t.pricing_plan_pro_unit,
            desc: t.pricing_plan_pro_desc,
            features: [t.pricing_plan_pro_f1, t.pricing_plan_pro_f2, t.pricing_plan_pro_f3, t.pricing_plan_pro_f4, t.pricing_plan_pro_f5],
            badge: t.pricing_plan_pro_badge,
            highlight: true,
        },
        {
            name: t.pricing_plan_premium,
            price: t.pricing_plan_premium_price,
            unit: t.pricing_plan_premium_unit,
            desc: t.pricing_plan_premium_desc,
            features: [t.pricing_plan_premium_f1, t.pricing_plan_premium_f2, t.pricing_plan_premium_f3, t.pricing_plan_premium_f4, t.pricing_plan_premium_f5, t.pricing_plan_premium_f6],
            badge: null,
            highlight: false,
        },
    ];

    return (
        <main className="pricing-page">
            {/* ——— HERO ——— */}
            <section className="pricing-page__hero" aria-label="Pricing hero">
                <SkyBackground />
                <div className="pricing-page__hero-overlay" />
                <div className="pricing-page__hero-content container">
                    <motion.span
                        className="pricing-page__hero-tag"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {t.pricing_hero_tag}
                    </motion.span>
                    <motion.h1
                        className="pricing-page__hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        {t.pricing_hero_title}
                    </motion.h1>
                    <motion.p
                        className="pricing-page__hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {t.pricing_hero_subtitle}
                    </motion.p>
                </div>
            </section>

            {/* ——— WHAT DOES PRICE DEPEND ON ——— */}
            <section className="pricing-page__factors" aria-label="What does the price depend on">
                <div className="container">
                    <motion.div
                        className="pricing-page__section-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <span className="pricing-page__section-tag">Pricing Guide</span>
                        <h2 className="pricing-page__section-title">What Does the Price Depend On?</h2>
                        <p className="pricing-page__section-desc">Every project is unique. Here are the four main factors that shape your final price.</p>
                    </motion.div>

                    <div className="pricing-page__factors-list">
                        {/* Row 1 — Logo vs Static */}
                        <motion.div className="pricing-page__factor-row" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} custom={0}>
                            <div className="pricing-page__factor-header">
                                <div className="pricing-page__factor-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M7 20c0-2.76 2.24-5 5-5s5 2.24 5 5"/></svg>
                                </div>
                                <h3 className="pricing-page__factor-title">Logo vs Static Color</h3>
                            </div>
                            <div className="pricing-page__factor-body">
                                <p className="pricing-page__factor-desc">
                                    The price depends on what kind of wall you want. A <strong>static color wall</strong> uses a single uniform sequin color across the entire surface — clean, elegant, and the most affordable option. A <strong>custom logo wall</strong> features your design, brand, name, or artwork printed and embedded into the wall — more complex to produce and priced accordingly. The more intricate the design, the more time and materials it requires.
                                </p>
                            </div>
                        </motion.div>

                        {/* Row 2 — Size */}
                        <motion.div className="pricing-page__factor-row" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} custom={1}>
                            <div className="pricing-page__factor-header">
                                <div className="pricing-page__factor-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                                </div>
                                <h3 className="pricing-page__factor-title">Size <span className="pricing-page__factor-unit">(meters)</span></h3>
                            </div>
                            <div className="pricing-page__factor-body">
                                <p className="pricing-page__factor-desc">
                                    Larger walls require more panels and more installation time. Available from <strong>1.5 × 1.5 m</strong> up to <strong>3 × 3 m</strong> — 21 standard configurations.
                                </p>
                                <button
                                    className="pricing-page__sizes-toggle"
                                    onClick={() => setSizesExpanded(p => !p)}
                                >
                                    {sizesExpanded ? 'Hide sizes ▲' : 'View all 21 sizes ▼'}
                                </button>
                                {sizesExpanded && (
                                    <div className="pricing-page__sizes-grid">
                                        {SIZES.map(s => (
                                            <span key={s} className="pricing-page__size-chip">{s}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Row 3 — Place */}
                        <motion.div className="pricing-page__factor-row" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} custom={2}>
                            <div className="pricing-page__factor-header">
                                <div className="pricing-page__factor-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                </div>
                                <h3 className="pricing-page__factor-title">Place</h3>
                            </div>
                            <div className="pricing-page__factor-body">
                                <p className="pricing-page__factor-desc">Delivery pricing varies based on the geographical location of the event. We have divided Armenia into four zones:</p>
                                <div className="pricing-page__zone-layout">
                                    <PricingZoneMap />
                                    <ul className="pricing-page__zone-legend">
                                        <li><span className="pricing-page__zone-dot pricing-page__zone-dot--a">A</span><div><strong>Zone A — Yerevan</strong><p>City center & inner districts. Base delivery rate.</p></div></li>
                                        <li><span className="pricing-page__zone-dot pricing-page__zone-dot--b">B</span><div><strong>Zone B — Yerevan +30 km</strong><p>Towns and villages within a 30 km radius of Yerevan.</p></div></li>
                                        <li><span className="pricing-page__zone-dot pricing-page__zone-dot--c">C</span><div><strong>Zone C — Yerevan +70 km</strong><p>Areas between 30 and 70 km from Yerevan.</p></div></li>
                                        <li><span className="pricing-page__zone-dot pricing-page__zone-dot--d">D</span><div><strong>Zone D — Long Distance</strong><p>Beyond 70 km. Price agreed individually based on location.</p></div></li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        {/* Row 4 — Constructor */}
                        <motion.div className="pricing-page__factor-row" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} custom={3}>
                            <div className="pricing-page__factor-header">
                                <div className="pricing-page__factor-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                                </div>
                                <h3 className="pricing-page__factor-title">Constructor</h3>
                            </div>
                            <div className="pricing-page__factor-body">
                                <p className="pricing-page__factor-desc">
                                    You can choose how the wall gets set up at your venue. With the <strong>self-setup option</strong>, we deliver the wall to you with full assembly instructions — you put it up yourself, saving on labor costs. With the <strong>full-service option</strong>, our professional team travels to your location, assembles the wall, ensures everything looks perfect, and returns to dismantle it after your event. The full-service option includes a higher fee to cover our team's time and travel.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    <PriceCalculator />
                </div>
            </section>

            {/* ——— SEQUIN TYPES ——— */}
            <section className="pricing-page__types" aria-label="Sequin wall types">
                <div className="container">
                    <motion.div
                        className="pricing-page__section-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <span className="pricing-page__section-tag">{t.pricing_types_tag}</span>
                        <h2 className="pricing-page__section-title">{t.pricing_types_title}</h2>
                        <p className="pricing-page__section-desc">{t.pricing_types_desc}</p>
                    </motion.div>

                    <div className="pricing-page__types-grid">
                        {sequinTypes.map((type, i) => (
                            <motion.div
                                className="pricing-page__type-card"
                                key={type.name}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-40px' }}
                                custom={i}
                            >
                                <div className="pricing-page__type-icon">{type.icon}</div>
                                <h3 className="pricing-page__type-name">{type.name}</h3>
                                <p className="pricing-page__type-desc">{type.desc}</p>
                                <div className="pricing-page__type-colors">
                                    {type.colors.map((c, j) => (
                                        <span
                                            key={j}
                                            className="pricing-page__type-swatch"
                                            style={{ background: c }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ——— PRICING PLANS (staircase) ——— */}
            <section className="pricing-page__plans" aria-label="Pricing plans">
                <div className="container">
                    <motion.div
                        className="pricing-page__section-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <span className="pricing-page__section-tag">{t.pricing_plans_tag}</span>
                        <h2 className="pricing-page__section-title">{t.pricing_plans_title}</h2>
                        <p className="pricing-page__section-desc">{t.pricing_plans_desc}</p>
                    </motion.div>

                    <div className="pricing-page__plans-grid">
                        {plans.map((plan, i) => (
                            <motion.div
                                className={`pricing-page__plan-card pricing-page__plan-card--step-${i} ${plan.highlight ? 'pricing-page__plan-card--highlight' : ''}`}
                                key={plan.name}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-40px' }}
                                custom={i}
                            >
                                {plan.badge && (
                                    <span className="pricing-page__plan-badge">{plan.badge}</span>
                                )}
                                <h3 className="pricing-page__plan-name">{plan.name}</h3>
                                <div className="pricing-page__plan-price">
                                    <span className="pricing-page__plan-amount">{plan.price}</span>
                                    <span className="pricing-page__plan-unit">{plan.unit}</span>
                                </div>
                                <p className="pricing-page__plan-period">{t.pricing_per_event}</p>
                                <p className="pricing-page__plan-desc">{plan.desc}</p>
                                <ul className="pricing-page__plan-features">
                                    {plan.features.map((f, j) => (
                                        <li key={j} className="pricing-page__plan-feature">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/contact" className="pricing-page__plan-cta">
                                    {t.pricing_cta_button}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ——— CUSTOM CTA ——— */}
            <section className="pricing-page__custom" aria-label="Custom pricing">
                <div className="container">
                    <motion.div
                        className="pricing-page__custom-inner"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <span className="pricing-page__section-tag">{t.pricing_custom_tag}</span>
                        <h2 className="pricing-page__custom-title">{t.pricing_custom_title}</h2>
                        <p className="pricing-page__custom-desc">{t.pricing_custom_desc}</p>
                        <Link to="/contact" className="pricing-page__custom-btn">
                            {t.pricing_custom_button}
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
