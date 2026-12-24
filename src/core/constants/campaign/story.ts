export type Scene = {
  title: string;
  paragraphs: string[];
};

export const PROLOGUE: Scene = {
  title: "Prólogo: A Noite do Porão",
  paragraphs: [
    "Você tinha dezesseis anos e braços finos demais para o machado do seu pai.",
    "Eles vieram no primeiro inverno, sem gritar. Homens de cinza, com uma lista. O seu sobrenome estava nela.",
    "Sua mãe empurrou você para dentro do porão e pôs a Lia, sua irmã de seis anos, nos seus braços. \"Não deixe ela fazer barulho\", ela disse. Foi a última coisa que disse a você.",
    "Pelas frestas do assoalho, você ouviu seu pai pedir. Ele nunca tinha pedido nada a ninguém. Depois ouviu ele parar.",
    "Lia se soltou. Ela queria a mãe. Você segurou a mão dela com toda a força que tinha, e toda a força que tinha não foi suficiente.",
    "Você podia ter subido atrás dela. Suas pernas não se mexeram. Você ficou no escuro, com a mão ainda fechada, até o fogo apagar sozinho.",
    "Dez anos se passaram. Você tem Helena agora. Tem o Tomé, que acabou de fazer seis anos e ri igual à Lia.",
    "Esta manhã havia uma marca de cinza na sua porta. A lista voltou. E o nome nela é o seu.",
    "Desta vez, suas pernas vão se mexer.",
  ],
};

/** Uma entrada por capítulo, na mesma ordem de CHAPTERS. */
export const CHAPTER_SCENES: { opening: Scene; ending: Scene }[] = [
  {
    opening: {
      title: "Capítulo 1: Cinzas",
      paragraphs: [
        "Para achar quem fez a lista, você precisa voltar ao lugar onde ela foi lida pela primeira vez.",
        "A aldeia nunca foi reconstruída. Sua casa ainda está de pé pela metade, como alguém que esqueceu de cair.",
        "Na soleira há marcas de altura riscadas na madeira. A sua para nos dezesseis anos. A da Lia para nos seis.",
        "Você promete a Helena que volta antes da neve. Ela não responde. Ela sabe o que são promessas feitas antes da neve.",
      ],
    },
    ending: {
      title: "O Portador da Tocha",
      paragraphs: [
        "Varro está velho. Caído, ele olha para você sem raiva, tentando lembrar de que casa você é.",
        "\"Foram tantas\", ele diz. E essa é a pior coisa que alguém já lhe disse.",
        "Antes do fim, ele conta: não houve ódio. Houve uma cota. O Coletor exige famílias a cada inverno, e alguém precisa escrever os nomes.",
        "\"A menina\", você pergunta. \"A de seis anos.\" Varro demora. \"Ela não chorou. Ficou chamando por você.\"",
        "Você enterra o que sobrou da casa. Tira da soleira a tábua com as marcas e a leva nas costas.",
      ],
    },
  },
  {
    opening: {
      title: "Capítulo 2: A Mata sem Pássaros",
      paragraphs: [
        "As listas atravessam a mata pelas mãos de Irena, a Caçadora de Órfãos. É ela quem procura os que escaparam.",
        "Não há pássaros aqui. Eles aprenderam antes das pessoas.",
        "Nas árvores há sapatos pendurados, aos pares. Você só percebe na terceira noite que quase todos são pequenos.",
        "Você dorme pouco. Quando dorme, sua mão se fecha sozinha.",
      ],
    },
    ending: {
      title: "A Caçadora de Órfãos",
      paragraphs: [
        "Irena abaixa o arco antes de você. No pulso dela há a mesma marca de cinza que apareceu na sua porta.",
        "\"Eu também tive um porão\", ela diz. \"Eles me acharam. Perguntaram se eu preferia estar na lista ou carregar a lista.\"",
        "Você entende, e queria não entender. Uma noite diferente e o arco estaria na sua mão.",
        "Ela lhe entrega a lista deste inverno. São quarenta e uma famílias. Na última linha, com letra caprichada: Helena. Tomé.",
        "Falta um mês para a neve.",
      ],
    },
  },
  {
    opening: {
      title: "Capítulo 3: A Cidade que Ajoelhou",
      paragraphs: [
        "A cidade tem pão, música e lampiões acesos. Nenhuma família daqui jamais esteve em uma lista.",
        "É esse o acordo. Eles assinam os nomes dos outros e, em troca, os invernos passam ao largo.",
        "Na praça, uma mulher oferece sopa a você. Pergunta de onde você vem. Quando você responde, ela recolhe a tigela.",
        "Todos sabiam. Por dez anos você imaginou monstros. Eram vizinhos.",
      ],
    },
    ending: {
      title: "O Juiz",
      paragraphs: [
        "O juiz Oren guarda todas as listas, encadernadas em couro. Ele encontra a página da sua família sem precisar procurar.",
        "Ao lado de cada nome há um motivo. Ao lado dos seus pais: \"dívida\". Ao lado da Lia não há nada. Só um traço, como quem confere mercadoria.",
        "\"Era o preço para salvar uma cidade inteira\", ele diz. \"Você não faria o mesmo pelo seu filho?\"",
        "A pergunta fica com você por mais tempo do que os golpes dele.",
        "Você queima os livros na praça, em voz alta, nome por nome. Leva a noite toda. Ao amanhecer, algumas pessoas estão de pé. Então começa a nevar.",
      ],
    },
  },
  {
    opening: {
      title: "Capítulo 4: O Trono Oco",
      paragraphs: [
        "Sem as listas, o Coletor virá buscar pessoalmente. Entre a montanha dele e a sua casa há uma única estrada, e você está nela.",
        "Uma carta de Helena o alcança na subida. O Tomé perdeu um dente. Ele pergunta se você já é forte o bastante para voltar.",
        "Você responde no verso, com os dedos duros de frio: \"Quase\".",
        "O vento, lá em cima, tem a voz de gente que você conhece.",
      ],
    },
    ending: {
      title: "Epílogo: A Mão Aberta",
      paragraphs: [
        "O trono está vazio por dentro. O Coletor também. Ele não é um deus, nem um demônio. É um homem que um dia perdeu tudo e decidiu que o mundo devia sentir igual.",
        "\"Eu também não consegui segurar\", ele diz, no fim. Você sabe que é verdade. É por isso que dói.",
        "Você podia sentar ali. Ninguém mais tocaria na sua família. Bastaria uma lista pequena. O trono espera, paciente.",
        "Você põe sobre ele a tábua da soleira, com as marcas de altura, e desce a montanha.",
        "Não vai trazer a Lia de volta. Nada do que você ergueu, correu ou sangrou vai. Você carrega isso, e agora consegue carregar.",
        "Na porta de casa não há cinza. Tomé corre pela neve e agarra a sua mão. A sua mão, fechada há dez anos, se abre para segurar a dele.",
        "Na manhã seguinte você acorda antes do sol e treina. Não por medo. Porque há quem amar, e o inverno sempre volta.",
      ],
    },
  },
];
