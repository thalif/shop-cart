import React, { memo } from 'react';
import '../styles/product.css';

export const Product = memo(function ({ product, onAddToCart }) {
    return (
        <div className="product_card">
            <div className="top_section">
                <img className="prod_img" src={product.image} alt={product.name} />
                <h3 className="product_name">{product.name}</h3>
            </div>
            <div className="bottom_section">
                <p className="product_price">${product.price}</p>
                <button className="btn_addtocart" onClick={() => onAddToCart(product)}>Add to cart</button>
            </div>
        </div>
    );
});