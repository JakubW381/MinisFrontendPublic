import { useState, useEffect } from "react";
import api from "../../axios/Axios";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import "./Login.css";

const SendPost = async (username, password, navigate) => {
    try {
        const response = await api.post("/api/auth/login", { username, password }, {
            headers: {
                'Content-Type': 'application/json'
            },
            withCredentials: true
        });
        console.log(response);
        navigate("/");
    } catch (err) {
        console.log(err);
    }
}

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleUsernameChange = (e) => setUsername(e.target.value);
    const handlePassChange = (e) => setPassword(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        SendPost(username, password, navigate);
    };


    const [role, setRole] = useState(null);
    useEffect(() => {
        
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

        
        const torch = document.querySelector(".torch-overlay");
        const updateTorchPosition = (e) => {
            torch?.style.setProperty('--x', `${e.clientX}px`);
            torch?.style.setProperty('--y', `${e.clientY}px`);
        };
        document.addEventListener("mousemove", updateTorchPosition);

        
        const fetchRole = async () => {
            try {
                const response = await api.get("/api/auth/role", {
                    withCredentials: true
                });
                setRole(response.data);
                console.log(response);
            } catch (err) {
                console.log("Błąd przy pobieraniu roli:", err);
            }
        };
        fetchRole();

        
        return () => {
            document.removeEventListener("mousemove", updateTorchPosition);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (role != null) {
            navigate("/");
        }
    }, [role, navigate]);


    return (
        <div className="login-page">
            <div className="torch-overlay"></div>
            <div className="login-container fade-in">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <label>Enter username: </label>
                    <input
                        type="text"
                        name="username"
                        value={username}
                        onChange={handleUsernameChange}
                    />

                    <label>Enter password: </label>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={handlePassChange}
                    />
                    {/* <Button onClick={continueWithGoogle(navigate)}>Continue With Google</Button> */}
                    <Button className="button" type="submit">Login</Button>
                </form>
            </div>
        </div>
    );
}; export default Login;