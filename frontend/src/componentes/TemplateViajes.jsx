import "./TemplateViajes.css";

export default function TemplateViaje({
  formData,
  setFormData,
  onCancel,
  onSave,
  mode = "create",
  carros = [],
  ciudades = [],
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="template-overlay">
      <div className="template-card">
        <h2 className="template-title">
          {mode === "edit" ? "Editar Viaje" : "Registrar Nuevo Viaje"}
        </h2>

        <form onSubmit={onSave}>
          {/* TIEMPO HORAS */}
          <label className="template-label">
            Tiempo (Horas)
            <input
              type="number"
              name="tiempo_horas"
              required
              value={formData.tiempo_horas}
              onChange={handleChange}
              className="template-input"
            />
          </label>

          {/* CARRO */}
          <label className="template-label">
            Carro (Placa)
            <select
              name="carro"
              required
              value={formData.carro}
              onChange={handleChange}
              className="template-input"
            >
              <option value="">Seleccione un carro</option>
              {carros.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.placa}
                </option>
              ))}
            </select>
          </label>

          {/* ORIGEN */}
          <label className="template-label">
            Ciudad Origen
            <select
              name="ciudad_origen"
              required
              value={formData.ciudad_origen}
              onChange={handleChange}
              className="template-input"
            >
              <option value="">Seleccione ciudad</option>
              {ciudades.map((ci) => (
                <option key={ci.id} value={ci.id}>
                  {ci.nombre}
                </option>
              ))}
            </select>
          </label>

          {/* DESTINO */}
          <label className="template-label">
            Ciudad Destino
            <select
              name="ciudad_destino"
              required
              value={formData.ciudad_destino}
              onChange={handleChange}
              className="template-input"
            >
              <option value="">Seleccione ciudad</option>
              {ciudades.map((ci) => (
                <option key={ci.id} value={ci.id}>
                  {ci.nombre}
                </option>
              ))}
            </select>
          </label>

          {/* FECHA */}
          <label className="template-label">
            Fecha
            <input
              type="date"
              name="fecha"
              required
              value={formData.fecha}
              onChange={handleChange}
              className="template-input"
            />
          </label>

          <div className="template-actions">
            <button
              type="button"
              className="template-btn-cancel"
              onClick={onCancel}
            >
              Cancelar
            </button>

            <button type="submit" className="template-btn-save">
              {mode === "edit" ? "Guardar Cambios" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
