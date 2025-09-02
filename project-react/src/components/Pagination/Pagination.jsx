import React from 'react';
import './Pagination.css';

export default function Pagination({ current = 1, totalPages = 20 }) {
  const pagesToShow = [1, 2, 3, 4, 5, 6];
  return (
    <div className="catalog-pagination">
      <div className="pagination">
        <button
          className="pagination__arrow pagination__arrow--prev"
          aria-label="Предыдущая страница"
        >
          <svg
            width="8"
            height="14"
            viewBox="0 0 8 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 13L1 7L7 1"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="pagination__content">
          {pagesToShow.map((page) => (
            <button
              key={page}
              className={`pagination__page${page === current ? ' pagination__page--active' : ''}`}
            >
              {page}
            </button>
          ))}
          <span className="pagination__dots">.....</span>
          <button className="pagination__page">{totalPages}</button>
        </div>
        <button
          className="pagination__arrow pagination__arrow--next"
          aria-label="Следующая страница"
        >
          <svg
            width="8"
            height="14"
            viewBox="0 0 8 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 13L7 7L1 1"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
} 