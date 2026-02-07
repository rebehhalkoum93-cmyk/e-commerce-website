import React from 'react'
import './hero.css'
import hand_icon from '../assets/hand_icon.png'
import arrow_icon from '../assets/arrow.png'
import hero_image from '../assets/hero_image.png'
const hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
<h2>new arrivalls only</h2>
<div>
    <div className="hand-hand-icon">
        
        <img src={hand_icon} alt="" />
    </div>
    <p>collections</p>
    <p>for everyone</p>
</div>
<div className="hero-latest-btn">
    <img src={arrow_icon} alt="" />
</div>
      </div>
      <div className="hero-right">
        <img  className="heroimag" src={hero_image} alt="" />
      </div>
    </div>
  )
}

export default hero
