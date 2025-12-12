import { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "../styles/layout.css";

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile open
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // mini-mode desktop
  const [theme, setTheme] = useState("light");

  const toggleSidebar = () => setSidebarOpen(v => !v);
  const toggleCollapse = () => setSidebarCollapsed(v => !v);
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  // load theme
  useEffect(()=> {
    const saved = localStorage.getItem("theme");
    if(saved) setTheme(saved);
  },[]);

  useEffect(()=> {
    document.documentElement.setAttribute("data-theme", theme);
  },[theme]);

  // close mobile sidebar on resize > 900
  useEffect(()=> {
    function onResize(){
      if(window.innerWidth > 900 && sidebarOpen) setSidebarOpen(false);
    }
    window.addEventListener("resize", onResize);
    return ()=> window.removeEventListener("resize", onResize);
  },[sidebarOpen]);

  return (
    <div className="layout">
      <aside
        className={`sidebar ${sidebarOpen ? "open" : ""} ${sidebarCollapsed ? "collapsed" : ""}`}
        aria-hidden={!sidebarOpen && window.innerWidth <= 900}
      >
        <Sidebar onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
      </aside>

      {/* overlay only for mobile */}
      {sidebarOpen && <div className="overlay visible" onClick={toggleSidebar} aria-hidden="true" />}

      <div className={`layout-content-area ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <div className="header">
          <Header
            onToggleSidebar={toggleSidebar}
            onToggleTheme={toggleTheme}
            theme={theme}
            onToggleCollapse={toggleCollapse}
          />
        </div>

        <main className="layout-content">{children}</main>
      </div>
    </div>
  );
}
