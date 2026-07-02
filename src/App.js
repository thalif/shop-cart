import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './App.css';
import '../src/styles/orderconfirm.css';
import { Product } from './components/product';
import { Cart } from './components/cart';
import asus from './asserts/asus.jpeg';
import hplap from './asserts/hplap.jpeg';

const PRODUCTS = [
  {
    id: 1,
    name: "ASUS VivoBook 15",
    price: 499,
    image: asus
  },
  {
    id: 2,
    name: "Dell Inspiron 14",
    price: 649,
    image: hplap
  },
  {
    id: 3,
    name: "HP Pavilion 15",
    price: 599,
    image: hplap
  },
  {
    id: 4,
    name: "Lenovo IdeaPad Slim 3",
    price: 729,
    image: asus
  },
  {
    id: 5,
    name: "MacBook Air M2",
    price: 1099,
    image: hplap
  },
  {
    id: 6,
    name: "Acer Aspire 7",
    price: 699,
    image: asus
  },
  {
    id: 7,
    name: "Lenovo IdeaPad Slim 3",
    price: 729,
    image: asus
  },
  {
    id: 8,
    name: "MacBook Air M2",
    price: 1099,
    image: hplap
  },
  {
    id: 9,
    name: "Acer Aspire 7",
    price: 699,
    image: asus
  },
  {
    id: 10,
    name: "Lenovo IdeaPad Slim 3",
    price: 729,
    image: asus
  },
  {
    id: 11,
    name: "MacBook Air M2",
    price: 1099,
    image: hplap
  },
  {
    id: 12,
    name: "Acer Aspire 7",
    price: 699,
    image: asus
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const addToCart = useCallback((product) => {
    setCartItems((prevItems) => [
      ...prevItems,
      { ...product, cartId: uuidv4() }
    ]);
  }, []);

  const removeItem = useCallback((cartId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartId !== cartId));
  }, []);

  const checkOut = useCallback(() => {
    setShowConfirmation(true)
  }, [])

  const confirmOrder = useCallback(() => {
    setCartItems([])
    setShowConfirmation(false)
  }, [])

  const orderTotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <>
    
    <div className="App">
      <header className="app_header">
        <h1 className="brand_logo">ShopCart</h1>
      </header>
      <div className="main_content">
        <section className="product_section">
          <div className="product_list">
            {PRODUCTS.map((product) => (
              <Product key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        </section>
        <section className="cart_section_wrapper">
          <Cart
            cartItems={cartItems}
            onRemoveItem={removeItem}
            onCheckOut={checkOut}
          />
        </section>
      </div>
      {showConfirmation && (
        <div className='confirmation-overlay'>
          <div className='confirmation-popup'>
            <h3 className='order-title'>Confirm your order</h3>
            <div className='order-items'>
              {cartItems.map((item) => (
                <div key={item.cartId} className='order-row'>
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
            </div>
            <div className='order-row order-total'>
              <span>Total</span>
              <span>${orderTotal}</span>
            </div>
            <div className='order-action'>
              <button className='btn btn-cancel' onClick={() => setShowConfirmation(false)}>Cancel</button>
              <button className='btn btn-confirm' onClick={confirmOrder}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>

    </>
  );
}

export default App;
