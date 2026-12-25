const wiki = (id, title, lang, slug, licenseNote) => ({ id, title, publisher: `Wikipedia (${lang === 'pt' ? 'português' : 'inglês'})`, url: `https://${lang}.wikipedia.org/wiki/${slug}`, type: 'referencia', ...(licenseNote ? { licenseNote } : {}) })

export default [
  {
    id: 'revolta-da-vacina', title: 'Revolta da Vacina: não era só sobre a vacina',
    categoryIds: ['historia', 'politica-sociedade'], tags: ['Rio de Janeiro', 'saúde pública', 'República'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'Em novembro de 1904, o Rio de Janeiro viveu uma semana de barricadas contra a vacinação obrigatória. A varíola era real e a vacina funcionava. Mas a cidade também reagia a casas demolidas, fiscais na porta e um governo que mandava sem explicar.',
    sections: [
      { heading: 'Uma capital em obras', paragraphs: [
        'O presidente Rodrigues Alves queria modernizar a então capital, conhecida por suas epidemias. O prefeito Pereira Passos alargou ruas e derrubou [[cortiços]]. Parte dos moradores pobres, sem alternativa, foi para os morros.',
        'O médico Oswaldo Cruz assumiu a saúde pública em 1903. Suas equipes combatiam mosquitos, desinfetavam casas e podiam multar. Os resultados importavam, mas o método irritava.' ] },
      { heading: 'O estopim', paragraphs: [
        'A lei de 31 de outubro de 1904 tornou obrigatória a vacina contra a varíola em todo o país. Em 9 de novembro, um jornal publicou o plano de aplicação: sem comprovante, a pessoa teria dificuldade para se matricular na escola, trabalhar, viajar ou casar.',
        'Havia medo da vacina, pouca informação e uma campanha moral contra a ideia de estranhos examinarem mulheres dentro de casa. Os protestos começaram no dia 10.' ] },
      { heading: 'Uma semana de confronto', paragraphs: [
        'Bondes foram virados e barricadas, erguidas. Militares da oposição tentaram aproveitar a crise para derrubar o governo, na noite de 14 para 15, e fracassaram.',
        'No dia 16, o governo decretou [[estado de sítio]] e suspendeu a obrigatoriedade. O saldo mais citado é de 30 mortos, 110 feridos, 945 presos e 461 deportados para o Acre. A repressão atingiu também gente sem ligação comprovada com a revolta.' ] },
      { heading: 'Duas leituras, uma lição', paragraphs: [
        'Chamar a revolta de pura ignorância apaga as remoções e a truculência. Tratá-la como prova contra vacinas também erra: em nova epidemia, entre 1907 e 1908, muita gente procurou os postos por vontade própria.',
        'A varíola foi declarada erradicada do mundo em 1980, graças à vacinação. A discussão que ficou é outra: em saúde pública, ter razão técnica não dispensa conquistar confiança.' ] } ],
    conversationHook: 'Funciona bem em conversa sobre qualquer mudança imposta: “as pessoas estavam contra a ideia ou contra o jeito como ela chegou?”.',
    glossaryTerms: [
      { term: 'cortiços', definition: 'Casarões divididos em muitos cômodos pequenos, alugados a várias famílias.' },
      { term: 'estado de sítio', definition: 'Medida excepcional que suspende temporariamente algumas garantias legais em uma crise grave.' } ],
    timelineEvents: [
      { date: '1904-10-31', label: '31 out. 1904', description: 'Lei torna obrigatória a vacina contra a varíola.', sourceId: 'lei-1261' },
      { date: '1904-11-10', label: '10 nov. 1904', description: 'Começam os protestos no centro do Rio.', sourceId: 'w-revolta' },
      { date: '1904-11-16', label: '16 nov. 1904', description: 'Estado de sítio e suspensão da obrigatoriedade.', sourceId: 'w-revolta' },
      { date: '1980', label: '1980', description: 'A Organização Mundial da Saúde certifica a erradicação da varíola.', sourceId: 'w-variola' } ],
    sources: [
      wiki('w-revolta', 'Revolta da Vacina', 'pt', 'Revolta_da_Vacina', 'Apoia-se em obras como as de José Murilo de Carvalho e Nicolau Sevcenko.'),
      { id: 'lei-1261', title: 'Lei nº 1.261, de 31 de outubro de 1904', publisher: 'Câmara dos Deputados', url: 'https://www2.camara.leg.br/legin/fed/lei/1900-1909/lei-1261-31-outubro-1904-584180-publicacaooriginal-106938-pl.html', publicationDate: '1904-10-31', type: 'primaria' },
      { id: 'chc', title: 'A Revolta da Vacina', publisher: 'Ciência Hoje das Crianças', url: 'https://chc.org.br/a-revolta-da-vacina-2/', type: 'referencia', licenseNote: 'Usada para a epidemia de 1907 e 1908. Traz agosto como mês da lei; o texto oficial mostra outubro.' },
      wiki('w-variola', 'Varíola', 'pt', 'Var%C3%ADola') ],
    relatedIds: ['corte-1808', 'semana-de-22'],
    cards: [
      { q: 'Além da vacina obrigatória, o que alimentou a Revolta da Vacina, em 1904?', a: 'As demolições e remoções no Rio, as inspeções nas casas e a falta de explicação à população.' },
      { q: 'Contra qual doença era a vacina que se tornou obrigatória em 1904?', a: 'A varíola, declarada erradicada no mundo em 1980.' } ],
  },
  {
    id: 'quarto-de-despejo', title: 'Quarto de Despejo: a escritora que o Brasil quis ler, mas não quis ouvir inteira',
    categoryIds: ['literatura', 'politica-sociedade'], tags: ['Carolina Maria de Jesus', 'diário', 'São Paulo'], type: 'general', series: 'alem-das-paginas', verificationStatus: 'primaria',
    summary: 'Carolina Maria de Jesus catava papel, criava três filhos sozinha e escrevia em cadernos que recolhia. Seu diário, publicado em 1960, vendeu dez mil exemplares em uma semana. Décadas depois, pesquisadores mostraram o que a edição havia cortado.',
    sections: [
      { heading: 'Quem escrevia', paragraphs: [
        'Carolina nasceu em Sacramento, Minas Gerais, em 1914, e frequentou a escola por cerca de dois anos. Viveu em São Paulo, na favela do Canindé, às margens do Tietê.',
        'Em 1958, o jornalista Audálio Dantas foi fazer uma reportagem no local e soube dos cadernos. Publicou trechos na imprensa e depois organizou o livro. Mas ela não começou ali: já escrevia havia anos e tentava ser publicada.' ] },
      { heading: 'O que o diário mostra', paragraphs: [
        'O livro acompanha dias entre 1955 e 1960. A fome aparece quase como personagem: define a hora de sair, o humor e o que se pode dar aos filhos.',
        'O título é uma [[metáfora]] da autora: se a cidade fosse uma casa, a favela seria o cômodo onde se joga o que não se quer ver. Ela também observa os vizinhos com dureza e se vê como escritora.' ] },
      { heading: 'O que ficou de fora', paragraphs: [
        'Dantas dizia ter mexido pouco. Ao comparar o livro com os cadernos, publicados sem cortes em 1996 como “Meu estranho diário”, a pesquisadora Ana Cláudia dos Santos São Bernardo aponta mudanças consideráveis e muitos cortes. Saíram, por exemplo, críticas mais fortes a pessoas públicas e passagens que reproduziam preconceitos da época, como ataques a nordestinos.',
        'Ela nota ainda que alguns erros de ortografia foram mantidos, o que reforçava a imagem de uma autora quase sem instrução. É uma interpretação, mas se apoia na comparação dos textos. O outro lado também conta: foi essa edição que levou o livro a milhares de leitores.' ] },
      { heading: 'Depois do sucesso', paragraphs: [
        'Carolina deixou a favela e publicou outros livros, com pouca repercussão. Morreu em 1977, em um sítio em Parelheiros, com dificuldades financeiras nos últimos anos.',
        'Hoje é lida em escolas e vestibulares. As fontes divergem sobre o número de traduções; as mais comuns falam em treze ou catorze idiomas.' ] } ],
    conversationHook: 'Para quem gosta de livros: “quando um editor corrige a voz de alguém, ele ajuda ou apaga?”.',
    glossaryTerms: [
      { term: 'metáfora', definition: 'Uso de uma imagem para falar de outra coisa, por semelhança.' } ],
    timelineEvents: [
      { date: '1914-03-14', label: '14 mar. 1914', description: 'Nasce em Sacramento, Minas Gerais.', sourceId: 'w-carolina' },
      { date: '1958-05-09', label: '9 mai. 1958', description: 'Sai a primeira reportagem de Audálio Dantas com trechos do diário.', sourceId: 'w-quarto' },
      { date: '1960-08', label: 'ago. 1960', description: 'Publicação de “Quarto de Despejo”.', sourceId: 'w-quarto' },
      { date: '1977-02-13', label: '13 fev. 1977', description: 'Morre em São Paulo.', sourceId: 'w-carolina' },
      { date: '1996', label: '1996', description: 'Os cadernos saem sem cortes em “Meu estranho diário”.', sourceId: 'est-edicao' } ],
    sources: [
      { id: 'est-edicao', title: 'A construção do outro nas edições e traduções da obra de Carolina Maria de Jesus', publisher: 'Estudos de Literatura Brasileira Contemporânea', url: 'https://www.redalyc.org/journal/3231/323159613021/html/', publicationDate: '2019', type: 'estudo', licenseNote: 'Artigo de Ana Cláudia dos Santos São Bernardo.' },
      wiki('w-quarto', 'Quarto de Despejo', 'pt', 'Quarto_de_Despejo'),
      wiki('w-carolina', 'Carolina Maria de Jesus', 'pt', 'Carolina_Maria_de_Jesus', 'A própria página avisa que parte do conteúdo precisa de mais referências.'),
      wiki('w-carolina-en', 'Carolina Maria de Jesus', 'en', 'Carolina_Maria_de_Jesus', 'Usada para as tentativas de publicação anteriores a 1958.') ],
    relatedIds: ['bras-cubas', 'semana-de-22'],
    cards: [
      { q: 'O que significa o título “Quarto de Despejo”?', a: 'A favela como o cômodo da cidade onde se joga o que não se quer ver.' },
      { q: 'O que a comparação com os cadernos originais de Carolina revelou?', a: 'Que a edição de 1960 cortou e alterou trechos do diário.' } ],
  },
  {
    id: 'salto-fosbury', title: 'O homem que pulou de costas e mudou um esporte',
    categoryIds: ['esportes', 'ciencia'], tags: ['atletismo', 'Olimpíadas', 'física'], type: 'general', series: 'a-ciencia-explica', verificationStatus: 'referencia',
    summary: 'Dick Fosbury não conseguia aprender o salto em altura do jeito certo. Inventou o seu, foi chamado de preguiçoso e ganhou o ouro olímpico em 1968. Doze anos depois, a grande maioria dos finalistas olímpicos saltava como ele.',
    sections: [
      { heading: 'Um aluno mediano', paragraphs: [
        'Nos anos 1960, a técnica dominante era passar sobre a barra de barriga para baixo, uma perna por vez. No colégio, no Oregon, Fosbury não coordenava os movimentos. Voltou então a um estilo antigo e foi adaptando, até passar de costas, com a cabeça primeiro.',
        'Um jornal local o comparou a um peixe se debatendo no barco. Outro o chamou de saltador mais preguiçoso do mundo. O apelido em inglês, “flop”, ficou.' ] },
      { heading: 'O truque está na física', paragraphs: [
        'O corpo não precisa estar inteiro acima da barra ao mesmo tempo. Ao arquear as costas, o atleta passa por partes: cabeça, tronco, quadril e pernas. Assim, o [[centro de massa]] pode ficar mais baixo do que ficaria em outras técnicas e, em teoria, até passar por baixo da barra.',
        'A corrida em curva também ajuda: o corpo se inclina e ganha rotação na hora de subir.' ] },
      { heading: 'A invenção que dependia de um colchão', paragraphs: [
        'Cair de costas em areia ou serragem seria perigoso. Nos Estados Unidos, universidades e depois colégios estavam trocando esses pisos por espuma. Sem isso, a ideia dificilmente teria futuro. Nem todo lugar tinha o material, e Fosbury chegou a lesionar vértebras.',
        'Ele também não estava sozinho: a canadense Debbie Brill desenvolvia um salto parecido na mesma época.' ] },
      { heading: 'Cidade do México, 1968', paragraphs: [
        'Fosbury venceu com 2,24 metros, recorde olímpico, na última tentativa. Tentou o recorde mundial, então de 2,28, e não conseguiu.',
        'Em 1972, 28 dos 40 competidores já usavam seu estilo, embora o campeão masculino ainda saltasse do modo antigo. Em 1980, eram 13 dos 16 finalistas. Fosbury formou-se em engenharia civil e morreu em 2023, aos 76 anos.' ] } ],
    conversationHook: 'Serve para esporte e para trabalho: “que regra a gente segue só porque todo mundo sempre fez assim?”. O regulamento só exigia saltar com um pé.',
    glossaryTerms: [
      { term: 'centro de massa', definition: 'Ponto médio de distribuição da massa de um corpo. Conforme a posição, pode ficar até fora dele.' } ],
    timelineEvents: [
      { date: '1963', label: 'c. 1963', description: 'Aos 16 anos, Fosbury começa a testar uma técnica própria.', approximate: true, sourceId: 'w-fosbury' },
      { date: '1968-10-20', label: '20 out. 1968', description: 'Ouro na Cidade do México, com 2,24 m.', sourceId: 'w-prova' },
      { date: '1980', label: '1980', description: 'Treze dos 16 finalistas olímpicos usam a técnica.', sourceId: 'w-fosbury' },
      { date: '2023-03-12', label: '12 mar. 2023', description: 'Morre aos 76 anos.', sourceId: 'w-fosbury' } ],
    sources: [
      wiki('w-fosbury', 'Dick Fosbury', 'en', 'Dick_Fosbury', 'As páginas do Comitê Olímpico Internacional sobre o atleta não abriram na consulta.'),
      wiki('w-prova', 'Athletics at the 1968 Summer Olympics, Men’s high jump', 'en', 'Athletics_at_the_1968_Summer_Olympics_%E2%80%93_Men%27s_high_jump'),
      wiki('w-flop', 'Fosbury flop', 'en', 'Fosbury_flop', 'Usada para a explicação física.') ],
    relatedIds: ['maratona-42km', 'toyota-parar-a-linha'],
    cards: [
      { q: 'Como Dick Fosbury passava sobre a barra no salto em altura?', a: 'De costas, com a cabeça primeiro e o corpo arqueado.' },
      { q: 'Que mudança material tornou viável o salto de Fosbury?', a: 'As áreas de queda de espuma, que permitiam cair de costas com mais segurança.' } ],
  },
]
