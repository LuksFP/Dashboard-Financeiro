import React, { useState } from "react";
import "../styles/settings.css";

export default function Settings() {
  const [form, setForm] = useState({
    name: "Lucas Pinheiro",
    email: "lucas@gmail.com",
    currentPassword: "",
    newPassword: "",
    theme: "light",
    primaryColor: "#4a6cff",
    fontSize: "16",
    layoutMode: "compact",
    pushNotify: true,
    emailNotify: true,
    internalNotify: false,
    frequency: "immediate",
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function toggleTheme() {
    const newTheme = form.theme === "light" ? "dark" : "light";

    setForm({ ...form, theme: newTheme });

    document.body.classList.toggle("dark", newTheme === "dark");
  }

  return (
    <div className="settings-container">

      {/* ====================== CONTA ====================== */}
      <div className="settings-section">
        <h3>Conta</h3>

        <div className="settings-group two-columns">
          <div className="settings-field">
            <label>Nome</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="settings-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="settings-group two-columns" style={{ marginTop: "1rem" }}>
          <div className="settings-field">
            <label>Senha atual</label>
            <input
              type="password"
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
            />
          </div>

          <div className="settings-field">
            <label>Nova senha</label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* ====================== SEGURANÇA ====================== */}
      <div className="settings-section">
        <h3>Segurança</h3>

        <div className="settings-group">
          <div className="switch-row">
            <input
              type="checkbox"
              id="2fa"
              checked={true}
              readOnly
            />
            <label htmlFor="2fa">Autenticação em 2 fatores ativada</label>
          </div>

          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Último acesso: 2025-11-01 (Este dispositivo)
          </p>
        </div>
      </div>

      {/* ====================== INTERFACE ====================== */}
      <div className="settings-section">
        <h3>Interface</h3>

        <div className="settings-group two-columns">

          <div className="settings-field">
            <label>Tema</label>
            <select name="theme" value={form.theme} onChange={toggleTheme}>
              <option value="light">Claro</option>
              <option value="dark">Escuro</option>
            </select>
          </div>

          <div className="settings-field">
            <label>Cor primária</label>
            <input
              type="color"
              name="primaryColor"
              value={form.primaryColor}
              onChange={handleChange}
            />
          </div>

          <div className="settings-field">
            <label>Tamanho da fonte (px)</label>
            <input
              type="number"
              name="fontSize"
              min="12"
              max="22"
              value={form.fontSize}
              onChange={handleChange}
            />
          </div>

          <div className="settings-field">
            <label>Layout</label>
            <select
              name="layoutMode"
              value={form.layoutMode}
              onChange={handleChange}
            >
              <option value="compact">Compacto</option>
              <option value="comfortable">Confortável</option>
            </select>
          </div>

        </div>
      </div>

      {/* ====================== NOTIFICAÇÕES ====================== */}
      <div className="settings-section">
        <h3>Notificações</h3>

        <div className="settings-group">
          <div className="switch-row">
            <input
              type="checkbox"
              name="pushNotify"
              checked={form.pushNotify}
              onChange={handleChange}
            />
            <label>Notificações Push</label>
          </div>

          <div className="switch-row">
            <input
              type="checkbox"
              name="emailNotify"
              checked={form.emailNotify}
              onChange={handleChange}
            />
            <label>Notificações por Email</label>
          </div>

          <div className="switch-row">
            <input
              type="checkbox"
              name="internalNotify"
              checked={form.internalNotify}
              onChange={handleChange}
            />
            <label>Notificações Internas</label>
          </div>

          <div className="settings-field" style={{ maxWidth: 200 }}>
            <label>Frequência</label>
            <select
              name="frequency"
              value={form.frequency}
              onChange={handleChange}
            >
              <option value="immediate">Imediato</option>
              <option value="hourly">A cada hora</option>
              <option value="daily">Diário</option>
            </select>
          </div>
        </div>
      </div>

      {/* ====================== SISTEMA ====================== */}
      <div className="settings-section">
        <h3>Sistema</h3>

        <div className="settings-actions">
          <button className="settings-btn btn-secondary">Limpar cache</button>
          <button className="settings-btn btn-secondary">Restaurar padrões</button>
          <button className="settings-btn btn-save">Salvar Tudo</button>
        </div>
      </div>

    </div>
  );
}
