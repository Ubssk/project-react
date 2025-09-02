import React from "react";
import "./RegistrationPage.css";
import PageTitle from "../components/PageTitle/PageTitle";
import Button from "../components/Button/Button";
export function RegistrationPage() {
  return (
    <>
      {/* Заголовок страницы */}
      <PageTitle title="Registration" withBreadcrumb={false} />
      {/* Секция регистрации */}
      <section className="registration__section">
        <div className="container registration__container">
          {/* Форма регистрации */}
          <div className="registration-form__wrapper">
            <form className="registration-form">
              <div className="registration-form__input-wrapper">
                <p className="registration-input-label">Your Name</p>

                <input
                  type="text"
                  placeholder="First Name"
                  className="form__input"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="form__input"
                />
              </div>
              <div className="registration-form__radio-wrapper">
                <input
                  type="radio"
                  name="gender"
                  id="male"
                  className="registration-form__radio"
                />
                <label htmlFor="male" className="registration-input-label">
                  Male
                </label>
                <input
                  type="radio"
                  name="gender"
                  id="female"
                  className="registration-form__radio"
                />
                <label htmlFor="female" className="registration-input-label">
                  Female
                </label>
                <input
                  type="radio"
                  name="gender"
                  id="other"
                  className="registration-form__radio"
                />
                <label htmlFor="other" className="registration-input-label">
                  Other
                </label>
              </div>
              <div className="registration-form__input-wrapper">
                <p className="registration-input-label">Login details</p>
                <input type="text" placeholder="Email" className="form__input" />
                <input type="password" placeholder="Password" className="form__input" />
                <p className="password-hint">
                  Please use 8 or more characters, with at least 1 number and a mixture of uppercase and lowercase letters
                </p>
              </div>

              <Button
                variant="primary"
                type="submit"
                className="registration-form__btn"
              >
                JOIN NOW
                <img
                  src="assets/icons/next-arrow.svg"
                  alt="arrow"
                  width="17"
                  height="10"
                />
              </Button>
            </form>
          </div>
          {/* Программа лояльности */}
          <div className="loyality-program_wrapper">
            <h2 className="loyality-program-title">LOYALTY HAS ITS PERKS</h2>
            <p className="loyality-program-description">
              Get in on the loyalty program where you can earn points and unlock serious perks. Starting with these as soon as you join:
            </p>
            <ul className="loyality-program-list">
              <li className="loyality-program-item">
                <img
                  className="loyality-program-item-icon"
                  src="assets/icons/check.png"
                  alt="icon"
                  width="20"
                  height="16"
                />
                <p className="loyality-program-item-description">15% off welcome offer</p>
              </li>
              <li className="loyality-program-item">
                <img
                  className="loyality-program-item-icon"
                  src="assets/icons/check.png"
                  alt="icon"
                  width="20"
                  height="16"
                />
                <p className="loyality-program-item-description">Free shipping, returns and exchanges on all orders</p>
              </li>
              <li className="loyality-program-item">
                <img
                  className="loyality-program-item-icon"
                  src="assets/icons/check.png"
                  alt="icon"
                  width="20"
                  height="16"
                />
                <p className="loyality-program-item-description">$10 off a purchase on your birthday</p>
              </li>
              <li className="loyality-program-item">
                <img
                  className="loyality-program-item-icon"
                  src="assets/icons/check.png"
                  alt="icon"
                  width="20"
                  height="16"
                />
                <p className="loyality-program-item-description">Early access to products</p>
              </li>
              <li className="loyality-program-item">
                <img
                  className="loyality-program-item-icon"
                  src="assets/icons/check.png"
                  alt="icon"
                  width="20"
                  height="16"
                />
                <p className="loyality-program-item-description">Exclusive offers &amp; rewards</p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
} 