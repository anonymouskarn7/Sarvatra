import React from "react";

import "./categories.css";

import {
  FaLaptop,
  FaTshirt,
  FaMobileAlt,
  FaCouch,
  FaAppleAlt,
  FaGamepad,
  FaShoppingBag,
  FaHeadphones,
} from "react-icons/fa";

function Categories({
  setSelectedCategory,
}) {

  const categoryData = [

    {
      icon: <FaLaptop />,
      title: "Beauty",
      slug: "beauty",
    },

    {
      icon: <FaTshirt />,
      title: "Fragrances",
      slug: "fragrances",
    },

    {
      icon: <FaMobileAlt />,
      title: "Smartphones",
      slug: "smartphones",
    },

    {
      icon: <FaCouch />,
      title: "Furniture",
      slug: "furniture",
    },

    {
      icon: <FaAppleAlt />,
      title: "Groceries",
      slug: "groceries",
    },

    {
      icon: <FaGamepad />,
      title: "Mens Shirts",
      slug: "mens-shirts",
    },

    {
      icon: <FaShoppingBag />,
      title: "Womens Bags",
      slug: "womens-bags",
    },

    {
      icon: <FaHeadphones />,
      title: "Mobile Accessories",
      slug: "mobile-accessories",
    },

  ];

  /* CATEGORY CLICK */

  const handleCategoryClick = (
    slug
  ) => {

    setSelectedCategory(slug);

    window.scrollTo({
      top: 2300,
      behavior: "smooth",
    });

  };

  return (
    <div className="categories-section">

      <div className="container">

        <div className="section-title">

          <h2>
            Shop By Categories
          </h2>

          <p>
            Find your favorite products easily
          </p>

        </div>

        <div className="row">

          {categoryData.map((item, index) => (

            <div
              className="col-lg-3 col-md-4 col-6 mb-4"
              key={index}
            >

              <div
                className="category-card"

                onClick={() =>
                  handleCategoryClick(
                    item.slug
                  )
                }
              >

                <div className="category-icon">

                  {item.icon}

                </div>

                <h5>

                  {item.title}

                </h5>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Categories;