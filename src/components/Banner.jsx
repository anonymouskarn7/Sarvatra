import React from "react";
import "./banner.css";

function Banner() {
  return (
    <>
      <div className="hero-section">

        <div className="container">

          <div className="row">

            {/* LEFT HERO */}

            <div className="col-lg-8 mb-4">

              <div className="hero-banner">

                <div className="hero-content">

                  <span className="sale-badge">
                    New Collection 2026
                  </span>

                  <h1>
                    Smart Shopping <br />
                    For Everyday Life
                  </h1>

                  <p>
                    Discover trending fashion, electronics,
                    groceries and lifestyle products with
                    premium quality.
                  </p>

                  <button>
                    Shop Now
                  </button>

                </div>

              </div>

            </div>

            {/* RIGHT PROMO CARDS */}

            <div className="col-lg-4">

              <div className="promo-card promo-one mb-4">

                <div>
                  <h4>Fresh Groceries</h4>

                  <p>Healthy organic products</p>
                </div>

              </div>

              <div className="promo-card promo-two">

                <div>
                  <h4>Smart Gadgets</h4>

                  <p>Latest tech collection</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Banner;