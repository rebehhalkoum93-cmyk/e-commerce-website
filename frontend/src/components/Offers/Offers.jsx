import React from 'react'
import'./offers.css'
import exclucive_image from 'C:/Users/SOFT/Desktop/e-commerce/frontend/src/components/assets/exclusive_image.png'
const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
<h1>exclusive</h1>
<h1>offers for you</h1>
<h1>onlyy</h1>
<button> check now</button>
      </div>
      <div className="offers-right">
<img src={exclucive_image} alt="" />
      </div>
    </div>
  )
}

export default Offers
