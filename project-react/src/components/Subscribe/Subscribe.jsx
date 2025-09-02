import React from 'react';
import './Subscribe.css';

export const Subscribe = () => {
  return (
    <section className="subscribe-section">
        <div className="container subscribe-section__container">
          <div className="subscribe-section__left">
            <img
              src="assets/images/subscribe_avatar.png"
              alt="avatar"
              className="subscribe-section__avatar"
            />
            <p className="subscribe-section__quote">
              "Vestibulum quis porttitor dui! Quisque viverra nunc mi,
              <span className="subscribe-section__quote-accent"
                >a pulvinar purus condimentum</span>"
            </p>
          </div>
          <div className="subscribe-section__right">
            <div className="subscribe-section__content">
              <p className="subscribe-section__title">SUBSCRIBE</p>
              <p className="subscribe-section__subtitle">
                FOR OUR NEWSLETTER AND PROMOTION
              </p>
            </div>
            <form className="subscribe-section__form">
              <input
                type="email"
                placeholder="Enter Your Email"
                required
                className="subscribe-section__input"
              />
              <button type="submit" className="subscribe-section__button">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
  )
};