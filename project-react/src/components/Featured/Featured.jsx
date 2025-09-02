import React from 'react';
import { Card } from '../Card/Card';
import './Featured.css';
import Button from '../Button/Button';
import { useNavigate } from 'react-router-dom';

const featuredItems = [
  {
    id: 1,
    imageSrc: 'assets/images/card_1.png',
    imageAlt: 'Product 1',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 2,
    imageSrc: 'assets/images/card_2.png',
    imageAlt: 'Product 2',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 3,
    imageSrc: 'assets/images/card_3.png',
    imageAlt: 'Product 3',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 4,
    imageSrc: 'assets/images/card_4.png',
    imageAlt: 'Product 4',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 5,
    imageSrc: 'assets/images/card_5.png',
    imageAlt: 'Product 5',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 6,
    imageSrc: 'assets/images/card_6.png',
    imageAlt: 'Product 6',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
];

export const Featured = ({
  items = featuredItems,
  title = 'Fetured Items',
  subtitle = 'Shop for items based on what we featured in this week',
  showTitle = true,
  showSubtitle = true,
  showButton = true,
  showContainer = true,
}) => {
  const navigate = useNavigate();
  const content = (
    <>
      {showTitle && <h2 className="featured__title">{title}</h2>}
      {showSubtitle && <div className="featured__subtitle">{subtitle}</div>}
      <div className="featured__grid">
        {items.map((item) => (
          <Card
            key={item.id}
            imageSrc={item.imageSrc}
            imageAlt={item.imageAlt}
            name={item.name}
            description={item.description}
            price={item.price}
            handleClick={() => navigate('/product')}
          />
        ))}
      </div>
      {showButton && <Button variant="outline" className="featured__btn" onClick={() => navigate('/catalog')}>Browse All Product</Button>}
    </>
  );

  return showContainer ? (
    <section className="featured">
      <div className="container featured__container">{content}</div>
    </section>
  ) : (
    content
  );
};

