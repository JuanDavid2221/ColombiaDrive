// src/componentes/TemplateVehiculo.jsx
import "./TemplateVehiculo.css";

export default function TemplateVehiculo({
  formData,
  setFormData,
  onCancel,
  onSave,
  mode = "create", // "create" | "edit"
}) {
  const campos = ["placa", "color", "fecha_ingreso"];

  return (
    <div className="template-overlay">
      <div className="template-card">
        <h2 className="template-title">
          {mode === "edit" ? "Editar Vehículo" : "Registrar Nuevo Vehículo"}
        </h2>

        <form onSubmit={onSave}>
          {campos.map((field) => (
            <label key={field} className="template-label">
              {field === "fecha_ingreso"
                ? "Fecha de ingreso"
                : field.charAt(0).toUpperCase() + field.slice(1)}

              <input
                type={field === "fecha_ingreso" ? "date" : "text"}
                required
                value={formData[field]}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
                className={`template-input ${
                  field === "placa" && mode === "edit" ? "input-disabled" : ""
                }`}
                disabled={field === "placa" && mode === "edit"} // placa NO editable
              />
            </label>
          ))}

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
