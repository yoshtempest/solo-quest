import { useEffect, useRef, useState } from "react";
import type { Scene } from "@/core/constants/campaign/story";
import styles from "./styles.module.css";

interface Props {
    scene: Scene;
    onClose: () => void;
}

/** Cena em tela cheia, um parágrafo por toque. */
export default function StoryScene({ scene, onClose }: Props) {
    const [shown, setShown] = useState(1);
    const nextRef = useRef<HTMLButtonElement>(null);
    const finished = shown >= scene.paragraphs.length;

    useEffect(() => {
        nextRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    }, [shown]);

    return (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={scene.title}>
            <div className={styles.content}>
                <h2>{scene.title}</h2>
                {scene.paragraphs.slice(0, shown).map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
                <button
                    ref={nextRef}
                    autoFocus
                    onClick={() => (finished ? onClose() : setShown(shown + 1))}
                >
                    {finished ? "Seguir em frente" : "Continuar"}
                </button>
                {!finished && (
                    <button className={styles.skip} onClick={onClose}>Pular</button>
                )}
            </div>
        </div>
    );
}
