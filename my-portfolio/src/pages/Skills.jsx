import { Laptop, Server, Smartphone, Gamepad2, Database, Palette } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import TechTag from '../components/TechTag';

const skillCategories = [
    { icon: Laptop,     title: 'Frontend Development', skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'] },
    { icon: Server,     title: 'Backend Development',  skills: ['Java', 'Spring Boot', 'Python', 'Django'] },
    { icon: Smartphone, title: 'Mobile Development',   skills: ['Kotlin', 'Java', 'Android SDK'] },
    { icon: Database,   title: 'Database',             skills: ['PostgreSQL', 'Supabase', 'MySQL', 'SQL'] },
    { icon: Palette,    title: 'Design',               skills: ['Figma', 'Canva', 'UI/UX', 'Prototyping', 'Wireframing', 'Graphic Design', 'Thumbnails'] },
    { icon: Gamepad2,   title: 'Game Development',     skills: ['Game Design', 'Story Writing', 'Bug Testing', 'Feature Implementation'] },
];

const languages = ['Python', 'Java', 'Kotlin', 'JavaScript', 'C'];
const tools = ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Postman', 'Figma'];

const softSkills = [
    { label: 'Leadership',              desc: 'Led a five-member capstone team from proposal to an international conference' },
    { label: 'Organization',            desc: 'Plans tasks, timelines, and documentation so the team stays on track' },
    { label: 'Communication',           desc: 'Best Presenter at ICEEL 2026; explains ideas clearly to any audience' },
    { label: 'Attention to Detail',     desc: 'Checks work for correctness and quality before it ships' },
    { label: 'Analytical Problem-Solving', desc: 'Breaks problems down and works through them step by step' },
    { label: 'Adaptability',            desc: 'Takes on new tasks and roles with a flexible, open mindset' },
];

const Skills = () => {
    return (
        <div className="page">
            <PageHeader
                title="Skills & Expertise"
                subtitle="Technical skills and tools I've learned and applied through academic projects"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-6">
                {skillCategories.map((category, index) => {
                    const Icon = category.icon;
                    return (
                        <Reveal key={category.title} index={index % 3}>
                            <div className="card card-hover h-full p-7">
                                <div className="icon-tile mb-5">
                                    <Icon size={24} />
                                </div>
                                <h3 className="card-title mb-4">{category.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <TechTag key={skill} name={skill} />
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    );
                })}
            </div>

            <Reveal>
                <div className="card p-7 sm:p-9 mb-6">
                    <h3 className="section-title text-center mb-8">Languages & Tools</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-sm font-medium mb-3 text-center md:text-left" style={{ color: 'var(--gold-text)' }}>Programming languages</h4>
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                {languages.map((item) => <TechTag key={item} name={item} />)}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-medium mb-3 text-center md:text-left" style={{ color: 'var(--gold-text)' }}>Tools and IDEs</h4>
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                {tools.map((item) => <TechTag key={item} name={item} />)}
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>

            <Reveal>
                <div className="card p-7 sm:p-9">
                    <h3 className="section-title text-center mb-8">Soft Skills</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {softSkills.map((soft) => (
                            <div
                                key={soft.label}
                                className="rounded-xl p-5"
                                style={{ background: 'var(--burgundy-soft)', borderLeft: '3px solid var(--champagne)' }}
                            >
                                <h4 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.2 }}>
                                    {soft.label}
                                </h4>
                                <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{soft.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Reveal>
        </div>
    );
};

export default Skills;
