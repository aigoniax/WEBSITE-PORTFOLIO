import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All Projects', 'Web Apps', 'Mobile Apps', 'Games'];

    const projects = [
        {
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce solution with real-time inventory management, secure payment integration, and admin dashboard.',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
        category: 'Web Apps',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        github: 'https://github.com/yourusername/project1',
        demo: 'https://demo-link.com'
        },
        {
        title: 'Fitness Tracking App',
        description: 'Cross-platform mobile app for tracking workouts, nutrition, and progress with social features and gamification.',
        image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80',
        category: 'Mobile Apps',
        tags: ['React Native', 'Firebase', 'Redux', 'API'],
        github: 'https://github.com/yourusername/project2',
        demo: 'https://demo-link.com'
        },
        {
        title: 'Space Shooter Game',
        description: '2D action game with stunning visuals, smooth gameplay mechanics, and global leaderboards for competitive play.',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',
        category: 'Games',
        tags: ['Unity', 'C#', 'Game Design', 'UI/UX'],
        github: 'https://github.com/yourusername/project3',
        demo: 'https://demo-link.com'
        },
        {
        title: 'Project Management Tool',
        description: 'Collaborative project management platform with Kanban boards, real-time updates, and team communication.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        category: 'Web Apps',
        tags: ['Vue.js', 'Express', 'PostgreSQL', 'Socket.io'],
        github: 'https://github.com/yourusername/project4',
        demo: 'https://demo-link.com'
        },
        {
        title: 'Social Media App',
        description: 'Modern social networking app with photo sharing, stories, messaging, and engagement analytics.',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
        category: 'Mobile Apps',
        tags: ['Flutter', 'Dart', 'Firebase', 'Cloud'],
        github: 'https://github.com/yourusername/project5',
        demo: 'https://demo-link.com'
        },
        {
        title: 'RPG Adventure Game',
        description: 'Fantasy RPG with rich storyline, character progression, inventory system, and immersive world design.',
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80',
        category: 'Games',
        tags: ['Unreal Engine', 'C++', 'Blueprint', '3D'],
        github: 'https://github.com/yourusername/project6',
        demo: 'https://demo-link.com'
        }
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
                Explore some of my recent work across web, mobile, and game development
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
                <div key={index} className="glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden bg-ocean-secondary/20">
                    <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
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

                    <div className="flex gap-4 pt-4">
                    <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 glass-dark text-ocean-text hover:bg-ocean-primary hover:text-white rounded-lg transition-all duration-300"
                    >
                        <FaGithub size={18} />
                        <span className="text-sm font-medium">Code</span>
                    </a>
                    <a 
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-ocean-primary text-white hover:bg-ocean-accent rounded-lg transition-all duration-300"
                    >
                        <ExternalLink size={18} />
                        <span className="text-sm font-medium">Demo</span>
                    </a>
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