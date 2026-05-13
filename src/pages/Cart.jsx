import React, {
  useContext,
} from "react";

import "./cart.css";

import {
  CartContext,
} from "../context/CartContext";

import {
  FaTrash,
} from "react-icons/fa";

function Cart() {

  const {
    cart,
    removeFromCart,
  } = useContext(CartContext);

  return (
    <div className="cart-page">

      <div className="container">

        <div className="cart-title">

          <h2>
            Shopping Cart
          </h2>

          <p>
            Total Items:
            {" "}
            {cart.length}
          </p>

        </div>

        {/* EMPTY CART */}

        {cart.length === 0 && (

          <div className="empty-cart">

            Your cart is empty 🛒

          </div>

        )}

        {/* CART ITEMS */}

        {cart.map((item) => (

          <div
            className="cart-item"
            key={item.cartId}
          >

            {/* IMAGE */}

            <div className="cart-image">

              <img
                src={item.thumbnail}
                alt={item.title}
              />

            </div>

            {/* CONTENT */}

            <div className="cart-content">

              <h4>
                {item.title}
              </h4>

              <p>
                {item.category}
              </p>

            </div>

            {/* PRICE */}

            <div className="cart-price">

              ${item.price}

            </div>

            {/* DELETE */}

            <button
              className="delete-btn"

              onClick={() =>
                removeFromCart(
                  item.cartId
                )
              }
            >

              <FaTrash />

            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Cart;