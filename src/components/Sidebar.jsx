import { NavLink } from "react-router-dom";
import "../styles/layout.css";

export default function Sidebar({ isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <nav className="sidebar-nav">

        {/* HOME */}
        <NavLink to="/" className="nav-item">Início</NavLink>
        <NavLink to="/dashboard" className="nav-item">Dashboard</NavLink>
        <NavLink to="/analytics" className="nav-item">Analytics</NavLink>
        <NavLink to="/finances" className="nav-item">Finanças</NavLink>
        <NavLink to="/users" className="nav-item">Usuários</NavLink>
        <NavLink to="/settings" className="nav-item">Configurações</NavLink>

      </nav>
    </aside>
  );
}
