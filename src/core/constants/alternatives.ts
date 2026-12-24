import type { DemoId } from "@/core/constants/demos";
import type { Unit } from "@/core/utils/goal";

export type Alternative = {
  id: string;
  title: string;
  demo: DemoId;
  tasks: string[];
  /** Ajuste do volume em relação ao exercício original. */
  factor?: number;
  /** Medidas em que a troca faz sentido; sem isso, todas. */
  units?: Unit[];
};

/** Trocas para quem não tem o equipamento ou tem alguma limitação, pelo movimento original. */
export const ALTERNATIVES: Partial<Record<DemoId, Alternative[]>> = {
  pullup: [
    { id: "remada-mesa", title: "Remada na mesa", demo: "row", tasks: ["Deite sob uma mesa firme e segure a borda", "Puxe o peito até a mesa, corpo reto", "Dobre os joelhos para facilitar"] },
    { id: "flexao-joelhos", title: "Flexão de joelhos", demo: "pushup", tasks: ["Joelhos apoiados no chão", "Corpo reto dos joelhos à cabeça", "Desça de forma controlada"] },
  ],
  dips: [
    { id: "flexao-fechada", title: "Flexão fechada", demo: "pushup", tasks: ["Mãos na largura do peito", "Cotovelos próximos ao corpo", "Use os joelhos se precisar"] },
    { id: "flexao-parede", title: "Flexão na parede", demo: "wallPushup", tasks: ["Mãos na parede, na altura do peito", "Corpo reto, calcanhares no chão", "Afaste os pés para dificultar"] },
  ],
  pushup: [
    { id: "flexao-joelhos", title: "Flexão de joelhos", demo: "pushup", tasks: ["Joelhos apoiados no chão", "Corpo reto dos joelhos à cabeça", "Desça de forma controlada"] },
    { id: "flexao-parede", title: "Flexão na parede", demo: "wallPushup", tasks: ["Mãos na parede, na altura do peito", "Corpo reto, calcanhares no chão", "Afaste os pés para dificultar"] },
  ],
  plank: [
    { id: "prancha-joelhos", title: "Prancha de joelhos", demo: "plank", tasks: ["Antebraços e joelhos no chão", "Abdômen contraído", "Não deixe o quadril cair"] },
  ],
  crunch: [
    { id: "elevacao-alternada", title: "Elevação alternada", demo: "legRaise", tasks: ["Deitado, suba uma perna por vez", "Lombar colada no chão", "Mãos ao lado do corpo"] },
  ],
  legRaise: [
    { id: "abdominal-curto", title: "Abdominal curto", demo: "crunch", tasks: ["Suba só os ombros", "Não puxe o pescoço", "Expire na subida"] },
  ],
  squat: [
    { id: "cadeira", title: "Sentar e levantar", demo: "squat", tasks: ["Use uma cadeira firme", "Encoste de leve e levante", "Pés na largura dos ombros"] },
    { id: "ponte", title: "Ponte de glúteo", demo: "bridge", tasks: ["Deitado, pés no chão", "Suba o quadril e segure 1s", "Desça devagar"] },
  ],
  lunge: [
    { id: "ponte", title: "Ponte de glúteo", demo: "bridge", tasks: ["Deitado, pés no chão", "Suba o quadril e segure 1s", "Desça devagar"] },
    { id: "panturrilha", title: "Panturrilha em pé", demo: "calfRaise", factor: 1.5, tasks: ["Suba na ponta dos pés", "Pausa no topo", "Apoie-se na parede se precisar"] },
  ],
  jumpingJack: [
    { id: "polichinelo-sem-salto", title: "Polichinelo sem salto", demo: "jumpingJack", tasks: ["Abra uma perna por vez, sem saltar", "Braços acima da cabeça", "Ritmo constante"] },
  ],
  run: [
    { id: "caminhada", title: "Caminhada", demo: "run", units: ["km", "min"], tasks: ["Passo firme, sem correr", "Prefira um terreno plano", "Pare para descansar quando quiser"] },
    { id: "marcha", title: "Marcha no lugar", demo: "run", units: ["rep", "min"], tasks: ["Suba um joelho por vez, sem saltar", "Apoie-se em uma cadeira se precisar", "Ritmo constante"] },
  ],
  kick: [
    { id: "joelhada", title: "Elevação de joelho", demo: "run", tasks: ["Em pé, suba um joelho por vez", "Apoie-se em uma parede se precisar", "Desça com controle"] },
  ],
  punch: [
    { id: "soco-sentado", title: "Socos sentado", demo: "punch", tasks: ["Sentado, costas retas", "Alterne os braços", "Ombros relaxados"] },
  ],
};

/** Exercício escolhido para cada movimento original, pelo id. */
export type Swaps = Partial<Record<DemoId, string>>;
