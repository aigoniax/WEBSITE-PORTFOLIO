import { useState } from 'react';
import { Laptop, Server, Smartphone, Gamepad2, Database, Palette } from 'lucide-react';

const Skills = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const skillCategories = [
        { icon: Laptop,    title: 'Frontend Development', skills: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'] },
        { icon: Server,    title: 'Backend Development',  skills: ['Java', 'Python', 'Django'] },
        { icon: Smartphone,title: 'Mobile Development',   skills: ['Kotlin', 'Android'] },
        { icon: Gamepad2,  title: 'Game Development',     skills: ['Game Design', 'Story Writing', 'Bug Testing', 'Feature Implementation'] },
        { icon: Database,  title: 'Database',             skills: ['MySQL', 'PostgreSQL', 'SQL'] },
        { icon: Palette,   title: 'Design & Tools',       skills: ['Figma', 'Canva', 'UI/UX', 'Prototyping', 'Wireframing', 'Graphic Design', 'Thumbnails'] },
    ];

    const tools = ['Git', 'GitHub', 'VS Code'];

    const getCardStyle = (id) => ({
        border: '1px solid rgba(114, 47, 55, 0.12)',
        borderLeft: hoveredCard === id ? '4px solid #722F37' : '1px solid rgba(114, 47, 55, 0.12)',
        boxShadow: hoveredCard === id
            ? '0 12px 40px rgba(114, 47, 55, 0.12), 0 4px 16px rgba(114, 47, 55, 0.08)'
            : '0 2px 12px rgba(114, 47, 55, 0.06)',
        transform: hoveredCard === id ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
    });

    const getSoftCardStyle = (id) => ({
        border: '1px solid rgba(114, 47, 55, 0.1)',
        borderLeft: hoveredCard === id ? '4px solid #C9A96E' : '1px solid rgba(114, 47, 55, 0.1)',
        boxShadow: hoveredCard === id
            ? '0 8px 28px rgba(114, 47, 55, 0.1)'
            : '0 2px 8px rgba(114, 47, 55, 0.04)',
        transform: hoveredCard === id ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
    });

    return (
        <div className="min-h-screen py-20 px-4">
        <div className="max-w-7xl mx-auto">

            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-ocean-primary mb-4">Skills & Expertise</h1>
                <div className="w-24 h-1 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full mb-6"></div>
                <p className="text-lg text-ocean-text/70 max-w-2xl mx-auto">
                    Technical skills and tools I've learned and applied through academic projects
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => {
                const IconComponent = category.icon;
                const id = `skill-${index}`;
                return (
                <div
                    key={index}
                    className="glass rounded-2xl p-8"
                    style={getCardStyle(id)}
                    onMouseEnter={() => setHoveredCard(id)}
                    onMouseLeave={() => setHoveredCard(null)}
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

            <div className="glass rounded-2xl p-8" style={getCardStyle('tools')}>
                <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Development Tools</h3>
                <div className="flex flex-wrap justify-center gap-4">
                    {tools.map((tool, index) => (
                    <div key={index} className="px-6 py-3 glass-dark rounded-xl text-ocean-text font-medium hover:bg-ocean-primary hover:text-white transition-all duration-300">
                        {tool}
                    </div>
                    ))}
                </div>
            </div>

            <div className="glass rounded-2xl p-8 mt-8" style={getCardStyle('soft')}>
                <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Soft Skills</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                    { label: 'Leadership',          desc: 'Led multiple academic project teams' },
                    { label: 'Attention to Detail', desc: 'Ensures correctness and quality in every task' },
                    { label: 'Communication',       desc: 'Clearly conveys ideas and updates to teammates' },
                    { label: 'Quality-Driven',      desc: 'Consistently checks progress and output accuracy' },
                    { label: 'Teamwork',            desc: 'Collaborative and reliable in group settings' },
                    { label: 'Adaptability',        desc: 'Embraces new tasks and responsibilities with a flexible and open mindset' },
                    ].map((soft, index) => {
                        const sid = `soft-${index}`;
                        return (
                        <div
                            key={index}
                            className="glass-dark rounded-xl p-5"
                            style={getSoftCardStyle(sid)}
                            onMouseEnter={() => setHoveredCard(sid)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <h4 className="text-ocean-primary font-bold text-base mb-1">{soft.label}</h4>
                            <p className="text-ocean-text/70 text-sm">{soft.desc}</p>
                        </div>
                        );
                    })}
                </div>
            </div>

        </div>
        </div>
    );
};

export default Skills;