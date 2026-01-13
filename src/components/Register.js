import React from 'react';
const handleRegister = (e) => {
  e.preventDefault();

  alert("Registration successful! Please login.");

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

const Register = () => {
  return (
    <div
      className="modal fade"
      id="registerModal"
      tabIndex="-1"
      aria-labelledby="registerModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title" id="registerModalLabel">
              Register
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body">
            <form onSubmit={handleRegister}>

              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input type="text" className="form-control" id="name" />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input type="email" className="form-control" id="email" />
              </div>

              <div className="mb-3">
                <label htmlFor="phone" className="form-label">
                  Mobile Number
                </label>
                <input type="tel" className="form-control" id="phone" />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input type="password" className="form-control" id="password" />
              </div>

              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <input type="password" className="form-control" id="confirmPassword" />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Register
              </button>

            </form>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;
