import { lazy, Suspense, useEffect, useState } from 'react';
import useProfile from './hooks/useProfile';

import Snow from './components/Snow';
import MusicPlayer from './components/MusicPlayer';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Contact from './components/Contact';
import NeuralTechNews from './components/NeuralTechNews';
import SpaceTeleportNav from './components/SpaceTeleportNav';

const Cursor = lazy(() => import('./components/Cursor'));

function App() {
    const { profile, loading } = useProfile();
    const [enableCursor, setEnableCursor] = useState(false);

    useEffect(() => {
        // Neural Network Intersection Observer
        const neuralSection = document.querySelector('.neural-section');
        if (neuralSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });
            observer.observe(neuralSection);
            return () => observer.disconnect();
        }
    }, [loading]);

    useEffect(() => {
        // Only load the heavy WebGL cursor bundle on devices with a fine pointer (mouse/trackpad)
        if (typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
            setEnableCursor(true);
        }
    }, []);

    useEffect(() => {
        // Back to Top Scroll Logic
        const btn = document.getElementById("backToTop");
        if (!btn) return;
        const handleScroll = () => {
            if (window.scrollY > 150) {
                btn.classList.add("visible");
                btn.classList.remove("hidden");
            } else {
                btn.classList.add("hidden");
                btn.classList.remove("visible");
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (!profile && !loading) return <div className="error">Failed to load profile.</div>;



    return (
        <>
            <SpaceTeleportNav />
            <Snow />
            {enableCursor && (
                <Suspense fallback={null}>
                    <Cursor />
                </Suspense>
            )}

            {profile && <MusicPlayer musicData={profile.music} />}

            <div id="app-wrapper">
                <Hero profile={profile || {}} />

                <main className="content">
                    <Projects projects={profile?.projects || []} />

                    <Journey journeyData={profile?.journey || {}} />

                    <section className="neural-section" id="neural-section">
                        <h2 className="section-heading">Neural Network Visualization</h2>
                        <div className="neural-container">
                            <iframe
                                src="neural/index.html"
                                title="Interactive Neural Network Visualization"
                                loading="lazy"
                                frameBorder="0"
                                allow="fullscreen"
                            ></iframe>
                        </div>
                    </section>

                    <NeuralTechNews />


                    <Skills skills={profile?.skills} technologies={profile?.technologies} />
                </main>

                <footer className="footer">
                    <div className="samurai-sword">
                        <div className="sword-blade"></div>
                        <div className="sword-handle"></div>
                    </div>

                    <p className="footer-text">
                        Made with <span className="heart">❤️</span> by
                        <span className="name-glow"> Somnath Singh</span>
                    </p>

                    <p className="footer-copyright">
                        © <span id="year">{new Date().getFullYear()}</span> Somnath Singh. All rights reserved.
                    </p>

                    <p className="footer-license">
                        This website is licensed under the <strong>MIT License</strong>.
                    </p>
                </footer>
            </div>

            <Contact />
            <button id="backToTop" className="back-to-top" onClick={scrollToTop}>↑</button>
        </>
    );
}

export default App;
