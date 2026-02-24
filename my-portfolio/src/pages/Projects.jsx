import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FaFigma } from 'react-icons/fa6';
import { createPortal } from 'react-dom';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

import ochLanding from '../assets/och-landing.png';
import ochSignin from '../assets/och-signin.png';
import ochDashboard from '../assets/och-dashboard.png';
import komyouLanding from '../assets/komyou+-landing.png';
import komyouHome from '../assets/komyou+-home.png';
import komyouRide from '../assets/komyou+-ride.png';
import csSignin from '../assets/cs-signin.png';
import csHome from '../assets/cs-home.png';
import rlLogin from '../assets/rl-login.jpg';
import rlHome from '../assets/rl-home.jpg';
import rlBook from '../assets/rl-book.jpg';

const ImageCarousel = ({ images, title }) => {
    const [current, setCurrent] = useState(0);
    const [lightbox, setLightbox] = useState(false);

    const prev = (e) => {
        e.stopPropagation();
        setCurrent((current - 1 + images.length) % images.length);
    };

    const next = (e) => {
        e.stopPropagation();
        setCurrent((current + 1) % images.length);
    };

    return (
        <>
            {lightbox && createPortal(
                <div
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        zIndex: 9999,
                        backgroundColor: 'rgba(0,0,0,0.92)',
                        backdropFilter: 'blur(8px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    onClick={() => setLightbox(false)}
                >
                    <button
                        onClick={() => setLightbox(false)}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '24px',
                            color: 'white',
                            fontSize: '28px',
                            fontWeight: 'bold',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                        }}
                    >
                        ✕
                    </button>

                    {images.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setCurrent((current - 1 + images.length) % images.length); }}
                            style={{
                                position: 'absolute',
                                left: '20px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.15)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '48px',
                                height: '48px',
                                color: 'white',
                                fontSize: '22px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            ‹
                        </button>
                    )}

                    {images.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setCurrent((current + 1) % images.length); }}
                            style={{
                                position: 'absolute',
                                right: '20px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.15)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '48px',
                                height: '48px',
                                color: 'white',
                                fontSize: '22px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            ›
                        </button>
                    )}

                    {images.length > 1 && (
                        <div style={{
                            position: 'absolute',
                            bottom: '20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: '8px',
                        }}>
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                                    style={{
                                        width: i === current ? '24px' : '8px',
                                        height: '8px',
                                        borderRadius: '999px',
                                        background: i === current ? 'white' : 'rgba(255,255,255,0.4)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s',
                                    }}
                                />
                            ))}
                        </div>
                    )}

                    <img
                        src={images[current]}
                        alt={`${title} screenshot ${current + 1}`}
                        style={{
                            maxWidth: '80vw',
                            maxHeight: '85vh',
                            objectFit: 'contain',
                            borderRadius: '12px',
                            boxShadow: '0 0 60px rgba(0,0,0,0.8)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>,
                document.getElementById('lightbox-root')
            )}

            <div
                className="relative h-48 overflow-hidden bg-ocean-secondary/20 group/carousel cursor-pointer"
                onClick={() => setLightbox(true)}
            >
                <img
                    src={images[current]}
                    alt={`${title} screenshot ${current + 1}`}
                    className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover/carousel:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-medium opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 bg-black/50 px-3 py-1 rounded-full">
                        🔍 Click to enlarge
                    </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>

                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-black/70"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-black/70"
                        >
                            <ChevronRight size={16} />
                        </button>

                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                        i === current ? 'bg-white w-3' : 'bg-white/50'
                                    }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

const Projects = () => {
    const [filter, setFilter] = useState('All Projects');

    const categories = ['All Projects', 'Web Apps', 'Mobile Apps', 'Figma'];

    const projects = [
        {
            title: 'OpenCodeHub',
            description: 'A collaborative web platform where students and beginners can share, upload, and manage projects together with team contribution tracking.',
            images: [ochLanding, ochSignin, ochDashboard],
            category: 'Web Apps',
            tags: ['Django', 'Python', 'HTML'],
            github: 'https://github.com/aigoniax/WEBSITE-PORTFOLIO',
            demo: 'https://csit327-g8-opencodehub-mciy.onrender.com/',
            demoLabel: 'Live Demo',
            demoIcon: 'link'
        },
        {
            title: 'KomYOU+',
            description: 'A Figma-designed commute app prototype that helps users track rides, check live traffic, and find the fastest way to move around the city.',
            images: [komyouLanding, komyouHome, komyouRide],
            category: 'Figma',
            tags: ['Figma', 'UI/UX', 'Prototyping'],
            github: null,
            demo: 'https://www.figma.com/proto/BPKVsmNscu7llQANLIJ876/Komyou-?node-id=2096-779&p=f&t=GhLEj345chsFzAR1-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2094%3A478',
            demoLabel: 'View Prototype',
            demoIcon: 'figma'
        },
        {
            title: 'Cuppa Sweets',
            description: 'A Figma-designed mobile ordering app prototype for a coffee and dessert shop featuring a clean menu, categories, and smooth ordering experience.',
            images: [csSignin, csHome],
            category: 'Figma',
            tags: ['Figma', 'UI/UX', 'Prototyping'],
            github: null,
            demo: 'https://www.figma.com/proto/Aif2VmUxsgOaqz8bLZ4jNM/Cuppa-Sweets?node-id=63-93&p=f&t=QPTa1DGlwCs3aMM8-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
            demoLabel: 'View Prototype',
            demoIcon: 'figma'
        },
        {
            title: 'Number System Conversion',
            description: 'Coming soon.',
            images: ['https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80'],
            category: 'Web Apps',
            tags: ['JavaScript', 'HTML', 'CSS'],
            github: null,
            demo: null,
        },
        {
            title: 'ReadLog',
            description: 'A mobile book management app that lets users track their reading journey — add, remove, and search books, set reading statuses, write notes and reviews, and discover free books online, all in one place.',
            images: [rlLogin, rlHome, rlBook],
            category: 'Mobile Apps',
            tags: ['Kotlin'],
            github: 'https://github.com/aigoniax/ReadLog',
            demo: null,
        },
        {
            title: 'EquiTrack',
            description: 'Coming soon.',
            images: ['https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80'],
            category: 'Web Apps',
            tags: ['Web App', 'Mobile App'],
            github: null,
            demo: null,
        },
        {
            title: 'Fashion Website',
            description: 'Coming soon.',
            images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
            category: 'Web Apps',
            tags: ['HTML', 'CSS', 'JavaScript'],
            github: null,
            demo: null,
        },
    ];

    const filteredProjects = filter === 'All Projects'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <div className="min-h-screen py-20 px-4">
        <div className="max-w-7xl mx-auto">

            <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-ocean-primary mb-4">
                Featured Projects
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-ocean-text/70 max-w-2xl mx-auto">
                Explore some of my recent work across web, mobile, and design
            </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
                <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    filter === category
                    ? 'bg-ocean-primary text-white shadow-lg scale-105'
                    : 'glass-dark text-ocean-text hover:bg-ocean-secondary/30'
                }`}
                >
                {category}
                </button>
            ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
                <div key={index} className="glass rounded-2xl overflow-hidden" style={{
                boxShadow: '0 0 0 1px rgba(167, 139, 250, 0.3), 0 0 20px rgba(167, 139, 250, 0.08)'
                }}>
                <ImageCarousel images={project.images} title={project.title} />

                <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-ocean-primary">{project.title}</h3>
                    <p className="text-ocean-text/70 text-sm leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="px-3 py-1 glass-dark text-xs text-ocean-text rounded-lg">
                        {tag}
                        </span>
                    ))}
                    </div>

                    <div className="flex gap-3 pt-2 flex-wrap">
                        {project.github && (
                            <button
                            onClick={() => window.open(project.github, '_blank')}
                            className="flex items-center gap-2 px-4 py-2 glass-dark text-ocean-text hover:bg-ocean-primary hover:text-white rounded-lg transition-all duration-300"
                            >
                            <FaGithub size={16} />
                            <span className="text-sm font-medium">Code</span>
                            </button>
                        )}
                        {project.demo && (
                            <button
                            onClick={() => window.open(project.demo, '_blank')}
                            className="flex items-center gap-2 px-4 py-2 bg-ocean-primary text-white hover:bg-ocean-accent rounded-lg transition-all duration-300"
                            >
                            {project.demoIcon === 'figma' ? <FaFigma size={16} /> : <ExternalLink size={16} />}
                            <span className="text-sm font-medium">{project.demoLabel}</span>
                            </button>
                        )}
                        {!project.github && !project.demo && (
                            <span className="text-ocean-text/40 text-sm italic">Coming soon</span>
                        )}
                    </div>
                </div>
                </div>
            ))}
            </div>

        </div>
        </div>
    );
};

export default Projects;