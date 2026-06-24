import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/fakeData";
import "../styles/login.css"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      navigate(user.role === "barber" ? "/barber" : "/booking");
    } else {
      alert("Credenciales inválidas");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">BARBMIN</h1>

        <input
          className="login-input"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-button" onClick={handleLogin}>
          Ingresar
        </button>
      </div>
    </div>
  );
}
