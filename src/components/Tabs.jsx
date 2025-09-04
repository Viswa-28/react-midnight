import React from "react";
import "../css/tabs.css";
import men1 from "../images/men-1.avif";
import men2 from "../images/men-2.avif";
import men3 from "../images/men-3.avif";
import men4 from "../images/men-4.avif";
import women1 from "../images/women-1.png";
import women2 from "../images/women-2.png";
import women3 from "../images/women-3.png";
import women4 from "../images/women-4.png";

function Tabs() {
  return (
    <div className="tabs">
      <div className="tabs">
        <div className="btn men-btn secondary-btn active  ">Men</div>
        <div className="btn women-btn secondary-btn">Women</div>
      </div>

      <div className="tab-content">
        <div className="men-card  active">
          <div className="card ">
            <img src={men1} alt="" />
            <p>Black suit</p>
          </div>
          <div className="card active ">
            <img src={men2} alt="" />
            <p>Black shirt</p>
          </div>
          <div className="card active ">
            <img src={men3} alt="" />
            <p>black shoe</p>
          </div>
          <div className="card active ">
            <img src={men4} alt="" />
            <p>perfume</p>
          </div>
        </div>
        <div className="women-card ">
          <div className="card w-card">
            <img src={women1} alt="" />
            <p>Black Dress</p>
          </div>
          <div className="card w-card">
            <img src={women2} alt="" />
            <p> shoes</p>
          </div>
          <div className="card  w-card">
            <img src={women3} alt="" />
            <p>Bag</p>
          </div>
          <div className="card w-card">
            <img src={women4} alt="" />
            <p>Accessories</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Tabs;