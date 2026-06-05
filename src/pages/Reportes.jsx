import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Reportes() {
  const [prestamos, setPrestamos] = useState([]);
  const [inversiones, setInversiones] = useState([]);
  const [filtroMonto, setFiltroMonto] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3000/reportes/prestamos")
      .then((res) => setPrestamos(res.data));

    axios.get("http://localhost:3000/reportes/inversiones")
      .then((res) => setInversiones(res.data));
  }, []);

  const inversionesFiltradas = inversiones.filter((i) => {
    if (filtroMonto === "") return true;
    return Number(i.monto_invertido) >= Number(filtroMonto);
  });

  const generarPDF = () => {
    const doc = new jsPDF();

    doc.text("Reporte del Sistema de Prestamos", 14, 15);

    autoTable(doc, {
      startY: 25,
      head: [["ID", "Solicitante", "Solicitado", "Cubierto", "Estado"]],
      body: prestamos.map((p) => [
        p.id_prestamo,
        p.solicitante,
        p.monto_solicitado,
        p.monto_cubierto,
        p.estado
      ])
    });

    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 15,
      head: [["ID", "Prestamo", "Inversionista", "Monto", "Estado"]],
      body: inversionesFiltradas.map((i) => [
        i.id_inversion,
        i.id_prestamo,
        i.inversionista,
        i.monto_invertido,
        i.estado_prestamo
      ])
    });

    doc.save("reporte_sistema_prestamos.pdf");
  };

  return (
    <div className="container mt-5">
      <h2>Reportes</h2>

      <div className="mb-3 mt-4">
        <label className="form-label">
          Filtrar inversiones desde monto
        </label>

        <input
          type="number"
          className="form-control"
          value={filtroMonto}
          onChange={(e) => setFiltroMonto(e.target.value)}
          placeholder="Ejemplo: 500"
        />
      </div>

      <button className="btn btn-danger mb-4" onClick={generarPDF}>
        Descargar PDF
      </button>

      <h4>Reporte de Préstamos</h4>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Solicitante</th>
            <th>Solicitado</th>
            <th>Cubierto</th>
            <th>Total pagar</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {prestamos.map((p) => (
            <tr key={p.id_prestamo}>
              <td>{p.id_prestamo}</td>
              <td>{p.solicitante}</td>
              <td>${p.monto_solicitado}</td>
              <td>${p.monto_cubierto}</td>
              <td>${p.monto_total_pagar}</td>
              <td>{p.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4 className="mt-5">Reporte de Inversiones</h4>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Préstamo</th>
            <th>Inversionista</th>
            <th>Monto</th>
            <th>Estado préstamo</th>
          </tr>
        </thead>

        <tbody>
          {inversionesFiltradas.map((i) => (
            <tr key={i.id_inversion}>
              <td>{i.id_inversion}</td>
              <td>{i.id_prestamo}</td>
              <td>{i.inversionista}</td>
              <td>${i.monto_invertido}</td>
              <td>{i.estado_prestamo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reportes;