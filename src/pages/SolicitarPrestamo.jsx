import { useEffect, useState } from "react";
import axios from "axios";

function SolicitarPrestamo() {
  const [usuarios, setUsuarios] = useState([]);
  const [idSolicitante, setIdSolicitante] = useState("");
  const [monto, setMonto] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3000/usuarios")
      .then((res) => setUsuarios(res.data))
      .catch((err) => console.error(err));
  }, []);

  const solicitarPrestamo = async () => {
    if (!idSolicitante || !monto) {
      alert("Completa todos los campos");
      return;
    }

    try {
      await axios.post("http://localhost:3000/solicitar-prestamo", {
        id_solicitante: idSolicitante,
        monto_solicitado: monto
      });

      alert("Préstamo solicitado correctamente");
      setIdSolicitante("");
      setMonto("");
    } catch (error) {
      console.error(error);
      alert("Error al solicitar préstamo");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Solicitar Préstamo</h2>

      <div className="card mt-4">
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label">Solicitante</label>
            <select
              className="form-select"
              value={idSolicitante}
              onChange={(e) => setIdSolicitante(e.target.value)}
            >
              <option value="">Seleccione un usuario</option>

              {usuarios.map((usuario) => (
                <option key={usuario.id_usuario} value={usuario.id_usuario}>
                  {usuario.nombre} {usuario.apellido} - {usuario.clasificacion}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Monto solicitado</label>
            <input
              type="number"
              className="form-control"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" onClick={solicitarPrestamo}>
            Solicitar préstamo
          </button>

        </div>
      </div>
    </div>
  );
}

export default SolicitarPrestamo;