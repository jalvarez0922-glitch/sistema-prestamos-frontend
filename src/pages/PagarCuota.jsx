import { useEffect, useState } from "react";
import axios from "axios";

function PagarCuota() {
  const [cuotas, setCuotas] = useState([]);
  const [idCuota, setIdCuota] = useState("");
  const [monto, setMonto] = useState("");

  const cargarCuotas = () => {
    axios
      .get("http://localhost:3000/cuotas")
      .then((res) => setCuotas(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarCuotas();
  }, []);

  const pagarCuota = async () => {
    try {
      await axios.post("http://localhost:3000/pagar-cuota", {
        id_cuota: idCuota,
        monto_pago: monto
      });

      alert("Pago realizado correctamente");

      setIdCuota("");
      setMonto("");

      cargarCuotas();

    } catch (error) {
      console.error(error);
      alert("Error al pagar cuota");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Pagar Cuota</h2>

      <div className="card mt-4">
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label">Cuota</label>

            <select
              className="form-select"
              value={idCuota}
              onChange={(e) => setIdCuota(e.target.value)}
            >
              <option value="">Seleccione una cuota</option>

              {cuotas.map((c) => (
                <option key={c.id_cuota} value={c.id_cuota}>
                  Cuota #{c.id_cuota} - ${c.monto_cuota}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Monto a pagar
            </label>

            <input
              type="number"
              className="form-control"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
          </div>

          <button
            className="btn btn-warning"
            onClick={pagarCuota}
          >
            Pagar cuota
          </button>

        </div>
      </div>
    </div>
  );
}

export default PagarCuota;