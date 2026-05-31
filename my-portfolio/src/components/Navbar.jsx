import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Wrench, FolderOpen, Mail, ChevronRight } from 'lucide-react';

const Navbar = () => {
    const [hovered, setHovered] = useState(null);
    const location = useLocation();

    const navLinks = [
        { name: 'Home',     path: '/',         icon: Home },
        { name: 'About',    path: '/about',    icon: User },
        { name: 'Skills',   path: '/skills',   icon: Wrench },
        { name: 'Projects', path: '/projects', icon: FolderOpen },
        { name: 'Contact',  path: '/contact',  icon: Mail },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav
            className="fixed left-0 top-0 h-full z-50 flex flex-col items-center py-8 gap-2"
            style={{
                width: '72px',
                background: 'rgba(255,255,255,0.98)',
                borderRight: '1px solid rgba(114, 47, 55, 0.1)',
                boxShadow: '4px 0 24px rgba(114, 47, 55, 0.1), 2px 0 8px rgba(114, 47, 55, 0.06)',
            }}
        >
            {/* AI Logo */}
            <Link to="/" className="mb-8">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md transition-transform duration-300 hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, #722F37, #9B3A44)' }}
                >
                    AI
                </div>
            </Link>

            {/* Decorative line */}
            <div className="w-8 h-px mb-6" style={{ background: 'linear-gradient(to right, transparent, #C9A96E, transparent)' }}></div>

            {/* Nav Links */}
            <div className="flex flex-col items-center gap-1 flex-1">
                {navLinks.map((link) => {
                    const Icon = link.icon;
                    const active = isActive(link.path);
                    return (
                        <div key={link.path} className="relative flex items-center">
                            <Link
                                to={link.path}
                                onMouseEnter={() => setHovered(link.path)}
                                onMouseLeave={() => setHovered(null)}
                                className="flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-300"
                                style={{
                                    color: active ? '#722F37' : hovered === link.path ? '#722F37' : '#1C1414',
                                    background: active ? 'rgba(114, 47, 55, 0.08)' : hovered === link.path ? 'rgba(114, 47, 55, 0.06)' : 'transparent',
                                    borderLeft: active ? '3px solid #722F37' : '3px solid transparent',
                                }}
                            >
                                <Icon size={20} />
                            </Link>

                            {/* Hover label tooltip */}
                            {hovered === link.path && (
                                <div
                                    className="absolute left-14 flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none"
                                    style={{
                                        background: '#722F37',
                                        color: 'white',
                                        boxShadow: '0 4px 12px rgba(114, 47, 55, 0.3)',
                                    }}
                                >
                                    <ChevronRight size={12} />
                                    {link.name}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Bottom decorative line */}
            <div className="w-8 h-px mt-4" style={{ background: 'linear-gradient(to right, transparent, #C9A96E, transparent)' }}></div>
        </nav>
    );
};

export default Navbar;