import { Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-4 text-center" style={{ borderTop: '1px solid rgba(114, 47, 55, 0.1)' }}>
            <div className="flex items-center justify-center space-x-2 text-ocean-text/50 text-xs">
                <span>© {currentYear} Ashley Igonia. Made with</span>
                <Heart size={12} className="text-red-400 fill-red-400" />
                <span>and React</span>
            </div>
        </footer>
    );
};

export default Footer;