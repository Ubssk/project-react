import React from 'react';
import './PromoGrid.css';

export const PromoGrid = () => {
  return (
    <section className="promo-grid">
        <div className="container">
          <div className="promo-grid__inner">
            <div className="promo-grid__item-wrap">
              <img
                src="assets/images/promo_1.png"
                alt="Промо 1"
                width="360"
                height="260"
                className="promo-grid__item"
                loading="lazy"
              />
              <div className="promo-text">
                <span className="promo-text__top">30% OFF</span>
                <span className="promo-text__bottom">FOR WOMEN</span>
              </div>
            </div>
            <div className="promo-grid__item-wrap">
              <img
                src="assets/images/promo_2.png"
                alt="Промо 2"
                width="360"
                height="260"
                className="promo-grid__item"
                loading="lazy"
              />
              <div className="promo-text">
                <span className="promo-text__top">HOT DEAL</span>
                <span className="promo-text__bottom">FOR MEN</span>
              </div>
            </div>
            <div className="promo-grid__item-wrap">
              <img
                src="assets/images/promo_3.png"
                alt="Промо 3"
                width="360"
                height="260"
                className="promo-grid__item"
                loading="lazy"
              />
              <div className="promo-text">
                <span className="promo-text__top">NEW ARRIVALS</span>
                <span className="promo-text__bottom">FOR KIDS</span>
              </div>
            </div>
            <div className="promo-grid__item-wrap promo-grid__item--full">
              <img
                src="assets/images/promo_4.png"
                alt="Промо 4"
                width="1110"
                height="180"
                className="promo-grid__item"
                loading="lazy"
              />
              <div className="promo-text">
                <span className="promo-text__top">LUXIROUS & TRENDY</span>
                <span className="promo-text__bottom">ACCESORIES</span>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

