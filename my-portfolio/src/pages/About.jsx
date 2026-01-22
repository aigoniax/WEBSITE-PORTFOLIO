import { Code, Palette, Rocket, Users } from 'lucide-react';
import Footer from '../components/Footer';


const About = () => {
    const stats = [
        { icon: Code, label: '5+ Years', sublabel: 'Development Experience' },
        { icon: Rocket, label: '50+ Projects', sublabel: 'Successfully Delivered' },
        { icon: Users, label: '20+ Clients', sublabel: 'Satisfied Worldwide' },
        { icon: Palette, label: 'Creative', sublabel: 'Problem Solver' },
    ];

    return (
        <>
            <div className="flex-grow flex items-center py-4 px-4 pt-20 pb-4">
                <div className="max-w-6xl mx-auto w-full">
                
                <div className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-ocean-primary mb-3">
                    About Me
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                    
                    <div className="glass rounded-2xl p-4 space-y-3">
                    <div className="w-24 h-24 mx-auto glass-dark rounded-full flex items-center justify-center text-4xl font-bold text-ocean-primary">
                        YN
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-ocean-text mb-1">Your Name</h2>
                        <p className="text-ocean-secondary font-medium text-sm">Full Stack Developer</p>
                    </div>
                    </div>

                    <div className="glass rounded-2xl p-4 space-y-2">
                    <h3 className="text-xl font-bold text-ocean-primary mb-2">My Journey</h3>
                    <p className="text-ocean-text/80 leading-relaxed text-sm">
                        I'm a passionate developer with a keen eye for design and a love for creating seamless 
                        digital experiences. My journey in tech started with a curiosity for how things work, 
                        and it has evolved into a career of building innovative solutions.
                    </p>
                    <p className="text-ocean-text/80 leading-relaxed text-sm">
                        From web applications to mobile apps and even game development, I thrive on challenges 
                        that push the boundaries of what's possible.
                    </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                        <div key={index} className="glass rounded-2xl p-3 text-center hover:scale-105 transition-transform duration-300">
                        <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-ocean-primary to-ocean-accent flex items-center justify-center">
                            <IconComponent size={20} className="text-white" />
                        </div>
                        <h4 className="text-base font-bold text-ocean-primary mb-1">{stat.label}</h4>
                        <p className="text-xs text-ocean-text/70">{stat.sublabel}</p>
                        </div>
                    );
                    })}
                </div>

                </div>
            </div>
            <Footer />
        </>
    );
};

export default About;