import React from 'react';
import SpaceCard from './SpaceCard';
// Reusing existing images for spaces for now to save generation time/capacity
import space1 from '../assets/images/workspace-hot-desk.png';
import space2 from '../assets/images/workspace-cabin.png';
import space3 from '../assets/images/workspace-meeting.png';
import space4 from '../assets/images/workspace-dedicated.png';

const spaces = [
    {
        id: 1,
        name: 'WeWork Galaxy',
        location: 'Residency Road, Bangalore',
        price: '₹12,000',
        rating: 4.8,
        image: space1,
        amenities: ['WiFi', 'Coffee', 'Printing', 'Lounge']
    },
    {
        id: 2,
        name: '91Springboard',
        location: 'BKC, Mumbai',
        price: '₹10,500',
        rating: 4.6,
        image: space2,
        amenities: ['24/7 Access', 'Meeting Rooms', 'Cafeteria']
    },
    {
        id: 3,
        name: 'Innov8',
        location: 'Connaught Place, Delhi',
        price: '₹14,000',
        rating: 4.9,
        image: space3,
        amenities: ['Premium Design', 'Event Space', 'Nap Pods']
    },
    {
        id: 4,
        name: 'CoWrks',
        location: 'Hitech City, Hyderabad',
        price: '₹11,000',
        rating: 4.7,
        image: space4,
        amenities: ['High-Speed Net', 'Parking', 'Gym']
    },
    {
        id: 5,
        name: 'Awfis',
        location: 'Viman Nagar, Pune',
        price: '₹9,500',
        rating: 4.5,
        image: space1,
        amenities: ['Affordable', 'Community Events', 'Tea/Coffee']
    },
    {
        id: 6,
        name: 'Smartworks',
        location: 'Salt Lake, Kolkata',
        price: '₹8,500',
        rating: 4.4,
        image: space2,
        amenities: ['Large Teams', 'Gaming Zone', 'Conf Rooms']
    },
    {
        id: 7,
        name: 'The Hive',
        location: 'Whitefield, Bangalore',
        price: '₹13,500',
        rating: 4.7,
        image: space3,
        amenities: ['Mall Access', 'Premium', 'Concierge']
    },
    {
        id: 8,
        name: 'IndiQube',
        location: 'Guindy, Chennai',
        price: '₹10,000',
        rating: 4.5,
        image: space4,
        amenities: ['Food Court', 'Transport', 'Security']
    }
];

const FeaturedSpaces = () => {
    return (
        <section id="featured-spaces" className="section container">
            <div className="section__header">
                <h2 className="section__title">Trending Spaces Near You</h2>
                <p className="section__subtitle">Book the most popular desks and offices in top locations.</p>
            </div>

            <div className="grid grid--4">
                {spaces.map((space) => (
                    <SpaceCard key={space.id} {...space} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedSpaces;
