import { Trash2 } from "lucide-react";
import api from "../../services/api";
import { useEffect, useState, useRef } from "react";
import "./style.css";

function Home() {
  const [users, setUsers] = useState([]);
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    const userFromApi = await api.get("/usuarios");
    setUsers(userFromApi.data);
  }

  async function creatUsers() {
    await api.post("/usuarios", {
      name: inputName.current.value,
      email: inputEmail.current.value,
      age: Number(inputAge.current.value),
    });

    getUsers();
  }

  async function deleteUser(id) {
    await api.delete(`/usuarios/${id}`);
    getUsers();
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input name="nome" type="text" placeholder="Nome" ref={inputName} />
        <input name="idade" type="number" placeholder="Idade" ref={inputAge} />
        <input name="email" type="email" placeholder="Email" ref={inputEmail} />
        <button type="button" onClick={creatUsers}>
          Enviar
        </button>
      </form>

      {users.map((users, index) => (
        <div key={index} className="card">
          <div>
            <p>
              <span>Nome: </span>
              {users.name}
            </p>
            <p>
              <span>Idade: </span>
              {users.age}
            </p>
            <p>
              <span>Email: </span>
              {users.email}
            </p>
          </div>

          <button className="excluir" onClick={() => deleteUser(users.id)}>
            <Trash2 />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
