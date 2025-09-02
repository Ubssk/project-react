import React, { useRef, useState, useEffect } from "react";
import "./CatalogFilters.css";

const categories = [
  "Accessories",
  "Bags",
  "Denim",
  "Hoodies & Sweatshirts",
  "Jackets & Coats",
  "Polos",
  "Shirts",
  "Shoes",
  "Sweaters & Knits",
  "T-Shirts",
  "Tanks",
];

const sizes = [
  { value: "xs", label: "XS" },
  { value: "s", label: "S" },
  { value: "m", label: "M" },
  { value: "l", label: "L" },
];

export default function CatalogFilters() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);
  const filterRef = useRef(null);
  const sizeRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setFilterOpen(false);
      }
      if (sizeRef.current && !sizeRef.current.contains(event.target)) {
        setSizeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="catalog-filters">
      <div className={`filters-dropdown${filterOpen ? " open" : ""}`} ref={filterRef}>
        <button
          className="filters-dropdown__btn"
          onClick={e => {
            e.stopPropagation();
            setFilterOpen(o => !o);
          }}
        >
          <span className="filters-dropdown__btn-text">Filter</span>
          <img src="/assets/icons/filter.svg" alt="filter" className="filters-dropdown__icon" />
        </button>
        <div className="filters-dropdown__content">
          <button
            className="filters-dropdown__btn filters-dropdown__btn-active"
            onClick={e => {
              e.stopPropagation();
              setFilterOpen(false);
            }}
          >
            <span className="filters-dropdown__btn-text">Filter</span>
            <img src="/assets/icons/active-filter.svg" alt="active-filter" className="filters-dropdown__icon" />
          </button>
          <div className="filters-dropdown__section">
            <h3 className="filters-dropdown__title">CATEGORY</h3>
            <ul className="filters-dropdown__list">
              {categories.map(cat => (
                <li key={cat}><a href="#">{cat}</a></li>
              ))}
            </ul>
          </div>
          <div className="filters-dropdown__section">
            <h3 className="filters-dropdown__title">BRAND</h3>
          </div>
          <div className="filters-dropdown__section">
            <h3 className="filters-dropdown__title">DESIGNER</h3>
          </div>
        </div>
      </div>
      <div className="catalog-filters__buttons">
        <button className="catalog-filters__dropdown-btn">
          TRENDING NOW
          <img src="/assets/icons/dropdown-arrow.svg" alt="arrow" className="catalog-filters__dropdown-arrow" />
        </button>
        <div className={`size-dropdown${sizeOpen ? " open" : ""}`} ref={sizeRef}>
          <button
            className="size-dropdown__btn"
            onClick={e => {
              e.stopPropagation();
              setSizeOpen(o => !o);
            }}
          >
            SIZE
            <img src="/assets/icons/dropdown-arrow.svg" alt="arrow" className="catalog-filters__dropdown-arrow" />
          </button>
          <div className="size-dropdown__content">
            <div className="size-dropdown__list">
              {sizes.map(size => (
                <label className="size-dropdown__item" key={size.value}>
                  <input type="checkbox" className="size-dropdown__checkbox" name="size" value={size.value} />
                  <span className="size-dropdown__checkmark"></span>
                  <span className="size-dropdown__text">{size.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <button className="catalog-filters__dropdown-btn">
          PRICE
          <img src="/assets/icons/dropdown-arrow.svg" alt="arrow" className="catalog-filters__dropdown-arrow" />
        </button>
      </div>
    </div>
  );
} 