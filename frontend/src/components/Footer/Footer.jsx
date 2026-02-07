import React from 'react'
import'./footer.css'
const Footer = () => {
  return (
    <div>
      <footer className="footer">
  <div className="footer-container">
    <div className="footer-section">
      <h3>Company</h3>
      <ul>
        <li>About Us</li>
        <li>Careers</li>
        <li>Press</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Products</h3>
      <ul>
        <li>New Arrivals</li>
        <li>Best Sellers</li>
        <li>Sale</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Offices</h3>
      <ul>
        <li>New York</li>
        <li>London</li>
        <li>Paris</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>About</h3>
      <ul>
        <li>Our Story</li>
        <li>Blog</li>
        <li>FAQ</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Contact</h3>
      <ul>
        <li>Email: support@example.com</li>
        <li>Phone: +123 456 789</li>
      </ul>
    </div>

    <div className="footer-section social-icons">
      <h3>Follow Us</h3>
      <a href="#"><i className="fab fa-instagram"></i></a>
      <a href="#"><i className="fab fa-pinterest"></i></a>
      <a href="#"><i className="fab fa-whatsapp"></i></a>
    </div>
  </div>
  <p className="footer-bottom">© 2025 Your Company. All rights reserved.</p>
</footer>

    </div>
  )
}

export default Footer
