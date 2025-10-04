import React from 'react'
import '../styles/Navbar.css'
function Navbar() {
  return (
    <heder className ="navbar">
        <div className="logo"><img src="/image/logo.png" alt="logo" /></div>
        <nav className="menu">
             <a href="#">Our Story</a>
             <a href="#">Catalogue</a>
             <a href="#">Event</a>
             <a href="#">Division</a>
        </nav>
        <div className="auth">
            <button className='signin'>Sign In</button>
            <button className='signup'>Sign Up</button>
        </div>

    </heder>
  )
}

export default Navbar
