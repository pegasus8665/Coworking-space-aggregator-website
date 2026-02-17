import React from 'react';
import '../styles/TypeCard.css';

const TypeCard = ({ name, image, description }) => {
    return (
        <div className="type-card">
            <div className="type-card__image-wrapper">
                <img src={image} alt={name} className="type-card__image" />
            </div>
            <div className="type-card__content">
                <h3 className="type-card__title">{name}</h3>
                {description && <p className="type-card__desc">{description}</p>}
            </div>
        </div>
    );
};

export default TypeCard;
