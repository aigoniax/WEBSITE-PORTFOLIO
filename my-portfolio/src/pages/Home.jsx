import { Link } from 'react-router-dom';
import { MapPin, Download } from 'lucide-react';
import profilePhoto from '../assets/profile.webp';

const ringOuter = {
    // original: 460 x 550 around a 400 x 480 photo
    top: '-7.29%', bottom: '-7.29%', left: '-7.5%', right: '-7.5%',
    border: '2px solid rgba(201, 169, 110, 0.32)',
};

const ringInner = {
    // original: 426 x 496 around a 400 x 480 photo
    top: '-1.67%', bottom: '-1.67%', left: '-3.25%', right: '-3.25%',
    border: '2px dashed rgba(114, 47, 55, 0.2)',
};

const badgeBase = {
    background: 'var(--surface-raised)',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    whiteSpace: 'nowrap',
    fontWeight: 500,
};

const Home = () => {
    return (
        <section className="home relative flex-1 flex items-center overflow-hidden">

            <div aria-hidden="true" className="pointer-events-none">
                <div className="decor decor-tr">
                    <span className="decor-shape" style={{ top: '-60px', right: '120px', width: '380px', height: '380px', borderRadius: '50%', border: '2px solid rgba(114, 47, 55, 0.2)' }} />
                    <span className="decor-shape" style={{ top: '-20px', right: '160px', width: '240px', height: '240px', borderRadius: '50%', border: '2px solid rgba(201, 169, 110, 0.28)' }} />
                </div>
                <div className="decor decor-bl">
                    <span className="decor-shape" style={{ bottom: '20px', left: '120px', width: '300px', height: '300px', borderRadius: '50%', border: '2px solid rgba(114, 47, 55, 0.16)' }} />
                    <span className="decor-shape" style={{ bottom: '60px', left: '160px', width: '180px', height: '180px', borderRadius: '50%', border: '2px solid rgba(201, 169, 110, 0.22)' }} />
                </div>
                <div className="decor decor-tl">
                    <span className="decor-shape" style={{ top: '100px', left: '140px', width: '100px', height: '2.5px', background: 'linear-gradient(to right, transparent, rgba(201, 169, 110, 0.6), transparent)', transform: 'rotate(-30deg)' }} />
                    <span className="decor-shape" style={{ top: '140px', left: '260px', width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(201, 169, 110, 0.55)' }} />
                </div>
                <div className="decor decor-br">
                    <span className="decor-shape" style={{ bottom: '140px', right: '140px', width: '100px', height: '2.5px', background: 'linear-gradient(to right, transparent, rgba(114, 47, 55, 0.5), transparent)', transform: 'rotate(-30deg)' }} />
                    <span className="decor-shape" style={{ bottom: '180px', right: '260px', width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(114, 47, 55, 0.4)' }} />
                </div>
            </div>

            <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-10">
                <div className="grid lg:grid-cols-2 gap-14 sm:gap-16 lg:gap-12 items-center">

                    {/* Photo */}
                    <div className="order-1 lg:order-2 flex justify-center">
                        <div className="photo-box relative" style={{ aspectRatio: '400 / 480' }}>
                            <div className="absolute rounded-full ring-in" style={{ ...ringOuter, animationDelay: '0.35s' }} />
                            <div className="absolute rounded-full ring-in" style={{ ...ringInner, animationDelay: '0.2s' }} />

                            <img
                                src={profilePhoto}
                                alt="Ashley Igonia"
                                className="photo-in absolute inset-0 w-full h-full rounded-full"
                                style={{
                                    objectFit: 'cover',
                                    objectPosition: 'top',
                                    border: '2.5px solid rgba(114, 47, 55, 0.18)',
                                    boxShadow: '0 16px 56px rgba(114, 47, 55, 0.12)',
                                }}
                            />

                            <div className="badge badge-work absolute z-10 badge-in" style={{ animationDelay: '0.9s' }}>
                                <div className="float" style={{
                                    ...badgeBase,
                                    border: '1px solid rgba(114, 47, 55, 0.2)',
                                    boxShadow: '0 4px 20px var(--rail-shadow)',
                                    color: 'var(--accent)',
                                }}>
                                    <span className="status-dot" />
                                    Available for work
                                </div>
                            </div>

                            <div className="badge badge-location absolute z-10 badge-in" style={{ animationDelay: '1.05s' }}>
                                <div className="float" style={{
                                    ...badgeBase,
                                    animationDelay: '-2.5s',
                                    border: '1px solid rgba(201, 169, 110, 0.4)',
                                    boxShadow: '0 4px 20px rgba(201, 169, 110, 0.22)',
                                    color: 'var(--location-text)',
                                }}>
                                    <MapPin size={14} />
                                    Based in Cebu
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">
                        <p className="enter font-display italic" style={{ '--i': 0, fontSize: 'clamp(1.35rem, 2vw, 1.7rem)', color: 'var(--gold-text)', marginBottom: '0.25rem' }}>
                            Hi, I'm
                        </p>
                        <h1 className="enter font-display" style={{
                            '--i': 1,
                            fontWeight: 700,
                            fontSize: 'clamp(3.1rem, 5.2vw + 0.6rem, 5.25rem)',
                            lineHeight: 1.0,
                            color: 'var(--accent)',
                            textWrap: 'balance',
                        }}>
                            Ashley Igonia
                        </h1>
                        <p className="enter" style={{ '--i': 2, fontSize: 'clamp(1.15rem, 1.7vw, 1.45rem)', fontWeight: 500, color: 'var(--gold-text)', marginTop: '0.9rem', letterSpacing: '0.01em' }}>
                            IT Student, Developer & Team Lead
                        </p>

                        <div className="enter page-rule mx-auto lg:mx-0 my-7" style={{ '--i': 3 }} />

                        <p className="enter mx-auto lg:mx-0" style={{ '--i': 4, fontSize: 'clamp(1rem, 1.25vw, 1.15rem)', color: 'var(--ink-muted)', lineHeight: 1.8, maxWidth: '32rem' }}>
                            I'm a fourth-year BS Information Technology student who builds web and mobile
                            apps end to end. I especially enjoy leading teams. Most recently, I led our
                            capstone project, AkAI, which we presented at ICEEL 2026, where I received the
                            Best Presentation award.
                        </p>

                        <div className="enter flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-9 justify-center lg:justify-start" style={{ '--i': 5 }}>
                            <Link to="/projects" className="btn btn-primary">View my work</Link>
                            <Link to="/contact" className="btn btn-secondary">Get in touch</Link>
                            <a href="/Igonia-Ashley-Resume.pdf" download className="btn btn-outline">
                                <Download size={17} />
                                Download CV
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Home;
