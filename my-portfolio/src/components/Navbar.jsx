import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Wrench, FolderOpen, Mail, ChevronRight } from 'lucide-react';
import Logo from './Logo';

const navLinks = [
    { name: 'Home',     path: '/',         icon: Home },
    { name: 'About',    path: '/about',    icon: User },
    { name: 'Skills',   path: '/skills',   icon: Wrench },
    { name: 'Projects', path: '/projects', icon: FolderOpen },
    { name: 'Contact',  path: '/contact',  icon: Mail },
];

const Navbar = () => {
    const [hovered, setHovered] = useState(null);
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* Desktop and tablet: left rail */}
            <nav
                aria-label="Main"
                className="hidden md:flex fixed left-0 top-0 h-full z-50 flex-col items-center py-8 gap-2"
                style={{
                    width: 'var(--nav-w)',
                    background: 'rgba(255,255,255,0.98)',
                    borderRight: '1px solid rgba(114, 47, 55, 0.1)',
                    boxShadow: '4px 0 24px rgba(114, 47, 55, 0.08)',
                }}
            >
                <Link to="/" className="mb-8" aria-label="Home">
                    <Logo />
                </Link>

                <div className="w-8 h-px mb-6" style={{ background: 'linear-gradient(to right, transparent, #C9A96E, transparent)' }} />

                <div className="flex flex-col items-center gap-1 flex-1">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const active = isActive(link.path);
                        const lit = active || hovered === link.path;
                        return (
                            <div key={link.path} className="relative flex items-center">
                                <Link
                                    to={link.path}
                                    aria-label={link.name}
                                    aria-current={active ? 'page' : undefined}
                                    onMouseEnter={() => setHovered(link.path)}
                                    onMouseLeave={() => setHovered(null)}
                                    onFocus={() => setHovered(link.path)}
                                    onBlur={() => setHovered(null)}
                                    className="flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300"
                                    style={{
                                        color: lit ? '#722F37' : '#1C1414',
                                        background: active ? 'rgba(114, 47, 55, 0.08)' : hovered === link.path ? 'rgba(114, 47, 55, 0.05)' : 'transparent',
                                        borderLeft: active ? '3px solid #722F37' : '3px solid transparent',
                                    }}
                                >
                                    <Icon size={20} />
                                </Link>

                                {hovered === link.path && (
                                    <div
                                        className="absolute left-14 flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none"
                                        style={{ background: '#722F37', color: 'white', boxShadow: '0 4px 12px rgba(114, 47, 55, 0.3)' }}
                                    >
                                        <ChevronRight size={12} />
                                        {link.name}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="w-8 h-px mt-4" style={{ background: 'linear-gradient(to right, transparent, #C9A96E, transparent)' }} />
            </nav>

            {/* Phones: bottom tab bar */}
            <nav
                aria-label="Main"
                className="md:hidden fixed bottom-0 left-0 right-0 z-50"
                style={{
                    background: 'rgba(255,255,255,0.96)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    borderTop: '1px solid rgba(114, 47, 55, 0.12)',
                    boxShadow: '0 -6px 24px rgba(114, 47, 55, 0.08)',
                    paddingBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <ul className="flex items-stretch justify-around" style={{ height: 'var(--mobile-nav-h)' }}>
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const active = isActive(link.path);
                        return (
                            <li key={link.path} className="flex-1">
                                <Link
                                    to={link.path}
                                    aria-current={active ? 'page' : undefined}
                                    className="relative h-full flex flex-col items-center justify-center gap-1 transition-colors duration-300"
                                    style={{ color: active ? '#722F37' : 'rgba(28,20,20,0.55)' }}
                                >
                                    <span
                                        className="absolute top-0 h-0.5 rounded-full transition-all duration-300"
                                        style={{ width: active ? '28px' : '0px', background: '#722F37' }}
                                    />
                                    <Icon size={20} strokeWidth={active ? 2.25 : 1.75} />
                                    <span className="text-[11px] font-medium leading-none">{link.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
};

export default Navbar;
