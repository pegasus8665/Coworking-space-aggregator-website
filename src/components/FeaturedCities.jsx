import React from 'react';
import CityCard from './CityCard';
import bangaloreImg from '../assets/images/city-bangalore.png';
import mumbaiImg from '../assets/images/city-mumbai.png';
import delhiImg from '../assets/images/city-delhi.png';
import hyderabadImg from '../assets/images/city-hyderabad.png';
import puneImg from '../assets/images/city-pune.png';
import kolkataImg from '../assets/images/city-kolkata.png';

const cities = [
    { name: 'Bangalore', image: bangaloreImg },
    { name: 'Mumbai', image: mumbaiImg },
    { name: 'Delhi', image: delhiImg },
    { name: 'Hyderabad', image: hyderabadImg },
    { name: 'Pune', image: puneImg },
    { name: 'Kolkata', image: kolkataImg },
];

const FeaturedCities = () => {
    return (
        <section id="featured-cities" className="section container">
            <div className="section__header">
                <h2 className="section__title">Explore Top Cities</h2>
                <p className="section__subtitle">Find the best coworking spaces in major tech hubs.</p>
            </div>

            <div className="grid grid--3">
                {cities.map((city) => (
                    <CityCard key={city.name} name={city.name} image={city.image} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedCities;
