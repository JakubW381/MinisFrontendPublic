import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import api from "../../../../axios/Axios";
import './EditSP.css';

const EditSP = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const post = location.state?.post;

  const [title, setTitle] = useState(post ? post.title : "");
  const [description, setDescription] = useState(post ? post.description : "");
  const [price, setPrice] = useState(post ? post.price : "");
  const [sold, setSold] = useState(post ? post.sold : false);
  const [images, setImages] = useState([]);  // new images
  const [existingImages, setExistingImages] = useState(post ? post.images || [] : []);

  useEffect(() => {
    if (!post) {
      const fetchPost = async () => {
        try {
          const response = await api.get(`/api/admin/post/${id}`, {
            withCredentials: true,
          });
          const p = response.data;
          setTitle(p.title);
          setDescription(p.description);
          setPrice(p.price);
          setSold(p.sold);
          setExistingImages(p.images || []);
        } catch (err) {
          console.error("Error fetching post:", err);
        }
      };
      fetchPost();
    }
  }, [id, post]);

  const handleExistingImageChange = (index, newValue) => {
    const updatedImages = [...existingImages];
    updatedImages[index] = newValue;
    setExistingImages(updatedImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("id", id);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("sold", sold);

    existingImages.forEach(img => {
      formData.append("oldImages", img);
    });

    for (let i = 0; i < images.length; i++) {
      formData.append("newImages", images[i]);
    }

    try {
      await api.put("/api/admin/update", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Post successfully updated!");
      navigate("/dashboard/shop-posts");
    } catch (err) {
      console.error("Error updating post:", err);
    }
  };

  return (
    <section id="edit-product-section">
      <h2>Edit Post</h2>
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
          <label>Existing Images (editable links)</label>
          {existingImages.map((img, index) => (
            <input
              key={index}
              type="text"
              value={img}
              onChange={(e) => handleExistingImageChange(index, e.target.value)}
              style={{ width: "100%", marginBottom: "5px" }}
            />
          ))}
        </div>

        <div>
          <label htmlFor="images">New Images (optional)</label>
          <input
            type="file"
            id="images"
            name="newImages"
            multiple
            onChange={(e) => setImages(e.target.files)}
          />
        </div>

        <button type="submit">Update Post</button>
      </form>
    </section>
  );
};

export default EditSP;
