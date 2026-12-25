const wiki = (id, title, lang, slug, licenseNote) => ({ id, title, publisher: `Wikipedia (${lang === 'pt' ? 'português' : 'inglês'})`, url: `https://${lang}.wikipedia.org/wiki/${slug}`, type: 'referencia', ...(licenseNote ? { licenseNote } : {}) })

export default [
  {
    id: 'repeticao-espacada', title: 'Por que estudar aos poucos funciona melhor',
    categoryIds: ['ciencia', 'psicologia'], tags: ['memória', 'aprendizado'], type: 'general', series: 'a-ciencia-explica', verificationStatus: 'primaria',
    summary: 'Distribuir o estudo ao longo do tempo tende a fixar mais do que concentrar tudo de uma vez. É um dos resultados mais bem documentados sobre aprendizagem, e é a base da revisão do Harvey.',
    sections: [
      { heading: 'O achado', paragraphs: [
        'Em 2006, Nicholas Cepeda e colegas publicaram uma [[meta-análise]] sobre estudo distribuído. Eles reuniram 839 comparações, de 317 experimentos, em 184 artigos.',
        'A conclusão tem um detalhe prático: o melhor intervalo entre revisões depende de por quanto tempo você quer lembrar. Quanto mais distante o objetivo, maior deve ser o espaço.' ] },
      { heading: 'Lembrar também é estudar', paragraphs: [
        'Em 2013, outra revisão, liderada por John Dunlosky, comparou dez técnicas de estudo. Duas receberam avaliação alta: a [[prática distribuída]] e o teste, isto é, tentar lembrar antes de ver a resposta.',
        'Reler e grifar, dois hábitos comuns, ficaram entre as técnicas de baixa utilidade. Eles dão sensação de domínio, mas reconhecer um texto é mais fácil do que lembrar dele.' ] },
      { heading: 'Os limites', paragraphs: [
        'A meta-análise tratou de tarefas de memória verbal. Isso não prova que o mesmo ganho vale, no mesmo tamanho, para toda habilidade.',
        'Os intervalos do Harvey, como 1, 3 e 5 dias, são uma escolha prática inicial. A ciência apoia o princípio de espaçar, não esses números exatos.' ] } ],
    conversationHook: 'Quase todos já viraram a noite estudando. “De tudo que você estudou na véspera de prova, o que ainda lembra?” costuma render boas histórias.',
    glossaryTerms: [
      { term: 'meta-análise', definition: 'Estudo que combina estatisticamente os resultados de muitas pesquisas sobre a mesma pergunta.' },
      { term: 'prática distribuída', definition: 'Dividir o estudo em sessões separadas no tempo.' } ],
    timelineEvents: [],
    sources: [
      { id: 'cepeda-2006', title: 'Distributed practice in verbal recall tasks: A review and quantitative synthesis', publisher: 'Psychological Bulletin', author: 'Cepeda, Pashler, Vul, Wixted e Rohrer', url: 'https://doi.org/10.1037/0033-2909.132.3.354', publicationDate: '2006-05', type: 'estudo', licenseNote: 'Consultado o resumo.' },
      { id: 'dunlosky-2013', title: 'Improving Students’ Learning With Effective Learning Techniques', publisher: 'Psychological Science in the Public Interest', author: 'Dunlosky, Rawson, Marsh, Nathan e Willingham', url: 'https://doi.org/10.1177/1529100612453266', publicationDate: '2013-01', type: 'estudo', licenseNote: 'Consultado o resumo.' } ],
    relatedIds: ['habitos-atomicos', 'rapido-e-devagar'],
    cards: [
      { q: 'Quais duas técnicas de estudo receberam avaliação alta na revisão de Dunlosky (2013)?', a: 'Prática distribuída e testar a própria memória.' },
      { q: 'Como o intervalo ideal entre revisões muda, segundo Cepeda (2006)?', a: 'Cresce conforme o tempo pelo qual se quer lembrar.' } ],
  },
  {
    id: 'rios-voadores', title: 'O rio que passa sobre a sua cabeça',
    categoryIds: ['geografia', 'ciencia'], tags: ['Amazônia', 'chuva', 'clima'], type: 'general', series: 'a-ciencia-explica', verificationStatus: 'referencia',
    summary: 'Parte da chuva do Centro-Oeste, do Sudeste e do Sul começa na Amazônia. A floresta devolve água ao ar, e o vento a leva até os Andes, que desviam essa umidade para o sul.',
    sections: [
      { heading: 'O caminho', paragraphs: [
        'O vento traz umidade do oceano Atlântico para dentro do continente. Ela cai como chuva na floresta, e as árvores devolvem boa parte ao ar pela [[evapotranspiração]]. O ciclo se repete rumo ao oeste.',
        'Quando a massa de ar encontra a Cordilheira dos Andes, uma parte vira chuva ali mesmo. O restante faz a curva e segue para o sul, em direção ao Centro-Oeste, ao Sudeste, ao Sul e a países vizinhos.' ] },
      { heading: 'A força de uma árvore', paragraphs: [
        'Segundo estudos do INPA citados pelo projeto Rios Voadores, uma árvore com copa de 10 metros pode lançar mais de 300 litros de água no ar em um dia. Uma com copa de 20 metros passa de mil litros.',
        'Somado, o vapor que sai da floresta pode ter a mesma ordem de grandeza da vazão do rio Amazonas.' ] },
      { heading: 'Cuidado com a metáfora', paragraphs: [
        '“Rio” é uma imagem. Não há margens nem água líquida correndo no céu: são correntes de ar carregadas de [[vapor]], em geral invisíveis.',
        'Também não dá para atribuir cada chuva à Amazônia. Frentes frias, oceano e relevo participam. O que se sabe é que a floresta é uma peça importante do sistema que abastece lavouras, reservatórios e cidades.' ] } ],
    conversationHook: 'Falar do tempo é o clichê das conversas. Com este assunto, ele melhora: “sabia que parte dessa chuva pode ter saído de uma árvore da Amazônia?”.',
    glossaryTerms: [
      { term: 'evapotranspiração', definition: 'Passagem de água para o ar pela evaporação do solo e pela transpiração das plantas.' },
      { term: 'vapor', definition: 'Água em estado gasoso, invisível a olho nu.' } ],
    timelineEvents: [],
    sources: [
      { id: 'projeto-rv', title: 'Fenômeno dos rios voadores', publisher: 'Projeto Rios Voadores', url: 'https://riosvoadores.com.br/o-projeto/fenomeno-dos-rios-voadores/', type: 'referencia' },
      wiki('w-rios', 'Rios atmosféricos', 'pt', 'Rios_voadores') ],
    relatedIds: ['cop31-sem-pacto', 'terroir'],
    cards: [
      { q: 'O que são os rios voadores?', a: 'Correntes de ar que levam vapor de água da Amazônia a outras regiões.' },
      { q: 'Que barreira desvia os rios voadores para o sul?', a: 'A Cordilheira dos Andes.' } ],
  },
  {
    id: 'toyota-parar-a-linha', title: 'A fábrica que deu a todos o direito de parar tudo',
    categoryIds: ['negocios'], tags: ['gestão', 'Toyota', 'qualidade'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'primaria',
    summary: 'No sistema de produção da Toyota, um operário pode interromper a linha ao notar um problema. Parece desperdício, mas a lógica é o contrário: corrigir na origem sai mais barato do que espalhar o defeito.',
    sections: [
      { heading: 'Dois pilares', paragraphs: [
        'A Toyota descreve seu sistema com duas ideias. A primeira é o [[jidoka]], uma automação “com toque humano”: a máquina ou a pessoa para quando algo sai do normal.',
        'A segunda é o [[just-in-time]]: fazer só o necessário, quando necessário e na quantidade necessária. O foco é cortar desperdício e encurtar o tempo até a entrega.' ] },
      { heading: 'A origem está num tear', paragraphs: [
        'A inspiração veio antes dos carros. Sakichi Toyoda via a mãe trabalhar até tarde em um tear manual e criou um tear automático capaz de perceber problemas e parar sozinho.',
        'Seu filho Kiichiro, fundador da montadora, desenvolveu o conceito de just-in-time.' ] },
      { heading: 'O que levar e o que não levar', paragraphs: [
        'A lição mais transferível é cultural: quem está perto do problema precisa poder dizer “pare” sem medo. Em muitas empresas, o erro cresce porque avisar custa caro.',
        'Há limites. Estoque mínimo funciona bem quando os fornecedores são previsíveis; uma interrupção pode paralisar tudo. E a descrição usada aqui é da própria empresa, que naturalmente conta a melhor versão da história.' ] } ],
    conversationHook: 'Pergunta que rende em qualquer profissão: “no seu trabalho, quem percebe um erro consegue parar tudo ou tem que torcer para dar certo?”.',
    glossaryTerms: [
      { term: 'jidoka', definition: 'Princípio de interromper o processo ao detectar um problema, para não passar o defeito adiante.' },
      { term: 'just-in-time', definition: 'Produzir apenas o necessário, no momento e na quantidade em que é preciso.' } ],
    timelineEvents: [],
    sources: [ { id: 'toyota-tps', title: 'Toyota Production System', publisher: 'Toyota Motor Corporation', url: 'https://global.toyota/en/company/vision-and-philosophy/production-system/', type: 'primaria', licenseNote: 'Descrição da própria empresa.' } ],
    relatedIds: ['como-chegar-ao-sim', 'lei-ia-europa'],
    cards: [
      { q: 'O que é jidoka?', a: 'Parar o processo ao detectar um problema, para não passar o defeito adiante.' },
      { q: 'O que significa just-in-time?', a: 'Fazer só o necessário, no momento e na quantidade necessários.' } ],
  },
  {
    id: 'semana-de-22', title: 'Semana de 22: vaiada ontem, obrigatória hoje',
    categoryIds: ['arte-cultura', 'historia'], tags: ['modernismo', 'São Paulo'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'A Semana de Arte Moderna ocupou o Teatro Municipal de São Paulo em fevereiro de 1922. Na época, teve impacto pequeno e muitas vaias. A fama de marco zero do modernismo foi construída depois.',
    sections: [
      { heading: 'O que foi', paragraphs: [
        'Entre 13 e 17 de fevereiro de 1922, no ano do centenário da Independência, o teatro recebeu uma exposição com cerca de 100 obras e três noites de palestras, poesia e música.',
        'Participaram Anita Malfatti, Di Cavalcanti, Victor Brecheret, Mário e Oswald de Andrade e Villa-Lobos, entre outros. Manuel Bandeira esteve representado por um poema, “Os Sapos”.' ] },
      { heading: 'O que queriam', paragraphs: [
        'O grupo rejeitava o [[academicismo]], com suas regras rígidas de forma e beleza. Inspirava-se nas [[vanguardas]] europeias, mas buscava uma arte ligada à realidade brasileira.',
        'Há um contraste curioso: a rebeldia foi financiada pela elite do café. O mecenas Paulo Prado convenceu outros nomes ricos a pagar o aluguel do teatro.' ] },
      { heading: 'Como virou mito', paragraphs: [
        'O público vaiou, latiu e miou durante leituras. A repercussão foi limitada. As ideias amadureceram ao longo da década, em movimentos como a Antropofagia.',
        'A consagração cresceu após a morte de Mário de Andrade, em 1945. Hoje, pesquisadores criticam a versão de que tudo começou em São Paulo, pois ela apaga experiências modernas de outros lugares. A Semana foi importante; ser o único começo é outra história.' ] } ],
    conversationHook: 'Quase todo mundo já viu uma obra e pensou “isso é arte?”. Conte das vaias de 1922 e pergunte o que hoje causa a mesma reação.',
    glossaryTerms: [
      { term: 'academicismo', definition: 'Arte que segue normas tradicionais ensinadas nas academias.' },
      { term: 'vanguardas', definition: 'Movimentos do início do século XX que romperam com as formas tradicionais de arte.' } ],
    timelineEvents: [
      { date: '1917', label: '1917', description: 'Exposição de Anita Malfatti alimenta o debate sobre arte moderna.', sourceId: 'itau-22' },
      { date: '1922-02-13', label: '13 a 17 fev. 1922', description: 'Semana de Arte Moderna, em São Paulo.', sourceId: 'itau-22' } ],
    sources: [
      { id: 'itau-22', title: 'Semana de Arte Moderna', publisher: 'Enciclopédia Itaú Cultural', url: 'https://enciclopedia.itaucultural.org.br/evento84382/semana-de-arte-moderna', type: 'referencia' },
      wiki('w-22', 'Semana de Arte Moderna', 'pt', 'Semana_de_Arte_Moderna') ],
    relatedIds: ['chega-de-saudade', 'bras-cubas'],
    cards: [
      { q: 'Onde e quando ocorreu a Semana de Arte Moderna?', a: 'No Teatro Municipal de São Paulo, em fevereiro de 1922.' },
      { q: 'A Semana de 22 teve grande impacto imediato?', a: 'Não. A repercussão foi limitada; a fama cresceu décadas depois.' } ],
  },
  {
    id: 'como-chegar-ao-sim', title: 'Negociar é descobrir o que está por trás do pedido',
    categoryIds: ['comunicacao'], tags: ['negociação', 'livro', 'Harvard'], type: 'general', series: 'alem-das-paginas', verificationStatus: 'primaria',
    summary: 'O livro “Como Chegar ao Sim” propõe trocar a queda de braço por perguntas. Duas ideias sustentam o método: separar posição de interesse e conhecer sua melhor alternativa caso não haja acordo.',
    sections: [
      { heading: 'Posição não é interesse', paragraphs: [
        'A [[posição]] é o que a pessoa diz querer. O [[interesse]] é o motivo. “Preciso de 10% de desconto” é posição. O interesse pode ser caber no orçamento do mês, e então um prazo diferente talvez resolva melhor.',
        'Roger Fisher, William Ury e Bruce Patton, ligados a Harvard, chamam isso de negociação baseada em princípios: atacar o problema, não a pessoa.' ] },
      { heading: 'A força de poder dizer não', paragraphs: [
        'Os autores criaram o termo [[BATNA]], a melhor alternativa se não houver acordo. Sem conhecê-la, é fácil aceitar algo ruim só para não sair de mãos vazias, ou recusar algo bom por orgulho.',
        'Vale para os dois lados. Uma pessoa com boas alternativas precisa menos de você, e pressioná-la tende a funcionar pior.' ] },
      { heading: 'O contraponto', paragraphs: [
        'O método supõe alguma disposição para conversar. Quando há grande diferença de poder ou má-fé, boa vontade não basta.',
        'Outra cautela é ética. Entender o interesse de alguém serve para encontrar uma solução que funcione, e não para manipular. Se a melhor escolha da pessoa for não fechar, reconhecer isso preserva a confiança.' ] },
      { heading: 'Para experimentar', paragraphs: [
        'Na próxima negociação, faça uma pergunta antes de qualquer proposta: “o que é mais importante para você nessa decisão?”. Depois, repita com suas palavras o que entendeu e confirme.' ] } ],
    conversationHook: 'Serve para vendas e para a escolha do restaurante: “o que é mais importante para você nisso?”. A pergunta só funciona se você realmente ouvir a resposta.',
    glossaryTerms: [
      { term: 'posição', definition: 'O que alguém declara querer em uma negociação.' },
      { term: 'interesse', definition: 'A necessidade ou o motivo por trás do que alguém pede.' },
      { term: 'BATNA', definition: 'Sigla em inglês para a melhor alternativa disponível caso não haja acordo.' } ],
    timelineEvents: [],
    sources: [
      { id: 'pon-principios', title: 'Principled Negotiation: Focus on Interests to Create Value', publisher: 'Program on Negotiation, Harvard Law School', url: 'https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/', type: 'primaria' },
      { id: 'pon-batna', title: 'What is a BATNA?', publisher: 'Program on Negotiation, Harvard Law School', url: 'https://www.pon.harvard.edu/tag/batna/', type: 'primaria' } ],
    relatedIds: ['rapido-e-devagar', 'epicteto-controle'],
    cards: [
      { q: 'Qual a diferença entre posição e interesse numa negociação?', a: 'Posição é o que se pede; interesse é o motivo por trás.' },
      { q: 'O que é BATNA?', a: 'A melhor alternativa disponível se não houver acordo.' } ],
  },
  {
    id: 'terroir', title: 'Terroir: a palavra que explica por que o lugar tem gosto',
    categoryIds: ['gastronomia'], tags: ['vinho', 'vocabulário', 'França'], type: 'general', series: 'a-palavra-certa', verificationStatus: 'referencia',
    summary: 'Terroir é uma palavra francesa para o conjunto de fatores de um lugar que marcam um alimento ou bebida: solo, clima, relevo e modo de fazer. Vale para vinho, café, queijo e chocolate.',
    sections: [
      { heading: 'O que a palavra quer dizer', paragraphs: [
        'Vem de “terre”, terra, e se pronuncia algo como “terruá”. Mas não é só solo. Inclui [[clima]], inclinação do terreno, proximidade de rios e práticas de cultivo.',
        'A ideia ajuda a explicar por que a mesma uva pode dar vinhos diferentes em lugares vizinhos.' ] },
      { heading: 'Monges observadores', paragraphs: [
        'Na Borgonha, ordens religiosas como beneditinos e cistercienses cultivaram vinhas em muitas parcelas de terra e puderam comparar resultados por longos períodos. Parte da fama desses monges como criadores das divisões atuais é tratada como lenda.',
        'Mais tarde, a França transformou a ideia em regra, com a [[denominação de origem]]: só certos lugares, seguindo certas práticas, podem usar determinado nome.' ] },
      { heading: 'Ciência ou charme?', paragraphs: [
        'Os dois, provavelmente. Clima e água afetam a planta, isso é claro. Já quanto do sabor vem do lugar, e quanto vem das escolhas do produtor, é motivo de debate no próprio setor.',
        'No direito internacional, a noção aparece com outro nome: indicação geográfica, quando qualidade ou reputação se devem essencialmente à origem.' ] } ],
    conversationHook: 'Não precisa entender de vinho para usar bem a palavra. Pergunte: “que comida só tem gosto certo na sua cidade?”. Isso também é terroir.',
    glossaryTerms: [
      { term: 'clima', definition: 'Padrão de temperatura, chuva e sol de um lugar ao longo de anos.' },
      { term: 'denominação de origem', definition: 'Proteção que reserva um nome a produtos de um lugar feitos conforme regras definidas.' } ],
    timelineEvents: [],
    sources: [
      wiki('w-terroir', 'Terroir', 'en', 'Terroir'),
      { id: 'omc-trips', title: 'Acordo TRIPS, artigo 22', publisher: 'Organização Mundial do Comércio', url: 'https://www.wto.org/english/docs_e/legal_e/27-trips_04b_e.htm', type: 'primaria' } ],
    relatedIds: ['acordo-mercosul-ue', 'rios-voadores'],
    cards: [
      { q: 'O que é terroir?', a: 'Conjunto de fatores de um lugar, como solo, clima e práticas, que marca um produto.' },
      { q: 'Terroir se refere apenas ao solo?', a: 'Não. Inclui clima, relevo e modo de cultivo.' } ],
  },
  {
    id: 'epicteto-controle', title: 'O que depende de você, segundo um homem que foi escravizado',
    categoryIds: ['filosofia'], tags: ['estoicismo', 'ética'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'Epicteto viveu parte da vida escravizado em Roma e se tornou um dos grandes nomes do estoicismo. Sua ideia mais conhecida separa o que depende de nós, como nossos julgamentos, do que não depende.',
    sections: [
      { heading: 'Quem foi', paragraphs: [
        'Epicteto nasceu na Ásia Menor e foi escravizado por Epafrodito, administrador da corte de Nero. Mais tarde, ensinou filosofia na Grécia até morrer, por volta de 135 d.C.',
        'O [[estoicismo]] já tinha séculos: foi fundado em Atenas por Zenão de Cítio, por volta de 300 a.C. O nome vem do pórtico pintado, a “stoa”, onde o grupo se reunia.' ] },
      { heading: 'A ideia', paragraphs: [
        'Para Epicteto, o centro da liberdade é a [[volição]], nossa capacidade de escolher e julgar. Não controlamos o trânsito, a economia ou a opinião alheia. Podemos examinar a interpretação que damos a isso.',
        'O passo prático é não aceitar de imediato a primeira impressão. “Fui ignorada” é uma interpretação. “A pessoa não respondeu” é o fato.' ] },
      { heading: 'O que ele não dizia', paragraphs: [
        'Estoicismo não é frieza nem conformismo. Para os estoicos, só a virtude é um bem em sentido pleno, mas saúde e recursos são “indiferentes preferíveis”: faz sentido buscá-los.',
        'Há uma crítica justa: usada sem cuidado, a ideia pode culpar pessoas por sofrerem com injustiças reais. Distinguir o que depende de mim não elimina a tarefa coletiva de mudar o que está errado.' ] } ],
    conversationHook: 'Diante de um aborrecimento comum, vale mais oferecer uma pergunta do que uma máxima: “o que disso tudo está na nossa mão agora?”.',
    glossaryTerms: [
      { term: 'estoicismo', definition: 'Escola filosófica grega que coloca a virtude e o bom julgamento no centro da vida boa.' },
      { term: 'volição', definition: 'Capacidade de escolher e julgar. Em grego, “prohairesis”.' } ],
    timelineEvents: [
      { date: '-0300', label: 'c. 300 a.C.', description: 'Zenão funda o estoicismo em Atenas.', approximate: true, sourceId: 'sep-stoa' },
      { date: '0135', label: 'c. 135 d.C.', description: 'Morte de Epicteto.', approximate: true, sourceId: 'sep-epi' } ],
    sources: [
      { id: 'sep-epi', title: 'Epictetus', publisher: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/epictetus/', publicationDate: '2025-07-16', type: 'referencia' },
      { id: 'sep-stoa', title: 'Stoicism', publisher: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/stoicism/', publicationDate: '2023-01-20', type: 'referencia' } ],
    relatedIds: ['habitos-atomicos', 'como-chegar-ao-sim'],
    cards: [
      { q: 'Para Epicteto, o que está sob nosso poder?', a: 'Nossas escolhas e julgamentos, não os acontecimentos externos.' },
      { q: 'De onde vem o nome “estoicismo”?', a: 'Da “stoa”, o pórtico de Atenas onde o grupo se reunia.' } ],
  },
  {
    id: 'habitos-atomicos', title: 'Hábitos Atômicos e a verdade sobre os “21 dias”',
    categoryIds: ['desenvolvimento'], tags: ['hábitos', 'livro', 'James Clear'], type: 'general', series: 'alem-das-paginas', verificationStatus: 'primaria',
    summary: 'James Clear defende que pequenas mudanças de ambiente e rotina valem mais do que força de vontade. Um estudo de 2009 completa o quadro: o tempo para um hábito se firmar varia muito, de 18 a 254 dias.',
    sections: [
      { heading: 'A proposta do livro', paragraphs: [
        'Clear organiza a formação de hábitos em quatro orientações: tornar o comportamento óbvio, atraente, fácil e satisfatório. Para largar um hábito, faz-se o inverso.',
        'Outra ideia é pensar em [[identidade]]. Em vez de “quero ler mais”, “sou alguém que lê”. Cada pequena repetição serve de evidência para essa imagem.' ] },
      { heading: 'Quanto tempo leva', paragraphs: [
        'Phillippa Lally e colegas acompanharam 96 voluntários por 12 semanas. Cada um escolheu uma ação diária ligada a um momento fixo, como depois do café da manhã.',
        'O tempo estimado para chegar perto do máximo de [[automaticidade]] foi de 18 a 254 dias. Não há número mágico. E uma boa notícia: falhar um dia não atrapalhou de forma relevante o processo.' ] },
      { heading: 'O contraponto', paragraphs: [
        'O estudo é pequeno e baseado em relatos dos participantes. O modelo se ajustou bem a apenas 39 deles. É uma pista útil, não uma lei.',
        'Já o livro é um guia prático, não uma pesquisa. E nem tudo é questão de hábito: tempo, dinheiro e saúde mudam o que é “fácil” para cada pessoa.' ] },
      { heading: 'Uma aplicação', paragraphs: [
        'Escolha um momento que já existe no seu dia e cole nele uma ação pequena: uma leitura do Harvey depois do café, por exemplo. Se falhar, recomece no dia seguinte, sem compensar.' ] } ],
    conversationHook: 'Em janeiro, o assunto aparece sozinho. “Qual hábito você conseguiu manter sem perceber?” é mais interessante do que perguntar pelas promessas de ano-novo.',
    glossaryTerms: [
      { term: 'identidade', definition: 'No livro, a imagem que a pessoa tem de si e que orienta seus hábitos.' },
      { term: 'automaticidade', definition: 'Fazer algo quase sem pensar ou decidir.' } ],
    timelineEvents: [],
    sources: [
      { id: 'clear-resumo', title: 'Atomic Habits Summary', publisher: 'JamesClear.com', author: 'James Clear', url: 'https://jamesclear.com/atomic-habits-summary', type: 'primaria' },
      { id: 'lally-2009', title: 'How are habits formed: Modelling habit formation in the real world', publisher: 'European Journal of Social Psychology', author: 'Phillippa Lally e colegas', url: 'https://doi.org/10.1002/ejsp.674', publicationDate: '2009-07-16', type: 'estudo', licenseNote: 'Consultado o resumo.' } ],
    relatedIds: ['repeticao-espacada', 'epicteto-controle'],
    cards: [
      { q: 'Quanto tempo um hábito levou para se firmar no estudo de Lally (2009)?', a: 'De 18 a 254 dias: varia muito entre pessoas.' },
      { q: 'Quais são as quatro orientações de Clear para criar um hábito?', a: 'Torná-lo óbvio, atraente, fácil e satisfatório.' } ],
  },
]
