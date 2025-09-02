import React from 'react';
import './DropdownMenu.css';
import { Link } from 'react-router-dom';

// Данные для построения меню
const menuData = [
  { title: 'MAN', links: ['Accessories', 'Bags', 'Denim', 'T-Shirts'] },
  { title: 'WOMAN', links: ['Accessories', 'Jackets & Coats', 'Polos', 'T-Shirts', 'Shirts'] },
  { title: 'KIDS', links: ['Accessories', 'Jackets & Coats', 'Denim', 'Polos', 'T-Shirts', 'Shirts', 'Polo'] },
];

export const DropdownMenu = ({ isOpen, onClose }) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <div
      className={`dropdown-menu ${isOpen ? 'dropdown-menu--open' : ''}`}
      id="dropdownMenu"
    >
      <button
        className="dropdown-menu__close"
        id="dropdownMenuClose"
        aria-label="Закрыть меню"
        onClick={handleClose}
      >
        <img src="assets/icons/cross.png" alt="Закрыть" />
      </button>
      <p className="dropdown-menu__title">Menu</p>
      {menuData.map((category) => (
        <div key={category.title}>
          <p className="dropdown-menu__category-title">{category.title}</p>
          <ul className="dropdown-menu__list">
            {category.links.map((link) => (
              <li key={link}>
                <Link
                  to="/catalog"
                  className="dropdown-menu__link"
                  onClick={handleClose}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};