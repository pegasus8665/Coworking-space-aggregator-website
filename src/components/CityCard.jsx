import React from 'react';
import '../styles/CityCard.css';

const CityCard = ({ name, image }) => {
    return (
        <div className="city-card">
            <img src={image} alt={name} className="city-card__image" />
            <div className="city-card__overlay">
                <h3 className="city-card__name">{name}</h3>
            </div>
        </div>
    );
};

export default CityCard;
