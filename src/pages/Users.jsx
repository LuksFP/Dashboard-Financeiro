import { useState } from "react";
import "../styles/users.css";

export default function Users() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [editing, setEditing] = useState(null);

  const [users, setUsers] = useState([
    { id: 1, name: "Lucas Pinheiro", email: "lucas@mail.com", status: "active" },
    { id: 2, name: "Amanda Silva", email: "amanda@mail.com", status: "inactive" },
    { id: 3, name: "Rafael Costa", email: "rafael@mail.com", status: "active" },
    { id: 4, name: "Beatriz Moura", email: "bia@mail.com", status: "pending" },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "active",
  });

  const openAddModal = () => {
    setEditing(null);
    setForm({ name: "", email: "", status: "active" });
    setModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditing(user.id);
    setForm({
      name: user.name,
      email: user.email,
      status: user.status,
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveUser = () => {
    if (!form.name.trim() || !form.email.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    if (editing) {
      setUsers(users.map((u) => (u.id === editing ? { ...u, ...form } : u)));
    } else {
      setUsers([...users, { id: Date.now(), ...form }]);
    }

    setModalOpen(false);
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || u.status === filter;
    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id, newStatus) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status: newStatus } : u
      )
    );
  };

  return (
    <div className="users-container">

      {/* HEADER */}
      <div className="users-header">
        <h2>Usuários</h2>
        <button className="add-user-btn" onClick={openAddModal}>
          + Adicionar Usuário
        </button>
      </div>

      {/* FILTROS */}
      <div className="users-filters">
        <input
          type="text"
          placeholder="Pesquisar usuário..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Todos</option>
          <option value="active">Ativos</option>
          <option value="inactive">Inativos</option>
          <option value="pending">Pendentes</option>
        </select>
      </div>

      {/* TABELA */}
      <div className="users-table-box">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">Nenhum usuário encontrado.</td>
              </tr>
            ) : (
              filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>

                  {/* STATUS CLICÁVEL */}
                  <td>
                    <select
                      value={u.status}
                      className={`status-select ${u.status}`}
                      onChange={(e) => updateStatus(u.id, e.target.value)}
                    >
                      <option value="active">Ativo</option>
                      <option value="inactive">Inativo</option>
                      <option value="pending">Pendente</option>
                    </select>
                  </td>

                  {/* AÇÕES */}
                  <td>
                    <button className="action-btn edit" onClick={() => openEditModal(u)}>
                      Editar
                    </button>

                    <button className="action-btn delete"
                      onClick={() => setDeleteModal(u)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL ADD / EDIT */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editing ? "Editar Usuário" : "Adicionar Usuário"}</h3>

            <div className="input-group">
              <label>Nome</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Digite o nome"
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Digite o e-mail"
              />
            </div>

            <div className="input-group">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="active">Ativo</option>
                <option value="inactive">Inativo</option>
                <option value="pending">Pendente</option>
              </select>
            </div>

            <div className="modal-actions">
              <button className="cancel" onClick={() => setModalOpen(false)}>
                Cancelar
              </button>

              <button className="save" onClick={saveUser}>
                {editing ? "Salvar Alterações" : "Adicionar Usuário"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DELETE */}
      {deleteModal && (
        <div className="modal-overlay">
          <div className="modal danger-modal">
            <h3>Excluir Usuário</h3>
            <p>Deseja realmente excluir <strong>{deleteModal.name}</strong>?</p>

            <div className="modal-actions">
              <button className="cancel" onClick={() => setDeleteModal(null)}>
                Cancelar
              </button>

              <button
                className="delete"
                onClick={() => {
                  setUsers(users.filter((u) => u.id !== deleteModal.id));
                  setDeleteModal(null);
                }}
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
