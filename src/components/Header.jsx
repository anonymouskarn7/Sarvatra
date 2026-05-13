import React, {
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";

import "./header.css";

import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaHeart,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  CartContext,
} from "../context/CartContext";

import gsap from "gsap";

function Header() {

  const { cart } =
    useContext(CartContext);

  const navigate =
    useNavigate();

  const [search, setSearch] =
    useState("");

  const [products, setProducts] =
    useState([]);

  /* LOGO LETTERS */

  const lettersRef =
    useRef([]);

  const logoText =
    "Sarvatra".split("");

  /* FETCH PRODUCTS + LOGO ANIMATION */

  useEffect(() => {

    fetch(
      "https://dummyjson.com/products"
    )
      .then((res) => res.json())
      .then((data) =>
        setProducts(data.products)
      );

    /* GSAP LOGO ANIMATION */

    gsap.fromTo(

      lettersRef.current,

      {
        opacity: 0,
        y: 20,
      },

      {
        opacity: 1,
        y: 0,

        stagger: 0.12,

        duration: 0.6,

        ease: "power3.out",

        repeat: -1,

        repeatDelay: 1,
      }

    );

  }, []);

  /* FILTER PRODUCTS */

  const filteredProducts =
    products
      .filter((product) =>
        product.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      )
      .slice(0, 6);

  /* HANDLE SEARCH */

  const handleSearch = (
    value
  ) => {

    if (!value.trim())
      return;

    navigate(
      `/search/${value}`
    );

    setSearch("");

  };

  return (
    <>
      {/* TOP HEADER */}

      <div className="top-header py-2">

        <div className="container text-center">

          <div
            className="top-left"
            style={{
              fontSize: "20px",
              fontWeight: "600",
            }}
          >

            🌿 Welcome to Sarvatra

          </div>

        </div>

      </div>

      {/* MAIN HEADER */}

      <div className="main-header py-3">

        <div className="container">

          <div className="row align-items-center">

            {/* LOGO */}

            <div className="col-lg-2">

              <Link
                to="/"
                className="logo text-decoration-none"
              >

                {
                  logoText.map(
                    (
                      letter,
                      index
                    ) => (

                      <span
                        key={index}

                        ref={(el) =>
                          lettersRef.current[index] = el
                        }

                        style={{
                          display: "inline-block",
                        }}
                      >

                        {letter}

                      </span>

                    )
                  )
                }

              </Link>

            </div>

            {/* SEARCH */}

            <div className="col-lg-6">

              <div className="search-box position-relative">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products..."
                  value={search}

                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }

                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    handleSearch(search)
                  }
                />

                <button
                  onClick={() =>
                    handleSearch(search)
                  }
                >

                  <FaSearch />

                </button>

                {/* SEARCH DROPDOWN */}

                {search && (

                  <div className="search-dropdown">

                    {filteredProducts.length > 0 ? (

                      filteredProducts.map(
                        (product) => (

                          <div
                            key={product.id}
                            className="search-item"
                            onClick={() =>
                              handleSearch(
                                product.title
                              )
                            }
                          >

                            <img
                              src={
                                product.thumbnail
                              }

                              alt={
                                product.title
                              }

                              width="45"
                              height="45"

                              style={{
                                objectFit:
                                  "cover",
                                borderRadius:
                                  "6px",
                                marginRight:
                                  "10px",
                              }}
                            />

                            {product.title}

                          </div>

                        )
                      )

                    ) : (

                      <div className="no-result">

                        No products found

                      </div>

                    )}

                  </div>

                )}

              </div>

            </div>

            {/* ICONS */}

            <div className="col-lg-4">

              <div className="header-icons d-flex justify-content-end gap-4">

                {/* ACCOUNT */}

                <Link
                  to="/account"
                  className="icon-box text-decoration-none"
                >

                  <FaUser />

                  <span>
                    Account
                  </span>

                </Link>

                {/* WISHLIST */}

                <Link
                  to="/wishlist"
                  className="icon-box text-decoration-none"
                >

                  <FaHeart />

                  <span>
                    Wishlist
                  </span>

                </Link>

                {/* CART */}

                <Link
                  to="/cart"
                  className="icon-box cart-icon text-decoration-none"
                >

                  <FaShoppingCart />

                  <span>
                    Cart
                  </span>

                  <div className="cart-badge">

                    {cart.length}

                  </div>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Header;