import {useEffect} from "react"

import { NavLink } from 'react-router-dom';
import logo from '/logo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCartShopping,
  faCircleQuestion,
  faRightToBracket,
  faSearch,faToggleOn,
  faHouse
} from '@fortawesome/free-solid-svg-icons';
import { faSearchengin } from '@fortawesome/free-brands-svg-icons';
import {useTheme} from "../context/ThemeContext"
import './nav.css'; 
function NavBar() {

  const {theme,toggleTheme}=useTheme()

useEffect(()=>{
  document.body.className=theme?"dark":"light"
  localStorage.setItem("theme",theme?"dark":"light")
},[theme])

  return (
    <nav className="navbar">
      {/* Logo */}
      <NavLink to="/" className="nav-logo">
        <img src={logo} alt="Logo" width="30px" />
        <span>SWIGGY</span>
      </NavLink>

      {/* Nav Links */}
      <div className="nav-links">
        <NavLink to="/" className="nav-link">
          <FontAwesomeIcon icon={faHouse} /> Home
        </NavLink>

        <NavLink to="/search" className="nav-link">
          <FontAwesomeIcon icon={faSearch} /> Search
        </NavLink>

        <NavLink to="/cart" className="nav-link">
          <FontAwesomeIcon icon={faCartShopping} /> Cart
        </NavLink>

        <NavLink to="/help" className="nav-link">
          <FontAwesomeIcon icon={faCircleQuestion} /> Help
        </NavLink>

        <NavLink to="/login" className="nav-link">
          <FontAwesomeIcon icon={faRightToBracket} /> Login
        </NavLink>

        <button onClick={toggleTheme} className="mode-btn" > <FontAwesomeIcon icon={faToggleOn}/> {theme?"Light":"Dark"} Mode</button>
      </div>
    </nav>
  );
}

export default NavBar;
