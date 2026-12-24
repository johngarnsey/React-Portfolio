import React, { useState } from 'react';
import '../styles/header.css';

const sections = [['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact']];

function Header({ darkMode, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  return (
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="John Garnsey, home">JG<span>.</span></a>
      <button className="hamburger" type="button" aria-label={isOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isOpen} aria-controls="primary-navigation" onClick={() => setIsOpen((open) => !open)}>
        <span className="bar" /><span className="bar" /><span className="bar" />
      </button>
      <nav id="primary-navigation" className={isOpen ? 'nav-menu open' : 'nav-menu'} aria-label="Primary navigation">
        {sections.map(([id, label]) => <a key={id} href={'#' + id} onClick={closeMenu}>{label}</a>)}
        <button className="theme-toggle" type="button" onClick={onToggleTheme}>{darkMode ? '☼ Light mode' : '☾ Dark mode'}</button>
      </nav>
    </header>
  );
}
export default Header;
