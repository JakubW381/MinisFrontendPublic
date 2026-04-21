import { useNavigate } from "react-router-dom";
import Layout from "../layout/Layout";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../axios/Axios";
import NotFound from "../NotFound";
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const response = await api.get("/api/auth/role", { withCredentials: true });
        setRole(response.data);
      } catch (err) {
        console.log("Błąd przy pobieraniu roli:", err);
        setRole(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, []);

  if (loading) {
    return <p>Ładowanie...</p>;
  }

  if (role !== "ADMIN") {
    return <NotFound />;
  }

  return (
    <>
      <Layout />
      <div className="dash-body">
        <div className="menu-pannel">
          <button onClick={() => navigate("/dashboard/shop-posts")}>Shop Posts</button>
          <button onClick={() => navigate("/dashboard/gallery-posts")}>Gallery Posts</button>
          <button onClick={() => navigate("/dashboard/transactions")}>Transactions</button>
          <button onClick={() => navigate("/dashboard/commissions")}>Commissions</button>
        </div>
        <div className="dash-content">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
