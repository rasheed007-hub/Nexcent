import React, { useState } from 'react'
import './Navbar.css'
import Logo from '../../assets/Images/logo (7).png'
import toggle from '../../assets/Images/Burger.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className='Navbar gen'>
      <div className='navbar_logo'>
        <img src={Logo} alt="NEXCENT LOGO" />
      </div>
      <div className='navbar_text'>
        <ul>
          <li>Home</li>
          <li>Service</li>
          <li>Feature</li>
          <li>Product</li>
          <li>Testimonial</li>
          <li>FAQ</li>
        </ul>
      </div>
      <div className='navbar_btn'>
        <ul>
          <li>Login</li>
        </ul>
        <button className='btn'>Sign up</button>
      </div>
      <div className='toggle-icon'>
        <img src={toggle} alt="menu toggle" onClick={handleToggle} />
      </div>
      <div className={`toggle ${isOpen ? 'open' : ''}`}>
        <ul>
          <li>Home</li>
          <li>Service</li>
          <li>Feature</li>
          <li>Product</li>
          <li>Testimonial</li>
          <li>FAQ</li>
          <li className='log'>Login</li>
        </ul>
        <button className='btn'>Sign up</button>
      </div>
    </div>
  )
}

export default Navbar