import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import heroBg from '../assets/images/hero-bg.png';
import space1 from '../assets/images/workspace-hot-desk.png';
import space2 from '../assets/images/workspace-cabin.png';
import '../styles/SpaceDetails.css';

const SpaceDetails = () => {
    return (
        <>
            <Navbar />
            <div className="space-details" style={{ paddingTop: '80px' }}>
                {/* Image Gallery */}
                <div className="details__gallery">
                    <div className="gallery__main">
                        <img src={heroBg} alt="Main view" />
                    </div>
                    <div className="gallery__grid">
                        <img src={space1} alt="Interior 1" />
                        <img src={space2} alt="Interior 2" />
                        <img src={heroBg} alt="Interior 3" />
                        <div className="gallery__more">+5 Photos</div>
                    </div>
                </div>

                <div className="container section details__content-wrapper">
                    <div className="details__main">
                        <h1>WeWork Galaxy</h1>
                        <p className="details__location">Residency Road, Bangalore • 4.8 ★ (120 Reviews)</p>

                        <div className="details__scetion">
                            <h3>About this space</h3>
                            <p>
                                Situated in the heart of Bangalore, WeWork Galaxy offers a vibrant and creative workspace for huge teams and individual freelancers alike. With state-of-the-art amenities, a rooftop cafe, and a wellness room, it's designed to boost productivity.
                            </p>
                        </div>

                        <div className="details__section">
                            <h3>Amenities</h3>
                            <div className="amenities-grid">
                                <span>High-Speed WiFi</span>
                                <span>Meeting Rooms</span>
                                <span>Printer/Scanner</span>
                                <span>Tea/Coffee</span>
                                <span>Wellness Room</span>
                                <span>Parking</span>
                                <span>Phone Booths</span>
                                <span>Event Space</span>
                            </div>
                        </div>

                        <div className="details__section">
                            <h3>Location</h3>
                            <div className="map-placeholder">
                                Map View (Integration Pending)
                            </div>
                        </div>
                    </div>

                    <div className="details__sidebar">
                        <div className="booking-card">
                            <h3>Book this space</h3>
                            <div className="pricing-option">
                                <div className="option-name">Hot Desk</div>
                                <div className="option-price">₹800/day</div>
                            </div>
                            <div className="pricing-option selected">
                                <div className="option-name">Private Cabin</div>
                                <div className="option-price">₹12,000/mo</div>
                            </div>

                            <Button variant="primary" style={{ width: '100%', marginTop: '1rem' }}>Book Now</Button>
                            <Button variant="outline" style={{ width: '100%', marginTop: '0.5rem', color: '#0F172A', borderColor: '#E2E8F0' }}>Schedule Visit</Button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default SpaceDetails;
