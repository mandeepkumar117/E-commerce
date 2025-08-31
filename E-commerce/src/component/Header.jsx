import React from 'react'
import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <>
    <div id='header' style={{display:"flex",justifyContent:"end"}}>
      <a>
      <FaSearch style={{marginRight:"20px"}} />
      </a>
      <a style={{marginRight:"20px"}}>
      <FaShoppingCart />
      </a>
    </div>
    </>
  )
}

export default Header;