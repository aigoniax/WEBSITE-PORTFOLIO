import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Maximize2 } from 'lucide-react';
import Reveal from './Reveal';
import bestPresenter from '../assets/iceel-best-presenter.webp';
import presenting from '../assets/iceel-presenting.webp';
import team from '../assets/iceel-team.webp';
import certBest from '../assets/cert-best-presentation.webp';
import certPresentation from '../assets/cert-presentation.webp';

const photos = {
    award: {
        src: bestPresenter,
        alt: 'CIT-U College of Computer Studies post congratulating Ashley Igonia on the Best Presentation award at ICEEL 2026',
        title: 'Best Presentation, ICEEL 2026',
        caption: 'Announced by the CIT-U College of Computer Studies',
    },
    presenting: {
        src: presenting,
        alt: 'Ashley Igonia presenting the AkAI paper at ICEEL 2026 over video call',
        title: 'Presenting AkAI',
        caption: 'Paper EL2213, online session at ICEEL 2026',
    },
    team: {
        src: team,
        alt: 'The AkAI capstone team on video during the ICEEL 2026 session',
        title: 'Team AkAI at ICEEL 2026',
        caption: 'With my capstone teammates',
    },
};

const certificates = [
    {
        src: certBest,
        alt: 'ICEEL 2026 Certificate of Best Presentation awarded to Ashley Igonia for paper EL2213',
        title: 'Certificate of Best Presentation',
        caption: 'ICEEL 2026 Conference Committee',
        ratio: '990 / 1399',
    },
    {
        src: certPresentation,
        alt: 'ICEEL 2026 Certificate of Presentation awarded to Ashley Igonia for paper EL2213',
        title: 'Certificate of Presentation',
        caption: 'Paper EL2213, ICEEL 2026',
        ratio: '1400 / 991',
    },
];

// A certificate with its caption underneath, so no text on it is covered.
const Certificate = ({ cert, onOpen }) => (
    <button
        type="button"
        onClick={() => onOpen(cert)}
        className="group card card-hover h-full w-full overflow-hidden text-left flex flex-col"
        aria-label={`Open image: ${cert.title}`}
    >
        <div className="relative overflow-hidden" style={{ aspectRatio: cert.ratio }}>
            <img src={cert.src} alt={cert.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            <span className="absolute top-3 right-3 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ width: 34, height: 34, background: 'rgba(0,0,0,0.5)', color: '#FFFFFF' }}>
                <Maximize2 size={15} />
            </span>
        </div>
        <div className="px-5 py-4" style={{ borderTop: '1px solid var(--burgundy-line)' }}>
            <p className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.15 }}>{cert.title}</p>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>{cert.caption}</p>
        </div>
    </button>
);

const Photo = ({ photo, onOpen, className = '' }) => (
    <button
        type="button"
        onClick={() => onOpen(photo)}
        className={`group relative block w-full overflow-hidden rounded-[18px] text-left ${className}`}
        style={{ border: '1px solid var(--burgundy-line)', boxShadow: 'var(--card-shadow)' }}
        aria-label={`Open image: ${photo.title}`}
    >
        <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5" style={{ background: 'linear-gradient(to top, rgba(28, 12, 16, 0.85), rgba(28, 12, 16, 0.55) 55%, rgba(28, 12, 16, 0))' }}>
            <p className="font-display text-white" style={{ fontSize: '1.3rem', fontWeight: 700, lineHeight: 1.15 }}>{photo.title}</p>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>{photo.caption}</p>
        </div>
        <span className="absolute top-3 right-3 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ width: 34, height: 34, background: 'rgba(0,0,0,0.5)', color: '#FFFFFF' }}>
            <Maximize2 size={15} />
        </span>
    </button>
);

const Viewer = ({ photo, onClose }) => {
    useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
    }, [onClose]);

    return createPortal(
        <div
            className="dialog-backdrop fixed inset-0 flex flex-col items-center justify-center p-4"
            style={{ zIndex: 9999, background: 'rgba(10, 5, 7, 0.9)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={photo.title}
        >
            <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 flex items-center justify-center rounded-full" style={{ width: 42, height: 42, background: 'rgba(255,255,255,0.12)', color: '#FFFFFF' }}>
                <X size={20} />
            </button>
            <img src={photo.src} alt={photo.alt} className="dialog-panel rounded-xl" style={{ maxWidth: 'min(92vw, 1200px)', maxHeight: '78vh', objectFit: 'contain' }} onClick={(e) => e.stopPropagation()} />
            <p className="font-display text-white mt-4 text-center" style={{ fontSize: '1.4rem', fontWeight: 700 }}>{photo.title}</p>
            <p className="text-sm text-center" style={{ color: 'rgba(255,255,255,0.75)' }}>{photo.caption}</p>
        </div>,
        document.body
    );
};

// Real photos from ICEEL 2026: the award post, the presentation, and the team.
const Recognition = () => {
    const [open, setOpen] = useState(null);

    return (
        <section className="mt-16 sm:mt-20" aria-labelledby="recognition-title">
            <Reveal>
                <h3 id="recognition-title" className="section-title text-center">Recognition</h3>
                <p className="text-center mt-3 mb-10 sm:mb-12 mx-auto" style={{ color: 'var(--ink-muted)', maxWidth: '36rem' }}>
                    Moments from presenting AkAI at the 10th International Conference on Education and E-Learning.
                </p>
            </Reveal>
            <div className="grid lg:grid-cols-2 gap-4 sm:gap-5">
                <Reveal className="lg:h-full">
                    <Photo photo={photos.award} onOpen={setOpen} className="aspect-square lg:aspect-auto lg:h-full" />
                </Reveal>
                <div className="grid gap-4 sm:gap-5">
                    <Reveal index={1}>
                        <Photo photo={photos.presenting} onOpen={setOpen} className="aspect-[1200/628]" />
                    </Reveal>
                    <Reveal index={2}>
                        <Photo photo={photos.team} onOpen={setOpen} className="aspect-[2/1]" />
                    </Reveal>
                </div>
            </div>
            {/* Certificates: portrait and landscape side by side. A 1:2 column split
                gives both images the same height on desktop. */}
            <div className="grid lg:grid-cols-[1fr_2fr] gap-4 sm:gap-5 mt-4 sm:mt-5 items-start">
                {certificates.map((cert, index) => (
                    <Reveal key={cert.title} index={index}>
                        <Certificate cert={cert} onOpen={setOpen} />
                    </Reveal>
                ))}
            </div>

            {open && <Viewer photo={open} onClose={() => setOpen(null)} />}
        </section>
    );
};

export default Recognition;
