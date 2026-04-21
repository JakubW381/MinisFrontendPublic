import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import api from "../../../../axios/Axios";
import './EditGP.css';

const EditGP = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const post = location.state?.post;

    const [title, setTitle] = useState(post ? post.title : "");
    const [description, setDescription] = useState(post ? post.description : "");
    const [image, setImage] = useState(null);
    const [type, setType] = useState(post ? post.type : "");
    const [existingImage, setExistingImage] = useState(post ? (post.images ? post.images[0] : null) : null);

    useEffect(() => {
        if (!post) {
            const fetchPost = async () => {
                try {
                    const response = await api.get(`/api/admin/gallery/post/${id}`, {
                        withCredentials: true,
                    });
                    const p = response.data;
                    setTitle(p.title);
                    setDescription(p.description);
                    setType(p.type);
                    setExistingImage(p.image);
                } catch (err) {
                    console.error("Error fetching post:", err);
                }
            };
            fetchPost();
        }
    }, [id, post]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("id", id);
        formData.append("title", title);
        formData.append("description", description);
        formData.append("type", type);
        if (image) {
            formData.append("image", image);
        }

        try {
            await api.put("/api/admin/gallery/update", formData, {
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

                {existingImage && (
                    <div>
                        <label>Existing Image</label>
                        <div style={{ marginTop: "10px" }}>
                            <img
                                src={existingImage}
                                alt="existing"
                                style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            />
                        </div>
                    </div>
                )}

                <div>
                    <label htmlFor="image">Change Image (optional)</label>
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                    />
                </div>

                <button type="submit">Update Post</button>
            </form>
        </section>
    );
};

export default EditGP;
