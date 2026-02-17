import React from 'react';
import '../styles/Testimonials.css';

const testimonials = [
    {
        quote: "DeskFinder helped our startup find the perfect office in Bangalore within 2 days. The process was seamless!",
        author: "Arjun Reddy",
        role: "Founder, TechFlow"
    },
    {
        quote: "As a freelancer, I love the flexibility. I can book a meeting room in Mumbai or a hot desk in Delhi instantly.",
        author: "Priya Sharma",
        role: "Digital Nomad"
    },
    {
        quote: "The verified listings gave us confidence. The private cabin we booked in Hyderabad is exactly as shown.",
        author: "Vikram Malhotra",
        role: "CEO, NextGen Solutions"
    }
];

const Testimonials = () => {
    return (
        <section className="section" style={{ background: '#0F172A', color: 'white' }}>
            <div className="container">
                <div className="section__header">
                    <h2 className="section__title" style={{ color: 'white' }}>Trusted by 10,000+ Professionals</h2>
                    <p className="section__subtitle" style={{ color: '#94A3B8' }}>See what our community has to say.</p>
                </div>

                <div className="grid grid--3">
                    {testimonials.map((item, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="testimonial-card__quote">"{item.quote}"</div>
                            <div className="testimonial-card__author">
                                <div className="testimonial-card__avatar">{item.author[0]}</div>
                                <div>
                                    <div className="testimonial-card__name">{item.author}</div>
                                    <div className="testimonial-card__role">{item.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
