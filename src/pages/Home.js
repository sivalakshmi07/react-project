import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import Services from "../components/Services";
import TopRoutes from "../components/TopRoutes";
import Footer from "../components/Footer";

/* ✅ PLACES LIST (GLOBAL TO COMPONENT) */
const places = [
  "Aluva",
  "Ernakulam",
  "Trivandrum",
  "Bangalore",
  "Hyderabad",
  "Mangalore",
  "Goa",
  "Jaipur",
  "Agra",
];

const Home = () => {
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    navigate("/buses", {
      state: { from, to, date },
    });
  };

  return (
    <>
      <Hero>
        <div className="container">
          <div className="card p-4 shadow">
            <h4>Search Buses</h4>

            <form onSubmit={handleSearch} className="row g-3 mt-2">
              {/* FROM */}
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="From"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  list="fromPlaces"
                  required
                />
                <datalist id="fromPlaces">
                  {places.map((place, index) => (
                    <option key={index} value={place} />
                  ))}
                </datalist>
              </div>

              {/* TO */}
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="To"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  list="toPlaces"
                  required
                />
                <datalist id="toPlaces">
                  {places.map((place, index) => (
                    <option key={index} value={place} />
                  ))}
                </datalist>
              </div>

              {/* DATE */}
              <div className="col-md-3">
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              {/* SEARCH BUTTON */}
              <div className="col-md-1 d-grid">
                <button className="btn btn-danger">Search</button>
              </div>
            </form>
          </div>
        </div>
      </Hero>

      <Services />
      <TopRoutes />
      <Footer />
    </>
  );
};

export default Home;
