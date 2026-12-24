import Modal from "@/components/Modal";
import { FITNESS_LEVELS } from "@/core/utils/fitness";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

/** Escolha do condicionamento, que define o volume de todas as missões. */
export default function FitnessPicker({ onClose }: { onClose: () => void }) {
    const { fitness, setFitness, volumeFactor } = usePlayer();
    const selected = fitness ?? "iniciante";

    return (
        <Modal
            title="Qual é o seu condicionamento?"
            onClose={() => {
                // fechar sem escolher vale como iniciante, a opção mais segura
                setFitness(selected);
                onClose();
            }}
        >
            {FITNESS_LEVELS.map(level => (
                <button
                    key={level.id}
                    className={`${styles.level} ${level.id === selected ? styles.selected : ""}`}
                    aria-pressed={level.id === selected}
                    onClick={() => {
                        setFitness(level.id);
                        onClose();
                    }}
                >
                    <strong>{level.name}</strong>
                    <small>{level.hint}</small>
                </button>
            ))}
            {volumeFactor !== 1 && (
                <small>Seu volume está em {Math.round(volumeFactor * 100)}% do padrão deste nível.</small>
            )}
            <small>
                Aqueça antes, descanse entre as séries e pare se sentir dor, tontura ou falta de ar.
                Se você tem alguma condição de saúde, fale com um médico antes de começar.
            </small>
        </Modal>
    );
}
