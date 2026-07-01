import React, { useMemo } from 'react';
import '../styles/cart.css';
import { CartItem } from './cartItem';

export const Cart = ({ cartItems, onRemoveItem, onCheckOut }) => {
  const total = useMemo(() => 
    cartItems.reduce((sum, item) => sum + item.price, 0), 
    [cartItems]);
  const totalCount = cartItems.length;

  return (
    <div className="cart_container">
      <div className="cart_header">
        <h2 className="cart_title">Shopping Cart</h2>
        <span className="cart_count_badge">{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty_cart">
          <span className="empty_cart_subtext">Add products from the catalog to see them here!</span>
        </div>
      ) : (
        <>
          <div className="cart_items_list">
            {cartItems.map((item) => (
              <CartItem
                key={item.cartId}
                item={item}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </div>

          <div className="cart_summary">
            <div className="summary_row summary_total">
              <span className="total_label">Total</span>
              <span className="total_value">${total}</span>
            </div>
            <button className="btn_checkout"  onClick={onCheckOut}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
