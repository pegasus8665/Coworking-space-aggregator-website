import React from 'react';
import Button from './Button';
import heroBg from '../assets/images/hero-bg.png';
import '../styles/Hero.css';

import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero__overlay"></div>
            <div className="container hero__content">
                <h1 className="hero__title">
                    Find Your Perfect <br />
                    <span className="hero__title-highlight">Workspace Anywhere.</span>
                </h1>
                <p className="hero__subtitle">
                    Discover premium coworking spaces, private offices, and meeting rooms in your city.
                </p>

                <div className="hero__search-bar">
                    <div className="search-group">
                        <label>Location</label>
                        <input type="text" placeholder="Where do you want to work?" />
                    </div>
                    <div className="search-group">
                        <label>Type</label>
                        <select>
                            <option>Hot Desk</option>
                            <option>Private Cabin</option>
                            <option>Meeting Room</option>
                        </select>
                    </div>
                    <div className="search-group">
                        <label>Date</label>
                        <input type="date" />
                    </div>
                    <Link to="/search">
                        <Button variant="primary" className="hero__search-btn">Search Spaces</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
