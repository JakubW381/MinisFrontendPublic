import { useState, useEffect } from "react";
import api from "../../../axios/Axios";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import './ShopPosts.css';

const ShopPosts = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sold, setSold] = useState(false);
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await api.get("/api/admin/all", {
          withCredentials: true,
        });
        setItems(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("sold", sold);
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]);
    }

    try {
      await api.post("/api/admin/create", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Post successfully created!");
    } catch (err) {
      console.error("Error creating post:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/admin/delete/${id}`, {
        withCredentials: true,
      });
      setItems(items.filter((item) => item.id !== id)); 
      alert("Post successfully deleted!");
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  return (
    <>
      <section id="product-section">
        <div id="create">
          <h2>Create a new post</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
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
              <label htmlFor="price">Price</label>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="sold">Sold</label>
              <input
                type="checkbox"
                id="sold"
                checked={sold}
                onChange={(e) => setSold(e.target.checked)}
              />
            </div>
            <div>
              <label htmlFor="images">Images</label>
              <input
                type="file"
                id="images"
                multiple
                onChange={(e) => setImages(e.target.files)}
              />
            </div>
            <button type="submit">Create Post</button>
          </form>
        </div>

        <div id="post-list">
          {items.map((item) => (
            <div key={item.id} className="shop-item">
              <Swiper
                spaceBetween={10}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
              >
                {item.images?.map((image, index) => (
                  <SwiperSlide key={index}>
                    <img src={image} alt={`product-image-${index}`} />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="info-container">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="price">{item.price} EUR</p>
                {item.sold ? <p className="sold-status">Sold</p> : <p className="available-status">Available</p>}
                <div className="buttons">
                  <button onClick={() => navigate(`/dashboard/shop-posts/edit/${item.id}`)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ShopPosts;
