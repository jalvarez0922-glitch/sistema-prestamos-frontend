import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import SolicitarPrestamo from "./pages/SolicitarPrestamo";
import Inversiones from "./pages/Inversiones";
import PagarCuota from "./pages/PagarCuota";
import CargarSaldo from "./pages/CargarSaldo";
import Historial from "./pages/Historial";
import Reportes from "./pages/Reportes";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Sistema Préstamos
          </Link>

          <div className="navbar-nav">
            <Link className="nav-link" to="/cargar-saldo">Cargar saldo</Link>
            <Link className="nav-link" to="/solicitar">Solicitar préstamo</Link>
            <Link className="nav-link" to="/inversiones">Inversiones</Link>
            <Link className="nav-link" to="/pagar">Pagar cuota</Link>
            <Link className="nav-link" to="/historial">Historial</Link>
            <Link className="nav-link" to="/reportes">Reportes</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/cargar-saldo" element={<CargarSaldo />} />
        <Route path="/solicitar" element={<SolicitarPrestamo />} />
        <Route path="/inversiones" element={<Inversiones />} />
        <Route path="/pagar" element={<PagarCuota />} />
        <Route path="/historial" element={<Historial />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;