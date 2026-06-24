import Layout from "../components/Layout";
import "../styles/BarberDashboard.css";

export default function BarberDashboard() {
  return (
    <Layout>
      <h1 className="dashboard-title">Panel del Barbero</h1>

      <div className="stats-grid">
        <div className="stat-card stat-blue">Clientes hoy: 18</div>
        <div className="stat-card stat-green">En espera: 4</div>
        <div className="stat-card stat-yellow">Ocupación: 85%</div>
      </div>

      <h2 className="next-title">Próximas citas</h2>
      <ul className="next-list">
        <li>2:00 PM - Juan Pérez</li>
        <li>3:00 PM - Pedro Gómez</li>
      </ul>
    </Layout>
  );
}
