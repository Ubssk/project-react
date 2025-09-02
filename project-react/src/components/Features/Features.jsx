import React from 'react';

import './Features.css';
  const featuresData = [
    {
      image: "assets/images/delivery.png",
      title: "Free Delivery",
      description: "Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models."
    },
    {
      image: "assets/images/discount.png",
      title: "Sales & discounts",
      description: "Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models."
    },
    {
      image: "assets/images/quality.png",
      title: "Quality assurance",
      description: "Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models."
    }
  ];


const Feature = ({ image, title, description }) => {
  return (
    <div className="feature">
      <img
        src={image}
        alt={title}
        width={image === "assets/images/delivery.png" ? "45" : 
               image === "assets/images/discount.png" ? "39" : "47"}
        height={image === "assets/images/delivery.png" ? "31" : 
                image === "assets/images/discount.png" ? "39" : "35"}
      />
      <div className="feature__title">{title}</div>
      <div className="feature__desc">{description}</div>
    </div>
  );
};



export const Features = () => {

  return (
    <section className="features">
      <div className="container features__container">
        <div className="features__grid">
          {featuresData.map((feature, index) => (
            <Feature
              key={index}
              image={feature.image}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
