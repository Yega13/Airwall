import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import translations from '../../data/translations';
import { galleryImages, orderImages } from '../../data/galleryData';
import GalleryModal from '../../components/GalleryModal/GalleryModal';
import SkyBackground from '../../components/SkyBackground/SkyBackground';
import './Gallery.css';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
    }),
};

const videoData = [
    { id: 1, src: '/videos/vid1.mp4' },
    { id: 2, src: '/videos/Video_1.mp4' },
    { id: 3, src: '/videos/Video_2.mp4' },
    { id: 4, src: '/videos/Video_3.mp4' },
    { id: 5, src: '/videos/Video_4.mp4' },
];

export default function Gallery() {
    const { language } = useLanguage();
    const t = translations[language] || translations.en;
    const [modalOpen, setModalOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        document.title = 'Gallery — Airwall | Our Sequin Wall Portfolio';
    }, []);

    const openModal = (index) => {
        setCurrentIndex(index);
        setModalOpen(true);
    };

    const closeModal = () => setModalOpen(false);

    const goToPrev = useCallback(() => {
        setCurrentIndex(prev => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    }, []);

    const goToNext = useCallback(() => {
        setCurrentIndex(prev => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }, []);

    return (
        <main className="gallery-page">
            {/* ——— HERO ——— */}
            <section className="gallery-page__hero" aria-label="Gallery hero">
                <SkyBackground />
                <div className="gallery-page__hero-overlay" />
                <div className="gallery-page__hero-content container">
                    <motion.span
                        className="gallery-page__hero-tag"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {t.gallery_hero_tag}
                    </motion.span>
                    <motion.h1
                        className="gallery-page__hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        {t.gallery_hero_title}
                    </motion.h1>
                    <motion.p
                        className="gallery-page__hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {t.gallery_hero_subtitle}
                    </motion.p>
                </div>
            </section>

            {/* ——— GALLERY GRID ——— */}
            <section className="gallery-page__content" aria-label="Gallery images">
                <div className="container">
                    <motion.div className="gallery-page__grid" layout>
                        {galleryImages.map((image, i) => (
                            <motion.div
                                className="gallery-page__item"
                                key={image.id}
                                layout
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-40px' }}
                                custom={i % 6}
                                onClick={() => openModal(i)}
                                role="button"
                                tabIndex={0}
                                aria-label={`View ${image.alt}`}
                                onKeyDown={(e) => e.key === 'Enter' && openModal(i)}
                            >
                                <div className="gallery-page__item-inner">
                                    <img
                                        src={image.src}
                                        alt={image.alt}
                                        className="gallery-page__item-image"
                                        loading="lazy"
                                    />
                                    <div className="gallery-page__item-overlay" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ——— VIDEOS ——— */}
            <section className="gallery-page__videos" aria-label="Gallery videos">
                <div className="container">
                    <motion.div
                        className="gallery-page__videos-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        <span className="gallery-page__hero-tag">Behind the Scenes</span>
                        <h2 className="gallery-page__videos-title">Watch Our Work in Action</h2>
                    </motion.div>
                    <div className="gallery-page__videos-grid">
                        {videoData.map((video, i) => (
                            <motion.div
                                className="gallery-page__video-item"
                                key={video.id}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-40px' }}
                                custom={i % 3}
                            >
                                <video
                                    src={video.src}
                                    controls
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="gallery-page__video"
                                    controlsList="novolume nofullscreen"
                                    onVolumeChange={e => { e.target.muted = true; }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ——— CUSTOM ORDER CTA ——— */}
            <section className="gallery-page__custom-cta" aria-label="Request a custom order">
                <div className="container">
                    <motion.div
                        className="gallery-page__custom-cta-inner"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <span className="gallery-page__hero-tag">Your Idea, Our Craft</span>
                        <h2 className="gallery-page__custom-cta-title">Want Any Picture on Your Wall?</h2>
                        <p className="gallery-page__custom-cta-desc">
                            Send us your idea — a photo, a theme, or just a description — and we'll design and craft it for you. We'll get back to you with a preview and quote.
                        </p>
                        <a href="/contact" className="gallery-page__custom-cta-btn">Request a Custom Order</a>
                    </motion.div>
                </div>
            </section>

            {/* ——— ORDER ——— */}
            <section className="gallery-page__order" aria-label="Order a custom design">
                <div className="container">
                    <motion.div
                        className="gallery-page__videos-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        <span className="gallery-page__hero-tag">Order a Design</span>
                        <h2 className="gallery-page__videos-title">Custom Themed Walls</h2>
                        <p className="gallery-page__order-desc">Pick a design and we'll bring it to life for your event.</p>
                    </motion.div>
                    <div className="gallery-page__videos-grid">
                        {orderImages.map((img, i) => (
                            <motion.div
                                className="gallery-page__order-item"
                                key={img.id}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-40px' }}
                                custom={i % 3}
                            >
                                <div className="gallery-page__order-inner">
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="gallery-page__order-image"
                                        loading="lazy"
                                    />
                                    <div className="gallery-page__order-overlay">
                                        <a href="/contact" className="gallery-page__order-btn">Order This</a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modal */}
            <GalleryModal
                images={galleryImages}
                currentIndex={currentIndex}
                isOpen={modalOpen}
                onClose={closeModal}
                onPrev={goToPrev}
                onNext={goToNext}
            />
        </main>
    );
}
