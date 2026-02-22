import { Laptop, Server, Smartphone, Gamepad2, Database, Palette } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
        icon: Laptop,
        title: 'Frontend Development',
        color: 'from-pink-400 to-purple-500',
        skills: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript']
        },
        {
        icon: Server,
        title: 'Backend Development',
        color: 'from-blue-400 to-cyan-500',
        skills: ['Java', 'Python', 'Django']
        },
        {
        icon: Smartphone,
        title: 'Mobile Development',
        color: 'from-green-400 to-teal-500',
        skills: ['Kotlin', 'iOS/Android']
        },
        {
        icon: Gamepad2,
        title: 'Game Development',
        color: 'from-orange-400 to-red-500',
        skills: ['Game Design', 'Story Writing', 'Bug Testing', 'Feature Implementation']
        },
        {
        icon: Database,
        title: 'Database',
        color: 'from-indigo-400 to-purple-500',
        skills: ['MySQL', 'PostgreSQL', 'SQL']
        },
        {
        icon: Palette,
        title: 'Design & Tools',
        color: 'from-yellow-400 to-orange-500',
        skills: ['Figma', 'Canva', 'UI/UX', 'Prototyping', 'Wireframing', 'Graphic Design', 'Thumbnails']
        }
    ];

    const tools = [
        'Git', 'GitHub', 'VS Code'
    ];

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
                <div key={index} className="glass rounded-2xl p-8 relative" style={{
                    border: '1px solid transparent',
                    backgroundClip: 'padding-box',
                    boxShadow: '0 0 0 1px rgba(167, 139, 250, 0.3), 0 0 20px rgba(167, 139, 250, 0.08)'
                }}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6`}>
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

            <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Development Tools</h3>
            <div className="flex flex-wrap justify-center gap-4">
                {tools.map((tool, index) => (
                <div key={index} className="px-6 py-3 glass-dark rounded-xl text-ocean-text font-medium hover:bg-ocean-primary hover:text-white transition-all duration-300">
                    {tool}
                </div>
                ))}
            </div>
            </div>

            {/* Soft Skills Section */}
            <div className="glass rounded-2xl p-8 mt-8">
            <h3 className="text-2xl font-bold text-ocean-primary text-center mb-8">Soft Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                { label: 'Leadership', desc: 'Led multiple academic project teams' },
                { label: 'Attention to Detail', desc: 'Ensures correctness and quality in every task' },
                { label: 'Communication', desc: 'Clearly conveys ideas and updates to teammates' },
                { label: 'Quality-Driven', desc: 'Consistently checks progress and output accuracy' },
                { label: 'Teamwork', desc: 'Collaborative and reliable in group settings' },
                { label: 'Adaptability', desc: 'Embraces new tasks and responsibilities with a flexible and open mindset' },
                ].map((soft, index) => (
                <div key={index} className="glass-dark rounded-xl p-5" style={{
                    boxShadow: '0 0 0 1px rgba(167, 139, 250, 0.3), 0 0 20px rgba(167, 139, 250, 0.08)'
                }}>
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