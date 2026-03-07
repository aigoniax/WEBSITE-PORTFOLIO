import { Laptop, Server, Smartphone, Gamepad2, Database, Palette } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
        icon: Laptop,
        title: 'Frontend Development',
        skills: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript']
        },
        {
        icon: Server,
        title: 'Backend Development',
        skills: ['Java', 'Python', 'Django']
        },
        {
        icon: Smartphone,
        title: 'Mobile Development',
        skills: ['Kotlin', 'iOS/Android']
        },
        {
        icon: Gamepad2,
        title: 'Game Development',
        skills: ['Game Design', 'Story Writing', 'Bug Testing', 'Feature Implementation']
        },
        {
        icon: Database,
        title: 'Database',
        skills: ['MySQL', 'PostgreSQL', 'SQL']
        },
        {
        icon: Palette,
        title: 'Design & Tools',
        skills: ['Figma', 'Canva', 'UI/UX', 'Prototyping', 'Wireframing', 'Graphic Design', 'Thumbnails']
        }
    ];

    const tools = ['Git', 'GitHub', 'VS Code'];

    const cardStyle = {
        border: '1px solid rgba(114, 47, 55, 0.15)',
        boxShadow: '0 4px 24px rgba(114, 47, 55, 0.08)',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
    };

    const cardHoverStyle = {
        border: '1px solid rgba(201, 169, 110, 0.6)',
        boxShadow: '0 0 0 1px rgba(201, 169, 110, 0.4), 0 0 24px rgba(201, 169, 110, 0.25)',
    };

    return (
        <div className="min-h-screen py-20 px-4">
        <div className="max-w-7xl mx-auto">

            <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-ocean-primary mb-4">
                Skills & Expertise
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-ocean-text/70 max-w-2xl mx-auto">
                Technical skills and tools I've learned and applied through academic projects
            </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                <div
                    key={index}
                    className="glass rounded-2xl p-8"
                    style={cardStyle}
                    onMouseEnter={e => Object.assign(e.currentTarget.style, cardHoverStyle)}
                    onMouseLeave={e => Object.assign(e.currentTarget.style, cardStyle)}
                >
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                        style={{ background: 'linear-gradient(135deg, #C9A96E, #B8860B)' }}>
                        <IconComponent size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-ocean-primary mb-4">{category.title}</h3>
                    <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-3 py-1 glass-dark text-ocean-text text-sm rounded-lg">
                        {skill}
                        </span>
                    ))}
                    </div>
                </div>
                );
            })}
            </div>

            <div className="glass rounded-2xl p-8" style={cardStyle}>
            <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Development Tools</h3>
            <div className="flex flex-wrap justify-center gap-4">
                {tools.map((tool, index) => (
                <div key={index} className="px-6 py-3 glass-dark rounded-xl text-ocean-text font-medium hover:bg-ocean-primary hover:text-white transition-all duration-300">
                    {tool}
                </div>
                ))}
            </div>
            </div>

            <div className="glass rounded-2xl p-8 mt-8" style={cardStyle}>
            <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Soft Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                { label: 'Leadership',          desc: 'Led multiple academic project teams' },
                { label: 'Attention to Detail', desc: 'Ensures correctness and quality in every task' },
                { label: 'Communication',       desc: 'Clearly conveys ideas and updates to teammates' },
                { label: 'Quality-Driven',      desc: 'Consistently checks progress and output accuracy' },
                { label: 'Teamwork',            desc: 'Collaborative and reliable in group settings' },
                { label: 'Adaptability',        desc: 'Embraces new tasks and responsibilities with a flexible and open mindset' },
                ].map((soft, index) => (
                <div
                    key={index}
                    className="glass-dark rounded-xl p-5"
                    style={cardStyle}
                    onMouseEnter={e => Object.assign(e.currentTarget.style, cardHoverStyle)}
                    onMouseLeave={e => Object.assign(e.currentTarget.style, cardStyle)}
                >
                    <h4 className="text-ocean-primary font-bold text-base mb-1">{soft.label}</h4>
                    <p className="text-ocean-text/70 text-sm">{soft.desc}</p>
                </div>
                ))}
            </div>
            </div>

        </div>
        </div>
    );
};

export default Skills;