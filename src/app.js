import React, { useEffect, useState } from 'react';
import Header from './components/header';
import Footer from './components/footer';
import Home from './pages/home';
import Projects from './pages/projects';
import About from './pages/about';
import Contact from './pages/contact';
import CustomCursor from './components/customCursor';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './styles/main.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => window.localStorage.getItem('portfolio-theme') !== 'light');
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);
  useEffect(() => {
    AOS.init({ duration: 750, once: true, offset: 70, easing: 'ease-out-cubic' });
  }, []);

  return (
    <div className="site-shell">
      <CustomCursor />
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((value) => !value)} />
      <main>
        <Home />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
export default App;
