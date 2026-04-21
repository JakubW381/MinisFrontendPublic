import { React, useEffect, useState } from "react";
import './Gallery.css';
import Head from "../Head/Head";
import api from "../../axios/Axios";
import Footer from "../footer/Footer";

const Gallery = () => {
    const [items, setItems] = useState([]);
    const [type, setType] = useState("All");
    const [enlargedImage, setEnlargedImage] = useState(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await api.get("/api/shop/gallery/items", {
                    withCredentials: true
                });
                setItems(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchItems();
    }, []);

    useEffect(() => {
        if (items.length === 0) return;

        const elements = document.querySelectorAll('.fade-in');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, [items]);

    const filteredItems = type === "All" ? items : items.filter(item => item.type === type);

    return (
        <>
            <Head head="Galeria" desc="desc" />

            <section id="gallery-header">
                <div className="gallery-types">
                    <button onClick={() => setType("All")} className={type === "All" ? "active" : ""}>All</button>
                    <button onClick={() => setType("Mini")} className={type === "Mini" ? "active" : ""}>Mini</button>
                    <button onClick={() => setType("Traditional")} className={type === "Traditional" ? "active" : ""}>Traditional</button>
                    <button onClick={() => setType("Digital")} className={type === "Digital" ? "active" : ""}>Digital</button>
                </div>
            </section>

            <section id="gallery-items">
                <div className="items-container">
                    {filteredItems.map(item => (
                        <div key={item.id} className="gallery-item fade-in">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="clickable"
                                onClick={() => setEnlargedImage(item.image)}
                            />
                            <div className="desc">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {enlargedImage && (
                <div className="image-modal" onClick={() => setEnlargedImage(null)}>
                    <img src={enlargedImage} alt="Enlarged view" />
                </div>
            )}

            <Footer />
        </>
    );
};

export default Gallery;
