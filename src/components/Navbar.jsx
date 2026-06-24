import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-logo">BARBMIN</h1>
      <ul className="navbar-links">
        <li><Link to="/barber">Dashboard</Link></li>
        <li><Link to="/booking">Reservas</Link></li>
        <li><Link to="/inventory">Inventario</Link></li>
        <li><Link to="/reports">Reportes</Link></li>
      </ul>
    </nav>
  );
}
