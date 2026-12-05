import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SocialSidebar from './components/SocialSidebar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const AnimatedRoutes = () => {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div key={location.pathname} className="flex-1 flex flex-col">
            <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </div>
    );
};

function App() {
    return (
        <Router>
            <div id="lightbox-root"></div>
            <Navbar />
            <SocialSidebar />
            {/* Space is reserved for both side rails on tablet/desktop and for the bottom bar on phones,
                so nothing ever slides underneath them. */}
            <main className="app-main min-h-screen flex flex-col">
                <AnimatedRoutes />
            </main>
        </Router>
    );
}

export default App;
