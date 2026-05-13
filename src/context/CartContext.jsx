import {
  createContext,
  useState,
} from "react";

export const CartContext =
  createContext();

const CartProvider = ({
  children,
}) => {

  const [cart, setCart]
    = useState([]);

  /* ADD TO CART */

  const addToCart = (
    product
  ) => {

    const newProduct = {

      ...product,

      cartId:
        Date.now() +
        Math.random(),

    };

    setCart((prevCart) => [

      ...prevCart,

      newProduct,

    ]);

  };

  /* REMOVE FROM CART */

  const removeFromCart = (
    cartId
  ) => {

    setCart((prevCart) =>

      prevCart.filter(

        (item) =>

          item.cartId !==
          cartId

      )

    );

  };

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
      }}
    >

      {children}

    </CartContext.Provider>

  );

};

export default CartProvider;