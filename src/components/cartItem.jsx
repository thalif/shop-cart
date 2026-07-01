import React, { memo } from 'react';

export const CartItem = memo(({ item, onRemoveItem }) => {
  return (
    <div className="cart_item">
      <img src={item.image} alt={item.name} className="cart_item_img" />
      <div className="cart_item_details">
        <h4 className="cart_item_name">{item.name}</h4>
        <p className="cart_item_price">${item.price}</p>
      </div>
      <div className="cart_item_actions">
        <button className="btn_remove" onClick={() => onRemoveItem(item.cartId)}> X </button>
      </div>
    </div>
  );
});
