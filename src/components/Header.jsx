import React from "react";
import '../css/header.css';

function Header() { 
    return (
<div className="header">
<div class="nav">
      <h2 class="fs-20">Midnight Vouge</h2>
      <ul class="links">
        <li><a href="#">Home</a></li>
        <li><a href="#second">New Arrivals</a></li>
        <li><a href="./products/product.html">Products</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="right-icons">
        <div className="hamburger-icon">
          <i className="bi bi-list"></i>
        </div>
      </div>
      <div className="icon-container">
        <i className="bi bi-search"></i>
        <i className="bi bi-bag"></i>
        <div className="primary-btn signup">
          Login
        </div>
      </div>
    </div>
</div>

    );

}

export default Header