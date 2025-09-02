import React from "react";
import PageTitle from "../components/PageTitle/PageTitle";
import "./ShoppingCart.css";
import Button from "../components/Button/Button";
import { useCart } from '../context/CartContext';

export function ShoppingCart() {
  const { cartItems, removeItemFromCart, updateItemQuantity, clearCart, totalItems, calculateGrandTotal } = useCart();

  const increaseQuantity = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
      updateItemQuantity(itemId, item.quantity + 1);
    }
  };

  const decreaseQuantity = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    if (item && item.quantity > 1) {
      updateItemQuantity(itemId, item.quantity - 1);
    }
  };

  return (
    <>
      <PageTitle title="Shopping Cart" withBreadcrumb={false} />
      <section className="shopping-cart__section">
        <div className="container shopping-cart__container">
          {/* Левая колонка – товары */}
          <div className="shopping-cart-order-info">
            {cartItems.map((item) => (
              <div key={item.id} className="order-card">
                <div className="order-card__img-wrapper">
                  <img
                    src={item.imgSrc}
                    alt={item.name}
                    className="order-card__img"
                  />
                </div>
                <div className="order-card__content">
                  <h2 className="order-card__title">{item.name}</h2>
                  <div className="order-card__content-wrapper">
                    <p className="order-card__content-info">
                      Price:
                      <span className="order-card__content-info-price">${item.price}</span>
                    </p>
                    <p className="order-card__content-info">
                      Color:
                      <span className="order-card__content-info-accent">{item.color}</span>
                    </p>
                    <p className="order-card__content-info">
                      Size:
                      <span className="order-card__content-info-accent">{item.size}</span>
                    </p>
                    <p className="order-card__content-info">
                      Quantity:
                      <span className="order-card__content-info-accent border">{item.quantity}</span>
                      <button onClick={() => decreaseQuantity(item.id)} className="quantity-button">-</button>
                      <button onClick={() => increaseQuantity(item.id)} className="quantity-button">+</button>
                    </p>
                  </div>
                </div>
                <button
                  className="order-card__cross"
                  onClick={() => removeItemFromCart(item.id)}
                  aria-label="Удалить товар"
                >
                  <img src="assets/icons/cross.png" alt="cross" />
                </button>
              </div>
            ))}
            <div className="order-actions">
              <Button variant="grey" onClick={clearCart}>
                Clear shopping cart
              </Button>
              <Button variant="grey">Continue shopping</Button>
            </div>
          </div>
          {/* Правая колонка – форма и итог */}
          <div className="shopping-cart-form">
            <div className="shopping-cart-form__wrapper">
              <p className="shopping-cart-form__title">SHIPPING ADDRESS</p>
              <form className="shopping-cart-form__form">
                <input type="text" placeholder="Country" className="form__input" />
                <input type="text" placeholder="State" className="form__input" />
                <input type="text" placeholder="Postcode / ZIP" className="form__input" />
                <Button variant="grey"  className="shopping-cart-form__btn">
                  Get a quote
                </Button>
              </form>
            </div>
            <div className="shopping-cart-order-info__wrapper">
              <div className="shopping-cart-order-info__content">
                <p className="shopping-cart-order-info__sub-total">
                  SUB TOTAL <span>${calculateGrandTotal()}</span>
                </p>
                <p className="shopping-cart-order-info__grand-total">
                  GRAND TOTAL <span>${calculateGrandTotal()}</span>
                </p>
              </div>
              <div className="product-info-price__divider shopping-cart-order-info__divider"></div>
              <Button variant="primary" fullWidth>
                PROCEED TO CHECKOUT
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}