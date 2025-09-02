import './Card.css';
import Button from '../Button/Button';

export const Card = ({
  imageSrc,
  imageAlt,
  name,
  description,
  price,
  buttonText = 'Add to cart',
  handleClick,
  }) => {
  return (
    <div className="featured-card">
      <div className="featured-card__img-wrapper">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="featured-card__img"
          width="100%"
          height="420"
        />
        <div className="featured-card__overlay">
          <Button variant="white"> 
            <img
              src="assets/icons/cart.png"
              alt="Корзина"
              width="26px"
              height="24px"
              loading="lazy"
            />
            {buttonText}
          </Button>
        </div>
      </div>
      <div className="featured-card__content">
        <div className="featured-card__name" onClick={handleClick}>{name}</div>
        <div className="featured-card__desc">{description}</div>
        <div className="featured-card__price">{price}</div>
      </div>
    </div>
  );
};
