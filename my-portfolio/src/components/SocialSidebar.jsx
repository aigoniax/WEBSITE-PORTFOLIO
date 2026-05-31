import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const linkStyle = {
    color: '#722F37',
    background: 'rgba(114, 47, 55, 0.06)',
    border: '1px solid rgba(114, 47, 55, 0.12)',
    padding: '10px',
    borderRadius: '12px',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const handleEnter = (e) => {
    e.currentTarget.style.background = '#722F37';
    e.currentTarget.style.color = 'white';
    e.currentTarget.style.transform = 'scale(1.12)';
    e.currentTarget.style.boxShadow = '0 4px 16px rgba(114, 47, 55, 0.25)';
};

const handleLeave = (e) => {
    e.currentTarget.style.background = 'rgba(114, 47, 55, 0.06)';
    e.currentTarget.style.color = '#722F37';
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
};

const SocialSidebar = () => {
    return (
        <div
            className="fixed right-0 top-0 h-full z-50 flex flex-col items-center justify-center gap-4 px-3"
            style={{
                borderLeft: '1px solid rgba(114, 47, 55, 0.1)',
                boxShadow: '-4px 0 24px rgba(114, 47, 55, 0.1), -2px 0 8px rgba(114, 47, 55, 0.06)',
                background: 'rgba(255,255,255,0.98)',
            }}
        >
            <div
                className="absolute top-8 w-px h-24"
                style={{ background: 'linear-gradient(to bottom, transparent, #C9A96E)' }}
            ></div>

            <a
                href="https://github.com/aigoniax"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={linkStyle}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
            >
                <FaGithub size={18} />
            </a>

            <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={linkStyle}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
            >
                <FaLinkedin size={18} />
            </a>

            <a
                href="https://mail.google.com/mail/?view=cm&to=i.ashley0330@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                style={linkStyle}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
            >
                <FaEnvelope size={18} />
            </a>

            <div
                className="absolute bottom-8 w-px h-24"
                style={{ background: 'linear-gradient(to top, transparent, #C9A96E)' }}
            ></div>
        </div>
    );
};

export default SocialSidebar;