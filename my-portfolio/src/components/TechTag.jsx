import techIcons from '../data/techIcons';

// A skill or technology chip with its logo. The logo is in the accent colour
// and switches to the brand colour on hover.
const TechTag = ({ name, small = false }) => {
    const tech = techIcons[name];
    const Icon = tech?.icon;

    return (
        <span
            className={`tag tech-tag ${small ? 'text-xs' : ''}`}
            style={tech ? { '--brand': tech.color, '--brand-dark': tech.dark || tech.color } : undefined}
        >
            {Icon && <Icon size={small ? 13 : 15} aria-hidden="true" />}
            {name}
        </span>
    );
};

export default TechTag;
