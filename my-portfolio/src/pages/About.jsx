import { Code, Rocket, Award, Users, Download } from 'lucide-react';
import profilePhoto from '../assets/profile.webp';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Recognition from '../components/Recognition';

const highlights = [
    { icon: Code,   label: '3+ years',       sublabel: 'Coding and development experience' },
    { icon: Rocket, label: '6 projects',     sublabel: 'Web, mobile, and design work' },
    { icon: Users,  label: 'Project lead',   sublabel: 'Five-member capstone team' },
    { icon: Award,  label: 'Best Presentation', sublabel: 'ICEEL 2026' },
];

const milestones = [
    {
        date: '2021 – 2023',
        title: 'Senior High School, STEM',
        place: 'Asian College of Technology',
        detail: 'Received the Best Research award and served as Vice President of the Science Club.',
    },
    {
        date: '2023',
        title: 'Started BS Information Technology',
        place: 'Cebu Institute of Technology – University',
        detail: "Built web, mobile, and design projects, and stayed a consistent Dean's Lister.",
    },
    {
        date: 'April 2026',
        title: 'AkAI approved as our capstone',
        place: 'Capstone project, CIT-U',
        detail: 'Became project lead of a five-member team building an offline Filipino Sign Language assistant.',
    },
    {
        date: 'November 2026',
        title: 'Presented at ICEEL 2026',
        place: '10th International Conference on Education and E-Learning',
        detail: 'Our paper was accepted for the ACM proceedings, and I received the Best Presentation award.',
    },
    {
        date: '2027',
        title: 'Graduation (expected)',
        place: 'BS Information Technology, CIT-U',
        detail: 'Excited to start my first role in tech and keep learning.',
        upcoming: true,
    },
];

const About = () => {
    return (
        <div className="page flex-1 flex flex-col justify-center">
            <PageHeader title="About Me" />

            <div className="grid lg:grid-cols-5 gap-6 mb-6">
                {/* Profile */}
                <div className="card lg:col-span-2 p-8 sm:p-10 flex flex-col items-center justify-center text-center enter" style={{ '--i': 2 }}>
                    <img
                        src={profilePhoto}
                        alt="Ashley Igonia"
                        className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover"
                        style={{ objectPosition: 'top', border: '3px solid rgba(114, 47, 55, 0.15)', boxShadow: '0 8px 32px rgba(114, 47, 55, 0.12)' }}
                    />
                    <h2 className="font-display mt-6" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.1 }}>
                        Ashley Igonia
                    </h2>
                    <p className="mt-2 font-medium" style={{ color: 'var(--gold-text)', fontSize: '1.05rem' }}>
                        IT Student, Developer & Team Lead
                    </p>
                    <p className="mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
                        Cebu Institute of Technology – University
                    </p>
                    <a href="/Igonia-Ashley-Resume.pdf" download className="btn btn-outline btn-sm mt-6">
                        <Download size={15} />
                        Download CV
                    </a>
                </div>

                {/* Story */}
                <div className="card lg:col-span-3 p-8 sm:p-10 enter" style={{ '--i': 3 }}>
                    <h3 className="section-title mb-4">My Journey</h3>
                    <div className="space-y-4" style={{ color: 'var(--ink-muted)', lineHeight: 1.8, maxWidth: '40rem' }}>
                        <p>
                            I'm a fourth-year BS Information Technology student at Cebu Institute of Technology – University
                            and a consistent Dean's Lister. I've worked across the stack: I built AgriBridge on my own,
                            including a React web app, a Kotlin Android app, and a Spring Boot backend, and led full-stack
                            development of OpenCodeHub with Django and Supabase. I also design interfaces in Figma, from
                            wireframes to clickable prototypes.
                        </p>
                        <p>
                            Leading teams is where I do my best work. As project lead of our capstone, AkAI, I
                            guided a five-member team in building an offline Filipino Sign Language
                            conversation assistant for Deaf learners and wrote its core technical and
                            management documentation. We presented our paper at ICEEL 2026, where it was
                            accepted for the ACM proceedings and I received the Best Presentation award.
                        </p>
                        <p>
                            I'm comfortable writing the code, designing the screens, or keeping the whole team
                            on track, whichever the project needs. I'm looking for a role where I can keep
                            growing as both a developer and a leader.
                        </p>
                    </div>
                </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {highlights.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <Reveal key={item.label} index={index}>
                            <div className="card card-hover h-full p-5 sm:p-6 text-center">
                                <div className="icon-tile mx-auto mb-4 rounded-full">
                                    <Icon size={22} />
                                </div>
                                <h4 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.15 }}>
                                    {item.label}
                                </h4>
                                <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{item.sublabel}</p>
                            </div>
                        </Reveal>
                    );
                })}
            </div>

            <Recognition />

            {/* Timeline */}
            <section className="mt-16 sm:mt-20" aria-labelledby="milestones-title">
                <Reveal>
                    <h3 id="milestones-title" className="section-title text-center mb-10 sm:mb-12">Milestones</h3>
                </Reveal>
                <ol className="timeline">
                    {milestones.map((item, index) => (
                        <li key={item.title} className={`timeline-item ${index % 2 ? 'is-right' : 'is-left'} ${item.upcoming ? 'is-upcoming' : ''}`}>
                            <span className="timeline-dot" aria-hidden="true" />
                            <Reveal>
                                <div className="card card-hover p-5 sm:p-6">
                                    <p className="text-sm font-medium" style={{ color: 'var(--gold-text)' }}>{item.date}</p>
                                    <h4 className="font-display mt-1" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.15 }}>
                                        {item.title}
                                    </h4>
                                    <p className="text-sm mt-0.5" style={{ color: 'var(--ink)' }}>{item.place}</p>
                                    <p className="text-sm mt-2" style={{ color: 'var(--ink-muted)', lineHeight: 1.7 }}>{item.detail}</p>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
};

export default About;
