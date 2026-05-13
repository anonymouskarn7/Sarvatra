import React, {
  useEffect,
  useState,
  useContext,
} from "react";

import "./products.css";

import {
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import {
  CartContext,
} from "../context/CartContext";

function Products({
  selectedCategory,
}) {

  const [products, setProducts]
    = useState([]);

  const {
    addToCart,
  } = useContext(CartContext);

  /* FETCH PRODUCTS */

  useEffect(() => {

    fetch(
      "https://dummyjson.com/products?limit=100"
    )

      .then((res) => res.json())

      .then((data) => {

        /* ALL PRODUCTS */

        if (
          selectedCategory === "all"
        ) {

          setProducts(
            data.products
          );

        }

        /* FILTER PRODUCTS */

        else {

          const filtered =
            data.products.filter(
              (item) =>

                item.category
                  .toLowerCase()
                  .includes(
                    selectedCategory.toLowerCase()
                  )
            );

          setProducts(filtered);

        }

      })

      .catch((error) => {

        console.log(error);

      });

  }, [selectedCategory]);

  return (
    <>
      <div
        id="products-section"
        className="products-section"
      >

        <div className="container">

          {/* TITLE */}

          <div className="section-title">

            <h2>
              Trending Products
            </h2>

            <p>
              Explore today’s most popular items
            </p>

          </div>

          {/* PRODUCTS */}

          <div className="row">

            {
              products.length > 0

              ? products.map((item) => (

                <div
                  className="col-lg-3 col-md-4 col-6 mb-4"
                  key={item.id}
                >

                  <div className="product-card">

                    {/* IMAGE */}

                    <Link
                      to={`/product/${item.id}`}
                      className="text-decoration-none"
                    >

                      <div className="product-image">

                        <img
                          src={item.thumbnail}
                          alt={item.title}
                        />

                      </div>

                    </Link>

                    {/* CONTENT */}

                    <div className="product-content">

                      <span className="product-category">

                        {item.category}

                      </span>

                      <h5>

                        {item.title}

                      </h5>

                      {/* RATING */}

                      <div className="rating">

                        <FaStar />

                        <span>

                          {item.rating}

                        </span>

                      </div>

                      {/* PRICE */}

                      <div className="price-cart">

                        <h4>

                          ${item.price}

                        </h4>

                        <button
                          onClick={() =>
                            addToCart(item)
                          }
                        >

                          <FaShoppingCart />

                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ))

              : (

                <div className="text-center py-5">

                  <h4>
                    No Products Found
                  </h4>

                </div>

              )
            }

          </div>

        </div>

      </div>
    </>
  );
}

export default Products;