import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { User } from "lucide-react";
import AccountForm from "@/components/AccountForm";
import Email from "@/components/Email";
import Password from "@/components/Password";
import ROUTES from "@/core/constants/routes";
import { useUser } from "@/hooks/useUser";
import { register } from "@/services/auth";
import styles from "./styles.module.css";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { login } = useUser();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <AccountForm
            title="Cadastro"
            submitLabel="Criar conta"
            onSubmit={async () => {
                await register(email, username, password);
                await login(email, password);
                navigate(ROUTES.home);
            }}
        >
            <div>
                <label htmlFor="username">Nome</label>
                <div className="inputContainer">
                    <User />
                    <input
                        className="formInput"
                        type="text"
                        id="username"
                        name="username"
                        autoComplete="nickname"
                        placeholder="Como quer ser chamado"
                        minLength={2}
                        maxLength={20}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <hr />
            </div>
            <Email value={email} onChange={setEmail} />
            <Password value={password} onChange={setPassword} isNew />
            <h3 className={styles.haveAccount}>
                - Já possui uma conta?{" "}
                <Link to={ROUTES.auth.login}>Faça Login</Link>
            </h3>
        </AccountForm>
    )
}
