import React, { useContext } from 'react';
import './cartitems.css';
import { ShopContext } from '../../context/Shopcontext';
import remove_icon from '../assets/cart_cross_icon.png';

const Cartitems = () => {
  const { all_product, cartItems, removeCart } = useContext(ShopContext);

  // 👉 Calculate total price
  const getTotalPrice = () => {
    return all_product.reduce((total, product) => {
      return total + (cartItems[product.id] * product.new_price || 0);
    }, 0);
  };

  return (
    <div className='cartitems'>
      <div className="format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="format">
                <img src={e.image} alt={e.name} className='carticon-product-icon' />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='quantity'>{cartItems[e.id]}</button>
                <p>${e.new_price * cartItems[e.id]}</p>
                <img 
                  src={remove_icon} 
                  onClick={() => removeCart(e.id)} 
                  alt="Remove" 
                  className='remove-icon'
                />
              </div>
            </div>
          );
        }
        return null;
      })}

      {/* ✅ Cart Summary */}
      <div className="cart-summary">
        <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
};

export default Cartitems;
