import { useState, type FormEvent } from "react";
import { UserX } from "lucide-react";
import Modal from "@/components/Modal";
import Password from "@/components/Password";
import { usePopup } from "@/hooks/usePoppup";
import { useUser } from "@/hooks/useUser";

export default function DeleteAccount() {
    const { deleteAccount } = useUser();
    const { open } = usePopup();
    const [isOpen, setIsOpen] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        try {
            await deleteAccount(password);
            open("Conta excluída");
        } catch (reason) {
            setError(reason instanceof Error ? reason.message : "Algo deu errado");
        }
    }

    return (
        <>
            <button onClick={() => setIsOpen(true)}>
                <div className="rowContainer">
                    <UserX />
                    Excluir conta
                </div>
            </button>
            {isOpen && (
                <Modal title="Excluir conta" onClose={() => setIsOpen(false)}>
                    <h4>
                        A conta e o progresso guardado nela são apagados para sempre. O progresso deste
                        aparelho continua aqui.
                    </h4>
                    <form onSubmit={handleSubmit}>
                        <Password value={password} onChange={setPassword} />
                        <h4 role="alert">{error}</h4>
                        <button type="submit">Excluir para sempre</button>
                    </form>
                </Modal>
            )}
        </>
    );
}
