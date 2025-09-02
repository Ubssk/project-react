import React from 'react';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero">
        <div className="hero__container">
          <div className="hero__img">
            <img
              src="assets/images/hero.png"
              alt="Мужчина в куртке"
              loading="lazy"
            />
          </div>
          <div className="hero__text-container">
            <div className="hero__text">
              <p className="hero__title">the brand</p>
              <h1 className="hero__subtitle">
                of luxerious <span className="accent">fashion</span>
              </h1>
            </div>
          </div>
        </div>
      </section>
  );
};