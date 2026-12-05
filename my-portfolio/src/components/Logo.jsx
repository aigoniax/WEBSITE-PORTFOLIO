const Logo = ({ size = 40 }) => (
    <div
        className="rounded-xl flex items-center justify-center text-white shadow-md transition-transform duration-300 hover:scale-110"
        style={{
            width: size,
            height: size,
            background: '#722F37',
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 700,
            fontSize: size * 0.48,
        }}
    >
        AI
    </div>
);

export default Logo;
