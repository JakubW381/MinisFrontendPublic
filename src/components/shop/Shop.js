import { React, useEffect, useState } from "react";
import './Shop.css';
import Head from "../Head/Head";
import api from "../../axios/Axios";
import Footer from "../footer/Footer";

const Shop = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await api.get("/api/shop/items", {
          withCredentials: true
        });
        setItems(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchItems();
  }, []);

  return (
    <>
      <Head head="Sklep" desc="desc" />
      <section id="grid">
        <div className="grid-container">
          {items.map(item => (
            <div
              key={item.id}
              className={`grid-item ${item.sold ? 'sold' : ''}`}
              onClick={() => window.location.href = `/shop/${item.id}`}
            >
              <div className="img-wrapper">
                <img src={item.images?.[0]} alt={item.title} />
              </div>
              <div className="grid-item-content">
                <h3>{item.title}</h3>
                <p>{item.price} €</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Shop;
