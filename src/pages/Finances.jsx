import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import "../styles/finance.css";

export default function Finance() {
  // ===== MOCK DATA =====
  const fluxoMensal = [
    { month: "Jan", receita: 12000, despesas: 8000 },
    { month: "Feb", receita: 14000, despesas: 9500 },
    { month: "Mar", receita: 17000, despesas: 11000 },
    { month: "Apr", receita: 15000, despesas: 9000 },
    { month: "May", receita: 19000, despesas: 12000 },
  ];

  const gastos = [
    { name: "Marketing", value: 2400 },
    { name: "Infraestrutura", value: 1800 },
    { name: "RH", value: 1100 },
    { name: "Impostos", value: 900 },
  ];

  const tabelaFinancas = [
    { data: "02/05/2025", tipo: "Receita", valor: "R$ 1.200,00", metodo: "PIX", status: "Aprovado" },
    { data: "04/05/2025", tipo: "Despesa", valor: "R$ 800,00", metodo: "Boleto", status: "Pendente" },
    { data: "08/05/2025", tipo: "Receita", valor: "R$ 2.500,00", metodo: "Cartão", status: "Aprovado" },
  ];

  // ==== CALCULOS ====
  const totalReceita = fluxoMensal.reduce((acc, i) => acc + i.receita, 0);
  const totalDespesas = fluxoMensal.reduce((acc, i) => acc + i.despesas, 0);
  const lucro = totalReceita - totalDespesas;

  const COLORS = ["#4f46e5", "#16a34a", "#dc2626", "#f59e0b"];

  return (
    <div className="finance-container">
      <h1 className="page-title">Finanças</h1>

      {/* CARDS */}
      <div className="cards-grid">
        <div className="card">
          <h3>Total de Receita</h3>
          <p className="value green">R$ {totalReceita.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Total de Despesas</h3>
          <p className="value red">R$ {totalDespesas.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Lucro</h3>
          <p className={`value ${lucro >= 0 ? "green" : "red"}`}>
            R$ {lucro.toLocaleString()}
          </p>
        </div>
      </div>

      {/* GRAFICOS */}
      <div className="charts-grid">

        {/* LINE CHART */}
        <div className="chart-card">
          <h3>Fluxo Mensal</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={fluxoMensal}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="receita" stroke="#16a34a" strokeWidth={3} />
              <Line type="monotone" dataKey="despesas" stroke="#dc2626" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="chart-card">
          <h3>Distribuição de Gastos</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={gastos} dataKey="value" nameKey="name" outerRadius={90}>
                {gastos.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* TABELA */}
      <div className="table-card">
        <h3>Últimas Movimentações</h3>

        <table className="finance-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Tipo</th>
              <th>Valor</th>
              <th>Método</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {tabelaFinancas.map((item, i) => (
              <tr key={i}>
                <td>{item.data}</td>
                <td>{item.tipo}</td>
                <td>{item.valor}</td>
                <td>{item.metodo}</td>
                <td>
                  <span className={`status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
