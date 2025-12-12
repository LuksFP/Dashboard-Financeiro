import { Users, ShoppingCart, MessageSquare, TrendingUp } from "lucide-react";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="home-container">

      {/* Título */}
      <h2 className="page-title">Visão Geral</h2>

      {/* Cards */}
      <div className="cards-grid">

        <div className="card">
          <div className="card-icon"><Users size={26} /></div>
          <span className="card-label">Total de Usuários</span>
          <h3 className="card-number">1.240</h3>
        </div>

        <div className="card">
          <div className="card-icon"><ShoppingCart size={26} /></div>
          <span className="card-label">Vendas Hoje</span>
          <h3 className="card-number">R$ 980,00</h3>
        </div>

        <div className="card">
          <div className="card-icon"><MessageSquare size={26} /></div>
          <span className="card-label">Tickets Abertos</span>
          <h3 className="card-number">17</h3>
        </div>

        <div className="card">
          <div className="card-icon"><TrendingUp size={26} /></div>
          <span className="card-label">Conversões</span>
          <h3 className="card-number">4,3%</h3>
        </div>

      </div>

      {/* Atividades */}
      <div className="section">
        <h3 className="section-title">Últimas Atividades</h3>

        <ul className="list">
          <li>🔹 Novo usuário cadastrado: <strong>Lucas P.</strong></li>
          <li>🔹 Venda confirmada: <strong>#4093</strong></li>
          <li>🔹 Ticket fechado por <strong>Amanda</strong></li>
          <li>🔹 Entrada no sistema às 10:32</li>
        </ul>
      </div>

    </div>
  );
}
