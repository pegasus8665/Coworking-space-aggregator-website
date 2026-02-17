import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import '../styles/SpaceCard.css';

const SpaceCard = ({ id, name, location, price, rating, image, amenities }) => {
    return (
        <div className="space-card">
            <Link to={`/space/${id}`} className="space-card__image-wrapper">
                <img src={image} alt={name} className="space-card__image" />
                <div className="space-card__rating">
                    <span>★</span> {rating}
                </div>
            </Link>

            <div className="space-card__content">
                <div className="space-card__header">
                    <h3 className="space-card__name"><Link to={`/space/${id}`}>{name}</Link></h3>
                    <p className="space-card__location">{location}</p>
                </div>

                <div className="space-card__amenities">
                    {amenities.map((item, index) => (
                        <span key={index} className="amenity-tag">{item}</span>
                    ))}
                </div>

                <div className="space-card__footer">
                    <div className="space-card__price">
                        <span className="price-amount">{price}</span>
                        <span className="price-period">/month</span>
                    </div>
                    <Link to={`/space/${id}`}>
                        <Button variant="outline" style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>View Details</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SpaceCard;
