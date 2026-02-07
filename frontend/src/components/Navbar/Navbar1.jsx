import React, { useState, useRef } from 'react'

import './Navbar.css'
import rbh from '../assets/rbh.png'
import cart_icon from '../assets/cart_icon.jpg'
import { Link } from 'react-router-dom';
import nav_dropdown from '../assets/nav_dropdown.png'

const Navbar = () => {
  const [menu, setMenu] = useState("shop")
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible')  // ✅ fix
    e.target.classList.toggle('open');
  }

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={rbh} alt="" />
        <p>ror store</p>
      </div>

      <img
        onClick={dropdown_toggle}
        className='nav_dropdown_img'
        src={nav_dropdown}
        alt="menu"
      />

      <ul ref={menuRef} className='nav-menu'>
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: 'none' }} to='/'>shop</Link>
          {menu === "shop" && <hr />}
        </li>
        <li onClick={() => setMenu("men")}>
          <Link style={{ textDecoration: 'none' }} to='/mens'>mens</Link>
          {menu === "men" && <hr />}
        </li>
        <li onClick={() => setMenu("women")}>
          <Link style={{ textDecoration: 'none' }} to='/womens'>womens</Link>
          {menu === "women" && <hr />}
        </li>
        <li onClick={() => setMenu("kids")}>
          <Link style={{ textDecoration: 'none' }} to='/kids'>kids</Link>
          {menu === "kids" && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>logout</button>: <Link style={{ textDecoration: 'none' }} to='/login'>
          <button>login</button>
        </Link>}
       
        <Link style={{ textDecoration: 'none' }} to='/cart'>
          <img src={cart_icon} alt="cart" />
        </Link>
      </div>
    </div>
  )
}

export default Navbar
