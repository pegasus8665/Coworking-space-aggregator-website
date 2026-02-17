import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import '../styles/Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="container navbar__container">
                <Link to="/" className="navbar__logo">
                    <span className="navbar__logo-highlight">Desk</span>Finder
                </Link>

                <ul className="navbar__links">
                    <li><Link to="/search">Locations</Link></li>
                    <li><Link to="/search">Workspaces</Link></li>
                    <li><a href="#why-us">Why Us</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <div className="navbar__actions">
                    <a href="#" className="navbar__link">Log In</a>
                    <Button variant="primary">List Your Space</Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
