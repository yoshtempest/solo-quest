import { Lock } from "lucide-react";
import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import { useState } from "react";
import styles from "./styles.module.css";


interface Props {
    value: string;
    onChange: (value: string) => void;
    /** Senha sendo criada, e não digitada para entrar. */
    isNew?: boolean;
}
export default function Password({ value, onChange, isNew = false }: Props) {
    const [hidePassword, setHidePassword] = useState<boolean>(true);
    return (
        <div>
            <label htmlFor="password">Senha</label>
            <div className="inputContainer">
                <Lock />
                <input
                className="formInput"
                type={hidePassword ? "password" : "text"}
                id="password"
                name="password"
                autoComplete={isNew ? "new-password" : "current-password"}
                minLength={isNew ? 8 : undefined}
                placeholder={isNew ? "Pelo menos 8 caracteres" : "Digite sua senha"}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required />
                <button
                    type="button"
                    className={`iconButton ${styles.eyeicon}`}
                    aria-label={hidePassword ? "Mostrar senha" : "Esconder senha"}
                    onClick={() => setHidePassword(!hidePassword)}
                >
                    {hidePassword ? <Eye /> : <EyeOff />}
                </button>
            </div>
            <hr />
        </div>
    );
}
