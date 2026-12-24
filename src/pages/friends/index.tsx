import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Check, Copy, UserPlus, X } from "lucide-react";
import ReturnHome from "@/components/ReturnHome";
import ROUTES from "@/core/constants/routes";
import { usePopup } from "@/hooks/usePoppup";
import { useUser } from "@/hooks/useUser";
import { hasAccounts } from "@/services/api";
import { acceptFriend, getFriends, inviteFriend, removeFriend, type Friends } from "@/services/friends";
import styles from "./styles.module.css";

export default function FriendsPage() {
    const { user } = useUser();
    const navigate = useNavigate();

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>Amigos</h2>
            </div>
            {user ? <FriendList userId={user.id} /> : (
                <>
                    <h4 className="textCenter">
                        {hasAccounts
                            ? "Entre na sua conta para comparar a semana de treino com seus amigos."
                            : "As contas ainda não estão disponíveis, e os amigos dependem delas."}
                    </h4>
                    {hasAccounts && <button onClick={() => navigate(ROUTES.auth.login)}>Entrar na conta</button>}
                </>
            )}
        </div>
    );
}

function FriendList({ userId }: { userId: string }) {
    const { open } = usePopup();
    const [friends, setFriends] = useState<Friends | null>(null);
    const [error, setError] = useState("");
    const [code, setCode] = useState("");

    const load = useCallback(() => getFriends().then(
        list => {
            setFriends(list);
            setError("");
        },
        reason => setError(reason instanceof Error ? reason.message : "Algo deu errado")
    ), []);

    useEffect(() => {
        void load();
    }, [load]);

    /** Executa a ação, avisa e atualiza a lista. */
    async function run(action: Promise<void>, message: string) {
        try {
            await action;
            open(message);
            await load();
            return true;
        } catch (reason) {
            open(reason instanceof Error ? reason.message : "Algo deu errado");
            return false;
        }
    }

    async function handleInvite(event: FormEvent) {
        event.preventDefault();
        if (await run(inviteFriend(code), "Pedido enviado")) setCode("");
    }

    async function copyCode(text: string) {
        try {
            await navigator.clipboard.writeText(text);
            open("Código copiado");
        } catch {
            open("Não deu para copiar. Selecione o código e copie");
        }
    }

    if (error) {
        return (
            <>
                <h4 role="alert">{error}</h4>
                <button onClick={() => void load()}>Tentar de novo</button>
            </>
        );
    }
    if (!friends) return <h4>Carregando…</h4>;

    return (
        <div className={styles.layout}>
            <section className={styles.section}>
                <h3>Ranking da semana</h3>
                <ol className={styles.list}>
                    {friends.ranking.map((player, index) => (
                        <li key={player.id} className={`${styles.row} ${player.id === userId ? styles.me : ""}`}>
                            <strong className={styles.position}>{index + 1}º</strong>
                            <div className={styles.text}>
                                <strong>{player.username}</strong>
                                <small>Nível {player.level}</small>
                            </div>
                            <strong>{player.weekXp.toLocaleString("pt-BR")} XP</strong>
                            {player.id !== userId && (
                                <button
                                    className={`iconButton ${styles.icon}`}
                                    aria-label={`Desfazer amizade com ${player.username}`}
                                    onClick={() => {
                                        if (window.confirm(`Desfazer a amizade com ${player.username}?`)) {
                                            void run(removeFriend(player.id), "Amizade desfeita");
                                        }
                                    }}
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </li>
                    ))}
                </ol>
                <small>Conta o XP de segunda a domingo. Zera toda semana.</small>
            </section>

            <section className={styles.section}>
                <h3>Seu código</h3>
                <button className={styles.code} aria-label={`Copiar código ${friends.code}`} onClick={() => copyCode(friends.code)}>
                    {friends.code} <Copy size={18} />
                </button>
                <small>Quem tiver o código pode pedir para ser seu amigo.</small>

                <form className={styles.form} onSubmit={handleInvite}>
                    <input
                        className={styles.input}
                        aria-label="Código do amigo"
                        placeholder="Código do amigo"
                        autoComplete="off"
                        autoCapitalize="characters"
                        maxLength={12}
                        value={code}
                        onChange={event => setCode(event.target.value)}
                        required
                    />
                    <button type="submit" className={styles.add}><UserPlus size={18} /> Pedir</button>
                </form>

                {friends.requests.length > 0 && <h3>Pedidos recebidos</h3>}
                {friends.requests.map(player => (
                    <div key={player.id} className={styles.row}>
                        <strong className={styles.text}>{player.username}</strong>
                        <button
                            className={`iconButton ${styles.icon}`}
                            aria-label={`Aceitar ${player.username}`}
                            onClick={() => void run(acceptFriend(player.id), `Você e ${player.username} agora são amigos`)}
                        >
                            <Check size={20} />
                        </button>
                        <button
                            className={`iconButton ${styles.icon}`}
                            aria-label={`Recusar ${player.username}`}
                            onClick={() => void run(removeFriend(player.id), "Pedido recusado")}
                        >
                            <X size={20} />
                        </button>
                    </div>
                ))}

                {friends.sent.length > 0 && <h3>Esperando resposta</h3>}
                {friends.sent.map(player => (
                    <div key={player.id} className={styles.row}>
                        <strong className={styles.text}>{player.username}</strong>
                        <button
                            className={`iconButton ${styles.icon}`}
                            aria-label={`Cancelar pedido para ${player.username}`}
                            onClick={() => void run(removeFriend(player.id), "Pedido cancelado")}
                        >
                            <X size={20} />
                        </button>
                    </div>
                ))}
            </section>
        </div>
    );
}
