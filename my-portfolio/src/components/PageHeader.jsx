// Shared page heading so every page opens the same way.
const PageHeader = ({ title, subtitle, compact = false }) => {
    return (
        <header className={`text-center ${compact ? 'mb-8' : 'mb-10 sm:mb-14'}`}>
            <h1 className="page-title enter" style={{ '--i': 0 }}>{title}</h1>
            <div className="page-rule mx-auto mt-4 enter" style={{ '--i': 1 }} />
            {subtitle && (
                <p className="page-subtitle mx-auto mt-5 enter" style={{ '--i': 2 }}>{subtitle}</p>
            )}
        </header>
    );
};

export default PageHeader;
