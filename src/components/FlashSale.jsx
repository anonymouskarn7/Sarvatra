import React, {
  useEffect,
  useState,
} from "react";

import "./flashsale.css";

import {
  FaStar,
} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

function FlashSale() {

  const [products, setProducts]
    = useState([]);

  useEffect(() => {

    fetch(
      "https://dummyjson.com/products?limit=4"
    )

      .then((res) => res.json())

      .then((data) => {

        setProducts(data.products);

      });

  }, []);

  return (
    <div className="flashsale-section">

      <div className="container">

        <div className="section-title">

          <h2>
            Flash Sale
          </h2>

          <p>
            Limited time offers
          </p>

        </div>

        <div className="row">

          {products.map((item) => (

            <div
              className="col-lg-3 col-md-6 mb-4"
              key={item.id}
            >

              <Link
                to={`/product/${item.id}`}
                className="text-decoration-none"
              >

                <div className="flash-card">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                  />

                  <div className="flash-content">

                    <h5>
                      {item.title}
                    </h5>

                    <div className="rating">

                      <FaStar />

                      <span>
                        {item.rating}
                      </span>

                    </div>

                    <h4>
                      ${item.price}
                    </h4>

                  </div>

                </div>

              </Link>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default FlashSale;