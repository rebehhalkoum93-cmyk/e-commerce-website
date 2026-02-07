import React, { useContext } from 'react'
import { ShopContext } from '../context/Shopcontext'
import { useParams } from 'react-router-dom'
import Breadcrums from '../components/Breadcrums/Breadcrums'
import Productdisplay from '../components/Productdisplay/Productdisplay'
import Description from '../components/Description/Description'

const Product = () => {
  const {all_product}=useContext(ShopContext)
  const {productID}=useParams();
  const product = all_product.find((e)=>e.id===Number(productID))
  return (
    <div>
      <Breadcrums product={product} />
      <Productdisplay product={product}/>
      <Description />
    </div>
  )
}

export default Product
