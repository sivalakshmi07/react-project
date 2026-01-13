import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import busesData from "../data/buses";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [buses, setBuses] = useState(busesData);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin") === "true";
    if (!isAdmin) {
      navigate("/admin-login", { replace: true });
    }
  }, [navigate]);

  const deleteBus = (id) => {
    setBuses(buses.filter((bus) => bus.id !== id));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin Dashboard</h3>
        <button
          className="btn btn-outline-danger"
          onClick={() => {
            localStorage.removeItem("isAdmin");
            navigate("/admin-login");
          }}
        >
          Logout
        </button>
      </div>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Bus Name</th>
            <th>Route</th>
            <th>Time</th>
            <th>Type</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {buses.map((bus) => (
            <tr key={bus.id}>
              <td>{bus.name}</td>
              <td>{bus.from} → {bus.to}</td>
              <td>{bus.depart} - {bus.arrive}</td>
              <td>{bus.type}</td>
              <td>₹{bus.price}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2">
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteBus(bus.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-between align-items-center mb-3">
  <h3>Admin Dashboard</h3>
  <button
    className="btn btn-outline-danger"
    onClick={() => {
      localStorage.removeItem("isAdmin");
      navigate("/admin-login");
    }}
  >
    Logout
  </button>
</div>

      <button className="btn btn-success mt-3">
        + Add New Bus
      </button>
    </div>
  );
};

export default AdminDashboard;
