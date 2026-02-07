import React, { useContext } from "react";
import { ShopContext } from "../context/Shopcontext";
import dropdown_icon from '../components/assets/dropdown_icon.png'
import Item from '../components/item/Item'
import '../pages/CSS/Shopcategory.css'
const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
     <img src={props.banner} alt="" />
     <div className="shopcategory-indexsort">
      <p>
        <span>showing 1-12</span>out of 36 product
      </p>
     </div>
      <div className="shopcategory-sort">
      sort by <img src={dropdown_icon} alt="" />
     </div>
     <div className="shopcategory-products">
      {all_product.map((item,i)=>{
        console.log(props.category)
                console.log(item.category)

        if (props.category===item.category){
return <Item  key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        }
        else{
          
          return null;
        }
      })}
     </div>
    </div>
  );
};

export default ShopCategory;
