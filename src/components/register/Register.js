import React, { useState, useEffect } from "react";
import api from "../../axios/Axios";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import "./Register.css";

const SendPost = async (username, password, email, navigate) => {
  try {
    const response = await api.post("/api/auth/register", { username, password, email }, {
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

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleUsernameChange = (e) => setUsername(e.target.value);
  const handlePassChange = (e) => setPassword(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    SendPost(username, password, email, navigate);
  };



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

    const checkRegisterStatus = async () => {
      const cookies = document.cookie;
      if (cookies.includes("MINIS_JWT")) {
        navigate("/");
      }
    };
    checkRegisterStatus();
    return () => {
      document.removeEventListener("mousemove", updateTorchPosition);
      observer.disconnect();
    };
  }, [navigate]);

  return (
    <div className="register-page">
      <div className="torch-overlay"></div>
      <div className="register-container">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <label>Enter username: </label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={handleUsernameChange}
          />

          <label>Enter email: </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleEmailChange}
          />

          <label>Enter password: </label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handlePassChange}
          />
          {/* <Button onClick={continueWithGoogle(navigate)}>Continue With Google</Button> */}
          <Button className="button" type="submit">Register</Button>
        </form>
      </div>
    </div>
  );
}; export default Register;