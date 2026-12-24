import character from "@/assets/character.svg";
import { register } from "@/services/auth";
import { Link, useNavigate } from "react-router";
import ROUTES from "@/core/constants/routes";
import { User } from "lucide-react";
import Email from "@/components/Email";
import Password from "@/components/Password";
import styles from "./styles.module.css";
import { useState } from "react";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            await register(email, username, password);
            navigate(ROUTES.auth.login);
        } catch {
            alert("Erro ao cadastrar usuário");
        }
    }
    return (
        <div className="page">
            <h1>Cadastro</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username</label>
                    <div className="inputContainer">
                        <User />
                        <input
                            className="formInput"
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Digite seu nome"
                            onChange={(e) => setUsername(e.target.value)}
                            required 
                        />
                    </div>
                    <hr />
                </div>
                <Email value={email} onChange={setEmail} />
                <Password value={password} onChange={setPassword} />
                <h3 className={styles.haveAccount}>
                    - Já possui uma conta?
                    <Link to={ROUTES.auth.login}>Faça Login</Link>
                </h3>
                <img
                src={character}
                alt="character"
                className="character"
                />
                <button type="submit">Enviar</button>
            </form>
        </div>
    )
} 