import React from "react";
import "./PageTitle.css";

const PageTitle = ({withBreadcrumb = true}) => (
  <section className="page-title-section">
    <div className="container page-title-section__container">
      <h1 className="page-title-section__title">new arrivals</h1>
      {withBreadcrumb && (
        <nav className="breadcrumb">
          <a href="/" className="breadcrumb__link">home</a>
          <span className="breadcrumb__separator">/</span>
        <a href="/" className="breadcrumb__link">men</a>
        <span className="breadcrumb__separator">/</span>
          <span className="breadcrumb__current">new arrivals</span>
        </nav>
      )}
    </div>
  </section>
);

export default PageTitle; 