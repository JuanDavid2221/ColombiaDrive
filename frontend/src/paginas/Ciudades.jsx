import { useEffect, useState } from "react";
import axios from "axios";
import "./ciudades.css";
import Header from "../componentes/Header";
import TemplateCiudad from "../componentes/TemplateCiudad";

export default function Ciudades() {
  const [ciudades, setCiudades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTemplate, setShowTemplate] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    activo: true,
  });

  // Buscador y filtros
  const [search, setSearch] = useState("");
  const [filterNombre, setFilterNombre] = useState("");
  const [filterActivo, setFilterActivo] = useState("");

  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    cargarCiudades();
  }, []);

  const cargarCiudades = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/ciudades/");
      setCiudades(res.data);
    } catch (error) {
      console.error("Error cargando ciudades:", error);
    }
    setLoading(false);
  };

  const registrarCiudad = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/ciudades/${editId}/`,
          formData
        );
      } else {
        await axios.post("http://127.0.0.1:8000/api/ciudades/", formData);
      }

      setShowTemplate(false);
      setEditId(null);
      setFormData({ nombre: "", activo: true });
      cargarCiudades();
    } catch (error) {
      console.error("Error guardando ciudad:", error);
      alert("Error al guardar ciudad.");
    }
  };

  const eliminarCiudad = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta ciudad?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/ciudades/${id}/`);
      cargarCiudades();
    } catch (error) {
      console.error("Error eliminando ciudad:", error);
      alert("No se pudo eliminar.");
    }
  };

  // Filtrado
  const ciudadesFiltradas = ciudades.filter((c) => {
    const coincideBuscador =
      c.nombre.toLowerCase().includes(search.toLowerCase());

    const coincideNombre =
      filterNombre === "" ||
      c.nombre.toLowerCase().includes(filterNombre.toLowerCase());

    const coincideActivo =
      filterActivo === "" ||
      (filterActivo === "true" && c.activo) ||
      (filterActivo === "false" && !c.activo);

    return coincideBuscador && coincideNombre && coincideActivo;
  });

  // Paginación
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCiudades = ciudadesFiltradas.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const totalPages = Math.ceil(ciudadesFiltradas.length / itemsPerPage);

  return (
    <div>
      <Header />

      <div className="page-container">
        {/* Título + botón */}
        <div className="header-row">
          <h1 className="title-header">Ciudades Registradas</h1>

          <button
            className="add-button"
            onClick={() => {
              setEditId(null);
              setFormData({ nombre: "", activo: true });
              setShowTemplate(true);
            }}
          >
            + Registrar Ciudad
          </button>
        </div>

        {/* FILTROS */}
        <div className="filters-container">
          <input
            type="text"
            placeholder="Buscar Ciudad..."
            className="filter-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filtrar por nombre"
            className="filter-input"
            value={filterNombre}
            onChange={(e) => setFilterNombre(e.target.value)}
          />

          <select
            className="filter-input"
            value={filterActivo}
            onChange={(e) => setFilterActivo(e.target.value)}
          >
            <option value="">Activo / Inactivo</option>
            <option value="true">Activos</option>
            <option value="false">Inactivos</option>
          </select>
        </div>

        {/* MODAL */}
        {showTemplate && (
          <TemplateCiudad
            formData={formData}
            setFormData={setFormData}
            onCancel={() => setShowTemplate(false)}
            onSave={registrarCiudad}
            mode={editId ? "edit" : "create"}
          />
        )}

        {/* TABLA */}
        <div className="table-wrapper">
          {loading ? (
            <p>Cargando...</p>
          ) : currentCiudades.length === 0 ? (
            <p>No hay ciudades coincidentes.</p>
          ) : (
            <>
              <table className="vehiculos-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Activo</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {currentCiudades.map((c) => (
                    <tr key={c.id}>
                      <td>{c.nombre}</td>
                      <td>{c.activo ? "Sí" : "No"}</td>

                      <td>
                        <span
                          className="action-edit"
                          onClick={() => {
                            setEditId(c.id);
                            setFormData({
                              nombre: c.nombre,
                              activo: c.activo,
                            });
                            setShowTemplate(true);
                          }}
                        >
                          Editar
                        </span>

                        {" | "}

                        <span
                          className="action-delete"
                          onClick={() => eliminarCiudad(c.id)}
                        >
                          Eliminar
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Paginación */}
              <div className="pagination">
                <button
                  className="pagination-btn"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                >
                  Anterior
                </button>

                <span className="pagination-info">
                  Página {currentPage} de {totalPages}
                </span>

                <button
                  className="pagination-btn"
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                  disabled={currentPage === totalPages}
                >
                  Siguiente
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
