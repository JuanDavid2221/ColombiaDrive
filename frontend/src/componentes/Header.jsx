import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { FaHome, FaCar, FaCity, FaRoad, FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">
        <span className="full-logo">ColombiaDrive</span>
      </h2>

      <ul className="menu">

        <li>
          <Link to="/inicio">
            <FaHome className="icon" />
            <span>Inicio</span>
          </Link>
        </li>

        <li>
          <Link to="/vehiculos">
            <FaCar className="icon" />
            <span>Vehículos</span>
          </Link>
        </li>

        <li>
          <Link to="/ciudades">
            <FaCity className="icon" />
            <span>Ciudades</span>
          </Link>
        </li>

        <li>
          <Link to="/viajes">
            <FaRoad className="icon" />
            <span>Viajes</span>
          </Link>
        </li>

        <li>
          <Link to="/usuarios">
            <FaUser className="icon" />
            <span>Usuarios</span>
          </Link>
        </li>

        <li>
          <Link to="/configuracion">
            <FaCog className="icon" />
            <span>Configuración</span>
          </Link>
        </li>

      </ul>

      <div className="logout">
        <Link to="/logout">
          <FaSignOutAlt className="icon" />
          <span>Cerrar Sesión</span>
        </Link>
      </div>
    </div>
  );
}
