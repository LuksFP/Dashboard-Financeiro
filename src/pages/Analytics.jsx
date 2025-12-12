import { useState } from "react";
import {
  LineChart, Line,
  BarChart, Bar,
  AreaChart, Area,
  PieChart, Pie, Cell,
  CartesianGrid,
  XAxis, YAxis,
  Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

import "../styles/analytics.css";

export default function Analytics() {

  // ============================
  // Dados reais ou mockados
  // ============================
  const data = [
    { name: "Jan", users: 400, sales: 240, visits: 1200 },
    { name: "Feb", users: 300, sales: 139, visits: 980 },
    { name: "Mar", users: 500, sales: 380, visits: 1500 },
    { name: "Apr", users: 470, sales: 320, visits: 1430 },
    { name: "May", users: 600, sales: 490, visits: 2100 },
  ];

  const chartTypes = [
    { value: "line", label: "Line Chart" },
    { value: "bar", label: "Bar Chart" },
    { value: "area", label: "Area Chart" },
    { value: "pie", label: "Pie Chart" },
  ];

  const colors = ["#6C63FF", "#49CC90", "#FF9F1C", "#00CFFF", "#0088FE"];

  const [chartType, setChartType] = useState("line");

  return (
    <div className="analytics-container fade">

      {/* ============================ */}
      {/* TÍTULO */}
      {/* ============================ */}
      <h2 className="analytics-title">📊 Analytics Avançado</h2>

      {/* ============================ */}
      {/* KPIs */}
      {/* ============================ */}
      <div className="kpi-grid">

        <div className="kpi-card">
          <h3>Usuários no mês</h3>
          <p className="kpi-value">4.230</p>
          <span className="kpi-tag positive">+12.3%</span>
        </div>

        <div className="kpi-card">
          <h3>Total de Vendas</h3>
          <p className="kpi-value">R$ 31.900</p>
          <span className="kpi-tag negative">-4.1%</span>
        </div>

        <div className="kpi-card">
          <h3>Novos Leads</h3>
          <p className="kpi-value">890</p>
          <span className="kpi-tag positive">+8.4%</span>
        </div>

        <div className="kpi-card">
          <h3>Conversão</h3>
          <p className="kpi-value">3.8%</p>
          <span className="kpi-tag neutral">0%</span>
        </div>

      </div>

      {/* ============================ */}
      {/* CONTROLES DO GRÁFICO */}
      {/* ============================ */}
      <div className="chart-controls">
        <label>Tipo de gráfico:</label>

        <select
          className="chart-select"
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          {chartTypes.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* ============================ */}
      {/* GRÁFICO DINÂMICO */}
      {/* ============================ */}
      <div className="chart-box animate-chart">

        <ResponsiveContainer width="100%" height={350}>

          {/* LINE CHART */}
          {chartType === "line" && (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke={colors[0]} strokeWidth={3} />
              <Line type="monotone" dataKey="sales" stroke={colors[1]} strokeWidth={3} />
            </LineChart>
          )}

          {/* BAR CHART */}
          {chartType === "bar" && (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill={colors[0]} />
              <Bar dataKey="sales" fill={colors[1]} />
            </BarChart>
          )}

          {/* AREA CHART */}
          {chartType === "area" && (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors[0]} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={colors[0]} stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors[1]} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={colors[1]} stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="users" stroke={colors[0]} fill="url(#colorUsers)" />
              <Area type="monotone" dataKey="sales" stroke={colors[1]} fill="url(#colorSales)" />
            </AreaChart>
          )}

          {/* PIE CHART */}
          {chartType === "pie" && (
            <PieChart>
              <Pie
                data={data}
                dataKey="users"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={130}
                label
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={colors[i % colors.length]} />
                ))}
              </Pie>
            </PieChart>
          )}

        </ResponsiveContainer>

      </div>
    </div>
  );
}
