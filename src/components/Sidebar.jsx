import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">BARBMIN</h2>
      <ul className="sidebar-menu">
        <li><Link to="/barber">Dashboard</Link></li>
        <li><Link to="/booking">Reservas</Link></li>
        <li><Link to="/inventory">Inventario</Link></li>
        <li><Link to="/reports">Reportes</Link></li>
      </ul>
    </div>
  );
}
