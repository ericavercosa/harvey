const wiki = (id, title, lang, slug, licenseNote) => ({ id, title, publisher: `Wikipedia (${lang === 'pt' ? 'português' : 'inglês'})`, url: `https://${lang}.wikipedia.org/wiki/${slug}`, type: 'referencia', ...(licenseNote ? { licenseNote } : {}) })

export default [
  {
    id: 'corte-1808', title: '1808: quando a capital de um império mudou de continente',
    categoryIds: ['historia'], tags: ['Brasil', 'Portugal', 'Napoleão'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'Para escapar das tropas de Napoleão, a corte portuguesa atravessou o Atlântico. Ao instalar o governo no Rio de Janeiro, mudou o lugar do Brasil dentro da monarquia e encurtou o caminho até a independência.',
    sections: [
      { heading: 'Entre a França e a Inglaterra', paragraphs: [
        'No início do século XIX, França e Reino Unido disputavam a Europa, e Portugal estava no meio. Ceder a Napoleão significava romper com os britânicos, donos dos mares. Resistir significava ser invadido.',
        'A saída foi mudar o centro do poder. Em 29 de novembro de 1807, às vésperas da entrada das tropas francesas em Lisboa, a frota partiu com o príncipe regente dom João.' ] },
      { heading: 'Fuga ou plano?', paragraphs: [
        'A imagem popular é a de uma fuga atrapalhada. Houve pressa, mas a ideia não nasceu ali: transferir a sede para a América já havia sido discutida por estadistas portugueses em outros momentos.',
        'Também se repete que vieram mais de dez mil pessoas. Os historiadores Pedreira e Costa consideram mais plausível algo entre quatro e sete mil.' ] },
      { heading: 'O que mudou aqui', paragraphs: [
        'Ainda em Salvador, em 28 de janeiro de 1808, dom João assinou a [[abertura dos portos]] às nações amigas. O comércio brasileiro deixava de passar obrigatoriamente por Portugal.',
        'Em 1815, o Brasil passou a integrar um [[Reino Unido]] com Portugal e Algarves. Quando a corte voltou a Lisboa, em 1821, era difícil aceitar um retorno à condição anterior. A independência veio no ano seguinte.' ] } ],
    conversationHook: 'No Rio ou em Salvador, a história está na rua. Uma ponte natural: “imagine sua cidade receber, de uma vez, milhares de pessoas e um governo inteiro”.',
    glossaryTerms: [
      { term: 'abertura dos portos', definition: 'Ato de 1808 que permitiu ao Brasil negociar diretamente com nações aliadas de Portugal.' },
      { term: 'Reino Unido', definition: 'Aqui, a união política de Portugal, Brasil e Algarves, criada em 1815. Não confundir com o país britânico.' } ],
    timelineEvents: [
      { date: '1807-11-29', label: '29 nov. 1807', description: 'A corte deixa Lisboa.', sourceId: 'w-corte' },
      { date: '1808-01-28', label: '28 jan. 1808', description: 'Abertura dos portos, em Salvador.', sourceId: 'w-portos' },
      { date: '1808-03', label: 'mar. 1808', description: 'Chegada ao Rio de Janeiro.', sourceId: 'w-corte' },
      { date: '1815-12-16', label: '16 dez. 1815', description: 'Criação do Reino Unido de Portugal, Brasil e Algarves.', sourceId: 'w-reino' },
      { date: '1822-09-07', label: '7 set. 1822', description: 'Independência do Brasil.', sourceId: 'w-reino' } ],
    sources: [
      wiki('w-corte', 'Transferência da corte portuguesa para o Brasil', 'pt', 'Transfer%C3%AAncia_da_corte_portuguesa_para_o_Brasil', 'Reúne as estimativas de Pedreira e Costa.'),
      wiki('w-portos', 'Decreto de Abertura dos Portos às Nações Amigas', 'pt', 'Decreto_de_Abertura_dos_Portos_%C3%A0s_Na%C3%A7%C3%B5es_Amigas'),
      wiki('w-reino', 'Reino Unido de Portugal, Brasil e Algarves', 'pt', 'Reino_Unido_de_Portugal,_Brasil_e_Algarves') ],
    relatedIds: ['muro-de-berlim', 'semana-de-22'],
    cards: [
      { q: 'Por que a corte portuguesa veio para o Brasil em 1807-1808?', a: 'Para preservar a monarquia diante da invasão francesa de Portugal.' },
      { q: 'O que a abertura dos portos, em 1808, permitiu?', a: 'Que o Brasil comerciasse diretamente com nações aliadas de Portugal.' } ],
  },
  {
    id: 'muro-de-berlim', title: 'O muro que caiu por causa de uma entrevista confusa',
    categoryIds: ['historia', 'geopolitica'], tags: ['Alemanha', 'Guerra Fria'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'O Muro de Berlim dividiu a cidade por 28 anos. Caiu na noite de 9 de novembro de 1989, depois que um porta-voz mal informado anunciou regras de viagem. Mas o erro só teve efeito porque o regime já estava fragilizado.',
    sections: [
      { heading: 'Um muro para impedir a saída', paragraphs: [
        'Até 1961, cerca de 3,5 milhões de pessoas deixaram a [[Alemanha Oriental]], por volta de 20% da população. Muitas eram profissionais qualificados. Berlim era a brecha: bastava passar para o lado ocidental.',
        'Em 13 de agosto de 1961, o governo oriental começou a fechar essa passagem. A barreira chegou a 155 quilômetros em torno de Berlim Ocidental. As estimativas de mortos por autoridades orientais na região vão de 136 a mais de 200.' ] },
      { heading: 'A noite da confusão', paragraphs: [
        'Em 1989, reformas na Polônia e na Hungria e grandes protestos pressionavam o regime. Em 9 de novembro, o porta-voz Günter Schabowski anunciou ao vivo novas regras de viagem, sem estar bem informado sobre quando valeriam.',
        'Multidões foram aos postos de fronteira. Sem ordens claras, o oficial Harald Jäger mandou abrir a passagem da rua Bornholmer. As fontes divergem sobre a hora, entre 22h45 e 23h30.' ] },
      { heading: 'Causa ou gatilho?', paragraphs: [
        'É tentador dizer que uma frase derrubou o muro. A frase foi o [[gatilho]]. As causas eram mais antigas: crise econômica, perda de apoio e vizinhos em transformação.',
        'A Alemanha foi reunificada em 3 de outubro de 1990, menos de um ano depois.' ] } ],
    conversationHook: 'A distinção entre causa e gatilho serve para muita coisa: demissões, separações, viradas. “O que aconteceu naquele dia foi a causa ou só a gota d’água?”',
    glossaryTerms: [
      { term: 'Alemanha Oriental', definition: 'Estado socialista alemão que existiu de 1949 a 1990, alinhado à União Soviética.' },
      { term: 'gatilho', definition: 'Fato imediato que desencadeia algo cujas causas já existiam.' } ],
    timelineEvents: [
      { date: '1961-08-13', label: '13 ago. 1961', description: 'Começa a construção.', sourceId: 'w-muro' },
      { date: '1989-11-09', label: '9 nov. 1989', description: 'Fronteira é aberta após o anúncio.', sourceId: 'w-queda' },
      { date: '1990-10-03', label: '3 out. 1990', description: 'Reunificação da Alemanha.', sourceId: 'w-muro' } ],
    sources: [ wiki('w-muro', 'Berlin Wall', 'en', 'Berlin_Wall'), wiki('w-queda', 'Fall of the Berlin Wall', 'en', 'Fall_of_the_Berlin_Wall') ],
    relatedIds: ['poder-de-veto', 'corte-1808'],
    cards: [
      { q: 'Por que a Alemanha Oriental construiu o Muro de Berlim?', a: 'Para impedir a saída em massa de seus cidadãos para o Ocidente.' },
      { q: 'Em que data o Muro de Berlim caiu?', a: '9 de novembro de 1989.' } ],
  },
  {
    id: 'poder-de-veto', title: 'Por que cinco países podem travar a ONU',
    categoryIds: ['geopolitica'], tags: ['ONU', 'diplomacia'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'primaria',
    summary: 'No Conselho de Segurança, 15 países votam, mas cinco deles podem barrar uma decisão sozinhos. O poder de veto foi o preço para manter as grandes potências dentro da organização criada em 1945.',
    sections: [
      { heading: 'Como funciona', paragraphs: [
        'O Conselho de Segurança tem cinco [[membros permanentes]]: China, França, Rússia, Reino Unido e Estados Unidos. Outros dez são eleitos para mandatos de dois anos.',
        'Uma resolução importante precisa de nove votos favoráveis. Mesmo com 14 votos a favor, ela cai se um membro permanente votar contra. Isso é o [[veto]].' ] },
      { heading: 'A brecha da abstenção', paragraphs: [
        'Um membro permanente pode discordar sem bloquear: basta se abster. A resolução passa se tiver os nove votos.',
        'Por isso, no noticiário, vale notar a diferença. Voto contra trava. Abstenção costuma ser um recado de incômodo, não uma barreira.' ] },
      { heading: 'Injusto ou necessário?', paragraphs: [
        'A regra nasceu com a ONU, ao fim da Segunda Guerra. Os autores da Carta entenderam que esses países teriam papel central na manutenção da paz.',
        'Críticos dizem que ela congela o mundo de 1945 e protege aliados das potências. Defensores respondem que, sem o veto, a ONU poderia votar ações contra uma grande potência e provocar um conflito maior, ou perder esse membro. Para mudar a Carta, porém, é preciso o apoio dos próprios cinco.' ] } ],
    conversationHook: 'Todo grupo tem alguém com “poder de veto”, da viagem em família à pizza de sexta. É um jeito leve de entrar em um assunto sério.',
    glossaryTerms: [
      { term: 'membros permanentes', definition: 'Os cinco países com assento fixo no Conselho de Segurança e direito de veto.' },
      { term: 'veto', definition: 'Voto contrário de um membro permanente que impede a aprovação de uma decisão.' } ],
    timelineEvents: [],
    sources: [
      { id: 'onu-voto', title: 'Voting System', publisher: 'Conselho de Segurança da ONU', url: 'https://main.un.org/securitycouncil/en/content/voting-system', type: 'primaria' },
      { id: 'onu-carta', title: 'Carta da ONU, capítulo V', publisher: 'Nações Unidas', url: 'https://www.un.org/en/about-us/un-charter/chapter-5', type: 'primaria' } ],
    relatedIds: ['muro-de-berlim', 'cop31-sem-pacto'],
    cards: [
      { q: 'Quais são os cinco membros permanentes do Conselho de Segurança?', a: 'China, França, Rússia, Reino Unido e Estados Unidos.' },
      { q: 'A abstenção de um membro permanente bloqueia uma resolução?', a: 'Não. Só o voto contrário bloqueia; com nove votos a favor, ela passa.' } ],
  },
  {
    id: 'plano-real', title: 'A moeda invisível que ajudou a derrotar a hiperinflação',
    categoryIds: ['economia', 'historia'], tags: ['inflação', 'Brasil', 'moeda'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'Antes do real, o Brasil usou por alguns meses uma moeda que não existia em papel: a URV. A ideia era fazer as pessoas pensarem em um valor estável enquanto o cruzeiro real derretia.',
    sections: [
      { heading: 'O problema', paragraphs: [
        'Em junho de 1994, os preços subiram 46,58% em um único mês. Salários perdiam valor em dias, e quase tudo era reajustado automaticamente pela inflação passada.',
        'Esse mecanismo se chama [[indexação]]. Ele protege no curto prazo, mas leva a alta de ontem para o preço de amanhã.' ] },
      { heading: 'A saída em duas etapas', paragraphs: [
        'Em 27 de fevereiro de 1994, no governo Itamar Franco, uma medida provisória criou a [[URV]], Unidade Real de Valor. O ministro da Fazenda era Fernando Henrique Cardoso, que reuniu a equipe de economistas do plano.',
        'O pagamento continuava em cruzeiros reais, mas preços e contratos passaram a ter um valor em URV, atualizado todos os dias. A etiqueta em cruzeiros mudava; a referência em URV ficava estável.' ] },
      { heading: 'A troca', paragraphs: [
        'Em 1º de julho de 1994, a referência virou dinheiro: 2.750 cruzeiros reais passaram a valer 1 real. A primeira inflação medida na nova moeda foi de 6,08%, ainda alta para os padrões atuais, mas muito menor que a anterior.',
        'O plano não se resumiu à URV. Envolveu também reformas, juros e câmbio, com custos discutidos até hoje. A lição mais curiosa é psicológica: para estabilizar os preços, foi preciso mudar a forma de pensar neles.' ] } ],
    conversationHook: 'Quem viveu 1994 tem história para contar. Pergunte: “você lembra de correr ao mercado no dia do salário?”, e deixe a pessoa falar.',
    glossaryTerms: [
      { term: 'indexação', definition: 'Reajuste automático de preços, salários ou contratos pela inflação passada.' },
      { term: 'URV', definition: 'Unidade Real de Valor. Referência usada em 1994 para expressar preços antes da criação do real.' } ],
    timelineEvents: [
      { date: '1994-02-27', label: '27 fev. 1994', description: 'Medida provisória cria a URV.', sourceId: 'w-real' },
      { date: '1994-07-01', label: '1º jul. 1994', description: 'O real entra em circulação.', sourceId: 'w-real' } ],
    sources: [ wiki('w-real', 'Plano Real', 'pt', 'Plano_Real', 'A página do Banco Central sobre o plano não abriu durante a consulta.') ],
    relatedIds: ['selic-dezembro-2026', 'rapido-e-devagar'],
    cards: [
      { q: 'O que era a URV?', a: 'Uma referência estável de valor usada em 1994, antes de o real virar moeda.' },
      { q: 'O que é indexação?', a: 'Reajuste automático pela inflação passada, que ajuda a perpetuá-la.' } ],
  },
  {
    id: 'bras-cubas', title: 'Brás Cubas, o defunto mais sincero da literatura',
    categoryIds: ['literatura'], tags: ['Machado de Assis', 'romance'], type: 'general', series: 'alem-das-paginas', verificationStatus: 'referencia',
    summary: 'Machado de Assis entregou a narração de um romance a um homem morto. Sem nada a perder, Brás Cubas conta a vida com franqueza e ironia. O alvo não é só ele: é a elite do Brasil do século XIX.',
    sections: [
      { heading: 'A ideia', paragraphs: [
        '“Memórias Póstumas de Brás Cubas” saiu em partes na Revista Brasileira, de março a dezembro de 1880, e virou livro em 1881.',
        'O narrador se apresenta como [[defunto autor]]: alguém que começou a escrever depois de morrer. O livro já abre dedicado ao verme que primeiro roeu seu cadáver. O humor é sombrio e está avisado desde a primeira página.' ] },
      { heading: 'Uma vida sem grande feito', paragraphs: [
        'Brás é rico, bem relacionado e pouco esforçado. Persegue amores, cargos e fama. Sua última obsessão é um emplasto milagroso que levaria seu nome e curaria todos os males. Ele pega chuva cuidando do projeto, adoece e morre.',
        'A ironia é que o próprio Brás revela seus defeitos sem perceber o tamanho deles. Quem lê precisa desconfiar. É um [[narrador não confiável]].' ] },
      { heading: 'Por que ainda parece novo', paragraphs: [
        'O livro pula no tempo, conversa com o leitor e tem capítulos minúsculos, alguns quase só de pontinhos. Machado reconhecia a influência da forma livre de Laurence Sterne, mas a usou para retratar escravidão, privilégio e vaidade no Brasil.',
        'É comum chamá-lo de marco do realismo brasileiro. O rótulo ajuda, mas não explica tudo: que romance realista é narrado por um morto?' ] } ],
    conversationHook: 'Ótima pergunta para uma conversa mais longa: “se pudesse contar sua vida sem se importar com a opinião de ninguém, o que você contaria diferente?”.',
    glossaryTerms: [
      { term: 'defunto autor', definition: 'Expressão do livro para um morto que se tornou escritor, e não um escritor que morreu.' },
      { term: 'narrador não confiável', definition: 'Narrador cuja versão dos fatos o leitor tem motivos para questionar.' } ],
    timelineEvents: [],
    sources: [
      { id: 'abl-machado', title: 'Machado de Assis – Biografia', publisher: 'Academia Brasileira de Letras', url: 'https://www.academia.org.br/academicos/machado-de-assis/biografia', type: 'referencia' },
      wiki('w-cubas', 'Memórias Póstumas de Brás Cubas', 'pt', 'Mem%C3%B3rias_P%C3%B3stumas_de_Br%C3%A1s_Cubas') ],
    relatedIds: ['anne-carson-nobel', 'semana-de-22'],
    cards: [
      { q: 'Quem narra “Memórias Póstumas de Brás Cubas”?', a: 'O próprio Brás Cubas, depois de morto.' },
      { q: 'O que é um narrador não confiável?', a: 'Aquele cuja versão dos fatos o leitor tem motivos para questionar.' } ],
  },
  {
    id: 'maratona-42km', title: 'Por que a maratona tem 42 quilômetros e 195 metros',
    categoryIds: ['esportes', 'historia'], tags: ['atletismo', 'Olimpíadas'], type: 'general', series: 'como-chegamos-ate-aqui', verificationStatus: 'referencia',
    summary: 'A distância da maratona não vem de um cálculo grego. As primeiras provas tinham cerca de 40 quilômetros. O número atual nasceu do percurso de Londres, em 1908, e só virou padrão em 1921.',
    sections: [
      { heading: 'A lenda', paragraphs: [
        'Conta-se que um mensageiro correu de Maratona a Atenas em 490 a.C. para anunciar a vitória sobre os persas e morreu em seguida.',
        'Heródoto, principal fonte sobre a guerra, não menciona essa corrida. Ele fala de outro trajeto, bem mais longo: de Atenas a Esparta, para pedir ajuda. A versão famosa é lenda, não fato confirmado.' ] },
      { heading: 'A prova moderna', paragraphs: [
        'A corrida foi criada para as Olimpíadas de 1896, em Atenas, por sugestão do estudioso francês Michel Bréal. A distância era de cerca de 40 quilômetros e mudava a cada edição.',
        'Em Londres, em 1908, o percurso oficial ficou em 26 milhas mais 385 jardas dentro do estádio. Em medidas métricas: 42,195 quilômetros. Em 1921, essa distância foi adotada como padrão.' ] },
      { heading: 'O drama que ajudou a fama', paragraphs: [
        'Naquela mesma prova, o italiano Dorando Pietri entrou primeiro no estádio, exausto. Recebeu ajuda antes da linha de chegada e foi [[desclassificado]]. A vitória ficou com o americano Johnny Hayes.',
        'Um percurso específico, portanto, virou regra mundial. Muitos padrões nascem assim: menos por lógica e mais por circunstância.' ] } ],
    conversationHook: 'Quem corre adora falar de corrida. Com esse detalhe você pode perguntar: “você correria os últimos 195 metros se a prova terminasse nos 42?”.',
    glossaryTerms: [ { term: 'desclassificado', definition: 'Excluído do resultado por descumprir uma regra, mesmo após completar a prova.' } ],
    timelineEvents: [
      { date: '1896', label: '1896', description: 'Primeira maratona olímpica, com cerca de 40 km.', sourceId: 'w-maratona' },
      { date: '1908-07-24', label: '24 jul. 1908', description: 'Londres usa 42,195 km.', sourceId: 'w-1908' },
      { date: '1921', label: '1921', description: 'A distância se torna padrão.', sourceId: 'w-maratona' } ],
    sources: [ wiki('w-maratona', 'Marathon', 'en', 'Marathon'), wiki('w-1908', 'Athletics at the 1908 Summer Olympics – Men’s marathon', 'en', 'Athletics_at_the_1908_Summer_Olympics_%E2%80%93_Men%27s_marathon') ],
    relatedIds: ['copa-2026-espanha', 'habitos-atomicos'],
    cards: [
      { q: 'De onde vem a distância de 42,195 km da maratona?', a: 'Do percurso da Olimpíada de Londres, em 1908.' },
      { q: 'O que Heródoto diz sobre a corrida de Maratona a Atenas?', a: 'Nada. Ele relata outra corrida, de Atenas a Esparta.' } ],
  },
  {
    id: 'chega-de-saudade', title: 'Dois minutos que mudaram o jeito de cantar',
    categoryIds: ['musica'], tags: ['bossa nova', 'Brasil', 'João Gilberto'], type: 'general', series: 'por-tras-da-musica', verificationStatus: 'referencia',
    summary: 'Em 1958, João Gilberto gravou “Chega de Saudade” com voz baixa e uma batida nova de violão. A canção de Tom Jobim e Vinicius de Moraes durava dois minutos e é tratada como marco inicial da bossa nova.',
    sections: [
      { heading: 'Duas gravações, um violão', paragraphs: [
        'A canção foi composta em 1956 e gravada primeiro por Elizeth Cardoso, para um disco lançado em maio de 1958. João Gilberto já estava lá, tocando violão, mas não foi creditado no lançamento original.',
        'Em 10 de julho do mesmo ano, ele gravou sua própria versão. É ela que costuma ser apontada como o começo do gênero.' ] },
      { heading: 'O que havia de novo', paragraphs: [
        'O padrão da época valorizava vozes potentes. João cantava quase como quem fala, com voz e violão entrelaçados. A [[batida]] reorganizava o samba nas cordas, e os acordes tinham [[dissonâncias]] associadas ao jazz.',
        'Essa mistura rendeu críticas: para alguns, havia influência americana demais.' ] },
      { heading: 'Nascida em apartamentos', paragraphs: [
        'O movimento cresceu em encontros da classe média carioca. Um dos endereços famosos era o apartamento da família de Nara Leão, em Copacabana, por onde passavam Carlos Lyra e Roberto Menescal.',
        'Marcos iniciais simplificam. O nome “bossa nova” já aparecia em um show no fim de 1957, antes da gravação famosa. Um gênero raramente nasce em um dia só.' ] } ],
    conversationHook: 'Sugira ouvir as duas versões de 1958, a de Elizeth e a de João, e pergunte: “qual parece mais moderna para você?”. A comparação vale mais que qualquer explicação.',
    glossaryTerms: [
      { term: 'batida', definition: 'Padrão rítmico tocado no violão que sustenta a música.' },
      { term: 'dissonâncias', definition: 'Combinações de notas que soam tensas ou inesperadas e pedem continuação.' } ],
    timelineEvents: [
      { date: '1956', label: '1956', description: 'Tom Jobim e Vinicius compõem a canção.', sourceId: 'w-chega' },
      { date: '1958-05', label: 'mai. 1958', description: 'Sai o disco de Elizeth Cardoso.', sourceId: 'w-chega' },
      { date: '1958-07-10', label: '10 jul. 1958', description: 'João Gilberto grava sua versão.', sourceId: 'w-chega' } ],
    sources: [
      { id: 'cravo-albin', title: 'Bossa Nova', publisher: 'Dicionário Cravo Albin da Música Popular Brasileira', url: 'https://dicionariompb.com.br/termo/bossa-nova/', type: 'referencia' },
      wiki('w-chega', 'Chega de Saudade', 'pt', 'Chega_de_Saudade') ],
    relatedIds: ['semana-de-22', 'terroir'],
    cards: [
      { q: 'Que gravação é apontada como marco inicial da bossa nova?', a: '“Chega de Saudade”, por João Gilberto, em julho de 1958.' },
      { q: 'Quem compôs “Chega de Saudade”?', a: 'Tom Jobim (música) e Vinicius de Moraes (letra).' } ],
  },
  {
    id: 'rapido-e-devagar', title: 'Rápido e devagar: as duas velocidades do pensamento',
    categoryIds: ['psicologia'], tags: ['Daniel Kahneman', 'decisão', 'livro'], type: 'general', series: 'alem-das-paginas', verificationStatus: 'referencia',
    summary: 'Em “Rápido e Devagar”, de 2011, Daniel Kahneman descreve dois modos de pensar: um automático, outro que exige esforço. A ideia é útil, desde que lembremos que é uma metáfora e que parte dos estudos citados foi questionada.',
    sections: [
      { heading: 'A ideia central', paragraphs: [
        'O [[Sistema 1]] é rápido e intuitivo: reconhece um rosto irritado, completa uma frase conhecida, resolve 2 + 2. O [[Sistema 2]] é lento e trabalhoso: preenche um formulário, compara contratos, faz uma conta longa.',
        'O modo rápido acerta muito e poupa energia. O problema surge quando ele responde a uma pergunta difícil trocando-a, sem avisar, por outra mais fácil. “Este negócio é bom?” vira “gostei desta pessoa?”.' ] },
      { heading: 'De onde vem', paragraphs: [
        'Kahneman era psicólogo e recebeu, em 2002, o prêmio de Economia em memória de Alfred Nobel. Com Amos Tversky, mostrou que decisões reais se afastam do cálculo frio. Uma das descobertas é a [[aversão à perda]]: perder costuma pesar mais do que ganhar o mesmo valor.' ] },
      { heading: 'O contraponto', paragraphs: [
        'Os “sistemas” não são partes do cérebro. São nomes para dois estilos de processamento.',
        'Além disso, estudos de priming citados no livro, sobre pequenos estímulos que mudariam o comportamento, foram postos em dúvida na crise de replicação da psicologia. Isso não derruba o livro inteiro. Mostra que até uma obra respeitada deve ser lida com data e cautela.' ] },
      { heading: 'Uma aplicação', paragraphs: [
        'Em decisões importantes, vale criar uma pausa: anotar os critérios antes de ver a oferta ou dormir uma noite antes de responder. Isso também é uma forma honesta de ajudar outra pessoa a decidir, sem apressá-la.' ] } ],
    conversationHook: 'Um bom convite à conversa: “você decide mais no impulso ou precisa dormir em cima da ideia?”. Escute a resposta com atenção: ela diz como a pessoa gosta de ser tratada.',
    glossaryTerms: [
      { term: 'Sistema 1', definition: 'Nome dado ao pensamento rápido, automático e intuitivo.' },
      { term: 'Sistema 2', definition: 'Nome dado ao pensamento lento, deliberado e que exige esforço.' },
      { term: 'aversão à perda', definition: 'Tendência de sentir uma perda com mais força do que um ganho equivalente.' } ],
    timelineEvents: [],
    sources: [
      { id: 'nobel-kahneman', title: 'Daniel Kahneman – Facts', publisher: 'NobelPrize.org', url: 'https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/', type: 'primaria' },
      wiki('w-tfs', 'Thinking, Fast and Slow', 'en', 'Thinking,_Fast_and_Slow', 'Síntese da obra e da crítica aos estudos de priming.') ],
    relatedIds: ['como-chegar-ao-sim', 'repeticao-espacada'],
    cards: [
      { q: 'Qual a diferença entre Sistema 1 e Sistema 2, segundo Kahneman?', a: 'O 1 é rápido e automático; o 2 é lento e exige esforço.' },
      { q: 'O que é aversão à perda?', a: 'Sentir uma perda com mais força do que um ganho equivalente.' } ],
  },
]
