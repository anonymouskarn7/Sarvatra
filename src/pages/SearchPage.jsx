import React, {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

function SearchPage() {

  const { query } = useParams();

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  /* FETCH PRODUCTS */

  useEffect(() => {

    fetch(
      "https://dummyjson.com/products"
    )
      .then((res) => res.json())
      .then((data) => {

        setProducts(data.products);

        setLoading(false);

      });

  }, []);

  /* FILTER PRODUCTS */

  const filteredProducts =
    products.filter((product) =>

      product.title
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )

      ||

      product.category
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )
    );

  if (loading) {

    return (
      <h2 className="text-center py-5">
        Loading...
      </h2>
    );

  }

  return (

    <div className="container py-5">

      <h2 className="mb-4">

        Search Results for{" "}

        <span className="text-success">
          "{query}"
        </span>

      </h2>

      <div className="row">

        {filteredProducts.length > 0 ? (

          filteredProducts.map(
            (product) => (

              <div
                className="col-lg-3 col-md-4 col-sm-6 mb-4"
                key={product.id}
              >

                <div className="card border-0 shadow-sm h-100 p-3">

                  <Link
                    to={`/product/${product.id}`}
                    className="text-decoration-none text-dark"
                  >

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="img-fluid rounded mb-3"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                      }}
                    />

                    <h5>
                      {product.title}
                    </h5>

                    <p className="text-muted mb-2">
                      {product.category}
                    </p>

                    <h6 className="text-success">
                      ${product.price}
                    </h6>

                  </Link>

                </div>

              </div>

            )
          )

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