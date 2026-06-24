import Layout from "../components/Layout";
import "../styles/Reports.css";

export default function Reports() {
  return (
    <Layout>
      <div className="reports-container">
        <h1 className="reports-title">Reportes</h1>

        <div className="reports-grid">
          <div className="report-card">Ingresos: $1.250.000</div>
          <div className="report-card">Clientes: 120</div>
          <div className="report-card">Ticket promedio: $18.000</div>
        </div>
      </div>
    </Layout>
  );
}
