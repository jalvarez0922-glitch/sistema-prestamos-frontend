import { useEffect, useState } from "react";
import axios from "axios";

function CargarSaldo() {
  const [usuarios, setUsuarios] = useState([]);
  const [idUsuario, setIdUsuario] = useState("");
  const [monto, setMonto] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/usuarios")
      .then((response) => {
        setUsuarios(response.data);
      })
      .catch((error) => {
        console.error("Error cargando usuarios:", error);
      });
  }, []);

  const cargarSaldo = async () => {
    try {
      await axios.post("http://localhost:3000/cargar-saldo", {
        id_usuario: idUsuario,
        monto: monto
      });

      alert("Saldo cargado correctamente");
      setIdUsuario("");
      setMonto("");

    } catch (error) {
      console.error(error);
      alert("Error al cargar saldo");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Cargar saldo a billetera</h2>

      <div className="card mt-4">
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label">Usuario</label>
            <select
              className="form-select"
              value={idUsuario}
              onChange={(e) => setIdUsuario(e.target.value)}
            >
              <option value="">Seleccione un usuario</option>

              {usuarios.map((usuario) => (
                <option
                  key={usuario.id_usuario}
                  value={usuario.id_usuario}
                >
                  {usuario.nombre} {usuario.apellido} - {usuario.tipo_usuario}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Monto a cargar</label>
            <input
              type="number"
              className="form-control"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={cargarSaldo}
          >
            Cargar saldo
          </button>

        </div>
      </div>
    </div>
  );
}

export default CargarSaldo;