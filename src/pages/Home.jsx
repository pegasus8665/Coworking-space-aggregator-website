import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

import FeaturedCities from '../components/FeaturedCities';
import WorkspaceTypes from '../components/WorkspaceTypes';
import FeaturedSpaces from '../components/FeaturedSpaces';

import TrustSection from '../components/TrustSection';
import Testimonials from '../components/Testimonials';
import B2BSection from '../components/B2BSection';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <FeaturedCities />
            <WorkspaceTypes />
            <FeaturedSpaces />
            <TrustSection />
            <Testimonials />
            <B2BSection />
            <Footer />
        </>
    );
};

export default Home;
