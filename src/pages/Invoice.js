import React, { useRef } from "react";
import { useLocation } from "react-router-dom";
import html2canvas from "html2canvas";
import Footer from "../components/Footer";
import headImg from "../assets/Head.png";
import "./Invoice.css";

const Invoice = () => {
  const { state } = useLocation();
  const {
    bus,
    selectedSeats = [],
    totalPrice = 0,
    passengerName,
    pickupStation,
  } = state || {};

  const invoiceRef = useRef(null);

  const billNo = Math.floor(100 + Math.random() * 900);
  const date = new Date().toISOString().split("T")[0];

  const downloadInvoice = async () => {
    const canvas = await html2canvas(invoiceRef.current);
    const link = document.createElement("a");
    link.download = `Bus_Ticket_${billNo}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <>
      {/* ===== HEADER ===== */}
      <div
        className="bus-header"
        style={{ backgroundImage: `url(${headImg})` }}
      >
        <div className="bus-header-overlay">
          <h1>Collect Your Invoice</h1>
        </div>
      </div>

      <div className="container my-5">
        {/* ===== TICKET ===== */}
        <div className="ticket-card" ref={invoiceRef}>
          <div className="ticket-header">
            <h5>SWORGADWARI DELUXE</h5>
            <span>Bus No: BA 2 KHA 9704</span>
          </div>

          <div className="ticket-body">
            <div className="left">
              <p><strong>Bill No:</strong> {billNo}</p>
              <p><strong>Date:</strong> {date}</p>

              <p><strong>Name:</strong> {passengerName}</p>
              <p><strong>Pickup Station:</strong> {pickupStation}</p>

              <p><strong>Route:</strong> {bus?.from} → {bus?.to}</p>
              <p><strong>Departure:</strong> {bus?.depart}</p>
              <p><strong>Arrival:</strong> {bus?.arrive}</p>

              <p><strong>Seats:</strong> {selectedSeats.join(", ")}</p>
              <p><strong>Total Passengers:</strong> {selectedSeats.length}</p>

              <h5 className="price">NPR {totalPrice}</h5>
            </div>

            <div className="right">
              <img src="/qr.png" alt="QR Code" className="qr" />
              <span className="paid">✔ Bill Paid</span>
            </div>
          </div>

          <div className="ticket-footer">
            <p>Note: 40% charge for cancellation within 24 hours.</p>
            <p>📞 +977-9876543210</p>
          </div>
        </div>

        {/* ===== DOWNLOAD BUTTON ===== */}
        <div className="text-center mt-4">
          <button className="btn btn-danger px-5" onClick={downloadInvoice}>
            Download Invoice
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Invoice;
