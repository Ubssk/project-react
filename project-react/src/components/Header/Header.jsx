import React, { useState } from 'react';
import './Header.css';
import { useNavigate } from 'react-router-dom';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import { useCart } from '../../context/CartContext'; // Импортируем контекст корзины

export const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart(); // Используем totalItems из контекста

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="header">
        <div className="container header__container">
          <div className="header__left">
            <img src="/src/assets/logo.svg" alt="Logo" width="44" height="38" onClick={() => navigate('/')} />
            <span className="search-icon">
              <img
                src="assets/icons/search.png"
                alt="Поиск"
                width="26"
                height="26,97"
                loading="lazy"
              />
            </span>
          </div>
          <div className="header__right">
            <span className="burger-icon" onClick={toggleMenu}>
              <img
                src="assets/icons/burger.png"
                alt="Меню"
                width="32"
                height="23"
                loading="lazy"
              />
            </span>
            <span className="user-icon" onClick={() => navigate('/registration')}>
              <img
                src="assets/icons/user.png"
                alt="Пользователь"
                width="29"
                height="29"
                loading="lazy"
              />
            </span>
            <span className="cart-icon" onClick={() => navigate('/shopping-cart')}>
              <img
                src="assets/icons/cart.png"
                alt="Корзина"
                width="32"
                height="29"
                loading="lazy"
              />
              <span className="cart-badge">{totalItems}</span> {/* Обновлено */}
            </span>
          </div>
        </div>
      </header>
      <DropdownMenu isOpen={isMenuOpen} onClose={toggleMenu} />
    </>
  );
};

export default Header;