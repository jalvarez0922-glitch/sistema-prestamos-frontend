import { useEffect, useState } from "react";
import axios from "axios";

function Historial() {
  const [movimientos, setMovimientos] = useState([]);
  const [tipoFiltro, setTipoFiltro] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/historial")
      .then((res) => setMovimientos(res.data))
      .catch((err) => console.error(err));
  }, []);

  const movimientosFiltrados = movimientos.filter((m) => {
    if (tipoFiltro === "") return true;
    return m.tipo_movimiento === tipoFiltro;
  });

  return (
    <div className="container mt-5">
      <h2>Historial de Movimientos</h2>

      <div className="mb-3 mt-4">
        <label className="form-label">Filtrar por tipo</label>
        <select
          className="form-select"
          value={tipoFiltro}
          onChange={(e) => setTipoFiltro(e.target.value)}
        >
          <option value="">Todos</option>
          <option value="ENTRADA">Entradas</option>
          <option value="SALIDA">Salidas</option>
        </select>
      </div>

      <table className="table table-striped mt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Tipo</th>
            <th>Concepto</th>
            <th>Monto</th>
            <th>Fecha</th>
          </tr>
        </thead>

        <tbody>
          {movimientosFiltrados.map((m) => (
            <tr key={m.id_movimiento}>
              <td>{m.id_movimiento}</td>
              <td>{m.usuario}</td>
              <td>{m.tipo_movimiento}</td>
              <td>{m.concepto}</td>
              <td>${m.monto}</td>
              <td>{m.fecha_movimiento}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Historial;