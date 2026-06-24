import Layout from "../components/Layout";
import "../styles/ClientBooking.css";

const barbers = ["Carlos", "Miguel", "Juan"];

export default function ClientBooking() {
  return (
    <Layout>
      <div className="booking-container">
        <h2 className="booking-title">Reservar cita</h2>

        <input type="date" className="booking-input" />

        <select className="booking-select">
          {barbers.map((barber) => (
            <option key={barber}>{barber}</option>
          ))}
        </select>

        <select className="booking-select">
          <option>Corte clásico</option>
          <option>Barba</option>
          <option>Corte premium</option>
        </select>

        <input type="time" className="booking-input" />

        <button className="booking-button">Confirmar reserva</button>
      </div>
    </Layout>
  );
}
