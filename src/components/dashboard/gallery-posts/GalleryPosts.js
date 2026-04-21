import { useState, useEffect } from "react";
import api from "../../../axios/Axios";
import { useNavigate } from "react-router-dom";
import './GalleryPosts.css';

const GalleryPosts = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await api.get("/api/admin/gallery/all", {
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
    formData.append("type", type); 

    if (image) {
      formData.append("image", image); 
    }

    try {
      await api.post("/api/admin/gallery/create", formData, {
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
      await api.delete(`/api/admin/gallery/delete/${id}`, {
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
              <label htmlFor="image">Image</label>
              <input
                type="file"
                id="image"
                onChange={(e) => setImage(e.target.files[0])} 
                required
              />
            </div>
            <button type="submit">Create Post</button>
          </form>
        </div>

        <div id="post-list">
          {items.map((item) => (
            <div key={item.id} className="shop-item">
              <img src={item.image} alt="item-image" /> 
              <div className="info-container">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="type">{item.type}</p>
                <div className="buttons">
                  <button onClick={() => navigate(`/dashboard/gallery-posts/edit/${item.id}`)}>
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

export default GalleryPosts;
