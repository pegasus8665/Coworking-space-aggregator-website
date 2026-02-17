import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SpaceCard from '../components/SpaceCard';
import Button from '../components/Button';
import '../styles/Search.css';

// Reusing existing images
import space1 from '../assets/images/workspace-hot-desk.png';
import space2 from '../assets/images/workspace-cabin.png';
import space3 from '../assets/images/workspace-meeting.png';
import space4 from '../assets/images/workspace-dedicated.png';

const mockSpaces = [
    { id: 1, name: 'WeWork Galaxy', location: 'Bangalore', price: '₹12,000', rating: 4.8, image: space1, amenities: ['WiFi', 'Coffee'] },
    { id: 2, name: '91Springboard', location: 'Mumbai', price: '₹10,500', rating: 4.6, image: space2, amenities: ['24/7 Access'] },
    { id: 3, name: 'Innov8', location: 'Delhi', price: '₹14,000', rating: 4.9, image: space3, amenities: ['Premium'] },
    { id: 4, name: 'CoWrks', location: 'Hyderabad', price: '₹11,000', rating: 4.7, image: space4, amenities: ['Gym'] },
    { id: 5, name: 'Awfis', location: 'Pune', price: '₹9,500', rating: 4.5, image: space1, amenities: ['Affordable'] },
    { id: 6, name: 'Smartworks', location: 'Kolkata', price: '₹8,500', rating: 4.4, image: space2, amenities: ['Large Teams'] },
];

const Search = () => {
    return (
        <>
            <Navbar />
            <div className="container search-page" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
                <div className="search-layout">
                    {/* Sidebar Filters */}
                    <aside className="filters">
                        <h3 className="filters__title">Filters</h3>

                        <div className="filter-group">
                            <label>Location</label>
                            <select>
                                <option>All Cities</option>
                                <option>Bangalore</option>
                                <option>Mumbai</option>
                                <option>Delhi</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>Workspace Type</label>
                            <div className="checkbox-group">
                                <label><input type="checkbox" /> Hot Desk</label>
                                <label><input type="checkbox" /> Private Cabin</label>
                                <label><input type="checkbox" /> Dedicated Desk</label>
                            </div>
                        </div>

                        <div className="filter-group">
                            <label>Price Range</label>
                            <input type="range" min="5000" max="50000" />
                            <div className="price-labels">
                                <span>₹5k</span>
                                <span>₹50k</span>
                            </div>
                        </div>

                        <div className="filter-group">
                            <label>Amenities</label>
                            <div className="checkbox-group">
                                <label><input type="checkbox" /> WiFi</label>
                                <label><input type="checkbox" /> Parking</label>
                                <label><input type="checkbox" /> 24/7 Access</label>
                                <label><input type="checkbox" /> Coffee/Tea</label>
                            </div>
                        </div>

                        <Button variant="primary" style={{ width: '100%' }}>Apply Filters</Button>
                    </aside>

                    {/* Results */}
                    <main className="results">
                        <div className="results__header">
                            <h2>Top Coworking Spaces</h2>
                            <div className="sort-options">
                                <span>Sort by:</span>
                                <select>
                                    <option>Popularity</option>
                                    <option>Price: Low to High</option>
                                    <option>Rating</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid--3">
                            {mockSpaces.map(space => (
                                <SpaceCard key={space.id} {...space} />
                            ))}
                        </div>
                    </main>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Search;
