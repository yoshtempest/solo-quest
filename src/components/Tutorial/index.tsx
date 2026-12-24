import { useState } from "react";
import { Backpack, Dumbbell, Flame, Swords } from "lucide-react";
import Modal from "@/components/Modal";
import styles from "./styles.module.css";

const STEPS = [
    {
        icon: Dumbbell,
        title: "Seu treino é o golpe",
        text: "Faça o exercício de verdade e some as repetições ou o tempo. Cada missão concluída é um golpe no inimigo. O botão ? mostra o movimento e permite trocar o exercício.",
    },
    {
        icon: Swords,
        title: "O inimigo revida",
        text: "A cada golpe ele contra-ataca. Use poções e uma habilidade por luta para aguentar. Se cair, é só levantar e tentar de novo.",
    },
    {
        icon: Backpack,
        title: "Fique mais forte",
        text: "Vitórias dão XP e itens. Distribua os pontos de nível no Perfil e equipe o que encontrar no Inventário. Cópias repetidas melhoram o equipamento ou viram moedas.",
    },
    {
        icon: Flame,
        title: "Mantenha a ofensiva",
        text: "Treine um pouco a cada dia para a ofensiva crescer. No Perfil, marque até 3 dias de descanso por semana: neles ela não se perde.",
    },
];

/** Explicação curta das regras, uma ideia por passo. */
export default function Tutorial({ onClose }: { onClose: () => void }) {
    const [step, setStep] = useState(0);
    const { icon: Icon, title, text } = STEPS[step];
    const isLast = step === STEPS.length - 1;

    return (
        <Modal title="Como jogar" onClose={onClose}>
            <div className={styles.step} aria-live="polite">
                <Icon size={56} className={styles.icon} />
                <h3>{title}</h3>
                <p>{text}</p>
            </div>
            <small className={styles.count}>{step + 1} de {STEPS.length}</small>
            <button onClick={() => (isLast ? onClose() : setStep(step + 1))}>
                {isLast ? "Começar" : "Continuar"}
            </button>
        </Modal>
    );
}
