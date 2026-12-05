import { useEffect, useRef, useState } from 'react';

// Fades its children in the first time they scroll into view.
// `index` staggers items that appear together (cards in a grid).
const Reveal = ({ children, index = 0, className = '', style }) => {
    const ref = useRef(null);
    // Browsers without IntersectionObserver just show the content.
    const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

    useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
            style={{ '--i': index, ...style }}
        >
            {children}
        </div>
    );
};

export default Reveal;
