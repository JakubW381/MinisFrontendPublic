import { useCart } from "../cart/Cart";
import api from "../../axios/Axios";
import "./Checkout.css";
import { useState } from "react";
import Layout from "../layout/Layout";

const Checkout = () => {
    const { cartItems, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + Number(item.price),
        0
    );

    const handleOrder = async () => {
        if (cartItems.length === 0) return;

        const payload = cartItems.map(item => ({
            postId: item.id,
            quantity: item.quantity
        }));

        try {
            setLoading(true);
            const response = await api.post("/api/shop/checkout", payload, {
                withCredentials: true
            });
            console.log("Order success:", response.data);
            setSuccess(true);
            window.location.href = response.data.sessionUrl;
            clearCart();
        } catch (err) {
            console.error("Order failed:", err);
            setError("Checkout Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Layout />
            <div className="checkout-page">
                <h1>Podsumowanie zamówienia</h1>

                {cartItems.length === 0 ? (
                    <p>Koszyk jest pusty.</p>
                ) : (
                    <>
                        <ul className="checkout-list">
                            {cartItems.map(item => (
                                <li key={item.id} className="checkout-item">
                                    <span>{item.title}</span>
                                    <span>{item.price} EUR</span>
                                </li>
                            ))}
                        </ul>

                        <h2>Razem: {totalPrice.toFixed(2)} EUR</h2>

                        <button onClick={handleOrder} disabled={loading} className="checkout-btn">
                            {loading ? "Przetwarzanie..." : "Zamów"}
                        </button>

                        {success && <p className="success-msg">Thank you for shopping on our site!</p>}
                        {error && <p className="error-msg">{error}</p>}
                    </>
                )}
            </div>
        </>
    );
};

export default Checkout;
