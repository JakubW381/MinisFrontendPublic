import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../layout/Layout";
import Footer from "../footer/Footer";
import { useCart } from "../cart/Cart";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import api from "../../axios/Axios";

import 'swiper/css';
import './ItemPage.css';

const ItemPage = ({ getItemData, item }) => {
    const { itemId } = useParams();
    const { cartItems, addToCart, removeFromCart } = useCart();
    const isInCart = item && cartItems.some(cartItem => cartItem.id === item.id);
    const [role, setRole] = useState(null);

    useEffect(() => {
        getItemData(itemId);
    }, [getItemData, itemId]);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await api.get("/api/auth/role", { withCredentials: true });
                setRole(response.data);
            } catch (err) {
                console.error("Błąd podczas sprawdzania logowania:", err);
            }
        };
        checkAuth();
    }, []);

    if (!item) return <p>Loading...</p>;

    return (
        <>
            <Layout />

            <div className="item-page">
                <div className="item-images">
                    <Swiper
                        modules={[Autoplay]}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={item.images.length > 1}
                        slidesPerView={1}
                        className="dark-swiper"
                    >
                        {item.images.map((img, index) => (
                            <SwiperSlide key={index}>
                                <img src={img} alt={`img-${index}`} className="carousel-img" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="item-details">
                    <h1>{item.title}</h1>
                    <p className="description">{item.description}</p>
                    <p className="price">{item.price} EUR</p>

                    {item.sold ? (
                        <p className="sold">SPRZEDANE</p>
                    ) : (
                        <p className="available">Dostępne</p>
                    )}

                    {!item.sold && (
                        role === null ? (
                            <p style={{ color: "red", fontWeight: "bold" }}>Sign up to make an order</p>
                        ) : role !== null ? (
                            isInCart ? (
                                <button onClick={() => removeFromCart(item.id)} className="remove-from-cart">
                                    Usuń z koszyka
                                </button>
                            ) : (
                                <button onClick={() => addToCart(item)} className="add-to-cart">
                                    Dodaj do koszyka
                                </button>
                            )
                        ) : (
                            <p>Sprawdzanie logowania...</p>
                        )
                    )}
                </div>
            </div>

            <Footer />
        </>
    );
};

export default ItemPage;
