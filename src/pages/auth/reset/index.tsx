import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import AccountForm from "@/components/AccountForm";
import Password from "@/components/Password";
import ROUTES from "@/core/constants/routes";
import { usePopup } from "@/hooks/usePoppup";
import { resetPassword } from "@/services/auth";

/** Aberta pelo link do e-mail, que traz o token depois do #. */
export default function ResetPasswordPage() {
    const navigate = useNavigate();
    const { open } = usePopup();
    const token = useLocation().hash.slice(1);
    const [password, setPassword] = useState("");

    if (!token) return <Navigate to={ROUTES.auth.forgot} replace />;

    return (
        <AccountForm
            title="Criar senha nova"
            submitLabel="Salvar senha"
            onSubmit={async () => {
                await resetPassword(token, password);
                open("Senha nova salva. Entre com ela");
                navigate(ROUTES.auth.login, { replace: true });
            }}
        >
            <Password value={password} onChange={setPassword} isNew />
        </AccountForm>
    );
}
