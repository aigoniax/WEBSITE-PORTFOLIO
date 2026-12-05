import { Code, Rocket, Award, Users, Download } from 'lucide-react';
import profilePhoto from '../assets/profile.webp';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const highlights = [
    { icon: Code,   label: '3+ years',       sublabel: 'Coding and development experience' },
    { icon: Rocket, label: '6 projects',     sublabel: 'Web, mobile, and design work' },
    { icon: Users,  label: 'Project lead',   sublabel: 'Five-member capstone team' },
    { icon: Award,  label: 'Best Presenter', sublabel: 'ICEEL 2026' },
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
                            accepted for the ACM proceedings and I received the Best Presenter award.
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
                                <h4 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--burgundy)', lineHeight: 1.15 }}>
                                    {item.label}
                                </h4>
                                <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{item.sublabel}</p>
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </div>
    );
};

export default About;
