import { Link } from 'react-router-dom';
import socialLinks from '../data/socialLinks';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const SocialButton = ({ link, size = 18 }) => {
    const Icon = link.icon;
    return (
        <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="icon-btn"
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
                className="rail hidden md:flex fixed right-0 top-0 h-full z-50 flex-col items-center justify-center gap-4"
                style={{
                    width: 'var(--social-w)',
                    borderLeft: '1px solid var(--burgundy-line)',
                    boxShadow: '-4px 0 24px var(--rail-shadow)',
                }}
            >
                <div className="absolute top-8 w-px h-24" style={{ background: 'linear-gradient(to bottom, transparent, #C9A96E)' }} />
                {socialLinks.map((link) => <SocialButton key={link.label} link={link} />)}
                <div className="absolute bottom-8 w-px h-24" style={{ background: 'linear-gradient(to top, transparent, #C9A96E)' }} />
            </aside>

            {/* Phones: slim top bar with logo, theme toggle, and social links */}
            <header
                className="rail md:hidden relative z-40 flex items-center justify-between px-5"
                style={{
                    height: 60,
                    paddingTop: 'env(safe-area-inset-top)',
                    borderBottom: '1px solid var(--burgundy-line)',
                }}
            >
                <Link to="/" aria-label="Home">
                    <Logo size={36} />
                </Link>
                <div className="flex items-center gap-2">
                    <ThemeToggle size={16} />
                    <span className="w-px h-6 mx-0.5" style={{ background: 'var(--burgundy-line)' }} aria-hidden="true" />
                    {socialLinks.map((link) => <SocialButton key={link.label} link={link} size={16} />)}
                </div>
            </header>
        </>
    );
};

export default SocialSidebar;
