import { useState, useEffect } from "react";
import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

import "../styles/dashboard.css";

export default function Dashboard() {
  const [chartType, setChartType] = useState("line");
  const [isDark, setIsDark] = useState(false);

  // Detecta quando o modo dark for ativado (via classe .dark no <html>)
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Atualiza o estado inicial
    setIsDark(document.documentElement.classList.contains("dark"));

    return () => observer.disconnect();
  }, []);

  // Cores dinâmicas do gráfico
  const axisColor = isDark ? "#e5e7eb" : "#111827";
  const gridColor = isDark ? "#374151" : "#e5e7eb";
  const tooltipBg = isDark ? "#1f2937" : "#ffffff";
  const tooltipText = isDark ? "#f3f4f6" : "#111827";

  const data = [
    { name: "Jan", valor: 400 },
    { name: "Feb", valor: 300 },
    { name: "Mar", valor: 500 },
    { name: "Apr", valor: 250 },
    { name: "May", valor: 700 },
    { name: "Jun", valor: 600 },
  ];

  // ====================== RENDERIZA O GRÁFICO ======================
  const renderChart = () => {
    switch (chartType) {
      case "line":
        return (
          <LineChart data={data}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{ background: tooltipBg, color: tooltipText }}
              itemStyle={{ color: tooltipText }}
            />
            <Line type="monotone" dataKey="valor" stroke="#3B82F6" strokeWidth={3} />
          </LineChart>
        );

      case "bar":
        return (
          <BarChart data={data}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{ background: tooltipBg, color: tooltipText }}
              itemStyle={{ color: tooltipText }}
            />
            <Bar dataKey="valor" fill="#3B82F6" />
          </BarChart>
        );

      case "area":
        return (
          <AreaChart data={data}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{ background: tooltipBg, color: tooltipText }}
              itemStyle={{ color: tooltipText }}
            />
            <Area dataKey="valor" fill="#60A5FA" stroke="#3B82F6" />
          </AreaChart>
        );

      case "pie":
        return (
          <PieChart>
            <Tooltip
              contentStyle={{ background: tooltipBg, color: tooltipText }}
              itemStyle={{ color: tooltipText }}
            />
            <Pie data={data} dataKey="valor" nameKey="name" outerRadius={100}>
              {data.map((_, i) => (
                <Cell
                  key={i}
                  fill={[
                    "#3B82F6",
                    "#60A5FA",
                    "#93C5FD",
                    "#BFDBFE",
                    "#1D4ED8",
                    "#2563EB",
                  ][i]}
                />
              ))}
            </Pie>
          </PieChart>
        );

      case "radar":
        return (
          <RadarChart data={data} outerRadius={90}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="name" stroke={axisColor} />
            <PolarRadiusAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{ background: tooltipBg, color: tooltipText }}
              itemStyle={{ color: tooltipText }}
            />
            <Radar
              name="Valor"
              dataKey="valor"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.6}
            />
          </RadarChart>
        );

      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>Visão Geral</h1>

        <select className="dashboard-filter">
          <option>Últimos 7 dias</option>
          <option>Hoje</option>
          <option>Últimos 30 dias</option>
          <option>Últimos 90 dias</option>
        </select>
      </div>

      {/* CARDS */}
      <div className="dashboard-cards">
        <div className="card">
          <h2>Vendas</h2>
          <p>R$ 24.200</p>
        </div>

        <div className="card">
          <h2>Novos Usuários</h2>
          <p>1.245</p>
        </div>

        <div className="card">
          <h2>Conversão</h2>
          <p>3.8%</p>
        </div>

        <div className="card">
          <h2>Sessões</h2>
          <p>12.430</p>
        </div>
      </div>

      {/* GRÁFICO */}
      <div className="chart-area">
        <div className="chart-header">
          <h2>Desempenho Mensal</h2>

          <div className="chart-selector">
            <button
              onClick={() => setChartType("line")}
              className={chartType === "line" ? "active" : ""}
            >
              Line
            </button>

            <button
              onClick={() => setChartType("bar")}
              className={chartType === "bar" ? "active" : ""}
            >
              Bar
            </button>

            <button
              onClick={() => setChartType("area")}
              className={chartType === "area" ? "active" : ""}
            >
              Area
            </button>

            <button
              onClick={() => setChartType("pie")}
              className={chartType === "pie" ? "active" : ""}
            >
              Pie
            </button>

            <button
              onClick={() => setChartType("radar")}
              className={chartType === "radar" ? "active" : ""}
            >
              Radar
            </button>
          </div>
        </div>

        <div className="chart-box">
          <ResponsiveContainer width="100%" height={320}>
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}