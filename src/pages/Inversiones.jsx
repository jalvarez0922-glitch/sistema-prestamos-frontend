import { useEffect, useState } from "react";
import axios from "axios";

function Inversiones() {
  const [prestamos, setPrestamos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [idPrestamo, setIdPrestamo] = useState("");
  const [idInversionista, setIdInversionista] = useState("");
  const [monto, setMonto] = useState("");

  const cargarDatos = () => {
    axios.get("http://localhost:3000/prestamos")
      .then((res) => setPrestamos(res.data))
      .catch((err) => console.error(err));

    axios.get("http://localhost:3000/usuarios")
      .then((res) => setUsuarios(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const invertir = async () => {
    if (!idPrestamo || !idInversionista || !monto) {
      alert("Completa todos los campos");
      return;
    }

    try {
      await axios.post("http://localhost:3000/invertir", {
        id_prestamo: idPrestamo,
        id_inversionista: idInversionista,
        monto_invertido: monto
      });

      alert("Inversión registrada");
      setIdPrestamo("");
      setIdInversionista("");
      setMonto("");
      cargarDatos();
    } catch (error) {
      console.error(error);
      alert("Error al registrar inversión");
    }
  };

  const aprobarPrestamo = async (id) => {
    try {
      await axios.post(`http://localhost:3000/aprobar-prestamo/${id}`);
      alert("Préstamo aprobado");
      cargarDatos();
    } catch (error) {
      console.error(error);
      alert("Error al aprobar préstamo");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Inversiones</h2>

      <div className="card mt-4 mb-4">
        <div className="card-body">
          <h5>Registrar inversión</h5>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Préstamo</label>
              <select
                className="form-select"
                value={idPrestamo}
                onChange={(e) => setIdPrestamo(e.target.value)}
              >
                <option value="">Seleccione préstamo</option>
                {prestamos.map((p) => (
                  <option key={p.id_prestamo} value={p.id_prestamo}>
                    #{p.id_prestamo} - {p.solicitante} - ${p.monto_solicitado}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Inversionista</label>
              <select
                className="form-select"
                value={idInversionista}
                onChange={(e) => setIdInversionista(e.target.value)}
              >
                <option value="">Seleccione inversionista</option>
                {usuarios.map((u) => (
                  <option key={u.id_usuario} value={u.id_usuario}>
                    {u.nombre} {u.apellido} - {u.tipo_usuario}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Monto</label>
              <input
                type="number"
                className="form-control"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
              />
            </div>
          </div>

          <button className="btn btn-success" onClick={invertir}>
            Registrar inversión
          </button>
        </div>
      </div>

      <h5>Listado de préstamos</h5>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Solicitante</th>
            <th>Solicitado</th>
            <th>Cubierto</th>
          
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {prestamos.map((p) => (
            <tr key={p.id_prestamo}>
              <td>{p.id_prestamo}</td>
              <td>{p.solicitante}</td>
              <td>${p.monto_solicitado}</td>
              <td>${p.monto_cubierto}</td>
              
              <td>{p.estado}</td>
              <td>
                <button
                  className="btn btn-sm btn-dark"
                  onClick={() => aprobarPrestamo(p.id_prestamo)}
                >
                  Aprobar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Inversiones;