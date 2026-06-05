import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">
        Sistema de Préstamos P2P
      </h1>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body text-center">
              <h5>Solicitar Préstamo</h5>
              <p>Crear una nueva solicitud.</p>

              <Link
                className="btn btn-primary"
                to="/solicitar"
              >
                Entrar
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body text-center">
              <h5>Inversiones</h5>
              <p>Invertir en préstamos.</p>

              <Link
                className="btn btn-success"
                to="/inversiones"
              >
                Entrar
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body text-center">
              <h5>Pagar Cuotas</h5>
              <p>Realizar pagos.</p>

              <Link
                className="btn btn-warning"
                to="/pagar"
              >
                Entrar
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;