import React from "react";

import {
  FaUserCircle,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaCreditCard,
} from "react-icons/fa";

function Account() {

  return (
    <div className="container py-5">

      <div
        className="p-5 rounded-4 shadow-sm"
        style={{
          background:
            "linear-gradient(to right, #e8f5e9, #f1f8ff)",
        }}
      >

        {/* PROFILE */}

        <div className="text-center mb-5">

          <FaUserCircle
            size={90}
            color="#2e7d32"
          />

          <h2 className="mt-3 fw-bold">
            Welcome Back 👋
          </h2>

          <p className="text-muted">
            Manage your Sarvatra account easily
          </p>

        </div>

        {/* ACCOUNT BOXES */}

        <div className="row g-4">

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm text-center h-100">

              <FaBoxOpen
                size={40}
                className="mb-3 text-success"
              />

              <h5>
                My Orders
              </h5>

              <p className="text-muted">
                Track all your recent purchases
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm text-center h-100">

              <FaMapMarkerAlt
                size={40}
                className="mb-3 text-primary"
              />

              <h5>
                Saved Address
              </h5>

              <p className="text-muted">
                Manage your delivery locations
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white p-4 rounded-4 shadow-sm text-center h-100">

              <FaCreditCard
                size={40}
                className="mb-3 text-warning"
              />

              <h5>
                Payment Methods
              </h5>

              <p className="text-muted">
                Securely manage your payments
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Account;