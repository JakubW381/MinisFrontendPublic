import { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import NotFound from "../NotFound";
import api from "../../axios/Axios";
import './UserPage.css';

const UserPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleOrder = async (commissionId) => {
    setError(null);
    setLoading(true);

    try {
      const payload = { commissionId };
      const response = await api.post("/api/shop/checkout-commission", payload, {
        withCredentials: true,
      });
      console.log("Order success:", response.data);
      window.location.href = response.data.sessionUrl;
    } catch (err) {
      console.error("Order failed:", err);
      setError("Checkout failed. Spróbuj jeszcze raz.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/api/shop/safeMe", {
          withCredentials: true,
        });
        setUser(response.data);
      } catch (err) {
        console.log("User not authenticated:", err);
      }
    };

    fetchUser();
  }, []);

  if (!user) {
    return (
      <>
        <Layout />
        <NotFound error="403" desc="User Not Authenticated" />
      </>
    );
  }

  return (
    <>
      <Layout />
      <section id="user-section">
        <h1 className="sep">User:</h1>
        <div id="user-data">
          <h1>{user.username}</h1>
          <p>{user.email}</p>
        </div>

        <div id="user-transactions">
          <h1 className="sep">Transactions:</h1>
          {user.transactions.map((transaction) => (
            <div key={transaction.id} className="transaction">
              {transaction.transactionItems.map((item) => (
                <div key={item.id} className="transaction-item">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <img src={item.images[0]} alt="image" />
                  <p>{item.price}</p>
                </div>
              ))}
              <h1>Total: {transaction.totalAmount}</h1>
              <p>{new Date(transaction.transactionDate).toLocaleString()}</p>
            </div>
          ))}
        </div>

        <section id="user-commissions">
          <h1 className="sep">Commissions:</h1>

          {error && <p style={{ color: 'red' }}>{error}</p>}
          {loading && <p>Przetwarzam zamówienie...</p>}

          {user.commissions && user.commissions.length > 0 ? (
            user.commissions.map((commission) => (
              <div key={commission.id} className="commission-box">
                <p><strong>Signature: </strong> {commission.publicCommissionSignature}</p>
                <p><strong>Type:</strong> {commission.commissionType}</p>
                <p><strong>Description:</strong> {commission.commissionDescription}</p>
                <p><strong>Status:</strong> {commission.status}</p>
                <p><strong>Price:</strong> €{commission.commissionPrice}</p>
                <p><strong>Paid:</strong> {commission.paid ? "Yes" : "No"}</p>
                <p><strong>Date:</strong> {new Date(commission.creationDate).toLocaleString()}</p>

                {!commission.paid && (
                  <button
                    className="checkout-btn"
                    onClick={() => handleOrder(commission.id)}
                    disabled={loading}
                  >
                    Checkout
                  </button>
                )}
              </div>
            ))
          ) : (
            <p>No commissions found</p>
          )}
        </section>
      </section>
    </>
  );
};

export default UserPage;
