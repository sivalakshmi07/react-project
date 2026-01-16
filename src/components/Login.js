import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    /* ================= ADMIN LOGIN ================= */
    if (username === "admin" && password === "admin@bus") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("isAdmin", "true");

      // close modal
      const modal = document.getElementById("loginModal");
      const bsModal = window.bootstrap?.Modal.getInstance(modal);
      if (bsModal) bsModal.hide();

      navigate("/admin"); // 👉 ADMIN DASHBOARD
      return;
    }

    /* ================= NORMAL USER LOGIN ================= */
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No user found. Please register first.");
      return;
    }

    if (
      username === savedUser.username &&
      password === savedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.removeItem("isAdmin");

      // close modal
      const modal = document.getElementById("loginModal");
      const bsModal = window.bootstrap?.Modal.getInstance(modal);
      if (bsModal) bsModal.hide();

      // show toast
      const toastEl = document.getElementById("loginSuccessToast");
      if (toastEl) {
        const toast = new window.bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();
      }
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="modal fade" id="loginModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Login</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  required
                />
              </div>

              <button className="btn btn-danger w-100">
                Login
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
