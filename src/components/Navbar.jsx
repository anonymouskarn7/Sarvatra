import React, {
  useState,
} from "react";

import "./navbar.css";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaMobileAlt,
  FaLaptop,
  FaTshirt,
  FaCouch,
  FaAppleAlt,
  FaGamepad,
} from "react-icons/fa";

import {
  useNavigate,
} from "react-router-dom";

function Navbar({
  setSelectedCategory,
}) {

  const [showMenu, setShowMenu]
    = useState(false);

  const navigate =
    useNavigate();

  /* CATEGORY SCROLL */

  const handleCategory = (
    category
  ) => {

    setSelectedCategory(
      category
    );

    setShowMenu(false);

    window.scrollTo({
      top: 850,
      behavior: "smooth",
    });

  };

  /* HOME */

  const handleHome = () => {

    navigate("/");

    setShowMenu(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  return (
    <>
      <div className="custom-navbar">

        <div className="container">

          <div className="navbar-wrapper">

            {/* LEFT */}

            <div
              className="all-categories"
              onClick={() =>
                setShowMenu(!showMenu)
              }
            >

              {
                showMenu
                ? <FaTimes />
                : <FaBars />
              }

              <span>
                All Categories
              </span>

            </div>

            {/* DESKTOP MENU */}

            <ul className="menu-list">

              {/* HOME */}

              <li
                onClick={
                  handleHome
                }
              >
                <FaHome />
                Home
              </li>

              {/* MOBILES */}

              <li
                onClick={() =>
                  handleCategory(
                    "smartphones"
                  )
                }
              >
                <FaMobileAlt />
                Mobiles
              </li>

              {/* ELECTRONICS */}

              <li
                onClick={() =>
                  handleCategory(
                    "laptops"
                  )
                }
              >
                <FaLaptop />
                Electronics
              </li>

              {/* FASHION */}

              <li
                onClick={() =>
                  handleCategory(
                    "mens-shirts"
                  )
                }
              >
                <FaTshirt />
                Fashion
              </li>

              {/* FURNITURE */}

              <li
                onClick={() =>
                  handleCategory(
                    "furniture"
                  )
                }
              >
                <FaCouch />
                Furniture
              </li>

              {/* GROCERIES */}

              <li
                onClick={() =>
                  handleCategory(
                    "groceries"
                  )
                }
              >
                <FaAppleAlt />
                Groceries
              </li>

              {/* GAMING */}

              <li
                onClick={() =>
                  handleCategory(
                    "gaming"
                  )
                }
              >
                <FaGamepad />
                Gaming
              </li>

            </ul>

          </div>

          {/* MOBILE MENU */}

          <div
            className={
              showMenu
              ? "mobile-menu active"
              : "mobile-menu"
            }
          >

            <ul>

              {/* HOME */}

              <li
                onClick={
                  handleHome
                }
              >
                <FaHome />
                Home
              </li>

              {/* MOBILES */}

              <li
                onClick={() =>
                  handleCategory(
                    "smartphones"
                  )
                }
              >
                <FaMobileAlt />
                Mobiles
              </li>

              {/* ELECTRONICS */}

              <li
                onClick={() =>
                  handleCategory(
                    "laptops"
                  )
                }
              >
                <FaLaptop />
                Electronics
              </li>

              {/* FASHION */}

              <li
                onClick={() =>
                  handleCategory(
                    "mens-shirts"
                  )
                }
              >
                <FaTshirt />
                Fashion
              </li>

              {/* FURNITURE */}

              <li
                onClick={() =>
                  handleCategory(
                    "furniture"
                  )
                }
              >
                <FaCouch />
                Furniture
              </li>

              {/* GROCERIES */}

              <li
                onClick={() =>
                  handleCategory(
                    "groceries"
                  )
                }
              >
                <FaAppleAlt />
                Groceries
              </li>

              {/* GAMING */}

              <li
                onClick={() =>
                  handleCategory(
                    "gaming"
                  )
                }
              >
                <FaGamepad />
                Gaming
              </li>

            </ul>

          </div>

        </div>

      </div>
    </>
  );
}

export default Navbar;