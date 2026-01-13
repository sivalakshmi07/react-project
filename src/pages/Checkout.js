import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import "./Checkout.css";
import headImg from "../assets/Head.png";
import "../pages/SeatSelection.css";

const Checkout = () => {
  const { state } = useLocation();
  const { bus, selectedSeats = [], totalPrice = 0 } = state || {};
  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [paymentMethod, setPaymentMethod] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [passengers, setPassengers] = useState(
    selectedSeats.map((seat) => ({
      seat,
      name: "",
      gender: "",
      age: "",
    }))
  );

  /* ================= HANDLERS ================= */
  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  /* ================= VALIDATION ================= */
  const isPassengerValid = passengers.every(
    (p) => p.name && p.gender && p.age
  );

  const canProceed =
    isPassengerValid &&
    email.trim() !== "" &&
    phone.trim() !== "" &&
    paymentMethod;

  /* ================= RENDER ================= */
  return (
    <>
      {/* ===== HEADER ===== */}
      <div
        className="bus-header"
        style={{ backgroundImage: `url(${headImg})` }}
      >
        <div className="bus-header-overlay">
          <h1>Checkout</h1>
        </div>
      </div>

      <div className="container my-5">

        {/* ===== TICKET SUMMARY ===== */}
        <div className="card p-4 mb-4">
          <h4 className="mb-3">Your Ticket Report Status</h4>

          <div className="d-flex justify-content-between mb-2">
            <div>
              <strong>From</strong><br />
              {bus?.from} ({bus?.depart})
            </div>
            <div>
              <strong>To</strong><br />
              {bus?.to} ({bus?.arrive})
            </div>
          </div>

          <p><strong>Bus No:</strong> BA 2 KHA 9704</p>

          <h6>Your Seats</h6>
          <div className="seat-tags mb-3">
            {selectedSeats.map((seat) => (
              <span key={seat} className="seat-tag">{seat}</span>
            ))}
          </div>

          <div className="d-flex justify-content-between">
            <span>Total Price</span>
            <strong>NPR {totalPrice}</strong>
          </div>
        </div>

        {/* ===== PASSENGER INFORMATION ===== */}
        <div className="card p-4 mb-4">
          <h4 className="mb-4">Passenger Information</h4>

          {/* CONTACT DETAILS (ONCE) */}
          <label>Email Address *</label>
          <input
            className="form-control mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone Number *</label>
          <input
            className="form-control mb-4"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <hr />

          {/* PASSENGERS PER SEAT */}
          {passengers.map((p, index) => (
            <div key={p.seat} className="mb-4">
              <h6 className="text-danger fw-bold">
                Passenger {index + 1} (Seat {p.seat})
              </h6>

              <label>Name *</label>
              <input
                className="form-control mb-2"
                value={p.name}
                onChange={(e) =>
                  handlePassengerChange(index, "name", e.target.value)
                }
                required
              />

              <label>Gender *</label>
              <select
                className="form-control mb-2"
                value={p.gender}
                onChange={(e) =>
                  handlePassengerChange(index, "gender", e.target.value)
                }
                required
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <label>Age *</label>
              <input
                type="number"
                className="form-control"
                value={p.age}
                onChange={(e) =>
                  handlePassengerChange(index, "age", e.target.value)
                }
                required
              />
            </div>
          ))}

          {/* PAYMENT */}
          <h5>Select Payment Method</h5>

          <div className="row mt-3">
            <div className="col-md-6">
              <label className="payment-card text-center">
                <input
                  type="radio"
                  name="payment"
                  value="mastercard"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <img src="/yellow.png" alt="MasterCard" />
                <p className="fw-semibold">xxxx 9822</p>
              </label>
            </div>

            <div className="col-md-6">
              <label className="payment-card text-center">
                <input
                  type="radio"
                  name="payment"
                  value="visa"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <img src="/black.png" alt="Visa" />
                <p className="fw-semibold">xxxx 5677</p>
              </label>
            </div>
          </div>

          {/* PAY BUTTON */}
          <button
            className="btn btn-danger w-100 mt-4"
            disabled={!canProceed}
            onClick={() => {
              const isLoggedIn = localStorage.getItem("isLoggedIn");

              if (!isLoggedIn) {
                alert("Please login to continue payment");
                return;
              }

              navigate("/invoice", {
                state: {
                  bus,
                  selectedSeats,
                  totalPrice,
                  passengers,
                  email,
                  phone,
                },
              });
            }}
          >
            PROCESSED TO PAY →
          </button>

          {!canProceed && (
            <p className="text-muted text-center mt-2 small">
              Please fill all passenger details and select payment method
            </p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;
