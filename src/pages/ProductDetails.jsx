import React, {
  useEffect,
  useState,
  useContext,
} from "react";

import "./productdetails.css";

import { useParams } from "react-router-dom";

import {
  FaStar,
  FaShoppingCart,
  FaHeart,
} from "react-icons/fa";

import { CartContext } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();

  const { addToCart } =
    useContext(CartContext);

  const [product, setProduct] =
    useState(null);

  useEffect(() => {

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));

  }, [id]);

  if (!product) {
    return (
      <h2 className="loading">
        Loading...
      </h2>
    );
  }

  return (
    <>
      <div className="product-details-page">

        <div className="container">

          <div className="row align-items-center">

            {/* IMAGE */}

            <div className="col-lg-6 mb-4">

              <div className="details-image">

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

              </div>

            </div>

            {/* CONTENT */}

            <div className="col-lg-6">

              <div className="details-content">

                <span className="details-category">
                  {product.category}
                </span>

                <h1>
                  {product.title}
                </h1>

                {/* RATING */}

                <div className="details-rating">

                  <FaStar />

                  <span>
                    {product.rating}
                  </span>

                </div>

                {/* DESCRIPTION */}

                <p>
                  {product.description}
                </p>

                {/* PRICE */}

                <h2>
                  ${product.price}
                </h2>

                {/* BUTTONS */}

                <div className="details-buttons">

                  <button
                    className="cart-btn"
                    onClick={() =>
                      addToCart(product)
                    }
                  >

                    <FaShoppingCart />

                    Add To Cart

                  </button>

                  <button className="wishlist-btn">

                    <FaHeart />

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default ProductDetails;