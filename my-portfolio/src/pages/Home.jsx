import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Home = () => {
    return (
        <div className="h-screen flex flex-col overflow-hidden relative">

            {/* Decorative background shapes — more visible colors */}
            <div style={{ position: 'absolute', top: '-60px', right: '120px', width: '380px', height: '380px', borderRadius: '50%', border: '2px solid rgba(114, 47, 55, 0.22)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '-20px', right: '160px', width: '240px', height: '240px', borderRadius: '50%', border: '2px solid rgba(201, 169, 110, 0.28)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '20px', left: '120px', width: '300px', height: '300px', borderRadius: '50%', border: '2px solid rgba(114, 47, 55, 0.18)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '60px', left: '160px', width: '180px', height: '180px', borderRadius: '50%', border: '2px solid rgba(201, 169, 110, 0.22)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '100px', left: '140px', width: '100px', height: '2.5px', background: 'linear-gradient(to right, transparent, rgba(201, 169, 110, 0.6), transparent)', transform: 'rotate(-30deg)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '140px', right: '140px', width: '100px', height: '2.5px', background: 'linear-gradient(to right, transparent, rgba(114, 47, 55, 0.5), transparent)', transform: 'rotate(-30deg)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '140px', left: '260px', width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(201, 169, 110, 0.55)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '180px', right: '260px', width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(114, 47, 55, 0.4)', pointerEvents: 'none' }} />

            {/* Main content */}
            <div className="flex-grow flex items-center justify-center px-12">
                <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">

                    {/* Left — Text */}
                    <div className="space-y-7">
                        <div>
                            <p style={{ fontSize: '1.25rem', fontWeight: '600', color: 'rgba(28,20,20,0.65)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                                Hi, I'm
                            </p>
                            <h1 style={{ fontSize: 'clamp(3.2rem, 5.5vw, 5rem)', fontWeight: '800', color: '#722F37', lineHeight: 1.1, marginBottom: '14px', whiteSpace: 'nowrap' }}>
                                Ashley Igonia
                            </h1>
                            <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: '600', color: '#C9A96E', lineHeight: 1.3 }}>
                                IT Student & Creative Enthusiast
                            </p>
                        </div>

                        <div style={{ width: '70px', height: '3px', background: 'linear-gradient(to right, #722F37, #C9A96E)', borderRadius: '999px' }} />

                        <p style={{ fontSize: 'clamp(1rem, 1.4vw, 1.2rem)', color: 'rgba(28,20,20,0.68)', lineHeight: '1.85', maxWidth: '520px' }}>
                            I craft beautiful digital experiences through code and design. I love learning,
                            taking on new challenges, and growing through every project I work on — always
                            open to exploring opportunities across any field.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <Link to="/projects"
                                className="px-8 py-4 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-center"
                                style={{ background: 'linear-gradient(135deg, #722F37, #9B3A44)', fontSize: '1rem' }}>
                                View My Work
                            </Link>
                            <Link to="/contact"
                                className="px-8 py-4 glass-dark text-ocean-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-center"
                                style={{ border: '1px solid rgba(114, 47, 55, 0.2)', fontSize: '1rem' }}>
                                Get In Touch
                            </Link>
                            {/* CV Button — disabled until CV is ready */}
                            <div className="relative group">
                                <button
                                    disabled
                                    className="px-8 py-4 rounded-xl font-semibold text-center cursor-not-allowed"
                                    style={{
                                        fontSize: '1rem',
                                        background: 'rgba(114, 47, 55, 0.06)',
                                        border: '1px dashed rgba(114, 47, 55, 0.3)',
                                        color: 'rgba(114, 47, 55, 0.45)',
                                    }}
                                >
                                    Download CV
                                </button>
                                {/* Tooltip */}
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                                    style={{ background: '#722F37', color: 'white' }}>
                                    Coming Soon
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right — Photo + Badges */}
                    <div className="relative flex items-center justify-center" style={{ height: '520px' }}>

                        {/* Decorative rings */}
                        <div style={{ position: 'absolute', width: '460px', height: '550px', borderRadius: '230px', border: '2px solid rgba(201, 169, 110, 0.28)' }} />
                        <div style={{ position: 'absolute', width: '426px', height: '496px', borderRadius: '213px', border: '2px dashed rgba(114, 47, 55, 0.18)' }} />

                        {/* Photo placeholder */}
                        <div style={{
                            width: '400px',
                            height: '480px',
                            borderRadius: '200px',
                            background: 'linear-gradient(160deg, rgba(114,47,55,0.07), rgba(201,169,110,0.12))',
                            border: '2.5px solid rgba(114, 47, 55, 0.18)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            boxShadow: '0 16px 56px rgba(114, 47, 55, 0.12)',
                        }}>
                            <div style={{ fontSize: '72px', fontWeight: 'bold', color: 'rgba(114, 47, 55, 0.22)', lineHeight: 1 }}>AI</div>
                            <div style={{ fontSize: '11px', color: 'rgba(114,47,55,0.32)', letterSpacing: '3px' }}>YOUR PHOTO</div>
                        </div>

                        {/* Badge — Available for Work */}
                        <div style={{
                            position: 'absolute', top: '30px', right: '-10px',
                            background: 'white', border: '1px solid rgba(114, 47, 55, 0.2)',
                            borderRadius: '999px', padding: '10px 20px',
                            display: 'flex', alignItems: 'center', gap: '7px',
                            boxShadow: '0 4px 20px rgba(114, 47, 55, 0.14)',
                            fontSize: '14px', fontWeight: '600', color: '#722F37', whiteSpace: 'nowrap',
                        }}>
                            <span style={{ fontSize: '11px' }}>🟢</span>
                            Available for Work
                        </div>

                        {/* Badge — Based in Cebu */}
                        <div style={{
                            position: 'absolute', bottom: '40px', left: '-10px',
                            background: 'white', border: '1px solid rgba(201, 169, 110, 0.35)',
                            borderRadius: '999px', padding: '10px 20px',
                            display: 'flex', alignItems: 'center', gap: '7px',
                            boxShadow: '0 4px 20px rgba(201, 169, 110, 0.2)',
                            fontSize: '14px', fontWeight: '600', color: '#B8860B', whiteSpace: 'nowrap',
                        }}>
                            <MapPin size={14} />
                            Based in Cebu
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;