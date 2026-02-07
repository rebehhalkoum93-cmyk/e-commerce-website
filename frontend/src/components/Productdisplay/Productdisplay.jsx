import React, { useContext } from "react";
import './Productdisplay.css'
import star_dull_icon from '../assets/star_dull_icon.png'

import star_icon from '../assets/star_icon.png'
import { ShopContext } from '../../context/Shopcontext'
const Productdisplay = (props) => {
    const {product}=props
    const {addToCart}=useContext(ShopContext)
  return (
    <div className='product-display'>
      <div className="product-display-left">
<div className="product-display-img-list">

<div className="productdisplay-img">
    <img  className="main-img" src={product.image} alt="" />
</div>
</div>
      </div>
      <div className="product-display-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-star">
    <img src={star_icon} alt="" />
        <img src={star_icon} alt="" />
    <img src={star_icon} alt="" />
    <img src={star_icon} alt="" />
    <img src={star_dull_icon} alt="" />

</div>
<div className="productdisplay-right-prices">
    <div className="productdisplay-right-prices-old">
${product.old_price}
    </div>
    <div className="productdisplay-right-prices-new">
${product.new_price}

    </div>
    <div className="productdisplay-right-description">

    </div>
    <div className="productdisplay-right-size">
        <h1>select size</h1>
         <div className="productdisplay-right-size">
        <div>s</div>
                <div>m</div>
        <div>l</div>
        <div>xl</div>
        <div>xxl</div>
<button onClick={()=>{addToCart(product.id)}}>add to cart</button>
<p className="productdisplay-right-category">
<span>category</span>women,t-shirt,crop top
</p>
<p className="productdisplay-right-category">
<span>tags</span>modern ,latest
</p>
    </div>
    </div>
</div>
      </div>
    </div>
  )
}

export default Productdisplay
