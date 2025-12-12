📊 Dashboard Universal — React + Vite

Um dashboard moderno, organizado e responsivo desenvolvido com React e Vite, utilizando React Router para navegação, layout global reutilizável, sidebar fixa e páginas profissionais.

Este README está totalmente alinhado à estrutura real do seu projeto.


---

🚀 Tecnologias Utilizadas

React

Vite

React Router DOM

CSS Modularizado por Página

Layouts Reutilizáveis (AuthLayout e MainLayout)



---

📁 Estrutura do Projeto

src/
├── components/
│   ├── Header.jsx
│   └── Sidebar.jsx
│
├── layouts/
│   ├── AuthLayout.jsx
│   └── MainLayout.jsx
│
├── pages/
│   ├── Analytics.jsx
│   ├── Dashboard.jsx
│   ├── Finances.jsx
│   ├── Home.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   └── Users.jsx
│
├── styles/
│   ├── analytics.css
│   ├── dashboard.css
│   ├── finance.css
│   ├── home.css
│   ├── layout.css
│   ├── profile.css
│   ├── settings.css
│   └── users.css
│
├── App.jsx
├── main.jsx
├── routes.jsx
└── styles.css


---

🧭 Navegação (routes.jsx)

O sistema de rotas usa MainLayout como layout principal para todas as páginas logadas.

Exemplo fiel ao projeto:

import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Users from "./pages/Users";
import Finances from "./pages/Finances";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/users" element={<Users />} />
          <Route path="/finances" element={<Finances />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}


---

🧱 Layout Principal

O projeto usa dois layouts:

✔ MainLayout

Inclui:

Sidebar fixa

Header fixo

Área de conteúdo


✔ AuthLayout

Usado para páginas públicas (caso sejam adicionadas no futuro).


---

🎨 Estilização

A estilização é feita de forma modular, com um arquivo .css para cada página:

styles/
│── analytics.css
│── dashboard.css
│── finance.css
│── home.css
│── layout.css
│── profile.css
│── settings.css
└── users.css

Além disso, existe um styles.css com configurações globais.


---

🧩 Componentes Globais

Header.jsx

Header limpo

Fixo no topo

Sidebar.jsx

Sidebar fixa

Navegação completa entre as páginas

Responsividade integrada



---

▶️ Como rodar o projeto

1️⃣ Instalar dependências

npm install

2️⃣ Rodar o servidor de desenvolvimento

npm run dev

3️⃣ Abrir no navegador

http://localhost:5173/


---

🔧 Build para produção

npm run build
