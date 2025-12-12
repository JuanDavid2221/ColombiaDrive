import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        setSuccess(data.message);

        setTimeout(() => {
          navigate("/home");
        }, 600);
      } else {
        const data = await response.json();
        setError(data.error || "Error al iniciar sesión");
      }
    } catch (err) {
      setError("Error de conexión al servidor");
    }
  };

  const handleGoogleLogin = () => {
    // Redirige al endpoint de login de Google en tu backend
    window.location.href = "http://127.0.0.1:8000/accounts/google/login/";
  };

  return (
    <div className="login-wrapper">
      {/* Lado Izquierdo */}
      <div className="login-left">
        <img
          src="../../public/carro.png"
          alt="Decoración"
          className="login-image"
        />
      </div>

      {/* Lado Derecho */}
      <div className="login-right">
        <div className="login-container">
          <h2>ColombiaDrive</h2>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Usuario:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Contraseña:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-button">
              Iniciar Sesión
            </button>
          </form>

          {/* ✅ LINK DE REGISTRO */}
          <div className="register-link">
            <span>¿No tienes una cuenta?</span>
            <span
              className="register-text"
              onClick={() => navigate("/register")}
            >
              Regístrate
            </span>
          </div>

          {/* ---------------------------
              BOTÓN GOOGLE
          --------------------------- */}
          <div className="google-login-wrapper">
            <button className="google-login-button" onClick={handleGoogleLogin}>
              <img
                src="../../public/google-logo.png"
                alt="Google"
                className="google-logo"
              />
              Iniciar sesión con Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
