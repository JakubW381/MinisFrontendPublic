import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../axios/Axios";
import './Layout.css';
import { GiDesertSkull } from "react-icons/gi";
import { useCart } from "../cart/Cart";

const Layout = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const [role, setRole] = useState(null);
    const [safeUser, setSafeUser] = useState("");

    const handleLogout = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post("/api/auth/logout", {}, {
                withCredentials: true
            });
            console.log("Logout response:", response);
            clearCart();
            setRole(null);
            setSafeUser("");
            navigate("/");
        } catch (err) {
            console.error("Błąd przy wylogowywaniu:", err);
        }
    };

    useEffect(() => {
        const fetchRoleAndUser = async () => {
            try {
                const [roleRes, userRes] = await Promise.all([
                    api.get("/api/auth/role", { withCredentials: true }),
                    api.get("/api/shop/username", { withCredentials: true }),
                ]);

                setRole(roleRes.data);
                setSafeUser(userRes.data);
            } catch (err) {
                console.log("Błąd przy pobieraniu danych użytkownika:", err);
            }
        };

        fetchRoleAndUser();
    }, []);

    return (
        <div id="nav">
            {/* === GÓRNY PASEK === */}
            <div id="mini-bar">

                {role ? (
                    <>
                        <div className="cart-container">
                            <button onClick={() => setIsOpen(!isOpen)} className="cart-toggle">
                                🛒 Koszyk ({cartItems.length})
                            </button>
                            {isOpen && (
                                <div className="cart-dropdown">
                                    {cartItems.length === 0 ? (
                                        <p>Koszyk jest pusty</p>
                                    ) : (
                                        cartItems.map(item => (
                                            <div key={item.id} className="cart-item">
                                                <img src={item.images?.[0]} alt={item.title} />
                                                <div className="cart-item-desc">
                                                    <p>{item.title}</p>
                                                    <button onClick={() => removeFromCart(item.id)}>Usuń</button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                    <button className="checkout" onClick={() => navigate("/checkout")}>Zamówienie</button>
                                </div>
                            )}
                        </div>
                        {role === "ADMIN" && (
                            <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                        )}
                        <button onClick={handleLogout}>Logout</button>
                        <button onClick={() => navigate("/user-profile")}>
                            <GiDesertSkull /> {safeUser} <GiDesertSkull />
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => navigate("/login")}>Zaloguj</button>
                        <button onClick={() => navigate("/register")}>Rejestracja</button>
                    </>
                )}
            </div>

            {/* === DOLNY NAVBAR === */}
            <div id="nav-bar">
                <button onClick={() => navigate("/")}>Home</button>
                <button onClick={() => navigate("/shop")}>Shop</button>
                <button onClick={() => navigate("/gallery")}>Gallery</button>
                <button onClick={() => navigate("/commissions")}>Commisions</button>
                <a href="https://www.instagram.com/instagram/" target="_blank" rel="noopener noreferrer">
                    <button>Instagram </button>
                </a>
            </div>
        </div>
    );
};

export default Layout;
