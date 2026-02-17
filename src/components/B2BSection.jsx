import React from 'react';
import Button from './Button';

const B2BSection = () => {
    return (
        <section className="section container">
            <div style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                padding: '4rem 2rem',
                borderRadius: 'var(--radius-xl)',
                textAlign: 'center',
                color: 'white',
                boxShadow: 'var(--shadow-xl)'
            }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '800' }}>Own a Coworking Space?</h2>
                <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    List your property on DeskFinder and reach thousands of professionals looking for their next workspace.
                </p>
                <Button variant="secondary" style={{ background: 'white', color: '#2563EB' }}>List Your Property</Button>
            </div>
        </section>
    );
};

export default B2BSection;
