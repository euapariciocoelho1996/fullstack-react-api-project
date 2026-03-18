import { useState } from "react";
import { Trash2 } from "lucide-react";
import "./style.css";

function Home() {
  // const [users, setUsers] = useState([]);

  const users = [
    {
      id: 1,
      nome: "João Silva",
      idade: 25,
      email: "joao@email.com",
    },
    {
      id: 2,
      nome: "Maria Souza",
      idade: 30,
      email: "maria@email.com",
    },
    {
      id: 3,
      nome: "Carlos Lima",
      idade: 22,
      email: "carlos@email.com",
    },
  ];

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input name="nome" type="text" placeholder="Nome" />
        <input name="idade" type="number" placeholder="Idade" />
        <input name="email" type="email" placeholder="Email" />
        <button type="button">Enviar</button>
      </form>

      {users.map((user, index) => (
        <div key={index}>
          <div>
            <p>{user.nome}</p>
            <p>{user.idade}</p>
            <p>{user.email}</p>
          </div>

          <button>
            <Trash2 />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
