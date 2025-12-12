// src/paginas/Viajes.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "./viajes.css";
import Header from "../componentes/Header";
import TemplateViaje from "../componentes/TemplateViajes";

export default function Viajes() {
  const [viajes, setViajes] = useState([]);
  const [carros, setCarros] = useState([]);
  const [ciudades, setCiudades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTemplate, setShowTemplate] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    carro: "",
    ciudad_origen: "",
    ciudad_destino: "",
    fecha: "",
  });

  const [filterPlaca, setFilterPlaca] = useState("");
  const [filterOrigen, setFilterOrigen] = useState("");
  const [filterDestino, setFilterDestino] = useState("");
  const [filterFecha, setFilterFecha] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Carga inicial de datos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rViajes, rCarros, rCiudades] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/viajes/"),
          axios.get("http://127.0.0.1:8000/api/carros/"),
          axios.get("http://127.0.0.1:8000/api/ciudades/"),
        ]);
        setViajes(rViajes.data);
        setCarros(rCarros.data);
        setCiudades(rCiudades.data);
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Guardar / Editar viaje
  const guardarViaje = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    try {
      if (editId) {
        await axios.put(`http://127.0.0.1:8000/api/viajes/${editId}/`, formData);
      } else {
        await axios.post("http://127.0.0.1:8000/api/viajes/", formData);
      }

      const r = await axios.get("http://127.0.0.1:8000/api/viajes/");
      setViajes(r.data);

      setShowTemplate(false);
      setEditId(null);
      setFormData({ carro: "", ciudad_origen: "", ciudad_destino: "", fecha: "" });
    } catch (err) {
      console.error("Error guardando viaje:", err);
      alert("Error guardando viaje. Revisa consola.");
    }
  };

  const eliminarViaje = async (id) => {
    if (!window.confirm("¿Eliminar viaje?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/viajes/${id}/`);
      setViajes(viajes.filter((v) => v.id !== id));
    } catch (err) {
      console.error(err);
      alert("No se pudo eliminar");
    }
  };

  // Filtrado
  const viajesFiltrados = viajes.filter((v) => {
    const coincidePlaca =
      filterPlaca === "" ||
      (v.carro_placa && v.carro_placa.toLowerCase().includes(filterPlaca.toLowerCase()));
    const coincideOrigen =
      filterOrigen === "" ||
      (v.ciudad_origen_nombre &&
        v.ciudad_origen_nombre.toLowerCase().includes(filterOrigen.toLowerCase()));
    const coincideDestino =
      filterDestino === "" ||
      (v.ciudad_destino_nombre &&
        v.ciudad_destino_nombre.toLowerCase().includes(filterDestino.toLowerCase()));
    const coincideFecha = filterFecha === "" || (v.fecha && v.fecha.startsWith(filterFecha));
    return coincidePlaca && coincideOrigen && coincideDestino && coincideFecha;
  });

  const indexOfLast = currentPage * itemsPerPage;
  const currentViajes = viajesFiltrados.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.max(1, Math.ceil(viajesFiltrados.length / itemsPerPage));

  if (loading) return <p>Cargando...</p>;

  return (
    <>
      <Header />

      <div className="page-container">
        <div className="header-row">
          <h1 className="title-header">Viajes Registrados</h1>

          <button
            className="add-button"
            onClick={() => {
              setEditId(null);
              setFormData({ carro: "", ciudad_origen: "", ciudad_destino: "", fecha: "" });
              setShowTemplate(true);
            }}
          >
            + Registrar Viaje
          </button>
        </div>

        <div className="filters-container">
          <input
            type="text"
            className="filter-input"
            placeholder="Filtrar por placa"
            value={filterPlaca}
            onChange={(e) => setFilterPlaca(e.target.value)}
          />
          <input
            type="text"
            className="filter-input"
            placeholder="Filtrar origen"
            value={filterOrigen}
            onChange={(e) => setFilterOrigen(e.target.value)}
          />
          <input
            type="text"
            className="filter-input"
            placeholder="Filtrar destino"
            value={filterDestino}
            onChange={(e) => setFilterDestino(e.target.value)}
          />
          <input
            type="date"
            className="filter-input"
            value={filterFecha}
            onChange={(e) => setFilterFecha(e.target.value)}
          />
        </div>

        {showTemplate && (
          <TemplateViaje
            formData={formData}
            setFormData={setFormData}
            onCancel={() => setShowTemplate(false)}
            onSave={guardarViaje}
            mode={editId ? "edit" : "create"}
            carros={carros}
            ciudades={ciudades}
          />
        )}

        <div className="table-wrapper">
          <table className="vehiculos-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Placa</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentViajes.map((v) => (
                <tr key={v.id}>
                  <td>{v.id}</td>
                  <td>{v.carro_placa}</td>
                  <td>{v.ciudad_origen_nombre}</td>
                  <td>{v.ciudad_destino_nombre}</td>
                  <td>{v.fecha?.includes("T") ? v.fecha.split("T")[0] : v.fecha}</td>
                  <td>
                    <span
                      className="action-edit"
                      onClick={() => {
                        setEditId(v.id);
                        setFormData({
                          carro: v.carro.toString(),
                          ciudad_origen: v.ciudad_origen.toString(),
                          ciudad_destino: v.ciudad_destino.toString(),
                          fecha: v.fecha?.includes("T") ? v.fecha.split("T")[0] : v.fecha,
                        });
                        setShowTemplate(true);
                      }}
                    >
                      Editar
                    </span>
                    {" | "}
                    <span className="action-delete" onClick={() => eliminarViaje(v.id)}>
                      Eliminar
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button
              className="pagination-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Anterior
            </button>
            <span className="pagination-info">
              Página {currentPage} de {totalPages}
            </span>
            <button
              className="pagination-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
