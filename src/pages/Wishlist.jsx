import React from "react";

import {
  FaHeart,
  FaShoppingBag,
  FaLeaf,
} from "react-icons/fa";

function Wishlist() {

  return (
    <div className="container py-5">

      <div
        className="p-5 rounded-4 shadow-sm text-center"
        style={{
          background:
            "linear-gradient(to right, #fff0f5, #f3fff3)",
        }}
      >

        <FaHeart
          size={80}
          color="#ff4d6d"
        />

        <h2 className="fw-bold mt-4">
          Your Wishlist ❤️
        </h2>

        <p className="text-muted mb-5">
          Save your favorite products here and shop later
        </p>

        {/* SAMPLE WISHLIST ITEMS */}

        <div className="row g-4">

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm">

              <FaShoppingBag
                size={35}
                className="text-success mb-3"
              />

              <h5>
                Eco Friendly Bag
              </h5>

              <p className="text-muted">
                Sustainable and stylish everyday bag
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm">

              <FaLeaf
                size={35}
                className="text-success mb-3"
              />

              <h5>
                Organic Products
              </h5>

              <p className="text-muted">
                Healthy and natural essentials
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm">

              <FaHeart
                size={35}
                className="text-danger mb-3"
              />

              <h5>
                Favorite Picks
              </h5>

              <p className="text-muted">
                Your most loved Sarvatra items
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Wishlist;