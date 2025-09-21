import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="back-btn">⬅️ Volver al Inicio</Link>
    </nav>
  );
}
