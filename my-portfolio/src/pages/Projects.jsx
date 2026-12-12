import { useState, useCallback } from 'react';
import { FaGithub, FaGooglePlay } from 'react-icons/fa';
import { FaFigma } from 'react-icons/fa6';
import { createPortal } from 'react-dom';
import { ExternalLink, ChevronLeft, ChevronRight, Award, BookOpen, Maximize2, Lock } from 'lucide-react';

import ochLanding from '../assets/och-landing.webp';
import ochSignin from '../assets/och-signin.webp';
import ochDashboard from '../assets/och-dashboard.webp';
import komyouLanding from '../assets/komyou+-landing.webp';
import komyouHome from '../assets/komyou+-home.webp';
import komyouRide from '../assets/komyou+-ride.webp';
import csSignin from '../assets/cs-signin.webp';
import csHome from '../assets/cs-home.webp';
import rlLogin from '../assets/rl-login.jpg';
import rlHome from '../assets/rl-home.jpg';
import rlBook from '../assets/rl-book.jpg';
import ab1 from '../assets/ab1.webp';
import ab2 from '../assets/ab2.webp';
import ab3 from '../assets/ab3.webp';
import akaiFeature from '../assets/akai-feature.webp';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import TechTag from '../components/TechTag';
import CaseStudy from '../components/CaseStudy';

const ImageCarousel = ({ images, title, height = 'h-56', fit = 'object-cover', bg = 'bg-ocean-secondary/20', shade = true }) => {
    const [current, setCurrent] = useState(0);
    const [lightbox, setLightbox] = useState(false);

    const prev = (e) => { e.stopPropagation(); setCurrent((current - 1 + images.length) % images.length); };
    const next = (e) => { e.stopPropagation(); setCurrent((current + 1) % images.length); };

    return (
        <>
            {lightbox && createPortal(
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onClick={() => setLightbox(false)}>
                    <button onClick={() => setLightbox(false)} style={{ position: 'absolute', top: '20px', right: '24px', color: 'white', fontSize: '28px', fontWeight: 'bold', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                    {images.length > 1 && (
                        <button onClick={(e) => { e.stopPropagation(); setCurrent((current - 1 + images.length) % images.length); }}
                            style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: 'white', fontSize: '22px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
                    )}
                    {images.length > 1 && (
                        <button onClick={(e) => { e.stopPropagation(); setCurrent((current + 1) % images.length); }}
                            style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: 'white', fontSize: '22px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
                    )}
                    {images.length > 1 && (
                        <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
                            {images.map((_, i) => (
                                <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                                    style={{ width: i === current ? '24px' : '8px', height: '8px', borderRadius: '999px', background: i === current ? 'white' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
                            ))}
                        </div>
                    )}
                    <img src={images[current]} alt={`${title} screenshot ${current + 1}`}
                        style={{ maxWidth: 'min(92vw, 1200px)', maxHeight: '80vh', objectFit: 'contain', borderRadius: '12px', boxShadow: '0 0 60px rgba(0,0,0,0.8)' }}
                        onClick={(e) => e.stopPropagation()} />
                </div>,
                document.getElementById('lightbox-root')
            )}

            <div className={`relative ${height} overflow-hidden ${bg} group/carousel cursor-pointer`} onClick={() => setLightbox(true)}>
                <img src={images[current]} alt={`${title} screenshot ${current + 1}`} className={`w-full h-full ${fit} transition-transform duration-700 ease-out group-hover/carousel:scale-105`} />
                {shade && <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>}
                {/* Hover panel: slides up from the bottom */}
                <div
                    className="absolute inset-x-0 bottom-0 translate-y-full group-hover/carousel:translate-y-0 transition-transform duration-500 ease-out pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(92, 37, 44, 0.96), rgba(114, 47, 55, 0.88) 55%, rgba(114, 47, 55, 0))', padding: '36px 16px 26px' }}
                >
                    <span className="flex items-center gap-2 text-white text-sm font-medium">
                        <Maximize2 size={15} />
                        {images.length > 1 ? `View ${images.length} screenshots` : 'View full image'}
                    </span>
                </div>
                {images.length > 1 && (
                    <>
                        <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-black/70"><ChevronLeft size={16} /></button>
                        <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-black/70"><ChevronRight size={16} /></button>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {images.map((_, i) => (
                                <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-3' : 'bg-white/50'}`} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

const featured = {
    title: 'AkAI',
    subtitle: 'Offline Filipino Sign Language Conversation Assistant',
    role: 'Project Lead and Documentation Lead',
    description: 'An offline Android app that helps Filipino Sign Language users and non-signing hearing people hold a conversation. It recognizes signs through the phone camera and turns speech into text, all without an internet connection. I led our five-member capstone team and wrote the core technical and management documentation.',
    images: [akaiFeature],
    categories: ['Mobile Apps'],
    tags: ['Kotlin', 'Android', 'TensorFlow Lite', 'MediaPipe', 'Vosk'],
    recognition: [
        { icon: BookOpen, text: 'ICEEL 2026, accepted for the ACM proceedings' },
        { icon: Award,    text: 'Best Presentation, ICEEL 2026' },
    ],
    github: 'https://github.com/Desiigner101/AkAI-Android',
    demo: 'https://play.google.com/store/apps/details?id=com.akai',
    demoLabel: 'Get it on Google Play',
    demoIcon: 'play',
};

const projects = [
    {
        title: 'OpenCodeHub',
        role: 'Lead Developer',
        description: 'A collaborative web platform where students and beginners can share, upload, and manage projects together with team contribution tracking.',
        images: [ochLanding, ochSignin, ochDashboard],
        categories: ['Web Apps'],
        tags: ['Django', 'Python', 'Supabase', 'PostgreSQL'],
        github: 'https://github.com/aigoniax/CSIT327-G8-OPENCODEHUB.git',
        demo: 'https://csit327-g8-opencodehub-mciy.onrender.com/',
        demoLabel: 'Live demo',
        demoIcon: 'link',
    },
    {
        title: 'AgriBridge',
        role: 'Sole Developer',
        description: 'A web and mobile marketplace that connects local farmers in Cebu directly to fresh produce buyers, cutting out middlemen, reducing food waste, and enabling cash-on-pickup orders with built-in chat.',
        images: [ab1, ab2, ab3],
        categories: ['Web Apps', 'Mobile Apps'],
        tags: ['React', 'Kotlin', 'Spring Boot', 'PostgreSQL'],
        github: null,
        demo: 'https://agribridge-frontend.onrender.com',
        demoLabel: 'Live demo',
        demoIcon: 'link',
    },
    {
        title: 'ReadLog',
        description: 'A mobile book management app for tracking your reading: add, remove, and search books, set reading statuses, write notes and reviews, and discover free books online.',
        images: [rlLogin, rlHome, rlBook],
        categories: ['Mobile Apps'],
        tags: ['Kotlin', 'Android'],
        github: null,
        privateRepo: true,
        demo: null,
    },
    {
        title: 'KomYOU+',
        description: 'A commute app prototype designed in Figma that helps users track rides, check live traffic, and find the fastest way around the city.',
        images: [komyouLanding, komyouHome, komyouRide],
        categories: ['Figma'],
        tags: ['Figma', 'UI/UX', 'Prototyping'],
        github: null,
        demo: 'https://www.figma.com/proto/BPKVsmNscu7llQANLIJ876/Komyou-?node-id=2096-779&p=f&t=GhLEj345chsFzAR1-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2094%3A478',
        demoLabel: 'View prototype',
        demoIcon: 'figma',
    },
    {
        title: 'Cuppa Sweets',
        description: 'A mobile ordering app prototype designed in Figma for a coffee and dessert shop, with a clean menu, categories, and a smooth ordering flow.',
        images: [csSignin, csHome],
        categories: ['Figma'],
        tags: ['Figma', 'UI/UX', 'Prototyping'],
        github: null,
        demo: 'https://www.figma.com/proto/Aif2VmUxsgOaqz8bLZ4jNM/Cuppa-Sweets?node-id=63-93&p=f&t=QPTa1DGlwCs3aMM8-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
        demoLabel: 'View prototype',
        demoIcon: 'figma',
    },
    // EquiTrack is hidden until it has a description and screenshots. Add it back here when it's ready.
];

const categories = ['All Projects', 'Web Apps', 'Mobile Apps', 'Figma'];

const ProjectLinks = ({ project }) => (
    <div className="flex gap-3 flex-wrap">
        {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <FaGithub size={16} />
                Code
            </a>
        )}
        {!project.github && project.privateRepo && (
            <span
                className="btn btn-sm"
                style={{ color: 'var(--ink-muted)', border: '1px dashed var(--outline-border)', cursor: 'default' }}
                title="This project's code is in a private repository"
            >
                <Lock size={15} />
                Private repository
            </span>
        )}
        {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                {project.demoIcon === 'figma' ? <FaFigma size={16} />
                    : project.demoIcon === 'play' ? <FaGooglePlay size={15} />
                    : <ExternalLink size={16} />}
                {project.demoLabel}
            </a>
        )}
    </div>
);

const Projects = () => {
    const [filter, setFilter] = useState('All Projects');
    const [storyOpen, setStoryOpen] = useState(false);
    const closeStory = useCallback(() => setStoryOpen(false), []);

    const matches = (project) => filter === 'All Projects' || project.categories.includes(filter);
    const filteredProjects = projects.filter(matches);
    const showFeatured = matches(featured);

    return (
        <div className="page">
            <PageHeader
                title="Featured Projects"
                subtitle="Work I've built and led across web, mobile, and design"
            />

            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12 enter" style={{ '--i': 3 }} role="group" aria-label="Filter projects">
                {categories.map((category) => {
                    const active = filter === category;
                    return (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            aria-pressed={active}
                            className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Featured: AkAI */}
            {showFeatured && (
                <article className="card overflow-hidden grid lg:grid-cols-12 mb-6 sm:mb-8 enter" style={{ '--i': 4 }}>
                    <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--burgundy-line)' }}>
                        <ImageCarousel
                            images={featured.images}
                            title={featured.title}
                            height="h-48 sm:h-64 lg:h-full lg:min-h-[340px]"
                            fit="object-contain"
                            bg="bg-white"
                            shade={false}
                        />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col gap-4">
                        <div className="flex flex-wrap gap-2">
                            {featured.recognition.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <span key={item.text} className="tag-gold">
                                        <Icon size={14} />
                                        {item.text}
                                    </span>
                                );
                            })}
                        </div>
                        <div>
                            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.05 }}>
                                {featured.title}
                            </h2>
                            <p className="font-medium mt-1" style={{ color: 'var(--ink)' }}>{featured.subtitle}</p>
                            <p className="text-sm mt-1" style={{ color: 'var(--gold-text)' }}>{featured.role}</p>
                        </div>
                        <p style={{ color: 'var(--ink-muted)', lineHeight: 1.75, maxWidth: '42rem' }}>{featured.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {featured.tags.map((tag) => <TechTag key={tag} name={tag} />)}
                        </div>
                        <div className="pt-1">
                            <div className="flex gap-3 flex-wrap">
                                <button type="button" onClick={() => setStoryOpen(true)} className="btn btn-outline btn-sm">
                                    <BookOpen size={16} />
                                    Read the story
                                </button>
                                <ProjectLinks project={featured} />
                            </div>
                        </div>
                    </div>
                </article>
            )}

            {storyOpen && <CaseStudy project={featured} onClose={closeStory} />}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProjects.map((project, index) => (
                    <Reveal key={project.title} index={index % 3}>
                        <article className="card card-hover overflow-hidden h-full flex flex-col">
                            <ImageCarousel images={project.images} title={project.title} />
                            <div className="p-6 flex flex-col gap-3 flex-1">
                                <div>
                                    <h3 className="card-title">{project.title}</h3>
                                    {project.role && (
                                        <p className="text-sm mt-0.5" style={{ color: 'var(--gold-text)' }}>{project.role}</p>
                                    )}
                                </div>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => <TechTag key={tag} name={tag} small />)}
                                </div>
                                <div className="mt-auto pt-2">
                                    <ProjectLinks project={project} />
                                </div>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    );
};

export default Projects;