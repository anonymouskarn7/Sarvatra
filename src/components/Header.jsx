import React, {
  useContext,
  useEffect,
  useRef,
  useState,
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

  const { cart }
    = useContext(CartContext);

  const navigate = useNavigate();

  /* SEARCH STATE */

  const [search, setSearch]
    = useState("");

  /* SAMPLE PRODUCTS */

  const products = [
    "iPhone 15",
    "Samsung TV",
    "Nike Shoes",
    "MacBook Air",
    "Gaming Mouse",
    "Bluetooth Speaker",
    "Laptop Bag",
    "Headphones",
    "Smart Watch",
    "Camera",
    "Keyboard",
    "iPhone Charger",
    "Mens TShirt",
    "Mens Oversized TShirt",
    "Mens Hoodie",
    "Mobile",
  ];

  /* FILTER PRODUCTS */

  const filteredProducts =
    products.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );

  /* HANDLE SEARCH */

  const handleSearch = (value) => {

    if (value.trim() !== "") {

      navigate(`/search/${value}`);

      setSearch("");
    }
  };

  /* GSAP REF */

  const welcomeRef = useRef();

  /* GSAP ANIMATION */

  useEffect(() => {

    gsap.fromTo(
      welcomeRef.current,
      {
        x: -120,
      },
      {
        x: 120,

        duration: 2.5,

        ease: "power1.inOut",

        repeat: -1,

        yoyo: true,
      }
    );

  }, []);

  return (
    <>
      {/* ================= TOP HEADER ================= */}

      <div className="top-header py-2">

        <div className="container">

          <div className="d-flex justify-content-between align-items-center flex-wrap">

            {/* LEFT */}

            <div
              className="top-left"
              ref={welcomeRef}
            >

              🌿 Welcome to Sarvatra

            </div>

            {/* RIGHT */}

            <div className="top-right d-flex align-items-center gap-4">

              <span>
                Track Order
              </span>

              <span>
                Wishlist
              </span>

              <span>
                Support
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ================= MAIN HEADER ================= */}

      <div className="main-header py-3">

        <div className="container">

          <div className="row align-items-center">

            {/* LOGO */}

            <div className="col-lg-2">

              <Link
                to="/"
                className="logo text-decoration-none"
              >

                Sarvatra

              </Link>

            </div>

            {/* SEARCH */}

            <div className="col-lg-6">

              <div className="search-box position-relative">

                <input
                  type="text"
                  placeholder="Search products..."
                  className="form-control"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }

                  onKeyDown={(e) => {

                    if (e.key === "Enter") {

                      handleSearch(search);

                    }

                  }}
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

                      filteredProducts.map((item, index) => (

                        <div
                          key={index}
                          className="search-item"

                          onClick={() =>
                            handleSearch(item)
                          }
                        >

                          {item}

                        </div>

                      ))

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

              <div className="header-icons d-flex justify-content-end align-items-center gap-4">

                {/* ACCOUNT */}

                <div className="icon-box">

                  <FaUser />

                  <span>
                    Account
                  </span>

                </div>

                {/* WISHLIST */}

                <div className="icon-box">

                  <FaHeart />

                  <span>
                    Wishlist
                  </span>

                </div>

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