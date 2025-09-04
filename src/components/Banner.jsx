import React from "react";
import '../css/banner.css';
import banner from '../images/banner-img.png';

function Banner() {
    return (
        <div className="banner">
            <div class="banner-content">
                <h1>Discover the Midnight Elegance</h1>
                <p>Unveil the essence of elegance after dark. Midnight Vogue blends high fashion with the allure of midnight—where
                    bold silhouettes, shimmering accents, and timeless style meet. Embrace the night. Own the spotlight.

                </p>
                <div class="btn-container">
                    <a href="./Noir.html"> <button class="primary-btn">View Product</button></a>
                </div>
            </div>
            <div class="banner-image">
                <img src={banner} alt="Fashion Banner" />


            </div>
        </div>
    );
}
export default Banner;