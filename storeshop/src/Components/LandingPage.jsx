import React from "react";
import "../assets/styles/landingpages.css";

const LandingPage = () => {
  return (
    <>
      <div className="background">
        {/* Background Image */}
        <img
          className="bg-img"
          src="https://img.freepik.com/free-photo/flat-lay-woman-style-accessories-red-knitted-sweater-checkered-shirt-denim-jeans-black-leather-boots-hat-autumn-fashion-trend-view-from-vintage-photo-camera-traveler-outfit_285396-5116.jpg"
          alt="background"
        />

        {/* Page Content */}
        <div className="content">
          <div className="hero">
            <div className="hero-left">
              <h1>
                Style that <span>defines</span> you
              </h1>

              <p>
                Discover premium clothing designed for comfort, confidence, and
                everyday elegance. Shop the latest trends now.
              </p>

              <div className="form-box">
                <input type="email" placeholder="Enter your email" />
                <button>Shop Now</button>
              </div>

              <div className="stats">
                <div>
                  <h2>10k+</h2>
                  <p>Happy Customers</p>
                </div>
                <div>
                  <h2>500+</h2>
                  <p>New Designs</p>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <img
                src="https://img.freepik.com/premium-photo/colorful-sweaters-displayed-modern-interior-setting_1296762-24710.jpg"
                alt="Fashion"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="categories">
            <h2>Shop by Category</h2>
            <div className="category-cards">
              <div className="card">Men</div>
              <div className="card">Women</div>
              <div className="card">Kids</div>
              <div className="card">Accessories</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
