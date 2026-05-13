import React, {
  useEffect,
  useRef,
} from "react";

import "./footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

import gsap from "gsap";

function Footer() {

  /* LETTER REFS */

  const lettersRef = useRef([]);

  /* GSAP LETTER ANIMATION */

  useEffect(() => {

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

  /* LOGO TEXT */

  const logoText =
    "Sarvatra".split("");

  return (
    <>
      <footer className="footer-section">

        <div className="container">

          <div className="row">

            {/* ABOUT */}

            <div className="col-lg-4 mb-4">

              <Link
                to="/"
                className="
                  footer-logo
                  text-decoration-none
                "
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

              <p className="footer-text">

                Smart modern ecommerce platform
                with premium quality products,
                nature-friendly design and seamless shopping.

              </p>

              {/* SOCIAL ICONS */}

              <div className="social-icons">

                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-box"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-box"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-box"
                >
                  <FaTwitter />
                </a>

                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-box"
                >
                  <FaYoutube />
                </a>

              </div>

            </div>

            {/* COMPANY */}

            <div className="col-lg-2 col-md-6 mb-4">

              <h5>
                Company
              </h5>

              <ul>

                <li>

                  <Link to="/about">
                    About Us
                  </Link>

                </li>

                <li>

                  <Link to="/careers">
                    Careers
                  </Link>

                </li>

                <li>

                  <Link to="/blog">
                    Blog
                  </Link>

                </li>

                <li>

                  <Link to="/contact">
                    Contact
                  </Link>

                </li>

              </ul>

            </div>

            {/* SUPPORT */}

            <div className="col-lg-2 col-md-6 mb-4">

              <h5>
                Support
              </h5>

              <ul>

                <li>
                  Help Center
                </li>

                <li>
                  Returns
                </li>

                <li>
                  Shipping
                </li>

                <li>
                  FAQ
                </li>

              </ul>

            </div>

            {/* ACCOUNT */}

            <div className="col-lg-2 col-md-6 mb-4">

              <h5>
                Account
              </h5>

              <ul>

                <li>
                  Login
                </li>

                <li>
                  Wishlist
                </li>

                <li>

                  <Link to="/cart">
                    Cart
                  </Link>

                </li>

                <li>
                  Orders
                </li>

              </ul>

            </div>

            {/* NEWSLETTER */}

            <div className="col-lg-2 col-md-6 mb-4">

              <h5>
                Newsletter
              </h5>

              <div className="newsletter-box">

                <input
                  type="email"
                  placeholder="Email address"
                />

                <button>
                  Subscribe
                </button>

              </div>

            </div>

          </div>

          {/* COPYRIGHT */}

          <div className="footer-bottom">

            © 2026 Sarvatra.
            All Rights Reserved.

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;