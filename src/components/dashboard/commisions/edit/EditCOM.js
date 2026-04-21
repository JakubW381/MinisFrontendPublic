import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import api from "../../../../axios/Axios";
import './EditCOM.css';

const EditCOM = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const commission = location.state?.commission;

  const [signature, setSignature] = useState(commission ? commission.publicCommissionSignature : "");
  const [type, setType] = useState(commission ? commission.commissionType : "");
  const [description, setDescription] = useState(commission ? commission.commissionDescription : "");
  const [price, setPrice] = useState(commission ? commission.commissionPrice : "");
  const [status, setStatus] = useState(commission ? commission.status : "");
  const [paid, setPaid] = useState(commission ? commission.paid : false);
  const [adminSign, setAdminSign] = useState(commission ? commission.adminSign || "" : "");
  
  const [transactionDate, setTransactionDate] = useState(commission ? commission.transactionDate : null);
  const [creationDate, setCreationDate] = useState(commission ? commission.creationDate : null);
  const [clientId, setClientId] = useState(commission ? commission.clientId : null);
  const [stripeSessionId, setStripeSessionId] = useState(commission ? commission.stripeSessionId : null);

  useEffect(() => {
    if (!commission) {
      const fetchCommission = async () => {
        try {
          const response = await api.get(`/api/admin/commissions/${id}`, {
            withCredentials: true,
          });
          const c = response.data;
          setSignature(c.publicCommissionSignature);
          setType(c.commissionType);
          setDescription(c.commissionDescription);
          setPrice(c.commissionPrice);
          setStatus(c.status);
          setPaid(c.paid);
          setAdminSign(c.adminSign || "");
          setTransactionDate(c.transactionDate);
          setCreationDate(c.creationDate);
          setClientId(c.clientId);
          setStripeSessionId(c.stripeSessionId);
        } catch (err) {
          console.error("Error fetching commission:", err);
        }
      };
      fetchCommission();
    }
  }, [id, commission]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/api/admin/commissions/update/${id}`, {
        publicCommissionSignature: signature,
        commissionType: type,
        commissionDescription: description,
        commissionPrice: price,
        status: status,
        paid: paid,
        adminSign: adminSign,
      }, {
        withCredentials: true,
      });
      alert("Commission successfully updated!");
      navigate("/dashboard/commissions");
    } catch (err) {
      console.error("Error updating commission:", err);
    }
  };

  return (
    <section id="edit-commission-section">
      <h2>Edit Commission</h2>
      <form onSubmit={handleSubmit}>

        <div>
          <label htmlFor="signature">Signature</label>
          <input
            type="text"
            id="signature"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="type">Type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="">Select Type</option>
            <option value="Mini">Mini</option>
            <option value="Traditional">Traditional</option>
            <option value="Digital">Digital</option>
          </select>
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="price">Price (€)</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label htmlFor="status">Status</label>
          <input
            type="text"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="paid">Paid</label>
          <input
            type="checkbox"
            id="paid"
            checked={paid}
            onChange={(e) => setPaid(e.target.checked)}
          />
        </div>

        <div>
          <label htmlFor="adminSign">Admin Signature</label>
          <input
            type="text"
            id="adminSign"
            value={adminSign}
            onChange={(e) => setAdminSign(e.target.value)}
          />
        </div>

        {/* readonly info */}
        <div>
          <label>Client ID:</label>
          <span>{clientId}</span>
        </div>

        <div>
          <label>Creation Date:</label>
          <span>{creationDate ? new Date(creationDate).toLocaleString() : "-"}</span>
        </div>

        <div>
          <label>Transaction Date:</label>
          <span>{transactionDate ? new Date(transactionDate).toLocaleString() : "-"}</span>
        </div>

        <div>
          <label>Stripe Session ID:</label>
          <span>{stripeSessionId || "-"}</span>
        </div>

        <button type="submit">Update Commission</button>
      </form>
    </section>
  );
};

export default EditCOM;
