import Modal from "@/components/Modal";
import type { Feeling } from "@/core/utils/volume";
import { usePlayer } from "@/hooks/usePlayer";

const OPTIONS: [Feeling, string][] = [
    ["facil", "Fácil: aumentar 10%"],
    ["certo", "Na medida: manter"],
    ["pesado", "Pesado: diminuir 10%"],
];

/** Pergunta de tempos em tempos se o treino acompanha a evolução do jogador. */
export default function VolumeCheck() {
    const { isVolumeDue, rateVolume } = usePlayer();
    if (!isVolumeDue) return null;

    return (
        <Modal title="Como estão os treinos?" onClose={() => rateVolume("certo")}>
            <h4>A resposta ajusta o volume de todas as missões.</h4>
            {OPTIONS.map(([feeling, label]) => (
                <button key={feeling} onClick={() => rateVolume(feeling)}>{label}</button>
            ))}
        </Modal>
    );
}
