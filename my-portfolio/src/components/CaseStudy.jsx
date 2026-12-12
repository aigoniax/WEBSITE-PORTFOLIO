import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Award, BookOpen, Users } from 'lucide-react';
import { FaGithub, FaGooglePlay } from 'react-icons/fa';
import TechTag from './TechTag';

const Section = ({ title, children }) => (
    <section className="mt-7">
        <h3 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.2 }}>{title}</h3>
        <div className="mt-2" style={{ color: 'var(--ink-muted)', lineHeight: 1.8 }}>{children}</div>
    </section>
);

// The AkAI story: problem, solution, testing, role, outcome.
const CaseStudy = ({ project, onClose }) => {
    const closeRef = useRef(null);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKey);
        };
    }, [onClose]);

    return createPortal(
        <div
            className="dialog-backdrop fixed inset-0 flex items-end sm:items-center justify-center p-3 sm:p-6"
            style={{ zIndex: 9999, background: 'rgba(20, 10, 12, 0.6)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
            onClick={onClose}
        >
            <article
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-title"
                className="dialog-panel card relative w-full max-w-2xl overflow-y-auto"
                style={{ maxHeight: 'min(88vh, 900px)' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 sm:px-10 pt-8 pb-8 sm:pb-10">
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="icon-btn absolute top-4 right-4"
                        aria-label="Close"
                    >
                        <X size={18} />
                    </button>

                    <p className="text-sm font-medium" style={{ color: 'var(--gold-text)' }}>Case study</p>
                    <h2 id="case-study-title" className="font-display mt-1 pr-12" style={{ fontSize: 'clamp(2rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.05 }}>
                        {project.title}
                    </h2>
                    <p className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>{project.subtitle}</p>

                    <Section title="The problem">
                        <p>
                            Deaf learners who use Filipino Sign Language (FSL) often struggle to talk with hearing
                            people who don't sign. Interpreters aren't always around, and most translation tools need
                            an internet connection.
                        </p>
                    </Section>

                    <Section title="What we built">
                        <p>
                            An Android app that works fully offline. It recognizes FSL signs through the phone's
                            camera and turns spoken words into text, showing both sides in one conversation thread.
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3">
                            {project.tags.map((tag) => <TechTag key={tag} name={tag} />)}
                        </div>
                    </Section>

                    <Section title="How we tested it">
                        <p>
                            We ran user testing with Deaf and hearing participants, then used their feedback to
                            improve the app before testing it again.
                        </p>
                    </Section>

                    <Section title="My role">
                        <p>
                            As project lead, I coordinated our five-member team, planned the work and deadlines, and
                            wrote the project's core technical and management documentation. I also presented our
                            paper at ICEEL 2026.
                        </p>
                    </Section>

                    <Section title="Outcome">
                        <ul className="space-y-2.5 mt-1">
                            <li className="flex items-start gap-3"><BookOpen size={18} className="mt-1 flex-shrink-0" style={{ color: 'var(--gold-text)' }} />Paper accepted for the ACM proceedings of ICEEL 2026</li>
                            <li className="flex items-start gap-3"><Award size={18} className="mt-1 flex-shrink-0" style={{ color: 'var(--gold-text)' }} />Best Presentation award at ICEEL 2026</li>
                            <li className="flex items-start gap-3"><Users size={18} className="mt-1 flex-shrink-0" style={{ color: 'var(--gold-text)' }} />Published on Google Play for anyone to download</li>
                        </ul>
                    </Section>

                    <div className="flex flex-wrap gap-3 mt-8">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                            <FaGooglePlay size={15} />
                            Get it on Google Play
                        </a>
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                            <FaGithub size={16} />
                            Code
                        </a>
                    </div>
                </div>
            </article>
        </div>,
        document.body
    );
};

export default CaseStudy;
