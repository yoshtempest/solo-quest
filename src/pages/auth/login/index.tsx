import { useState } from "react";
import { Link, useNavigate } from "react-router";
import AccountForm from "@/components/AccountForm";
import Password from "@/components/Password";
import Email from "@/components/Email";
import ROUTES from "@/core/constants/routes";
import { useUser } from "@/hooks/useUser";
import styles from "./styles.module.css";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useUser();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <AccountForm
            title="Login"
            submitLabel="Entrar"
            onSubmit={async () => {
                await login(email, password);
                navigate(ROUTES.home);
            }}
            footer={
                <>
                    <div className="rowContainer">
                        <hr className={styles.lowHr} />
                        <h2 className={styles.spacingRow}>Ou</h2>
                        <hr className={styles.lowHr} />
                    </div>
                    <button type="button" onClick={() => navigate(ROUTES.auth.register)}>Cadastre-se</button>
                    <button type="button" onClick={() => navigate(ROUTES.home)}>Jogar sem conta</button>
                </>
            }
        >
            <Email value={email} onChange={setEmail} />
            <Password value={password} onChange={setPassword} />
            <Link to={ROUTES.auth.forgot} className={styles.forgot}>Esqueci minha senha</Link>
        </AccountForm>
    )
}
