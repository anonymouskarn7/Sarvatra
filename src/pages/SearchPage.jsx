import React from "react";

import {
  useParams,
} from "react-router-dom";

function SearchPage() {

  const { query } = useParams();

  /* ALL PRODUCTS */

  const products = [

    {
      id: 1,
      name: "iPhone 15",
      category: "mobile",
      price: "$999",
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569",
    },

    {
      id: 2,
      name: "Samsung Galaxy",
      category: "mobile",
      price: "$899",
      image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
    },

    {
      id: 3,
      name: "Mens TShirt Black",
      category: "mens tshirt",
      price: "$29",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    },

    {
      id: 4,
      name: "Mens Oversized TShirt",
      category: "mens tshirt",
      price: "$35",
      image:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
    },

    {
      id: 5,
      name: "Gaming Mouse",
      category: "electronics",
      price: "$49",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db",
    },

  ];

  /* FILTER PRODUCTS */

  const filteredProducts =
    products.filter((product) =>

      product.name
        .toLowerCase()
        .includes(query.toLowerCase())

      ||

      product.category
        .toLowerCase()
        .includes(query.toLowerCase())
    );

  return (

    <div className="container py-5">

      <h2 className="mb-4">

        Search Results for:
        {" "}
        <span className="text-success">
          {query}
        </span>

      </h2>

      <div className="row">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div
              className="col-lg-3 mb-4"
              key={product.id}
            >

              <div className="card border-0 shadow-sm h-100 p-3">

                <img
                  src={product.image}
                  alt={product.name}
                  className="img-fluid rounded mb-3"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <h5>
                  {product.name}
                </h5>

                <p className="text-muted mb-2">
                  {product.category}
                </p>

                <h6 className="text-success">
                  {product.price}
                </h6>

              </div>

            </div>

          ))

        ) : (

          <h4>
            No products found
          </h4>

        )}

      </div>

    </div>
  );
}

export default SearchPage;