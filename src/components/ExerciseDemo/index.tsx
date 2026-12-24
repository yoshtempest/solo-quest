import { useState } from "react";
import { CircleHelp } from "lucide-react";
import Modal from "@/components/Modal";
import { DEMOS, type Demo, type DemoId, type Pose } from "@/core/constants/demos";
import type { Unit } from "@/core/utils/goal";
import { getAlternatives } from "@/core/utils/swap";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

interface Props {
    mission: { title: string; demo: DemoId; original?: DemoId; unit: Unit; tasks: string[] };
}

/** Botão de ajuda que abre o movimento animado, as orientações e as trocas do exercício. */
export default function ExerciseDemo({ mission }: Props) {
    const { title, demo, tasks, unit, original } = mission;
    const { swapExercise } = usePlayer();
    const [isOpen, setIsOpen] = useState(false);
    const alternatives = getAlternatives(original ?? demo, unit).filter(item => item.title !== title);

    return (
        <>
            <button
                className={styles.help}
                aria-label={`Ver como fazer: ${title}`}
                onClick={() => setIsOpen(true)}
            >
                <CircleHelp size={20} />
            </button>
            {isOpen && (
                <Modal title={title} onClose={() => setIsOpen(false)}>
                    <StickFigure title={title} demo={DEMOS[demo]} />
                    <ol className={styles.tasks}>
                        {tasks.map(task => <li key={task}>{task}</li>)}
                    </ol>
                    <small>
                        Divida em séries e descanse cerca de 60 segundos entre elas.
                        Pare se sentir dor, tontura ou falta de ar.
                    </small>
                    {(original || alternatives.length > 0) && (
                        <div className={styles.swaps}>
                            <h4>Não dá para fazer este? Troque em todas as missões:</h4>
                            {alternatives.map(item => (
                                <button key={item.id} onClick={() => swapExercise(original ?? demo, item.id)}>
                                    {item.title}
                                </button>
                            ))}
                            {original && (
                                <button onClick={() => swapExercise(original)}>Voltar ao original</button>
                            )}
                        </div>
                    )}
                </Modal>
            )}
        </>
    );
}

const limbs = ({ neck, hip, legs, arms }: Pose) => [
    [neck, hip],
    ...legs.map(leg => [hip, ...leg]),
    ...arms.map(arm => [neck, ...arm]),
].map(points => points.join(" "));

function StickFigure({ title, demo }: { title: string; demo: Demo }) {
    const { from, to, seconds, prop } = demo;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = limbs(to);

    const animate = (attribute: string, a: string | number, b: string | number) => !still && (
        <animate
            attributeName={attribute}
            values={`${a};${b};${a}`}
            dur={`${seconds}s`}
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
            repeatCount="indefinite"
        />
    );

    return (
        <svg className={styles.figure} viewBox="0 0 120 100" role="img" aria-label={`Movimento: ${title}`}>
            <line x1="4" y1="93" x2="116" y2="93" className={styles.ground} />
            {prop && (
                <line x1={prop[0][0]} y1={prop[0][1]} x2={prop[1][0]} y2={prop[1][1]} className={styles.prop} />
            )}
            {/* sem animação, a pose final aparece como sombra */}
            {still && target.map(points => (
                <polyline key={points} points={points} className={styles.ghost} />
            ))}
            {limbs(from).map((points, index) => (
                <polyline key={index} points={points}>
                    {animate("points", points, target[index])}
                </polyline>
            ))}
            <circle cx={from.head[0]} cy={from.head[1]} r="7">
                {animate("cx", from.head[0], to.head[0])}
                {animate("cy", from.head[1], to.head[1])}
            </circle>
        </svg>
    );
}
