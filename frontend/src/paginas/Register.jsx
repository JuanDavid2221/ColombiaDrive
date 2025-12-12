import React, { useState } from "react";
import "./Login.css"; // USAMOS EL MISMO CSS DEL LOGIN
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Usuario registrado correctamente ✅");

        // REDIRIGIR AL LOGIN
        setTimeout(() => {
          navigate("/");
        }, 800);

      } else {
        setError(
          data.username?.[0] ||
          data.email?.[0] ||
          data.password?.[0] ||
          "Error al registrar usuario"
        );
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="login-wrapper">

      {/* LADO IZQUIERDO */}
      <div className="login-left">
        <img
          src="../../public/carro.png"
          alt="Decoración"
          className="login-image"
        />
      </div>

      {/* LADO DERECHO */}
      <div className="login-right">
        <div className="login-container">

          <h2>Registro</h2>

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
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              Registrarse
            </button>

          </form>
        </div>
      </div>

    </div>
  );
}
