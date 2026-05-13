import React from "react";
import "./banner.css";

function Banner({
  setSelectedCategory,
}) {

  /* SCROLL TO PRODUCTS */

  const scrollToProducts = () => {

    const section =
      document.getElementById(
        "products-section"
      );

    section?.scrollIntoView({
      behavior: "smooth",
    });

  };

  /* CATEGORY CLICK */

  const goToCategory = (
    category
  ) => {

    setSelectedCategory(
      category
    );

    setTimeout(() => {

      document
        .getElementById(
          "products-section"
        )
        ?.scrollIntoView({
          behavior: "smooth",
        });

    }, 100);

  };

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

                  <button
                    onClick={
                      scrollToProducts
                    }
                  >
                    Shop Now
                  </button>

                </div>

              </div>

            </div>

            {/* RIGHT PROMO CARDS */}

            <div className="col-lg-4">

              {/* GROCERIES */}

              <div
                className="promo-card promo-one mb-4"
                onClick={() =>
                  goToCategory(
                    "groceries"
                  )
                }

                style={{
                  cursor: "pointer",
                }}
              >

                <div>

                  <h4>
                    Fresh Groceries
                  </h4>

                  <p>
                    Healthy organic products
                  </p>

                </div>

              </div>

              {/* GADGETS */}

              <div
                className="promo-card promo-two"
                onClick={() =>
                  goToCategory(
                    "mobile-accessories"
                  )
                }

                style={{
                  cursor: "pointer",
                }}
              >

                <div>

                  <h4>
                    Smart Gadgets
                  </h4>

                  <p>
                    Latest tech collection
                  </p>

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