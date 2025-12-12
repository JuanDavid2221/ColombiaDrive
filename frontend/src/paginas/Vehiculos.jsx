import { useEffect, useState } from "react";
import axios from "axios";
import "./vehiculos.css";
import Header from "../componentes/Header";
import TemplateVehiculo from "../componentes/TemplateVehiculo";

export default function Vehiculos() {
  const [vehiculos, setVehiculos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTemplate, setShowTemplate] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    placa: "",
    color: "",
    fecha_ingreso: "",
  });

  // 📌 BUSCADOR + FILTROS
  const [search, setSearch] = useState("");
  const [filterPlaca, setFilterPlaca] = useState("");
  const [filterColor, setFilterColor] = useState("");
  const [filterFecha, setFilterFecha] = useState("");

  // PAGINACIÓN
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    cargarVehiculos();
  }, []);

  const cargarVehiculos = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/carros/");
      setVehiculos(res.data);
    } catch (error) {
      console.error("Error cargando vehículos:", error);
    }
    setLoading(false);
  };

  const registrarVehiculo = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/carros/${editId}/`,
          {
            color: formData.color,
            fecha_ingreso: formData.fecha_ingreso,
          }
        );
      } else {
        await axios.post("http://127.0.0.1:8000/api/carros/", formData);
      }

      setShowTemplate(false);
      setEditId(null);
      setFormData({ placa: "", color: "", fecha_ingreso: "" });
      cargarVehiculos();
    } catch (error) {
      console.error("Error guardando vehículo:", error);
      alert("Error al guardar vehículo.");
    }
  };

  const eliminarVehiculo = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este vehículo?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/carros/${id}/`);
      cargarVehiculos();
    } catch (error) {
      console.error("Error eliminando vehículo:", error);
      alert("No se pudo eliminar.");
    }
  };

  // 📌 FILTRADO + BUSQUEDA
  const vehiculosFiltrados = vehiculos.filter((v) => {
    const coincideBuscador =
      v.placa.toLowerCase().includes(search.toLowerCase()) ||
      v.color.toLowerCase().includes(search.toLowerCase());

    const coincidePlaca =
      filterPlaca === "" || v.placa.toLowerCase().includes(filterPlaca.toLowerCase());

    const coincideColor =
      filterColor === "" || v.color.toLowerCase().includes(filterColor.toLowerCase());

    const coincideFecha =
      filterFecha === "" || v.fecha_ingreso.startsWith(filterFecha);

    return coincideBuscador && coincidePlaca && coincideColor && coincideFecha;
  });

  // PAGINACIÓN
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentVehiculos = vehiculosFiltrados.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(vehiculosFiltrados.length / itemsPerPage);

  return (
    <div>
      <Header />

      <div className="page-container">

        {/* 🔹 Título y botón Registrar alineados */}
        <div className="header-row">
          <h1 className="title-header">Vehículos Registrados</h1>

          <button
            className="add-button"
            onClick={() => {
              setEditId(null);
              setFormData({ placa: "", color: "", fecha_ingreso: "" });
              setShowTemplate(true);
            }}
          >
            + Registrar Vehículo
          </button>
        </div>

        {/* 🔍 BUSCADOR + FILTROS, del mismo ancho que la tabla */}
        <div className="filters-container">
          <input
            type="text"
            placeholder="Buscar por placa o color..."
            className="filter-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filtrar por placa"
            className="filter-input"
            value={filterPlaca}
            onChange={(e) => setFilterPlaca(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filtrar por color"
            className="filter-input"
            value={filterColor}
            onChange={(e) => setFilterColor(e.target.value)}
          />

          <input
            type="date"
            className="filter-input"
            value={filterFecha}
            onChange={(e) => setFilterFecha(e.target.value)}
          />
        </div>

        {/* MODAL */}
        {showTemplate && (
          <TemplateVehiculo
            formData={formData}
            setFormData={setFormData}
            onCancel={() => setShowTemplate(false)}
            onSave={registrarVehiculo}
            mode={editId ? "edit" : "create"}
          />
        )}

        <div className="table-wrapper">
          {loading ? (
            <p className="text-gray-500 p-4">Cargando vehículos...</p>
          ) : currentVehiculos.length === 0 ? (
            <p className="text-gray-600 text-center py-6">
              No hay vehículos coincidentes.
            </p>
          ) : (
            <>
              <table className="vehiculos-table">
                <thead>
                  <tr>
                    <th>Placa</th>
                    <th>Color</th>
                    <th>Fecha Ingreso</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {currentVehiculos.map((v) => (
                    <tr key={v.id}>
                      <td>{v.placa}</td>
                      <td>{v.color}</td>
                      <td>{v.fecha_ingreso}</td>

                      <td>
                        <span
                          className="action-edit"
                          onClick={() => {
                            setEditId(v.id);

                            const fechaFormateada =
                              v.fecha_ingreso?.includes("T")
                                ? v.fecha_ingreso.split("T")[0]
                                : v.fecha_ingreso;

                            setFormData({
                              placa: v.placa,
                              color: v.color,
                              fecha_ingreso: fechaFormateada,
                            });

                            setShowTemplate(true);
                          }}
                        >
                          Editar
                        </span>

                        {" | "}

                        <span
                          className="action-delete"
                          onClick={() => eliminarVehiculo(v.id)}
                        >
                          Eliminar
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* PAGINACIÓN */}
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
