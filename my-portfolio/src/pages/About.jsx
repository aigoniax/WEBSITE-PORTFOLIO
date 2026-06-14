import { Code, Palette, Rocket, Users } from 'lucide-react';
import profilePhoto from '../assets/profile.png';

const About = () => {
    const stats = [
        { icon: Code,    label: '3+ Years',        sublabel: 'Coding & Development Experience' },
        { icon: Rocket,  label: '5+ Projects',     sublabel: 'Academic & Personal Projects' },
        { icon: Users,   label: 'Detail-Oriented',  sublabel: 'Focused on Quality & Precision' },
        { icon: Palette, label: 'Creative',          sublabel: 'Graphic Design & Branding' },
    ];

    return (
        <div className="min-h-screen flex flex-col justify-center py-10 px-8">
            <div className="max-w-7xl mx-auto w-full">

                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-ocean-primary mb-4">
                        About Me
                    </h1>
                    <div className="w-32 h-1.5 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="glass rounded-3xl p-8 flex flex-col items-center justify-center min-h-64 space-y-6"
                        style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.1)' }}>
                        <img
                            src={profilePhoto}
                            alt="Ashley Igonia"
                            className="w-48 h-48 mx-auto rounded-full object-cover"
                            style={{ border: '3px solid rgba(114, 47, 55, 0.15)', boxShadow: '0 8px 32px rgba(114, 47, 55, 0.12)' }}
                        />
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-ocean-text mb-2">Ashley Igonia</h2>
                            <p className="text-ocean-secondary font-semibold text-lg">IT Student & Creative Enthusiast</p>
                        </div>
                    </div>

                    <div className="glass rounded-3xl p-8 space-y-3"
                        style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.1)' }}>
                        <h3 className="text-2xl font-bold text-ocean-primary mb-3">My Journey</h3>
                        <p className="text-ocean-text/80 leading-relaxed text-base text-justify">
                            I am a third-year BSIT student with hands-on experience in both technology and creative projects.
                            Throughout my academic journey, I have developed mobile applications, contributed to game development,
                            and worked as a full-stack and lead developer on web applications.
                            In addition to technical development, I have also explored graphic design through academic projects,
                            creating branding logos, mood boards, and posters that bring ideas to life. These experiences strengthened
                            my creativity and attention to detail while complementing my technical skills.
                        </p>
                        <p className="text-ocean-text/80 leading-relaxed text-base text-justify">
                            I am highly adaptable and eager to take on diverse responsibilities, whether in development, administrative
                            support, research, content creation, or other tasks. I work diligently with strong attention to detail, ensuring
                            every project I handle is thoughtfully executed. My goal is to continuously learn, grow, and deliver meaningful
                            and polished results in any role I take on.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon;
                        return (
                            <div key={index} className="glass rounded-2xl p-5 text-center hover:scale-105 transition-transform duration-300"
                                style={{ boxShadow: '0 4px 24px rgba(114, 47, 55, 0.08)' }}>
                                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-ocean-primary to-ocean-accent flex items-center justify-center">
                                    <IconComponent size={26} className="text-white" />
                                </div>
                                <h4 className="text-lg font-bold text-ocean-primary mb-2">{stat.label}</h4>
                                <p className="text-sm text-ocean-text/70">{stat.sublabel}</p>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default About;