import React, { useState } from "react";
import { showToast } from "../utils/showToast";
const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!username || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify({ username, password })
    );

    showToast("Registration successful! Please login.", "success");

    // close register modal
    const modal = document.getElementById("registerModal");
    const bsModal = window.bootstrap.Modal.getInstance(modal);
    bsModal.hide();

    // open login modal
    const loginModal = new window.bootstrap.Modal(
      document.getElementById("loginModal")
    );
    loginModal.show();
  };

  return (
    <div
      className="modal fade"
      id="registerModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Register</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleRegister}>

              <div className="mb-3">
                <label className="form-label">
                  Full Name (Username)
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />
              </div>

              <button className="btn btn-primary w-100">
                Register
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;
