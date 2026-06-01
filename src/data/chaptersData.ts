import { Chapter } from "../types";

export const defaultChapters: Chapter[] = [
  {
    id: 1,
    title: "Introdução e Conceitos Fundamentais",
    subtitle: "O que são os Direitos Humanos, sua fundamentação filosófica e suas características.",
    category: "Fundamentos",
    estimatedTime: "25 min",
    difficulty: "Fácil",
    sections: [
      {
        id: "ch1_sec1",
        title: "1.1 Conceito Básicos de Direitos Humanos",
        content: `Os **Direitos Humanos** representam um conjunto de direitos fundamentais indispensáveis para garantir uma vida digna a todo e qualquer ser humano, sem distinção de raça, cor, gênero, idioma, religião, opinião política, origem nacional ou social.

A ideia central é que **todo indivíduo possui dignidade inerente**, que não depende de concessão do Estado ou de merecimento pessoal. Distingue-se teologicamente três termos frequentemente confundidos:

1. **Direitos Humanos:** Utilizado no plano internacional, refere-se aos direitos consagrados em tratados e declarações globais.
2. **Direitos Fundamentais:** Refere-se aos direitos humanos que foram internalizados e positivados na ordem constitucional de um Estado específico (por exemplo, na Constituição Federal de 1988).
3. **Direitos do Homem:** Uma expressão de cunho jusnaturalista, que refere-se a direitos anteriores à própria sociedade e ao Estado, válidos em qualquer tempo, independente de positivação jurídica.`,
        extraTip: "⚠️ **DICA DE CONCURSO:** A diferença entre Direitos Humanos e Direitos Fundamentais é essencialmente espacial/formal. O primeiro atua na órbita internacional; o segundo vigora no âmbito do direito interno constitucional de um país."
      },
      {
        id: "ch1_sec2",
        title: "1.2 A Dignidade da Pessoa Humana",
        content: `A **Dignidade da Pessoa Humana** é a trave mestra, o princípio matriz de todo o ordenamento jurídico de direitos humanos. No Brasil, ela foi consagrada pelo constituinte de 1988 como um dos fundamentos da República Federativa do Brasil (Artigo 1º, inciso III da CF/88).

Conforme ensina a doutrina, o ser humano deve ser sempre tratado como um **fim em si mesmo**, e nunca como mero meio ou instrumento para consecução de objetivos estatais ou de terceiros (o mandamento kantiano da dignidade). 

A dignidade possui duas dimensões essenciais:
* **Dimensão Negativa:** O Estado deve abster-se de atos que ofendam a integridade física, moral ou psíquica do indivíduo (exemplo: proibição da tortura).
* **Dimensão Positiva:** O Estado deve agir ativamente para garantir as condições mínimas de existência material justa (prestações de saúde, educação, moradia).`,
        extraTip: "💡 **CONCEITO CHAVE:** A dignidade não se perde pelo cometimento de atos ilícitos ou crimes. Ela é inerente à condição existencial humana, o que justifica a proteção dos direitos fundamentais mesmo para indivíduos em privação de liberdade."
      },
      {
        id: "ch1_sec3",
        title: "1.3 Características de Direitos Humanos",
        content: `Os direitos humanos possuem características próprias que os diferenciam de outras categorias jurídicas. As mais cobradas em exames e cobradas na literatura acadêmica são:

* **Universalidade:** Pertencem a todos os seres humanos, indistintamente.
* **Historicidade:** Não surgiram de uma só vez. São fruto de conquistas e lutas sociais ao longo do tempo.
* **Indivisibilidade / Interdependência:** Todos os direitos (civis, políticos, sociais, econômicos) formam um bloco indissociável. Nenhum direito tem prioridade absoluta sobre o outro.
* **Inalienabilidade:** Não podem ser vendidos, transferidos ou negociados mercantilmente.
* **Irrenunciabilidade:** O indivíduo não pode voluntariamente abrir mão de sua condição de titular de direitos humanos.
* **Vedação ao Retrocesso (*Efeito Cliquet*):** Uma vez conquistado e garantido um direito, o Estado não pode simplesmente extingui-lo ou reduzir sua proteção sem contrapartidas proporcionais.`,
        extraTip: "📚 **GLOSSÁRIO:** O *Efeito Cliquet* (ou princípio da proibição do retrocesso social) inspira-se no alpinismo, onde o mosquetão que desliza em uma corda só sobe, mas não permite a queda, garantindo que o progresso social seja irreversível."
      }
    ],
    quiz: [
      {
        id: "ch1_q1",
        question: "Qual característica dos direitos humanos determina que eles não podem ser objeto de comércio ou transferência financeira?",
        options: [
          "Universalidade",
          "Inalienabilidade",
          "Irrenunciabilidade",
          "Historicidade"
        ],
        correctAnswer: 1,
        explanation: "A Inalienabilidade impede que os direitos humanos sejam alienados (vendidos, doados, transferidos). Eles estão fora do comércio de mercadorias. A Irrenunciabilidade significa que o próprio titular não pode abrir mão; a Universalidade garante que se aplicam a todos."
      },
      {
        id: "ch1_q2",
        question: "Assinale a alternativa que descreve corretamente a distinção comum entre 'Direitos Humanos' e 'Direitos Fundamentais':",
        options: [
          "Direitos Humanos são apenas para estrangeiros, e Fundamentais para nativos.",
          "Direitos Fundamentais pertencem aos direitos de primeira geração; Direitos Humanos aos de segunda.",
          "Direitos Humanos situam-se na ordem internacional de proteção, enquanto Direitos Fundamentais são positivados nas constituições nacionais.",
          "Não há diferença teórica ou prática entre os termos no direito contemporâneo."
        ],
        correctAnswer: 2,
        explanation: "Os Direitos Humanos referem-se à proteção no âmbito internacional (tratados, convenções). Ao serem inseridos e garantidos pela constituição interna de um país, passam a ser chamados de Direitos Fundamentais."
      },
      {
        id: "ch1_q3",
        question: "O conceito doutrinário conhecido como 'Efeito Cliquet' está diretamente associado a qual princípio dos Direitos Humanos?",
        options: [
          "Princípio da Relatividade",
          "Princípio da Proibição do Retrocesso",
          "Inalienabilidade absoluta",
          "Princípio da Soberania Nacional"
        ],
        correctAnswer: 1,
        explanation: "O 'Efeito Cliquet' é a metáfora francesa para o princípio da vedação/proibição do retrocesso. Ele impede que as conquistas democráticas e sociais já positivadas na proteção humana sejam revogadas ou suprimidas."
      }
    ],
    cases: [
      {
        id: "ch1_case1",
        title: "Caso do Mínimo Existencial vs. Reserva do Possível",
        description: "Em um município brasileiro de médio porte, uma associação de moradores aciona a justiça exigindo o fornecimento imediato de tratamento de alta complexidade para crianças portadoras de uma doença rara. O município alega em sua defesa a 'Reserva do Possível', afirmando que não possui dotação orçamentária para custear o tratamento sob o risco de comprometer as verbas da educação primária e saneamento básico de dezenas de milhares de habitantes.",
        question: "Se você fosse o juiz da causa, à luz dos conceitos fundantes da Dignidade da Pessoa Humana, qual critério de ponderação seria juridicamente mais adequado?",
        options: [
          "Dar ganho de causa cego ao Município, pois as decisões orçamentárias pertencem exclusivamente ao Poder Executivo e a reserva do possível é absoluta.",
          "Determinar o fornecimento do tratamento se ficar demonstrado que a ausência do medicamento destrói o 'mínimo existencial' da criança, pois a dignidade da pessoa humana prevalece sobre justificativas financeiras puramente formais.",
          "Determinar a prisão do Prefeito por descumprimento de direitos de terceira dimensão.",
          "Julgar que, por serem inalienáveis, os direitos das pessoas com doenças raras não se aplicam aos municípios, apenas à União Federal."
        ],
        correctAnswer: 1,
        explanation: "A jurisprudência contemporânea (inclusive do STF) aponta que a cláusula da 'reserva do possível' não pode ser oposta à garantia do 'mínimo existencial', que é o núcleo irredutível da dignidade humana necessário à sobrevivência física com o mínimo de decência."
      }
    ],
    flashcards: [
      {
        id: "ch1_fc1",
        category: "Conceitos",
        front: "O que é 'Efeito Cliquet'?",
        back: "É a denominação teórica do princípio da proibição do retrocesso, impedindo o enfraquecimento de patamares de direitos já alcançados."
      },
      {
        id: "ch1_fc2",
        category: "Dignidade",
        front: "Qual o sentido kantiano de dignidade?",
        back: "O ser humano deve ser tratado sempre como um FIM em si mesmo, nunca como MEIO (ou mero objeto) para interesses estatais ou de terceiros."
      },
      {
        id: "ch1_fc3",
        category: "Características",
        front: "Diferença entre Inalienabilidade e Irrenunciabilidade:",
        back: "Inalienável significa que o direito não pode ser comercializado ou transferido. Irrenunciável significa que o indivíduo não pode abrir mão dele por vontade própria."
      }
    ]
  },
  {
    id: 2,
    title: "Evolução Histórica e Gerações de Direitos",
    subtitle: "A trajetória dos direitos no tempo: do Cilindro de Ciro às dimensões tecnológicas contemporâneas.",
    category: "História",
    estimatedTime: "30 min",
    difficulty: "Médio",
    sections: [
      {
        id: "ch2_sec1",
        title: "2.1 Marcos Históricos Iniciais",
        content: `A história dos direitos humanos é uma narrativa de lutas sociais contra o arbítrio e a opressão. Embora as noções contemporâneas tenham surgido na Modernidade, alguns marcos históricos são notáveis:

1. **Cilindro de Ciro (539 a.C.):** Considerado por muitos como a primeira declaração de direitos humanos da história. Após conquistar a Babilônia, o rei Ciro, o Grande, libertou os escravos locais, declarou a liberdade religiosa e estabeleceu a igualdade racial.
2. **Magna Carta de 1215:** Assinada pelo Rei João Sem-Terra na Inglaterra medieval. Limitou o poder absolutista dos reis, criando óbices contra expropriações ilegais e estabelecendo o embrião do *Due Process of Law* (Devido Processo Legal), com a exigência de julgamento justo por pares.
3. **Petição de Direitos (1628) e Habeas Corpus Act (1679):** Consolidação do poder parlamentar britânico contra abusos da Coroa e da liberdade de locomoção corporal contra prisões arbitrárias.`,
        extraTip: "📍 **ATENÇÃO:** Esses documentos históricos iniciais não eram de aplicação 'universal'. Eles se destinavam à liberdade de grupos específicos (barões, nobres, cidadãos ingleses livres), sem estendê-la a toda a humanidade ou às mulheres e escravos."
      },
      {
        id: "ch2_sec2",
        title: "2.2 As Declarações Liberais do Século XVIII",
        content: `No fim do século XVIII ocorrem as grandes revoluções em prol do **Iluminismo e do Liberalismo**. Elas geraram as primeiras declarações com verdadeiro escopo universalista e abstrato:

* **Declaração de Independência dos EUA (1776):** Afirmou que todos os homens são criados iguais e dotados pelo Criador de direitos inalienáveis, entre os quais a Vida, a Liberdade e a busca pela Felicidade.
* **Declaração dos Direitos do Homem e do Cidadão (Revolução Francesa, 1789):** Proclamou os ideais de *Liberté, Égalité, Fraternité*. Definiu a igualdade Civil de todos perante a Lei, a soberania popular, a presunção de inocência criminal e a proteção inviolável do patrimônio e propriedade privada.`,
        extraTip: "⚠️ **CRÍTICA HISTÓRICA:** Apesar do texto genérico em prol dos 'homens', as declarações liberais eram excludentes. Exemplo disso foi a repressão às lutas femininas (Olympe de Gouges, autora da Declaração dos Direitos da Mulher e da Cidadã, foi guilhotinada em 1793) e a manutenção da escravidão nas colônias."
      },
      {
        id: "ch2_sec3",
        title: "2.3 As Gerações ou Dimensões dos Direitos Humanos",
        content: `A doutrina costuma dividir os direitos humanos em **gerações** (ou, mais modernamente preferido, **dimensões**, para afastar a falsa ideia de que uma fase extingue a fase anterior, posto que se acumulam):

* **Primeira Dimensão (Liberdades Negativas):** Focada nas liberdades individuais civis e políticas. Exige uma **abstenção do Estado** (*não fazer*). Surgiram nas revoluções liberais do Século XVIII. Direitos principais: vida, liberdade, propriedade, voto, liberdade de expressão.
* **Segunda Dimensão (Direitos Sociais / Igualdades Positivas):** Focada em direitos econômicos, sociais e culturais. Exige uma **prestação do Estado** (*fazer* por meios de políticas públicas). Consolidados no início do Século XX com as constituições de Weimar (Alemanha, 1919) e do México (1917). Direitos: saúde, educação, trabalho digno, previdência social.
* **Terceira Dimensão (Direitos de Fraternidade ou Solidariedade):** Voltada aos direitos transindividuais, coletivos ou difusos. Interesses gerais da humanidade. Direitos: meio ambiente ecologicamente equilibrado, desenvolvimento, paz, defesa do consumidor.
* **Quarta e Quinta Dimensões:** Para os autores modernos (como Paulo Bonavides), a Quarta dimensão protege o pluralismo democrático, o direito à informação e a modulação biogenética. A Quinta dimensão salvaguarda a paz mundial.`,
        extraTip: "💡 **DICA DE LINGUAGEM CODIFICADA:** Lembre-se do lema da Revolução Francesa para fixar as 3 primeiras dimensões: Liberdade (1ª Dimensão), Igualdade (2ª Dimensão) e Fraternidade (3ª Dimensão)."
      }
    ],
    quiz: [
      {
        id: "ch2_q1",
        question: "Assinale as chamadas constituições históricas precursoras na positivação sistêmica dos direitos de segunda dimensão (sociais e econômicos):",
        options: [
          "Constituição dos EUA de 1787 e Constituição Francesa de 1791.",
          "Constituição Mexicana de 1917 e Constituição Alemã de Weimar de 1919.",
          "Magna Carta de 1215 e Declaração de Direitos da Virgínia de 1776.",
          "Constituição Imperial Brasileira de 1824 e a Carta del Lavoro de 1927."
        ],
        correctAnswer: 1,
        explanation: "Os direitos de segunda dimensão (direitos sociais, prestacionais) ganharam tração constitucional explícita no início do Século XX, representados primariamente pelas Constituições do México (1917) e da República de Weimar na Alemanha (1919)."
      },
      {
        id: "ch2_q2",
        question: "Por que a doutrina contemporânea prefere falar em 'Dimensões' em vez de 'Gerações' de Direitos Humanos?",
        options: [
          "Porque os direitos humanos só se aplicam em esferas tridimensionais físicas.",
          "Para destacar que os novos direitos substituem e inutilizam os direitos criados nas fases anteriores.",
          "Para evitar a ideia de sucessão cronológica excludente, reforçando que as novas classes de direitos se agregam de modo integrativo e cumulativo.",
          "Nenhuma das opções anteriores está correta."
        ],
        correctAnswer: 2,
        explanation: "O termo 'gerações' dá a falsa impressão de que a nova geração substitui e aposenta a velha. O termo 'dimensões' demonstra cumulatividade, mostrando que as conquistas anteriores continuam vigentes e se integram às novas."
      },
      {
        id: "ch2_q3",
        question: "Qual das alternativas abaixo representa um direito classificado tipicamente na Terceira Dimensão?",
        options: [
          "O direito ao voto e ao sufrágio universal direto.",
          "O direito à prestação estatal de assistência à saúde e hospitais públicos.",
          "O direito a um meio ambiente ecologicamente saudável e de uso comum do povo.",
          "O direito de propriedade intelectual e patentes individuais."
        ],
        correctAnswer: 2,
        explanation: "O meio ambiente ecologicamente equilibrado é um típico direito transindividual/difuso, voltado à solidariedade e proteção planetária geral da humanidade, o que o enquadra na terceira dimensão."
      }
    ],
    cases: [
      {
        id: "ch2_case1",
        title: "Caso do Conflito Dimensional: Lockdowns vs. Saúde Pública",
        description: "Durante uma pandemia global hipotética, o Governador de um Estado determina severas medidas de restrição de locomoção ('lockdowns' e toques de recolhimento noturnos) para conter a propagação de um vírus letal, visando proteger a capacidade de atendimento do sistema de saúde pública. Um comerciante local entra com ação de indenização e mandado de segurança afirmando violação grave de seu direito de ir e vir (1ª dimensão) e livre iniciativa econômica.",
        question: "À luz da cumulatividade e ausência de hierarquia formal entre as gerações de direitos sociais e civis, qual análise se sustenta?",
        options: [
          "A liberdade individual (1ª dimensão) é absoluta e jamais poderia sofrer qualquer limitação do poder estatal.",
          "O bem comum social e o direito à vida coletiva (2ª e 3ª dimensões) autorizam modulações temporárias proporcionais e razoáveis de certas liberdades individuais (1ª dimensão), sem aniquilar seu núcleo essencial.",
          "Medidas sanitárias cancelam inteiramente e de forma definitiva a primeira geração de direitos.",
          "Os tribunais devem decidir com base apenas em tratados feudais ingleses de 1215."
        ],
        correctAnswer: 1,
        explanation: "Como não há hierarquia absoluta entre as dimensões, elas devem conviver harmoniosamente. Nos casos práticos, direitos individuais de locomoção podem sofrer restrições legítimas desde que proporcionais, transitórias e expressamente fundamentadas na defesa da vida e saúde coletivas."
      }
    ],
    flashcards: [
      {
        id: "ch2_fc1",
        category: "História",
        front: "O que limita a Magna Carta de 1215?",
        back: "Limita o poder do rei da Inglaterra em face dos nobres/barões, lançando as sementes do devido processo legal e limitação de tributos."
      },
      {
        id: "ch2_fc2",
        category: "Dimensões",
        front: "Qual o foco da 1ª Dimensão dos Direitos?",
        back: "Liberdades negativas individuais (direitos civis e políticos). Exige absenteísmo das ingerências estatais na vida do cidadão."
      },
      {
        id: "ch2_fc3",
        category: "Dimensões",
        front: "Qual o foco da 2ª Dimensão dos Direitos?",
        back: "Igualdades positivas (direitos sociais, econômicos e culturais). Foca nas prestações materiais do Estado na vida coletiva."
      }
    ]
  },
  {
    id: 3,
    title: "A Declaração Universal dos Direitos Humanos (DUDH)",
    subtitle: "A carta de alforria de toda a humanidade adotada pela ONU em 1948.",
    category: "Normas Globais",
    estimatedTime: "30 min",
    difficulty: "Médio",
    sections: [
      {
        id: "ch3_sec1",
        title: "3.1 Contexto de Criação da DUDH",
        content: `A **Declaração Universal dos Direitos Humanos (DUDH)** foi proclamada pela Assembleia Geral das Nações Unidas em Paris, em **10 de dezembro de 1948** (Resolução 217 A). 

O cenário que desencadeou sua redação foi o horror da **Segunda Guerra Mundial e do Holocausto**. A comunidade internacional percebeu que a soberania estatal doméstica de um país não era mais desculpa suficiente para acobertar atrocidades contra seus próprios cidadãos.

Organizada sob a liderança de figuras como Eleanor Roosevelt e o jurista René Cassin, a DUDH consolidou, pela primeira vez na história da humanidade, um catálogo de direitos aplicáveis a todas as pessoas em qualquer lugar do planeta.`,
        extraTip: "🗓️ **DICA HISTÓRICA:** O dia 10 de dezembro é celebrado anualmente no mundo inteiro como o Dia Internacional dos Direitos Humanos."
      },
      {
        id: "ch3_sec2",
        title: "3.2 Natureza Jurídica e Força Vinculante",
        content: `Um tema recorrente de debates acadêmicos é a **natureza jurídica** da DUDH:

* **Originalmente:** Ela foi aprovada sob a forma de uma **Resolução** da ONU. Tecnicamente, resoluções não são tratados internacionais multilaterais clássicos que dependem de ratificação parlamentar interna de cada governo nacional. Logo, no aspecto de texto formal estrito de 1948, era uma exortação moral (sem *soft law* coercitiva).
* **Atualmente:** A jurisprudência e a doutrina convergem afirmando que a DUDH integra o **costume internacional** e os princípios gerais do Direito. Considera-se hoje que seus dispositivos possuem força vinculante e obrigatória como norma imperativa de direito internacional geral (*jus cogens*).`,
        extraTip: "⚠️ **CRACHÁ DE PROVA:** A DUDH não é um tratado (convenção). Embora muitos a definam genericamente quase como lei, a natureza original é de uma recomendação solene da Assembleia Geral da ONU, dotada hoje de indiscutível valor imperativo consuetudinário."
      },
      {
        id: "ch3_sec3",
        title: "3.3 Princípios Fundamentais e Estrutura",
        content: `A DUDH é composta por um preâmbulo inspirador e **30 artigos** objetivos. Eles unificam tanto direitos civis e políticos (1ª dimensão) quanto direitos econômicos e sociais (2ª dimensão):

* **Artigo 1º (Igualdade e Fraternidade):** 'Todos os seres humanos nascem livres e iguais em dignidade e direitos. São dotados de razão e consciência e devem agir em relação uns aos outros com espírito de fraternidade.'
* **Proibições Absolutas:** O texto proíbe expressamente a escravidão (Artigo 4º), a tortura e os tratamentos crueis ou degradantes (Artigo 5º), prisões arbitrárias (Artigo 9º) e perseguições políticas sem direito a asilo (Artigo 14).
* **Direitos Sociais:** Inclui o direito ao trabalho e remuneração justa (Artigo 23), direito ao lazer e repouso (Artigo 24), e direito à educação básica gratuita (Artigo 26).`,
        extraTip: "📚 **CURIOSIDADE:** A DUDH é o documento mais traduzido na história contemporânea do planeta, ultrapassando 500 idiomas e dialetos diferentes."
      }
    ],
    quiz: [
      {
        id: "ch3_q1",
        question: "Em que ano e por qual instituição mundial de integração a DUDH foi solenemente adotada?",
        options: [
          "Em 1919, pela antiga Liga das Nações com sede em Genebra.",
          "Em 1948, pela Assembleia Geral da Organização das Nações Unidas (ONU).",
          "Em 1988, pela Assembleia Nacional Constituinte no Brasil.",
          "Em 1945, na Conferência de Yalta pelas forças potências vencedoras da Guerra."
        ],
        correctAnswer: 1,
        explanation: "A DUDH foi proclamada em 10 de dezembro de 1948, no Palácio de Chaillot em Paris, durante as seções da Assembleia Geral da recém-fundada ONU."
      },
      {
        id: "ch3_q2",
        question: "Sobre os artigos da DUDH, assinale a assertiva correta:",
        options: [
          "A declaração protege apenas direitos civis e políticos, omitindo direitos trabalhistas e habitação por pavor do socialismo.",
          "O direito de asilo e cidadania é negado a quem cometer crimes políticos.",
          "A declaração veda peremptoriamente a aplicação de penas de morte sob quaisquer ordens militares em tempos de guerra civil.",
          "Ela reúne em um único documento tanto os direitos individuais de liberdade quanto os direitos de previdência, educação e bem-estar social."
        ],
        correctAnswer: 3,
        explanation: "A DUDH é indivisível e integrou em seus 30 artigos tanto liberdades liberais (vida, igualdade, segurança, privacidade) quanto os direitos econômicos, sociais e culturais básicos (trabalho, remuneração, sindicato, lazer, educação, cultura)."
      },
      {
        id: "ch3_q3",
        question: "Qual a natureza jurídica original da DUDH diante do direito internacional escrito?",
        options: [
          "Um Tratado de cunho impositivo imediato com juízo sumário de cortes marciais para infratores.",
          "Uma resolução com caráter de recomendação genérica, embora hoje dotada de inegável força interpretativa coercitiva e consuetudinária.",
          "Uma constituição global aprovada sob votação fechada das cinco potências do Conselho de Segurança.",
          "Um estatuto informal de natureza puramente filantrópica e sem valor no direito dos Estados."
        ],
        correctAnswer: 1,
        explanation: "Por ser formalmente redigida como uma resolução de Assembleia Geral, não possuía o formato de tratado para autossuficiência de punições coercitivas de plano imediato, mas hoje adquiriu status supremo de costume internacional obrigatório (*jus cogens*)."
      }
    ],
    cases: [
      {
        id: "ch3_case1",
        title: "Caso de Deportação e Princípio do Retorno (Non-refoulement)",
        description: "Um cidadão estrangeiro consegue desembarcar de modo clandestino no porto de Santos fugindo de seu país de origem, onde há uma guerra civil declarada comandada por uma facção militar que sistematicamente persegue sua seita religiosa. As autoridades locais de migração recusam seu pedido de entrada por 'irregularidade de passaporte' e preparam sua imediata deportação ao país de embarque originário, alegando dever de controle de fronteiras.",
        question: "Julgando de acordo com o Artigo 14 da DUDH (Direito de Asilo) e princípios humanitários modernos, como o Brasil deve se portar?",
        options: [
          "Deportar imediatamente, afinal soberania interna e controle burocrático de vistos de entrada são absolutos nos termos de 1948.",
          "Prender o refugiado em regime fechado até que ele consiga por meios próprios pagar sua taxa de retorno aéreo comercial.",
          "Assegurar o refúgio provisório e tramitação do asilo, pois a proteção da vida humana contra perseguição nefasta sobrepõe-se à formalidades burocráticas de vistos ordinários.",
          "Negar atendimento e determinar que ele procure auxílio exclusivamente em embaixadas flutuantes no alto mar."
        ],
        correctAnswer: 2,
        explanation: "Pelo artigo 14 da DUDH e pela Convenção relativa ao Estatuto dos Refugiados de 1951, vigora a proteção absoluta ao requerente contra repatriação compulsória (*non-refoulement*) para países onde sua integridade física corra riscos de morte ou tortura por motivos persecutórios."
      }
    ],
    flashcards: [
      {
        id: "ch3_fc1",
        category: "DUDH",
        front: "Quantos artigos possui a DUDH?",
        back: "Possui exatamente 30 artigos, divididos entre direitos civis, políticos, sociais, econômicos e deveres éticos gerais do cidadão com a comunidade."
      },
      {
        id: "ch3_fc2",
        category: "DUDH",
        front: "A DUDH prevê direito de propriedade?",
        back: "Sim, no Artigo 17: 'Toda pessoa tem direito à propriedade, só ou em sociedade com outros. Ninguém será arbitrariamente privado de sua propriedade.'"
      },
      {
        id: "ch3_fc3",
        category: "Conceitos",
        front: "O que é 'Jus Cogens'?",
        back: "Termo latino para 'direito impositivo'. Refere-se a normas peremptórias de direito internacional que não admitem revogação unilateral nem derrogação."
      }
    ]
  },
  {
    id: 4,
    title: "Direitos Humanos na Constituição Federal de 1988",
    subtitle: "A ordem jurídica nacional brasileira e a constitucionalização extrema dos direitos fundamentais.",
    category: "Direito Nacional",
    estimatedTime: "35 min",
    difficulty: "Difícil",
    sections: [
      {
        id: "ch4_sec1",
        title: "4.1 A Dignidade na Constituição 'Cidadã'",
        content: `A **Constituição da República Federativa do Brasil de 1988**, apelidada pelo Deputado Ulysses Guimarães de 'Constituição Cidadã', marca o processo de redemocratização nacional após 21 anos de regime ditatorial militar.

A proteção aos Direitos Humanos foi erigida à dignidade de alicerce supremo do Estado brasileiro. Isso se manifesta expressamente nos artigos iniciais da Carta:

* **Art. 1º, III (Dignidade):** Elenca a Dignidade da Pessoa Humana como fundamento estruturante da República.
* **Art. 3º (Objetivos Fundamentais):** Erradicar a pobreza, reduzir as desigualdades sociais e regionais, e promover o bem de todos, sem preconceitos de origem, raça, sexo, cor ou idade.
* **Art. 4º, II (Relações Internacionais):** Define que o Brasil rege-se, em suas relações externas, pelo postulado da **prevalência dos Direitos Humanos**.`,
        extraTip: "⚠️ **DICA DE OURO:** O Brasil adotou expressamente o repúdio ao terrorismo e ao racismo em sua própria projeção geopolítica no Artigo 4º, constituindo um dos deveres mais fortes impostos aos diplomatas e presidentes da república."
      },
      {
        id: "ch4_sec2",
        title: "4.2 O Artigo 5º da CF/88 e Cláusulas Pétreas",
        content: `O **Artigo 5º** é o coração dos Direitos Fundamentais individuais e coletivos no Brasil. Composto de impressionantes **79 incisos** e diversos parágrafos, ele consagra a igualdade formal, a inviolabilidade domiciliar, o sigilo epistolar, a liberdade de reunião, livre manifestação do pensamento, devido processo legal, contraditório e ampla defesa.

Essenciais para a estabilidade democrática, estes direitos configuram **cláusulas pétreas** (Art. 60, § 4º, IV). Isso significa que as garantias fundamentais individuais **não podem ser suprimidas ou apequenadas** nem mesmo por intermédio de Propostas de Emendas Constitucionais (PECs). Só uma nova Assembleia Constituinte Originária poderia redefinir o rol básico de tais direitos.`,
        extraTip: "💡 **CONFLITO ENTRE DIREITOS:** No direito brasileiro, não há direitos fundamentais absolutos (nem mesmo a vida em tempos comuns, já que a pena de morte no Brasil é permitida excepcionalmente no Art. 5º, XLVII, 'a' apenas em caso de guerra declarada)."
      },
      {
        id: "ch4_sec3",
        title: "4.3 Tratados Internacionais de Direitos Humanos (§ 3º)",
        content: `Um ponto de extrema importância em concursos e testes jurídicos refere-se ao **Artigo 5º, parágrafo 3º da CF/88** (inserido pela Emenda Constitucional de nº 45/2004). O texto estabelece o ritual de internalização de tratados de Direitos Humanos pelo país:

> 'Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.'

Assim:
1. **Se aprovado pelo rito qualificado (2 turnos, 3/5 de votos na Câmara e no Senado):** O tratado equivale a uma **Emenda Constitucional** (integra o bloco de constitucionalidade). Exemplos: Convenção de Nova York sobre Deficientes, Tratado de Marraquexe e o Acordo de Escazú contra o racismo.
2. **Se aprovado pelo rito ordinário simples:** Os tratados sobre Direitos Humanos anteriores a 2004 ou que não alcançaram esse quórum qualificado possuem status de **norma supralegal**. Ou seja: situam-se acima de todas as leis ordinárias brasileiras (Código Civil, Código Penal), mas abaixo de nossa Constituição Federal.`,
        extraTip: "📚 **CONCEITO AVANÇADO (STF):** Foi sob a tese da **supralegalidade** que o STF editou a Súmula Vinculante 25, vedando a prisão civil do depositário infiel no Brasil (o Código Civil permitia, mas a Convenção Americana sobre Direitos Humanos proibia, revogando indiretamente as regras ordinárias internas)."
      }
    ],
    quiz: [
      {
        id: "ch4_q1",
        question: "De acordo com o Art. 5º, § 3º da CF/88, qual o quórum e trâmite específico necessário para que um tratado internacional de Direitos Humanos tenha força de Emenda Constitucional?",
        options: [
          "Maioria simples do Senado em turno único.",
          "Aprovado por maioria absoluta de ambas as casas em assembleia conjunta extraordinária por decreto presidencial.",
          "Aprovado em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros.",
          "Unanimidade dos ministros do STF em controle direto concentrado."
        ],
        correctAnswer: 2,
        explanation: "O quórum é qualificado idêntico ao rito das Emendas Constitucionais brasileiras: aprovação nas duas casas legislativas (Câmara dos Deputados e Senado), em dois turnos votados independentemente, por no mínimo 3/5 (três quintos) dos parlamentares constituintes."
      },
      {
        id: "ch4_q2",
        question: "Atualmente, qual o status normativo dos tratados internacionais de direitos humanos internalizados pelo rito de leis ordinárias (que não atingiram o quórum de 3/5)?",
        options: [
          "Apenas força doutrinária não-vinculante.",
          "São tidos como decretos de âmbito municipal secundário.",
          "São normas cravadas no patamar Supralegal (acima da legislação ordinária do país e abaixo da Constituição).",
          "Equivalência idêntica a leis complementares estaduais suspensivas."
        ],
        correctAnswer: 2,
        explanation: "O STF consolidou a tese de que tais tratados possuem status supralegal, agindo acima de códigos ordinários do Brasil, mas ainda restritos aos limites superiores da Constituição Federal."
      },
      {
        id: "ch4_q3",
        question: "Assinale a alternativa que elenca uma exceção expressa constitucional à vedação absoluta da pena de morte no Brasil:",
        options: [
          "Casos de corrupção sistêmica contra cofres de saúde municipal.",
          "Em caso de guerra declarada, nos termos do Art. 84, XIX da CF/88.",
          "Crimes hediondos com resultado de morte de agente público civil.",
          "Reincidência dolosa em crimes de furto qualificado."
        ],
        correctAnswer: 1,
        explanation: "A vedação à pena de morte prevista na Constituição admite como única exceção constitucional expressa os crimes militares praticados em cenário de guerra externa declarada pelo Presidente da República."
      }
    ],
    cases: [
      {
        id: "ch4_case1",
        title: "Caso do Depositário Infiel e a Teoria do Controle de Convencionalidade",
        description: "Um cidadão brasileiro, sob contrato civil de alienação fiduciária, deixa de pagar as parcelas de um automóvel e oculta o bem. O banco entra com ação possessória e pede a prisão civil por inadimplemento processual da condição de depositário, valendo-se das regras ainda expressas no Código Civil de 2002 e nas leis de alienação comercial ordinárias vigentes.",
        question: "Como o direito brasileiro deve processar essa situação frente às Súmulas de Direito Internacional?",
        options: [
          "Decretar a prisão, pois a lei interna é posterior e deve revogar as decisões morais do Pacto de San José da Costa Rica.",
          "Afastar de plano o pedido de prisão civil, face o controle de convencionalidade imposto pelo Pacto de San José da Costa Rica, que possui caráter supralegal, invalidando provisoriamente as eficácias prisionais de leis infraconstitucionais comuns.",
          "Multar o banco por acionar cláusulas constitucionais de forma desleal.",
          "Prender o depositário sob custódia federal vitalícia militar."
        ],
        correctAnswer: 1,
        explanation: "O STF editou a Súmula Vinculante 25 com base na supremacia do Pacto de San José da Costa Rica (Art. 7º, item 7 da Convenção), que veda a prisão civil por dívida no caso do depositário infiel, restando apenas e exclusivamente a dívida por alimentos (pensão alimentícia) como prisão civil legítima admitida no Brasil."
      }
    ],
    flashcards: [
      {
        id: "ch4_fc1",
        category: "Direito Nacional",
        front: "Qual o Artigo da CF/88 que dita a prevalência dos Direitos Humanos nas Relações Externas?",
        back: "Artigo 4º, inciso II da Constituição Federal."
      },
      {
        id: "ch4_fc2",
        category: "Direito Nacional",
        front: "O que é 'Controle de Convencionalidade'?",
        back: "É o controle de compatibilidade de leis internas domésticas em face dos tratados internacionais de direitos humanos ratificados pelo país."
      },
      {
        id: "ch4_fc3",
        category: "Constituição",
        front: "O rol de direitos individuais do Art. 5º constitui o quê?",
        back: "Cláusulas Pétreas intangíveis, as quais não podem sofrer deleção ou restrição por emendas constitucionais comuns."
      }
    ]
  },
  {
    id: 5,
    title: "O Sistema Internacional de Proteção dos Direitos Humanos",
    subtitle: "A mecânica externa das cortes e comitês de proteção: ONU e Sistema Interamericano.",
    category: "Geopolítica Legal",
    estimatedTime: "25 min",
    difficulty: "Difícil",
    sections: [
      {
        id: "ch5_sec1",
        title: "5.1 O Dualismo dos Sistemas de Proteção",
        content: `Quando a proteção aos Direitos Humanos no âmbito interno de um país falha, o indivíduo não se encontra desamparado. Ele pode recorrer aos mecanismos de salvaguarda internacionais, compostos por dois grandes eixos integrados:

1. **Sistema Global de Proteção:** Organizado em torno da **ONU**. Coordena-se por comissões mundiais (como o Conselho de Direitos Humanos) e ampara-se no monitoramento de múltiplos pactos genéricos e específicos ratificados globalmente.
2. **Sistemas Regionais de Proteção:** Atuam nas esferas continentais geograficamente próximas de integração política. Os três principais existentes são: o Sistema Interamericano (Américas), o Sistema Europeu (Corte Europeia) e o Sistema Africano (Corte Africana de Direitos Humanos).`,
        extraTip: "📍 **CARACTERÍSTICA SUBSIDIÁRIA:** A proteção internacional atua sempre sob o princípio da **subsidiariedade**. Isto é, corpos de cortes internacionais só podem examinar e julgar um caso local de abuso se a vítima esgotou espetacularmente todos os recursos judiciais de seu próprio país."
      },
      {
        id: "ch5_sec2",
        title: "5.2 O Sistema Interamericano (OEA)",
        content: `O sistema que rege o Brasil é o **Sistema Interamericano de Proteção aos Direitos Humanos**, vinculado à Organização dos Estados Americanos (OEA). Ele se estrutura sob o marco doutrinário da **Convenção Americana sobre Direitos Humanos (Pacto de San José da Costa Rica - 1969)**.

A engrenagem do sistema divide-se em duas instituições independentes de controle:

* **Sede da Comissão Interamericana:** Situada em Washington, D.C. Atua como um funil ou órgão preliminar quase-acusador. Recebe petições individuais de vítimas de abuso, apura as agressões estatais locais e propõe acordos de mediação ao governo réu.
* **Corte Interamericana de Direitos Humanos:** Sediada em San José, na Costa Rica. Funciona como um verdadeiro Tribunal Judicial impositivo. Suas sentenças são dotadas de autoridade coercitiva vinculante para os Estados membros que aceitaram formalmente sua competência jurisdicional (como o Brasil o fez por decreto em 1998).`,
        extraTip: "⚠️ **PEGADINHA COMUM:** Indivíduos não podem ajuizar petições ou processos diretamente na Corte Interamericana. A vítima aciona primeiro a Comissão em Washington, e esta - caso repute cabível e sem acordo interno - encaminha o litígio ao Tribunal Judicial de San José da Costa Rica."
      },
      {
        id: "ch5_sec3",
        title: "5.3 Casos Célebres do Brasil em Julgamento Externo",
        content: `O Brasil já enfrentou duras condenações históricas impostas pela Corte Interamericana por flagrantes violações ou omissões públicas de deveres de tutela de garantias vitais:

* **Caso Maria da Penha (na Comissão, 2001):** Um dos maiores marcos do país. A lentidão injustificável da justiça do Ceará de julgar o marido agressor que alvejou sua esposa motivou o envio do caso à Comissão da OEA, que expediu recomendações imperativas culminando na edição da fantástica Lei Maria da Penha (Lei 11.340/2006).
* **Caso Guerrilha do Araguaia (2010):** A Corte de San José condenou o Estado brasileiro por tortura e sumiço de dezenas de militantes na década de 1970, declarando que a Lei de Anistia doméstica editada por agentes da própria ditadura militar é juridicamente nula face sua incompatibilidade com a investigação e desvelamento de graves crimes contra a humanidade.`,
        extraTip: "💡 **CONCEITO DE DIREITO:** Crimes de lesa-humanidade (genocídio, torturas sistêmicas estatais) são **imprescritíveis** no âmbito global internacional, não podendo ser invalidados por resoluções políticas internas de anistia total cega."
      }
    ],
    quiz: [
      {
        id: "ch5_q1",
        question: "Qual o princípio internacional de direitos humanos dita que cortes externas só podem examinar denúncias após a vítima esgotar as instâncias judiciais de seu país de origem?",
        options: [
          "Princípio da Soberania Monolítica",
          "Princípio da Subsidiariedade (ou do Esgotamento Prévio)",
          "Princípio da Primazia Processual Arbitrária",
          "Regra de Nuremberg da Jurisdição Absoluta"
        ],
        correctAnswer: 1,
        explanation: "O princípio da subsidiariedade fundamenta que o aparato protetivo externo é de natureza residual, operando em caráter excepcional após a demonstração inequívoca de esgotamento ou de gritante ineficácia do aparato judicial soberano interno da nação afetada."
      },
      {
        id: "ch5_q2",
        question: "Sendo sediada em San José da Costa Rica, qual a principal diferença de atribuição entre a Corte Interamericana e a Comissão (de Washington)?",
        options: [
          "A Corte julga apenas indivíduos criminosos; a Comissão julga corporações nobres.",
          "A Corte possui natureza judiciária decisória imperativa de sentenças vinculantes; a Comissão atua em fase preliminar de inquérito, recebimento de petições comuns de violação dos direitos civis e apaziguamento consensual.",
          "A Comissão legisla em tratados; a Corte executa sentenças de plano imediato na órbita militar da OEA.",
          "Não há diferença prática; são nomes distintos adotados para o mesmo escritório."
        ],
        correctAnswer: 1,
        explanation: "As duas atuações são distintas: a Comissão é de triagem prévia, diplomática e investigativa primária em Washington. As causas que não obtêm reparação adequada são ajuizadas pela própria Comissão na Corte Interamericana, que funciona como tribunal judicante imperativo real na Costa Rica."
      },
      {
        id: "ch5_q3",
        question: "Qual famosa lei brasileira de repressão judicial à violência doméstica decorreu diretamente de severas recomendações originadas no Sistema Interamericano?",
        options: [
          "Lei de Proteção de Testemunhas em crimes sexuais federais.",
          "A Lei Carolina Dieckmann.",
          "A Lei Maria da Penha.",
          "A Lei de Execução Penal de 1984."
        ],
        correctAnswer: 2,
        explanation: "O assassinato social simbólico e material imputado pela brutalidade doméstica sofrida pela cearense Maria da Penha mobilizou a Comissão Interamericana a censurar a leniência e complacência estatal local, ensejando a materialização imediata da Lei Maria da Penha protegendo as brasileiras."
      }
    ],
    cases: [
      {
        id: "ch5_case1",
        title: "Caso da Escravidão Contemporânea na Fazenda Brasil Verde",
        description: "Em fiscalizações do Ministério do Trabalho ocorridas em fazenda rural remota localizada no Pará, descobre-se que dezenas de trabalhadores de migração temporária interna vivem sem água potável, confinados em galpões sem luz e com retenção coercitiva de seus documentos de identidade e com asfixias financeiras por falsas dívidas contraídas no armazém da fazenda (servidão por dívidas). Embora as fiscalizações autuem administrativamente a fazenda, a justiça penal federal acaba extinguindo ações por prescrição temporal de décadas, sem indiciar donos herdeiros.",
        question: "Diante dessa lerdeza e negligência criminal local, qual o impacto das decisões proferidas pela Corte de San José neste famoso caso verídico ocorrido em 2016?",
        options: [
          "A Corte extinguiu a punibilidade, alegando respeito à soberania orçamentária do Pará vigendo no direito rural.",
          "O Estado brasileiro foi exemplarmente condenado por 'Trabalho Escravo Contemporâneo e Discriminação Econômica', sendo obrigado a indenizar integralmente as dezenas de vítimas herdeiras diretas de abuso e forçado a retomar investigações independentemente da prescrição decadente interna.",
          "Determinar o bombardeio da fazenda por forças militares da segurança da OEA.",
          "Considerou o caso improcedente por ausência de tratados internacionais sobre agricultura familiar."
        ],
        correctAnswer: 1,
        explanation: "O Caso Fazenda Brasil Verde originou condenação histórica do país perante a Corte IDH em 2016, que considerou o trabalho análogo à escravidão como agressão gravíssima à dignidade existencial humana básica, determinando ao país a obrigação imprescritível de apurar e processar os autores, além de pesadas indenizações materiais às vítimas sob a tutela supralegal."
      }
    ],
    flashcards: [
      {
        id: "ch5_fc1",
        category: "Sistemas",
        front: "Onde se localiza a Comissão Interamericana?",
        back: "Fica sediada em Washington, D.C., nos Estados Unidos, atuando como o órgão preliminar que investiga abusos ocorridos no continente."
      },
      {
        id: "ch5_fc2",
        category: "Sistemas",
        front: "Onde se localiza a Corte de Direitos Humanos?",
        back: "Sediada na cidade de San José, capital da Costa Rica, funcionando como tribunal judicial de sanções reais vinculantes."
      },
      {
        id: "ch5_fc3",
        category: "Conceitos",
        front: "O que diz a Súmula de Imprescritibilidade?",
        back: "Crimes de lesa-humanidade e perseguições severas são de punibilidade eterna no direito punitivo global."
      }
    ]
  },
  {
    id: 6,
    title: "Minorias, Diversidade e Grupos Vulneráveis",
    subtitle: "A busca pela igualdade substancial por meio de políticas afirmativas e ações de proteção afirmativa.",
    category: "Inclusão Social",
    estimatedTime: "20 min",
    difficulty: "Fácil",
    sections: [
      {
        id: "ch6_sec1",
        title: "6.1 Igualdade Formal vs. Igualdade Substancial",
        content: `O princípio da igualdade é um dos pilares dos Direitos Humanos. No entanto, sua interpretação avançou significativamente nas últimas décadas:

* **Igualdade Formal:** Trata-se da igualdade abstrata baseada puramente na frase clássica 'todos são iguais perante a lei'. Embora importante, ela presume artificialmente que todos partem de condições sociais idênticas e amarra os olhos da lei para as violências históricas.
* **Igualdade Substancial (ou Material):** Reconhece que tratar igualmente pessoas em situações desiguais apenas perpetua a injustiça. Busca tratar **igualmente os iguais e desigualmente os desiguais**, na exata medida de suas desigualdades (a clássica fórmula aristotélica da justiça). É sob este prisma que se justificam, por exemplo, cotas raciais, prioridades de idosos, transporte gratuito de deficientes, etc.`,
        extraTip: "⚠️ **O QUE CAI NO EXAME:** As políticas de **ação afirmativa** são discriminações positivas permitidas expressamente na constituição para corrigir distorções históricas de amparo a minorias."
      },
      {
        id: "ch6_sec2",
        title: "6.2 Proteção aos Grupos Vulneráveis",
        content: `Certa parcela da população necessita de amparo legal reforçado devido à suscetibilidade extrema à violência física ou à marginalização crônica provocada de forma estrutural:

1. **Mulheres:** Proteção contra abusos domésticos pela Lei Maria da Penha (Lei 11.340) e penalização qualificada de mortes motivadas por ódio de gênero (Feminicídio).
2. **Crianças e Adolescentes:** O Artigo 227 da CF/88 e o Estatuto da Criança e do Adolescente (ECA - Lei 8.069/90) estabelecem a **Doutrina da Proteção Integral**, retirando os menores de mera categoria passiva para considerá-los sujeitos prioritários de garantias legais plenas.
3. **Idosos e PCDs:** Protegidos pelos respectivos Estatutos de Acessibilidade e Ampara Assistencial, obrigando o Estado ao cuidado proativo de mobilidade e dignidade financeira.`,
        extraTip: "💡 **DEFINIÇÃO DE MINORIA:** No âmbito de direitos humanos, o termo 'minoria' não se refere a frações matemáticas de população, mas sim a grupos de pessoas que, de forma econômica ou social, encontram-se em situação de **subordinação ao poder** ou à hegemonia majoritária."
      },
      {
        id: "ch6_sec3",
        title: "6.3 Combate Histórico ao Racismo e LGBTQIAFobia",
        content: `O preconceito no Brasil possui raízes indissociáveis da estrutura social herdada da escravidão e da cultura patriarcal. A proteção penal em direitos humanos evoluiu para criminalizar duramente condutas racistas e discriminatórias:

* **Lei Caó (Lei 7.716/89):** Define os crimes resultantes de preconceito de raça ou de cor. Estabelece punições graves. O crime de racismo no Brasil é **inalterável, inafiançável e imprescritível**.
* **Equivalência da Homofobia (2019):** Diante da inércia legislativa, o Supremo Tribunal Federal brasileiro decidiu (ADO 26) equiparar condutas homofóbicas e transfóbicas à lei de racismo, preenchendo temporariamente a lacuna de tutela necessária de salvaguarda destas populações contra violência letal desmedida.`,
        extraTip: "📚 **MANDADO INTEGRAL:** O crime de injúria racial hoje possui perfeita identidade com o crime de racismo em sua gravidade processual (STF, 2021)."
      }
    ],
    quiz: [
      {
        id: "ch6_q1",
        question: "Assinale qual alternativa define com exatidão a concepção de igualdade material (substancial):",
        options: [
          "Preceituar que as leis devam ignorar todas as mazelas e tratar igualmente ricos e miseráveis de forma cega.",
          "Proibir o Estado de intervir em programas sociais de transferências de renda.",
          "Garantir a igualdade real mediante o tratamento desigual de parcelas populacionais historicamente prejudicadas, na medida de suas vulnerabilidades, até que alcancem patamar de equilíbrio social.",
          "O direito divino de propriedade absoluta das elites industriais."
        ],
        correctAnswer: 2,
        explanation: "A igualdade substancial afasta a ingenuidade da igualdade formal estática perante a lei para ativamente buscar sanear desigualdades históricas, agindo sobre quem está desprovido de ferramentas sociais de inserção justa."
      },
      {
        id: "ch6_q2",
        question: "Segundo a doutrina de proteção integral instituída pelo Estatuto da Criança e do Adolescente (ECA) de 1990, estes são reputados como:",
        options: [
          "Propriedades exclusivas e patrimoniais da família biológica até alcançarem a vida ativa cívica.",
          "Sujeitos autônomos de direitos que gozam de proteção especial e prioridade absoluta das ações públicas estatais.",
          "Menores incapazes tutelados por juízos penais militares.",
          "Indivíduos sem relevância constitucional até a idade civil eleitoral facultativa."
        ],
        correctAnswer: 1,
        explanation: "A Doutrina de Proteção Integral (que substituiu a antiga doutrina de situação irregular ou menorista) proclama que crianças e adolescentes constituem um grupo absolutamente prioritário na titularidade intangível de direitos à vida, lazer, educação e saúde."
      },
      {
        id: "ch6_q3",
        question: "O crime de racismo, conforme determina textualmente o Artigo 5º, inciso XLII da nossa Constituição de 1988, possui quais características processuais?",
        options: [
          "Prescrição em cinco anos e passível de pagamento de fiança de fiança bancária estatal.",
          "É um ilícito meramente tributário.",
          "É inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.",
          "Permite perdão imediato mediante assinatura de termo de desculpas públicas extrajudiciais."
        ],
        correctAnswer: 2,
        explanation: "A constituição de 1988 carimbou o racismo como um dos ilícitos penais mais intoleráveis do país, definindo-o expressamente como inafiançável (sem direito a fiança material para responder livre) e imprescritível (pode ser investigado e processado perpetuamente no tempo)."
      }
    ],
    cases: [
      {
        id: "ch6_case1",
        title: "Caso das Cotas Raciais na Universidades Públicas (Arguição de Descumprimento de Preceito Fundamental - ADPF 186)",
        description: "Um partido político ajuíza ação perante o STF contra a instituição do sistema de cotas étnico-raciais para negros e afrodescendentes instituído por uma grande universidade federal do país, alegando que o mérito acadêmico examinado de forma puramente individual é a única métrica representativa justa de igualdade jurídica e que o recorte de cotas constitui racismo reverso institucional.",
        question: "Como o plenário do STF manifestou-se sobre a constitucionalidade do sistema de cotas frente aos tratados de Direitos Humanos?",
        options: [
          "Declarou as cotas inconstitucionais por violação à igualdade formal clássica das sociedades democráticas liberais.",
          "Julgou integralmente constitucional e necessária a ação afirmativa de cotas raciais, visto que a reparação de disparidades civilizatórias coloniais e promoção da diversidade no ensino superior integram a igualdade material constitucional real.",
          "Recomendou que as universidades fossem privatizadas para dirimir o debate orçamentário racial.",
          "Fez com que a discussão de raça fosse tratada como crime militar de deserção simples."
        ],
        correctAnswer: 1,
        explanation: "Na ADPF 186, o STF consagrou que o sistema de cotas é plenamente constitucional para mitigar injustiças históricas da escravidão nacional dadas em desfavor da população negra, validando as referidas ações de inclusão social afirmativa."
      }
    ],
    flashcards: [
      {
        id: "ch6_fc1",
        category: "Igualdade",
        front: "Diferença entre igualdade substancial e formal:",
        back: "A formal é apenas teórica e literal perante a lei. A substancial promove intervenções afirmativas para equilibrar os oprimidos históricos."
      },
      {
        id: "ch6_fc2",
        category: "Inclusão",
        front: "O que é a 'Doutrina da Proteção Integral'?",
        back: "Princípio do ECA onde a criança/adolescente é sujeito prioritário absoluto de direitos específicos fundamentais estatais."
      },
      {
        id: "ch6_fc3",
        category: "Justiça",
        front: "Injúria racial prescreve no Brasil?",
        back: "Não. Em 2021, o STF equiparou a injúria racial ao crime de racismo genérico, reconhecendo sua imprescritibilidade processual."
      }
    ]
  },
  {
    id: 7,
    title: "Segurança Pública, Justiça e Direitos Humanos",
    subtitle: "Parâmetros de contenção e deveres de respeito do monopólio da força estatal.",
    category: "Garantismo Legal",
    estimatedTime: "25 min",
    difficulty: "Difícil",
    sections: [
      {
        id: "ch7_sec1",
        title: "7.1 O Monopólio da Força e os Limites de Segurança",
        content: `O Estado contemporâneo detém o monopólio legítimo do uso da força física repressiva. No entanto, o exercício deste aparato por forças de segurança pública (polícia militar, civil, federal e guardas civis) não é auto-autorizativo ou absoluto. Ele encontra severos balizamentos nos direitos humanos aplicados à atividade policial.

O parâmetro de legitimidade doutrinário de qualquer ação policial repousa na conjunção simétrica de três pilares imperativos:

1. **Legalidade:** O uso da repressão física e de armas só se justifica se houver expressa autorização legal ou determinação judicial expressa protetiva.
2. **Necessidade:** O uso da força policial deve pautar-se como último e extremo recurso disponível, esgotados todos os meios intelectuais, de mediação e táticos menos gravosos disponíveis.
3. **Proporcionalidade:** A gravidade física do aparato policial empregado deve ser simétrica ao nível da ameaça criminosa imediata combatida. Não se tolera militarizações agressivas ou agressões gratuitas de desproporção.`,
        extraTip: "⚠️ **RESOLUÇÃO COORDENADA:** O Manual das Nações Unidas sobre o Uso da Força e Armas de Fogo dita os Princípios Básicos e a gradação da pirâmide de uso proporcional da força para evitar chacinas públicas."
      },
      {
        id: "ch7_sec2",
        title: "7.2 O Combate Histórico à Tortura no Brasil",
        content: `A tortura foi amplamente utilizada como política de terrorismo de Estado durante a ditadura militar no Brasil. A constituição Federal de 1988 firmou repúdio integral intransigente a tal prática em seu rol do Artigo 5º:

* **Art. 5º, III:** 'Ninguém será submetido a tortura nem a tratamento desumano ou degradante.'
* **Art. 5º, XLIII:** O crime de tortura é inafiançável e insucedível de graça ou anistia estatal, respondendo por ele os mandantes, executores e os que de forma omissa puderem impedir tais práticas e calarem.

Posteriormente, a **Lei da Tortura (Lei 9.455/97)** tipificou de forma específica as condutas correspondentes à humilhação física e coerção psicológica cometidas por agentes prisionais ou sociais do país.`,
        extraTip: "📚 **DEVER INTERNACIONAL:** Na órbita global, o Brasil assinou o Protocolo Facultativo à Convenção contra a Tortura da ONU e instituiu um Comitê Nacional de Prevenção e Combate à Tortura, composto por peritos que fiscalizam presídios nacionais."
      },
      {
        id: "ch7_sec3",
        title: "7.3 Os Direitos das Pessoas Privadas de Liberdade",
        content: `A perda provisória de locomoção corporal do indivíduo decorrente de prisão regular não aniquila suas outras esferas de direitos fundamentais. A Lei de Execuções Penais (LEP) brasileira assegura ao preso o respeito à integridade física e moral de seu ser primordial.

* **Regras de Mandela:** Documento básico da ONU para o tratamento mínimo existencial decente a presos. Proíbe severamente confinamentos solitários prolongados que destruam a saúde mental, agressões corporais punitivas gratuitas e estabelece dever de alimentação decente e celas arejadas.
* **A Audiência de Custódia (2015):** Mecanismo onde o indivíduo preso em flagrante deve comparecer fisicamente à presença direta de um magistrado em no máximo **24 horas** de sua detenção. O juiz examina a legalidade da prisão, a verificação de possíveis marcas de tortura sofridas no recolhimento inicial e avalia a possibilidade de liberdade provisória.`,
        extraTip: "💡 **DICA DE EXAME COMPILADA:** A audiência de custódia foi introduzida no Brasil por via do controle de convencionalidade do Artigo 7.5 do Pacto de San José da Costa Rica e hoje integra o Código de Processo Penal nacional."
      }
    ],
    quiz: [
      {
        id: "ch7_q1",
        question: "Quais os três pilares que legitimam internacionalmente a intervenção do uso da força física por agentes estatais de segurança?",
        options: [
          "Soberania, Prontidão e Velocidade armada.",
          "Legalidade, Necessidade e Proporcionalidade.",
          "Repressão coletiva, Sigilo domiciliar e Intimidação sumária.",
          "Jurisdição nacional, Centralidade judiciária e Força máxima."
        ],
        correctAnswer: 1,
        explanation: "A legalidade (estar embasado sob lei formal ordinária), a necessidade (ausência de outras formas menos violentas que surtam o mesmo êxito) e a proporcionalidade (equilíbrio entre perigo combatido e intensidade defensiva) são os esteios teóricos aceitos de legalidade de uso de repressão militar."
      },
      {
        id: "ch7_q2",
        question: "A Audiência de Custódia exige que o autuado seja trazido à presença física imediata de um juiz em até qual intervalo máximo de sua prisão em flagrante?",
        options: [
          "Em até 2 horas de seu recolhimento.",
          "Em no máximo 24 horas.",
          "Entre 5 a 10 dias úteis, de acordo com o porte do município do preso.",
          "Não há prazo legal explícito fixado."
        ],
        correctAnswer: 1,
        explanation: "Por determinação expressa do devido processo legal e internalização do Pacto de San José, confirmada formalmente pelo pacote anticrime e STF brasileiros, a audiência de custódia deve ocorrer impreterivelmente no máximo de 24 horas da prisão."
      },
      {
        id: "ch7_q3",
        question: "As 'Regras de Mandela', internacionalmente adotadas, visam regulamentar prioritariamente qual aspecto de Direitos Humanos?",
        options: [
          "O direito de voto universal em países africanos.",
          "A regulamentação e taxação de armamentos navais.",
          "O tratamento de dignidade e condições mínimas existências humanas para pessoas privadas de liberdade em presídios.",
          "A proteção ao emprego de menores refugiados de fronteira."
        ],
        correctAnswer: 2,
        explanation: "As Regras Mínimas das Nações Unidas para o Tratamento de Presos, rebatizadas de 'Regras de Mandela', são as balizas internacionais de dignidade corporal destinadas às pessoas custodiadas em penitenciárias."
      }
    ],
    cases: [
      {
        id: "ch7_case1",
        title: "Caso de Invasão de Domicílio Noturna Policial Sem Mandado (Inviolabilidade Domiciliar do Art. 5º)",
        description: "Policiais civis em patrulhamento em favela urbana suspeitam da atitude de um morador que caminha apressado carregando uma sacola amarela. Sem mandado judicial prévio de busca e apreensão e em horário noturno (22 horas), os agentes militares arrombam a residência do cidadão suspeitando de flagrante de drogas. Dentro da casa, encontram alguns quilos de maconha guardados sobre o guarda-roupas do recinto.",
        question: "Avalie a validade constitucional das provas criminais apreendidas sob o abrigo dos Direitos Humanos do Art. 5º da CF/88:",
        options: [
          "As provas são plenamente válidas, afinal drogas foram encontradas e o flagrante permanente convalida qualquer invasão arbitrária a qualquer tempo.",
          "As provas e o ato são materialmente inconstitucionais, salvo se demonstradas justificativas prévias idôneas de perigo flagrante constatadas de forma objetiva, visto que a inviolabilidade do domicílio é protegida à noite e a suspeita vaga não autoriza abusos à intimidade do cidadão.",
          "Determinar que os policiais civis passem a ser donos vitalícios do imóvel sob litígio.",
          "O STF extinguiu a inviolabilidade domiciliar em favelas a partir do ano de 2020."
        ],
        correctAnswer: 1,
        explanation: "O STF fixou a tese de repercussão geral (Tema 280) onde a entrada forçada em domicílio sem mandado judicial, inclusive no período noturno, só é legítima se amparada em fundadas razões, devidamente justificadas a posteriori, que indiquem de plano situação real imediata de crime flagrante sob pena de nutilidade absoluta de todas as provas apreendidas."
      }
    ],
    flashcards: [
      {
        id: "ch7_fc1",
        category: "Segurança",
        front: "A quem se estende a dignidade prisional no Brasil?",
        back: "A todas as pessoas privadas de liberdade, sem restrição decorrente da natureza hedionda do ilícito cometido."
      },
      {
        id: "ch7_fc2",
        category: "Segurança",
        front: "Tortura admite fiança ou anistia?",
        back: "Não. A CF/88 dita que a tortura e o terrorismo são crimes inafiançáveis e insuscetíveis de graça, indulto ou anistia."
      },
      {
        id: "ch7_fc3",
        category: "Processo",
        front: "Quais os focos capitais da Audiência de Custódia?",
        back: "Checar a integridade pessoal do preso, investigar indícios de tortura estatal na autuação e deliberar sobre a necessidade da soltura."
      }
    ]
  },
  {
    id: 8,
    title: "Cidadania e Desafios Contemporâneos",
    subtitle: "Privacidade digital, inteligência artificial, clima global e a luta contínua pela dignidade.",
    category: "Futuro e Ética",
    estimatedTime: "20 min",
    difficulty: "Médio",
    sections: [
      {
        id: "ch8_sec1",
        title: "8.1 Direitos Humanos e Novas Tecnologias",
        content: `A revolução digital impôs uma expansão sem precedentes no escopo de aplicação de garantias à nossa integridade moral e de pensamentos individuais. Novos desafios exigem monitoramento ético:

* **Proteção de Dados Pessoais:** No Brasil, a edição da **LGPD (Lei Geral de Proteção de Dados - Lei 13.709)** e a inserção da privacidade de dados no rol do Artigo 5º da CF/88 de 2022 demonstram que proteger nossa digitalização é proteger nossa individualidade.
* **Algoritmos Discriminatórios e IAs:** Percebe-se o crescimento de vieses automatizados em sistemas de reconhecimento facial policial no país, gerando perigos de prisões por erro racial sistemático gerador de injustiça e linchamento de inocentes.`,
        extraTip: "💡 **OLHO NO DETALHE:** O viés algorítmico em decisões judiciais ou em patrulhamento de segurança constitui um dos temas de fronteira mais caros da nova criminologia de direitos humanos."
      },
      {
        id: "ch8_sec2",
        title: "8.2 O Direito Humano ao Meio Ambiente Saudável",
        content: `O meio ambiente equilibrado e o clima seguro ultrapassaram o debate puramente acadêmico ecológico para se firmarem como um verdadeiro direito de sobrevivência humana transgeracional.

A ONU em 2022 reconheceu expressamente o **direito humano ao meio ambiente limpo, saudável e sustentável**. Trata-se de preceito intangível, pois as mudanças climáticas severas, a poluição de rios indígenas por minerações clandestinas e secas prolongadas de biomas como a Amazônia e o Pantanal mutilam diretamente a existência digna e o sustento material básico de comunidades vulneráveis.`,
        extraTip: "⚠️ **JUSTIÇA CLIMÁTICA:** Trata do conceito que reconhece que as pessoas financeiramente marginalizadas ou de nações mais pobres sofrem primeiro e de forma mais devastadora as consequências ecológicas das poluições globais."
      },
      {
        id: "ch8_sec3",
        title: "8.3 Combate ao Trabalho Análogo à Escravidão Contemporânea",
        content: `A exploração da miséria alheia persiste nos confins rurais e urbanos do país de formas disfarçadas. O Artigo 149 do Código Penal brasileiro tipifica a redução de alguém a **condição análoga à de escravo**, estabelecendo reclusão severa.

O crime caracteriza-se por quaisquer das seguintes modalidades de abuso físico ou moral:
* Submissão a **trabalhos forçados** compulsórios.
* Jornadas de trabalho exaustivas que destruam a integridade biológica do trabalhador.
* Condições de moradia ou alimentação degradantes ou humilhantes.
* Restrição de locomoção corporal do funcionário por retenção de seus pertences financeiros sob a alegação de servidão por dívidas.`,
        extraTip: "📚 **LISTA SUJA:** O Brasil instituiu a famosa lista pública de divulgações de patrões capturados em flagrante de exploração escravagista, tida pela ONU como mecanismo inovador humanitário internacional."
      }
    ],
    quiz: [
      {
        id: "ch8_q1",
        question: "Em qual contexto a LGPD brasileira e a alteração do Artigo 5º da constituição em 2022 situam-se em face dos Direitos Humanos contemporâneos?",
        options: [
          "No afrouxamento regulatório para dar imunidade tributária a big techs.",
          "Na constitucionalização do Direito à Proteção de Dados Pessoais como garantia individual inviolável humana.",
          "Na proibição total do uso de smartphones em órgãos policiais.",
          "Em fazer com que provedores de internet cobrem mais taxas nas assinaturas domésticas."
        ],
        correctAnswer: 1,
        explanation: "Em 2022, a Emenda Constitucional 115 consagrou expressamente o direito à proteção de dados pessoais, inclusive nos meios digitais, no rol de direitos e garantias individuais fundamentais do Artigo 5º da CF/88, demarcando o garantismo digital."
      },
      {
        id: "ch8_q2",
        question: "Segundo o Artigo 149 do Código Penal Brasileiro, o que caracteriza a redução ao trabalho análogo à escravidão contemporânea?",
        options: [
          "Apenas se houver correntes de ferro visíveis acorrentando fisicamente o corpo do operário no local.",
          "A ausência temporária de pagamento de horas extras simples em feriados eleitorais.",
          "Submissão a trabalhos forçados, jornadas exaustivas degradantes de saúde, habitações de sobrevivência humilhantes ou servidão continuada por falsas dívidas acumuladas no armazém.",
          "O desleixo administrativo do profissional liberal em expedir nota fiscal do serviço executado."
        ],
        correctAnswer: 2,
        explanation: "A escravidão moderna não depende de correntes de ferro medievais. Ela se dá pela violência à integridade física e decoro moral básica do trabalho no cotidiano (jornadas exaustivas, moradias e comidas insalubres cruéis, servidão forçada de confinamento financeiro)."
      },
      {
        id: "ch8_q3",
        question: "O conceito humanitário e sustentável contemporâneo de 'Justiça Climática' visa alertar que:",
        options: [
          "Todos os poluidores pagam o mesmo imposto igual na ONU.",
          "Os tribunais devem fechar empresas que fabriquem aparelhos de ar condicionado domésticos.",
          "Os grupos de populações financeiramente vulneráveis e de minorias étnicas locais sofrem de modo desproporcional as agressões de mudanças de clima e devastações ambientais.",
          "As chuvas intensas ocorrem apenas em zonas litorâneas desabitadas."
        ],
        correctAnswer: 2,
        explanation: "A justiça climática expõe o fato de que os reveses ecológicos da degradação de solos, calor severo ou enchentes castigam primeiro e com muito maior gravidade as comunidades periféricas, indígenas ou ribeirinhas que não dispõem de capitais para fugirem ou reestruturarem-se diante das catástrofes."
      }
    ],
    cases: [
      {
        id: "ch8_case1",
        title: "Caso Reconhecimento Facial Algorítmico e Prisões Indevidas",
        description: "Um trabalhador negro, residente em subúrbio carioca, é detido por patrulhas policiais na estação do metrô após o sistema de câmeras de reconhecimento facial com inteligência artificial emitir 89% de semelhança biométrica de sua imagem com a foto de um procurado por assalto violento ocorrido há 5 anos no município vizinho. Apesar de afirmar que trabalhava em firma privada na hora do crime original sob carteira assinada, o cidadão permanece custodiado preventivamente por duas semanas até que um defensor público confronte a fragilidade visual do algoritmo.",
        question: "Qual postura ética de Direitos Humanos fundamenta a contenção regulatória dessas tecnologias de vigilância criminal?",
        options: [
          "A eficácia tecnológica do alerta da IA do metrô justifica as duas semanas de prisão preventivas, pois falhas colaterais de inocentes são irrelevantes diante do controle policial de criminosos secundários.",
          "A aplicação de IAs de monitoramento em massa deve ser limitada por rígidas auditorias independentes de viés de cor e raça, além de proibição absoluta de decretações de prisões preventivas baseadas unicamente em alertas estatísticos computadorizados de face sem investigações materiais corroboradoras sérias e contraditório amplo prévios.",
          "Admitir que o indivíduo preso faça plástica estética reparadora facial custeada pelo erário do Estado.",
          "Substituir todos os defensores públicos civis por inteligências artificiais com decisões definitivas sem recursos externos."
        ],
        correctAnswer: 1,
        explanation: "A vigilância eletrônica baseada em eixos algorítmicos apresenta gravíssimos índices de erro motivados pelo viés racial implícito nos bancos de dados, o que exige severo controle humanitário garantista para evitar a multiplicação de segregações arbitrárias de minorias e inocentes pelo Estado digital."
      }
    ],
    flashcards: [
      {
        id: "ch8_fc1",
        category: "Futuro",
        front: "A proteção aos canais digitais é direito do Art. 5º?",
        back: "Sim, a Emenda Constitucional 115 incluiu a Proteção de Dados Pessoais como garantia fundamental explícita no Artigo 5º."
      },
      {
        id: "ch8_fc2",
        category: "Clima",
        front: "O que é 'Ecocídio' na órbita global contemporânea?",
        back: "Proposta jurídica de criação de tipo criminal internacional contra agressões ecológicas sistêmicas planetárias irreparáveis levadas a cabo por Estados."
      },
      {
        id: "ch8_fc3",
        category: "Futuro",
        front: "O que dita o Artigo 149 do Código Penal?",
        back: "Define as condições e tipificações punitivas severas destinadas ao crime de redução humana ao trabalho escravo análogo contemporâneo."
      }
    ]
  }
];
