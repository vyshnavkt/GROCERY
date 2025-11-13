import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
   <nav>
       <h1><img src="https://tse3.mm.bing.net/th/id/OIP.BWw4fRqo-hvDJkjiU8EHtQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" className="img" />GROCERY</h1>
       <ul className="main">
         <li><Link to="/">Home</Link></li>
         <li><Link to="/register">About</Link></li>
         <li><Link to="/service">Service</Link></li>
         <li><Link to="/contact">Contact</Link></li>
         <button className="signup-btn">
     <Link to="/SignUp" style={{ color: "inherit", textDecoration: "none" }}>
       Sign Up
     </Link>
   </button>
   
       </ul>
     </nav>
  );
};

export default Navbar;
