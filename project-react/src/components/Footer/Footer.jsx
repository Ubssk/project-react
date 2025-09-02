import React from 'react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__content">
          <p>© 2023 Brand All Rights Reserved.</p>
        </div>
        <div className="footer-icons">
          <a href="#" className="footer-icons__link">
            <img
              src="assets/icons/paintrest.png"
              alt="Facebook"
              width="32"
              height="32"
              loading="lazy"
            />
          </a>
          <a href="#" className="footer-icons__link">
            <img
              src="assets/icons/twitter.png"
              alt="Instagram"
              width="32"
              height="32"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};
