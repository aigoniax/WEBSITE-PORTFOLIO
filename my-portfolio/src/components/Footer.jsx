import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="glass mt-4 border-t border-ocean-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col items-center space-y-3">
            <div className="flex space-x-4">
                <a href="https://github.com/aigoniax" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-ocean-primary/10 text-ocean-primary hover:bg-ocean-primary hover:text-white transition-all duration-300 transform hover:scale-110" aria-label="GitHub">
                <FaGithub size={18} />
                </a>
                <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-ocean-primary/10 text-ocean-primary hover:bg-ocean-primary hover:text-white transition-all duration-300 transform hover:scale-110" aria-label="LinkedIn">
                <FaLinkedin size={18} />
                </a>
                <a href='https://mail.google.com/mail/?view=cm&to=i.ashley0330@gmail.com' className="p-2 rounded-full bg-ocean-primary/10 text-ocean-primary hover:bg-ocean-primary hover:text-white transition-all duration-300 transform hover:scale-110" aria-label="Email">
                <FaEnvelope size={18} />
                </a>
            </div>
            <div className="flex items-center space-x-2 text-ocean-text/70 text-xs">
                <span>© {currentYear} Ashley Igonia. Made with</span>
                <Heart size={14} className="text-red-400 fill-red-400" />
                <span>and React</span>
            </div>
            </div>
        </div>
        </footer>
    );
};

export default Footer;