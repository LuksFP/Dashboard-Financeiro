import { useEffect, useState } from "react";
import "../styles/settings.css";

/**
 * Settings.jsx
 * - UI moderna
 * - salva em localStorage (key: app_settings_v2)
 * - aplica tema e cor primária imediatamente
 * - acessível (aria-*) e responsivo
 */

const DEFAULTS = {
  account: { name: "Lucas Pinheiro", email: "lucas@mail.com" },
  interface: { theme: "light", primaryColor: "#4f46e5", fontSize: 16, layout: "spacious" },
  security: { twoFA: false, devices: [
    { id: 1, name: "Windows - Edge", lastSeen: "2025-11-01", current: true },
    { id: 2, name: "Phone - Chrome", lastSeen: "2025-11-02", current: false }
  ]},
  notifications: { push: true, email: true, inApp: true, frequency: "immediate" }
};

function useLocalState(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  }, [key, state]);
  return [state, setState];
}

export default function Settings() {
  const [saved, setSaved] = useLocalState("app_settings_v2", DEFAULTS);

  // local form state (so user can cancel)
  const [account, setAccount] = useState(saved.account);
  const [interfaceState, setInterfaceState] = useState(saved.interface);
  const [security, setSecurity] = useState(saved.security);
  const [notifications, setNotifications] = useState(saved.notifications);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [saving, setSaving] = useState(false);

  // apply theme + primary color + font size immediately when interfaceState changes
  useEffect(() => {
    applyTheme(interfaceState.theme);
    document.documentElement.style.setProperty("--primary-color", interfaceState.primaryColor);
    document.documentElement.style.fontSize = `${interfaceState.fontSize}px`;
  }, [interfaceState]);

  // sync local with saved on mount (useful if storage changed elsewhere)
  useEffect(() => {
    setAccount(saved.account);
    setInterfaceState(saved.interface);
    setSecurity(saved.security);
    setNotifications(saved.notifications);
  }, []); // eslint-disable-line

  function applyTheme(value) {
    if (value === "auto") {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    } else {
      document.documentElement.setAttribute("data-theme", value);
    }
  }

  function handleSaveAll() {
    setSaving(true);
    const merged = { account, interface: interfaceState, security, notifications };
    setTimeout(() => {
      setSaved(merged);
      setSaving(false);
      alert("Configurações salvas (mock).");
    }, 600);
  }

  function handleRestoreDefaults() {
    if (!confirm("Restaurar para padrões?")) return;
    setSaved(DEFAULTS);
    setAccount(DEFAULTS.account);
    setInterfaceState(DEFAULTS.interface);
    setSecurity(DEFAULTS.security);
    setNotifications(DEFAULTS.notifications);
    applyTheme(DEFAULTS.interface.theme);
    document.documentElement.style.setProperty("--primary-color", DEFAULTS.interface.primaryColor);
    alert("Restaurado aos padrões.");
  }

  function clearCache() {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith("temp_") || k === "app_temp") localStorage.removeItem(k);
    });
    alert("Cache limpo (mock).");
  }

  function attemptChangePassword() {
    if (!passwords.current || !passwords.next) return alert("Preencha os campos de senha.");
    if (passwords.next !== passwords.confirm) return alert("Confirmação não bate.");
    setPasswords({ current: "", next: "", confirm: "" });
    alert("Senha alterada (mock).");
  }

  function toggleDeviceSignout(id) {
    setSecurity((s) => ({ ...s, devices: s.devices.filter((d) => d.id !== id) }));
  }

  function exportSettings() {
    const blob = new Blob([JSON.stringify(saved, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "settings.json"; a.click();
    URL.revokeObjectURL(url);
  }

  function importSettings(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result);
        setSaved(json);
        setAccount(json.account);
        setInterfaceState(json.interface);
        setSecurity(json.security);
        setNotifications(json.notifications);
        alert("Configurações importadas.");
      } catch {
        alert("Arquivo inválido.");
      }
    };
    reader.readAsText(f);
  }

  return (
    <div className="settings-root">
      <div className="settings-header">
        <div>
          <h1>Configurações</h1>
          <p className="muted">Personalize sua conta, interface, segurança e notificações.</p>
        </div>

        <div className="settings-header-actions">
          <label className="file-import">
            <input aria-label="Importar configurações" type="file" accept="application/json" onChange={importSettings} />
            Importar
          </label>

          <button className="btn ghost" onClick={exportSettings} aria-label="Exportar configurações">Exportar</button>

          <button className="btn ghost" onClick={() => { applyTheme(interfaceState.theme); alert("Tema aplicado"); }}>
            Aplicar tema
          </button>

          <button className="btn primary" onClick={handleSaveAll} disabled={saving}>
            {saving ? "Salvando..." : "Salvar todas"}
          </button>
        </div>
      </div>

      <div className="settings-grid">

        {/* ACCOUNT */}
        <section className="card">
          <h2>Conta</h2>

          <div className="form-row">
            <label htmlFor="name">Nome</label>
            <input id="name" value={account.name} onChange={(e) => setAccount({ ...account, name: e.target.value })} />
          </div>

          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={account.email} onChange={(e) => setAccount({ ...account, email: e.target.value })} />
          </div>

          <div className="form-row">
            <label>Alterar senha</label>
            <div className="password-row">
              <input aria-label="Senha atual" type="password" placeholder="Senha atual" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
              <input aria-label="Nova senha" type="password" placeholder="Nova senha" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} />
              <input aria-label="Confirmar nova senha" type="password" placeholder="Confirmar" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
              <button className="btn secondary" onClick={attemptChangePassword}>Alterar</button>
            </div>
          </div>
        </section>

        {/* INTERFACE */}
        <section className="card">
          <h2>Interface</h2>

          <div className="form-row">
            <label htmlFor="theme">Tema</label>
            <select id="theme" value={interfaceState.theme} onChange={(e) => setInterfaceState({ ...interfaceState, theme: e.target.value })}>
              <option value="light">Claro</option>
              <option value="dark">Escuro</option>
              <option value="auto">Automático</option>
            </select>
          </div>

          <div className="form-row">
            <label>Cor primária</label>
            <div className="color-row">
              <input aria-label="Selecionar cor primária" type="color" value={interfaceState.primaryColor} onChange={(e) => setInterfaceState({ ...interfaceState, primaryColor: e.target.value })} />
              <div className="preset-colors">
                {["#4f46e5","#3b82f6","#10b981","#ef4444","#f59e0b"].map((c) => (
                  <button key={c} className="color-swatch" style={{ background: c }} onClick={() => setInterfaceState({ ...interfaceState, primaryColor: c })} aria-label={`Selecionar cor ${c}`} />
                ))}
                </div>
              </div>
            </div>
          </section>

        {/* SECURITY */}
        <section className="card">
          <h2>Segurança</h2>

          <div className="form-row inline">
            <label>2FA (Autenticação de dois fatores)</label>
            <div>
              <button className={`btn toggle ${security.twoFA ? "on" : ""}`} onClick={() => setSecurity({ ...security, twoFA: !security.twoFA })} aria-pressed={security.twoFA}>
                {security.twoFA ? "Ativado" : "Desativado"}
              </button>
            </div>
          </div>

          <div className="subtle">Dispositivos conectados</div>
          <ul className="devices-list">
            {security.devices.length === 0 ? <li className="muted">Nenhum dispositivo registrado</li> :
              security.devices.map((d) => (
                <li key={d.id} className="device">
                  <div>
                    <strong>{d.name}</strong>
                    <div className="muted small">Último acesso: {d.lastSeen} {d.current ? " • Este dispositivo" : ""}</div>
                  </div>
                  <div>
                    {!d.current && <button className="btn ghost small" onClick={() => toggleDeviceSignout(d.id)}>Encerrar</button>}
                  </div>
                </li>
              ))
            }
          </ul>
        </section>

        {/* NOTIFICATIONS */}
        <section className="card">
          <h2>Notificações</h2>

          <div className="form-row">
            <label>Push</label>
            <input type="checkbox" checked={notifications.push} onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })} />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input type="checkbox" checked={notifications.email} onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })} />
          </div>

          <div className="form-row">
            <label>Notificações internas</label>
            <input type="checkbox" checked={notifications.inApp} onChange={(e) => setNotifications({ ...notifications, inApp: e.target.checked })} />
          </div>

          <div className="form-row">
            <label>Frequência</label>
            <select value={notifications.frequency} onChange={(e) => setNotifications({ ...notifications, frequency: e.target.value })}>
              <option value="immediate">Imediato</option>
              <option value="daily">Diário</option>
              <option value="weekly">Semanal</option>
            </select>
          </div>
        </section>

        {/* SYSTEM */}
        <section className="card">
          <h2>Sistema</h2>

          <div className="form-row">
            <label>Limpar cache</label>
            <div>
              <button className="btn secondary" onClick={clearCache}>Limpar cache</button>
            </div>
          </div>

          <div className="form-row">
            <label>Restaurar padrões</label>
            <div>
              <button className="btn danger" onClick={handleRestoreDefaults}>Restaurar</button>
            </div>
          </div>

          <div className="muted small">Versão: 1.0.0 • Ambiente: Dev</div>
        </section>

      </div>
    </div>
  );
}
