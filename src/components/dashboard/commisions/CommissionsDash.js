import { useEffect, useState } from "react";
import api from "../../../axios/Axios";
import "./CommissionDash.css";
import { useNavigate } from "react-router-dom";

const CommissionsDash = () => {
  const [commissions, setCommissions] = useState([]);
  const [formData, setFormData] = useState({
    clientEmail: "",
    price: "",
    type: "",
    description: "",
  });

  const navigate = useNavigate();

  const fetchCommissions = async () => {
    try {
      const response = await api.get("/api/admin/commissions/all", {
        withCredentials: true,
      });
      setCommissions(response.data);
    } catch (err) {
      console.error("Failed to fetch commissions:", err);
    }
  };

  useEffect(() => {
    fetchCommissions();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/admin/commission/init", null, {
        params: formData,
        withCredentials: true,
      });
      setFormData({ clientEmail: "", price: "", type: "", description: "" });
      fetchCommissions();
    } catch (err) {
      console.error("Error creating commission:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/admin/commission/delete/${id}`, {
        withCredentials: true,
      });
      fetchCommissions();
    } catch (err) {
      console.error("Error deleting commission:", err);
    }
  };

  return (
    <div id="commission-dashboard">
      <h1>Commission Dashboard</h1>

      <form className="form-section" onSubmit={handleSubmit}>
        <input
          type="email"
          name="clientEmail"
          placeholder="Client Email"
          value={formData.clientEmail}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="type"
          placeholder="Type"
          value={formData.type}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          required
        />
        <button type="submit">Create Commission</button>
      </form>

      {commissions.map(({ first: commission, second: user }) => (
        <div className="commission-card" key={commission.id}>
          <div className="commission-info">
            <h2>Użytkownik: {user.username}</h2>
            <p>Email: {user.email}</p>
            <p><strong>ID:</strong> {commission.id}</p>
            <p><strong>Signature:</strong> {commission.publicCommissionSignature}</p>
            <p><strong>Client ID:</strong> {commission.clientId}</p>
            <p><strong>Price:</strong> €{commission.commissionPrice}</p>
            <p><strong>Description:</strong> {commission.commissionDescription}</p>
            <p><strong>Status:</strong> {commission.status}</p>
            <p><strong>Paid:</strong> {commission.paid ? "Yes" : "No"}</p>
          </div>
          <div className="commission-actions">
            <button onClick={() => navigate(`/dashboard/commissions/edit/${commission.id}`)}>Edit</button>
            <button onClick={() => handleDelete(commission.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommissionsDash;
