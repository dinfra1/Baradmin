import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ClientBooking from "./pages/ClientBooking";
import BarberDashboard from "./pages/BarberDashboard";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/booking" element={<ClientBooking />} />
        <Route path="/barber" element={<BarberDashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
