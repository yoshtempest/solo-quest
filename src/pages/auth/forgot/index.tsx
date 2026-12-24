import { useState } from "react";
import { useNavigate } from "react-router";
import AccountForm from "@/components/AccountForm";
import Email from "@/components/Email";
import ROUTES from "@/core/constants/routes";
import { usePopup } from "@/hooks/usePoppup";
import { requestPasswordReset } from "@/services/auth";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();
    const { open } = usePopup();
    const [email, setEmail] = useState("");

    return (
        <AccountForm
            title="Recuperar senha"
            submitLabel="Enviar link"
            onSubmit={async () => {
                await requestPasswordReset(email);
                open("Se este e-mail tiver uma conta, o link chega em alguns minutos");
                navigate(ROUTES.auth.login);
            }}
            footer={<button type="button" onClick={() => navigate(ROUTES.auth.login)}>Voltar</button>}
        >
            <Email value={email} onChange={setEmail} />
        </AccountForm>
    );
}
