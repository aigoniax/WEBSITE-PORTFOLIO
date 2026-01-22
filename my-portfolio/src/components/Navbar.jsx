import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-ocean-primary">
                &lt;/&gt;
                </div>
                <span className="text-ocean-text font-semibold hidden sm:block">
                Your Name
                </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
                {navLinks.map((link) => (
                <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive(link.path)
                        ? 'bg-ocean-primary text-white shadow-lg'
                        : 'text-ocean-text hover:bg-ocean-secondary/30'
                    }`}
                >
                    {link.name}
                </Link>
                ))}
            </div>

            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg text-ocean-text hover:bg-ocean-secondary/30 transition-colors"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
            <div className="md:hidden pb-4 space-y-2">
                {navLinks.map((link) => (
                <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive(link.path)
                        ? 'bg-ocean-primary text-white'
                        : 'text-ocean-text hover:bg-ocean-secondary/30'
                    }`}
                >
                    {link.name}
                </Link>
                ))}
            </div>
            )}
        </div>
        </nav>
    );
};

export default Navbar;