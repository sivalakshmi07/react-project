import React from "react";
import { Link, useLocation } from "react-router-dom";
import { showToast } from "../utils/showToast";
const Navbar = () => {
  const location = useLocation();

  const scrollToFooter = (e) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      window.location.href = "/#footer";
    } else {
      document
        .getElementById("footer")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = (e) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      window.location.href = "/#services";
    } else {
      document
        .getElementById("services")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        <Link className="navbar-brand busify-brand" to="/">
          Busify
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {/* SERVICES */}
            <li className="nav-item">
              <a href="#services" className="nav-link" onClick={scrollToServices}>
                Services
              </a>
            </li>

            {/* NEED HELP → FOOTER */}
            <li className="nav-item">
              <a href="#footer" className="nav-link" onClick={scrollToFooter}>
                Need Help?
              </a>
            </li>

            {/* ABOUT US → FOOTER */}
            <li className="nav-item">
              <a href="#footer" className="nav-link" onClick={scrollToFooter}>
                About Us
              </a>
            </li>

            <li className="nav-item ms-3">
  <button
    className="btn btn-danger"
    data-bs-toggle="modal"
    data-bs-target="#loginModal"
  >
    Login
  </button>
</li>

<li className="nav-item ms-2">
  <button
    className="btn btn-danger"
    data-bs-toggle="modal"
    data-bs-target="#registerModal"
  >
    Register
  </button>
<button
  className="btn btn-danger ms-2"
  onClick={() => {
    localStorage.removeItem("isLoggedIn");
    showToast("Logged out successfully", "warning");
  }}
>
  Logout
</button>

</li>


          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
