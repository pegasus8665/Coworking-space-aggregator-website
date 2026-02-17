import React from 'react';
import '../styles/TrustSection.css';

const features = [
    {
        icon: '✓',
        title: 'Verified Spaces',
        desc: 'Every space is physically visited and verified by our team.'
    },
    {
        icon: '∞',
        title: 'Flexible Plans',
        desc: 'Pay by the hour, day, or month. No long-term contracts.'
    },
    {
        icon: '⚡',
        title: 'Instant Booking',
        desc: 'Real-time availability and instant confirmation.'
    },
    {
        icon: '🛡️',
        title: 'Best Price Guarantee',
        desc: 'Found a lower price? We will match it and give you 10% off.'
    }
];

const TrustSection = () => {
    return (
        <section id="why-us" className="section container">
            <div className="section__header">
                <h2 className="section__title">Why Choose DeskFinder?</h2>
                <p className="section__subtitle">We make finding your perfect workspace simple and transparent.</p>
            </div>

            <div className="grid grid--4" style={{ gap: '2rem' }}>
                {features.map((feature, index) => (
                    <div key={index} className="trust-card">
                        <div className="trust-card__icon">{feature.icon}</div>
                        <h3 className="trust-card__title">{feature.title}</h3>
                        <p className="trust-card__desc">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustSection;
