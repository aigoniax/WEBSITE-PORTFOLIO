import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Logo from './Logo';

const socialLinks = [
    { label: 'GitHub',   href: 'https://github.com/aigoniax',                                 icon: FaGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashley-igonia-418b6344b',          icon: FaLinkedin },
    { label: 'Email',    href: 'https://mail.google.com/mail/?view=cm&to=i.ashley0330@gmail.com', icon: FaEnvelope },
];

const SocialButton = ({ link, size = 18 }) => {
    const Icon = link.icon;
    return (
        <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="flex items-center justify-center rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-md"
            style={{
                width: 40,
                height: 40,
                color: '#722F37',
                background: 'rgba(114, 47, 55, 0.06)',
                border: '1px solid rgba(114, 47, 55, 0.12)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#722F37'; e.currentTarget.style.color = '#FFFFFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(114, 47, 55, 0.06)'; e.currentTarget.style.color = '#722F37'; }}
        >
            <Icon size={size} />
        </a>
    );
};

const SocialSidebar = () => {
    return (
        <>
            {/* Desktop and tablet: right rail */}
            <aside
                aria-label="Social links"
                className="hidden md:flex fixed right-0 top-0 h-full z-50 flex-col items-center justify-center gap-4"
                style={{
                    width: 'var(--social-w)',
                    borderLeft: '1px solid rgba(114, 47, 55, 0.1)',
                    boxShadow: '-4px 0 24px rgba(114, 47, 55, 0.08)',
                    background: 'rgba(255,255,255,0.98)',
                }}
            >
                <div className="absolute top-8 w-px h-24" style={{ background: 'linear-gradient(to bottom, transparent, #C9A96E)' }} />
                {socialLinks.map((link) => <SocialButton key={link.label} link={link} />)}
                <div className="absolute bottom-8 w-px h-24" style={{ background: 'linear-gradient(to top, transparent, #C9A96E)' }} />
            </aside>

            {/* Phones: slim top bar with logo and social links */}
            <header
                className="md:hidden relative z-40 flex items-center justify-between px-5"
                style={{
                    height: 60,
                    paddingTop: 'env(safe-area-inset-top)',
                    borderBottom: '1px solid rgba(114, 47, 55, 0.08)',
                    background: 'rgba(255,255,255,0.98)',
                }}
            >
                <Link to="/" aria-label="Home">
                    <Logo size={36} />
                </Link>
                <div className="flex items-center gap-2">
                    {socialLinks.map((link) => <SocialButton key={link.label} link={link} size={16} />)}
                </div>
            </header>
        </>
    );
};

export default SocialSidebar;
