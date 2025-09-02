import React from 'react';
import './App.css';
import { Header } from './components/Header/Header';
import { DropdownMenu } from './components/DropdownMenu/DropdownMenu';
import { Hero } from './components/Hero/Hero';
import { PromoGrid } from './components/PromoGrid/PromoGrid';
import { Featured } from './components/Featured/Featured';
import { Features } from './components/Features/Features';
import { Subscribe } from './components/Subscribe/Subscribe';
import { Footer } from './components/Footer/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CatalogPage } from './pages/CatalogPage';
import { ProductPage } from './pages/ProductPage';
import { ShoppingCart } from './pages/ShoppingCart';
import { RegistrationPage } from './pages/RegistrationPage';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>{/* Provide Cart context to the whole application */}
      <Router>
        <Header />
        {/* Optionally include the DropdownMenu in a layout structure if applicable */}
        <DropdownMenu />
        <Routes>
          <Route
            path="/"
            element={(
              <main>
                <Hero />
                <PromoGrid />
                <Featured />
                <Features />
              </main>
            )}
          />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/shopping-cart" element={<ShoppingCart />} />
          <Route path="/registration" element={<RegistrationPage />} />
        </Routes>
        <Subscribe />
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;