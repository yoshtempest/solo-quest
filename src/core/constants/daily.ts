// Uma missão de cada grupo por dia.
const GROUPS: Mission[][] = [
    // Mobilidade
    [
        {
            id: "stretch",
            title: "Alongue-se",
            image: "stretching",
            total: 5,
            unit: "min",
            tasks: [
                "Alongamento lateral do pescoço",
                "Alongamento de braço cruzado no peito",
                "Panturrilha em pé (apoiado na parede)"
            ]
        },
        {
            id: "hips",
            title: "Solte o quadril",
            image: "stretching",
            total: 5,
            unit: "min",
            tasks: [
                "Círculos com o quadril para os dois lados",
                "Joelho ao peito, em pé",
                "Agachamento profundo sustentado"
            ]
        },
        {
            id: "spine",
            title: "Coluna livre",
            image: "stretching",
            total: 5,
            unit: "min",
            tasks: [
                "Gato e vaca em quatro apoios",
                "Postura da criança",
                "Rotação do tronco sentado"
            ]
        }
    ],
    // Cardio
    [
        {
            id: "run",
            title: "Corra",
            image: "run",
            total: 10,
            unit: "km",
            tasks: [
                "Corrida explosiva",
                "Corrida contínua (ritmo constante)",
                "Corrida intervalada"
            ]
        },
        {
            id: "walk",
            title: "Caminhada forte",
            image: "run",
            total: 10,
            unit: "km",
            tasks: [
                "Passo acelerado, sem correr",
                "Braços soltos acompanhando o passo",
                "Prefira um caminho com subidas"
            ]
        },
        {
            id: "jacks",
            title: "Polichinelo",
            image: "addicted",
            total: 150,
            unit: "rep",
            tasks: [
                "Ritmo constante",
                "Aterrisse com suavidade",
                "Divida em séries curtas"
            ]
        },
        {
            id: "knees",
            title: "Joelhos altos",
            image: "run",
            total: 10,
            unit: "min",
            tasks: [
                "Corra no lugar, joelhos na linha do quadril",
                "Contato rápido dos pés com o chão",
                "Alterne 30s forte e 30s leve"
            ]
        }
    ],
    // Core
    [
        {
            id: "abs",
            title: "Abdômen",
            image: "abs",
            total: 10,
            unit: "min",
            tasks: [
                "Abdominal tradicional",
                "Prancha",
                "Elevação de pernas deitado"
            ]
        },
        {
            id: "planche",
            title: "Prancha",
            image: "planche",
            total: 5,
            unit: "min",
            tasks: [
                "Prancha tradicional",
                "Prancha lateral",
                "Prancha alta"
            ]
        },
        {
            id: "legraise",
            title: "Elevação de pernas",
            image: "abs",
            total: 60,
            unit: "rep",
            tasks: [
                "Deitado, pernas estendidas",
                "Desça sem encostar no chão",
                "Lombar colada no chão"
            ]
        }
    ],
    // Superiores
    [
        {
            id: "pushup",
            title: "Flexão",
            image: "pushup",
            total: 100,
            unit: "rep",
            tasks: [
                "Flexão tradicional",
                "Flexão com pegada aberta",
                "Flexão diamante (pegada fechada)"
            ]
        },
        {
            id: "dips",
            title: "Dips no banco",
            image: "dips",
            total: 80,
            unit: "rep",
            tasks: [
                "Mãos apoiadas em um banco firme",
                "Desça até os cotovelos formarem 90°",
                "Suba sem travar os cotovelos"
            ]
        },
        {
            id: "wide",
            title: "Flexão aberta",
            image: "pushup2",
            total: 80,
            unit: "rep",
            tasks: [
                "Mãos além da largura dos ombros",
                "Desça de forma controlada",
                "Contraia o peito na subida"
            ]
        }
    ],
    // Inferiores
    [
        {
            id: "lower",
            title: "Inferiores",
            image: "lower",
            total: 100,
            unit: "rep",
            tasks: [
                "Elevação de panturrilha em pé",
                "Elevação de quadril (ponte)",
                "Avanço (passada) parado"
            ]
        },
        {
            id: "squat",
            title: "Agachamento",
            image: "squat",
            total: 100,
            unit: "rep",
            tasks: [
                "Agachamento tradicional",
                "Agachamento sumô",
                "Agachamento pausado (desce e fica 3s)"
            ]
        },
        {
            id: "lunge",
            title: "Avanço",
            image: "lower",
            total: 80,
            unit: "rep",
            tasks: [
                "Alterne as pernas",
                "Joelho de trás próximo ao chão",
                "Passada firme e estável"
            ]
        }
    ]
];

// embaralha a partir do dia: a mesma data sempre dá as mesmas missões
function hash(text: string) {
    let value = 2166136261;
    for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
    value = Math.imul(value ^ (value >>> 15), 2246822507);
    return (value ^ (value >>> 13)) >>> 0;
}

/** As cinco missões de um dia (YYYY-MM-DD). */
export function getDailyMissions(day: string): Mission[] {
    return GROUPS.map((group, index) => group[hash(`${day}:${index}`) % group.length]);
}
