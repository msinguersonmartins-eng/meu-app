import { useState } from "react";
import "./App.css";

type User = {
  id: string;
  name: string;
  email: string;
};

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState("");

  async function login() {
    try {
      const response = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);

        setMessage("✅ Login realizado");

        loadUsers();
      } else {
        setMessage("❌ Login inválido");
      }
    } catch (err) {
      setMessage("Erro no login");
    }
  }

  async function loadUsers() {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:3001/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    setUsers(data);
  }

  return (
    <div className="container">
      <h1>JWT Auth</h1>

      <div className="card">
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

        <button onClick={loadUsers}>Carregar usuários</button>

        <p>{message}</p>
      </div>

      <div className="users">
        {Array.isArray(users) &&
          users.map((u) => (
            <div className="user-card" key={u.id}>
              <strong>{u.name}</strong>
              <p>{u.email}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;