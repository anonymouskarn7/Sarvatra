import React, {
  useState,
} from "react";

import {
  Routes,
  Route,
} from "react-router-dom";

/* COMPONENTS */

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import FlashSale from "./components/FlashSale";
import Products from "./components/Products";
import Footer from "./components/Footer";

/* PAGES */

import About from "./pages/About";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import SearchPage from "./pages/SearchPage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";

function App() {

  /* CATEGORY STATE */

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("all");

  return (
    <>
      {/* HEADER */}

      <Header />

      {/* NAVBAR */}

      <Navbar
        setSelectedCategory={
          setSelectedCategory
        }
      />

      {/* ROUTES */}

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={
            <>
              <Banner
  setSelectedCategory={
    setSelectedCategory
  }
/>

              <Categories
                setSelectedCategory={
                  setSelectedCategory
                }
              />

              <FlashSale />

              <Products
                selectedCategory={
                  selectedCategory
                }
              />
            </>
          }
        />

        {/* PRODUCT DETAILS */}

        <Route
          path="/product/:id"
          element={
            <ProductDetails />
          }
        />

        {/* CART */}

        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* ACCOUNT */}

        <Route
          path="/account"
          element={<Account />}
        />

        {/* WISHLIST */}

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        {/* OTHER PAGES */}

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/careers"
          element={<Careers />}
        />

        <Route
          path="/blog"
          element={<Blog />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* SEARCH */}

        <Route
          path="/search/:query"
          element={<SearchPage />}
        />

      </Routes>

      {/* FOOTER */}

      <Footer />
    </>
  );
}

export default App;