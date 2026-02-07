import React from 'react'
import './newsletter.css'
const Newsletter = () => {
  return (
      <div className="newsletter">
  <h2>Subscribe to our Newsletter</h2>
  <p>Get the latest updates and special offers directly in your inbox.</p>
  <div className="newsletter-box">
    <input type="email" placeholder="Enter your email" />
    <button>Subscribe</button>
  </div>

    </div>
  )
}

export default Newsletter
