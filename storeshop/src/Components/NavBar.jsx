import React from 'react'
import { NavLink } from 'react-router-dom'
import '../assets/styles/navbar.css'

const NavBar = () => {
  return (
    <>
      <div className="navbar">
        <ul>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/products'>Products</NavLink></li>
            <li><NavLink to='/addproducts'>Categories</NavLink></li>
            <li><NavLink to='/carditems'>CardItem</NavLink></li>
            {/* <li><NavLink>Contact</NavLink></li> */}
        </ul>
      </div>
    </>
  )
}

export default NavBar
