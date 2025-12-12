import "./templateCiudad.css";

export default function TemplateCiudad({ formData, setFormData, onCancel, onSave, mode }) {
  return (
    <div className="template-card">
      <h2>{mode === "edit" ? "Editar Ciudad" : "Registrar Ciudad"}</h2>

      <form onSubmit={onSave}>
        <label>Nombre:</label>
        <input
          type="text"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          required
        />

        <label>Estado:</label>
        <select
          value={formData.activo}
          onChange={(e) =>
            setFormData({ ...formData, activo: e.target.value === "true" })
          }
        >
          <option value="true">Activo</option>
          <option value="false">Inactivo</option>
        </select>

        <br /><br />

        <button className="add-button" type="submit">
          {mode === "edit" ? "Guardar Cambios" : "Registrar"}
        </button>

        <button
          type="button"
          className="add-button"
          style={{ background: "#6b7280", marginLeft: "10px" }}
          onClick={onCancel}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}
