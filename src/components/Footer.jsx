import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer__grid">
                <div className="footer__col">
                    <div className="footer__logo">
                        <span style={{ color: 'var(--color-accent)' }}>Desk</span>Finder
                    </div>
                    <p className="footer__desc">
                        The smartest way to find flexible workspaces across India's top cities.
                    </p>
                </div>

                <div className="footer__col">
                    <h4 className="footer__title">Locations</h4>
                    <ul className="footer__links">
                        <li><a href="#">Bangalore</a></li>
                        <li><a href="#">Mumbai</a></li>
                        <li><a href="#">Delhi NCR</a></li>
                        <li><a href="#">Hyderabad</a></li>
                        <li><a href="#">Pune</a></li>
                    </ul>
                </div>

                <div className="footer__col">
                    <h4 className="footer__title">Workspaces</h4>
                    <ul className="footer__links">
                        <li><a href="#">Hot Desks</a></li>
                        <li><a href="#">Private Cabins</a></li>
                        <li><a href="#">Meeting Rooms</a></li>
                        <li><a href="#">Virtual Office</a></li>
                    </ul>
                </div>

                <div className="footer__col">
                    <h4 className="footer__title">Company</h4>
                    <ul className="footer__links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>

            <div className="container footer__bottom">
                <p>&copy; 2026 DeskFinder. All rights reserved.</p>
                <div className="footer__socials">
                    <a href="#">Twitter</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
