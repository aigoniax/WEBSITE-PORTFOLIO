import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="h-screen flex flex-col overflow-hidden">
        <div className="flex-grow flex items-center justify-center px-4">
            <div className="max-w-4xl w-full">
            <div
                className="glass rounded-3xl p-8 md:p-12 text-center space-y-6"
                style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.12), 0 2px 8px rgba(114, 47, 55, 0.08)' }}
            >
                <div className="inline-block px-4 py-2 glass-dark rounded-full text-ocean-accent text-sm font-medium mb-4">
                <div className="flex items-center gap-2">
                    <Briefcase size={16} />
                    <span>Available for Work</span>
                </div>
                </div>

                <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl text-ocean-text/80 font-light">
                    Hi, I'm
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold text-ocean-primary">
                    Ashley Igonia
                </h1>
                <p className="text-3xl md:text-4xl text-ocean-secondary font-semibold">
                    IT Student & Creative Enthusiast
                </p>
                </div>

                <p className="text-lg md:text-xl text-ocean-text/70 max-w-2xl mx-auto leading-relaxed">
                I craft beautiful digital experiences through code and design. I love learning, taking on new challenges,
                and growing through every project I work on — always open to exploring opportunities across any field.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Link to="/projects" className="px-8 py-4 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg, #722F37, #9B3A44)' }}>
                    View My Work
                </Link>
                <Link to="/contact" className="px-8 py-4 glass-dark text-ocean-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                    style={{ border: '1px solid rgba(114, 47, 55, 0.2)' }}>
                    Get In Touch
                </Link>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default Home;