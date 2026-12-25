// Atualidades do pacote inicial. Fatos conferidos em 25/12/2026 nas fontes listadas em cada artigo.
// [[termo]] no texto abre o glossário.
export default [
  {
    id: 'selic-dezembro-2026', title: 'Por que o Banco Central parou de cortar os juros',
    categoryIds: ['economia'], tags: ['juros', 'inflação', 'Copom'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-12-09', verificationStatus: 'primaria',
    summary: 'O Copom manteve a Selic em 13,75% ao ano em 9 de dezembro de 2026. Foi a segunda pausa seguida, depois de cinco cortes no ano. O motivo central: a inflação voltou a acelerar e as expectativas para 2027 pioraram.',
    sections: [
      { heading: 'O que aconteceu', paragraphs: [
        'A [[Selic]] começou 2026 em 15% ao ano. Entre março e setembro, o [[Copom]] fez cinco cortes seguidos de 0,25 ponto, até 13,75%. Em novembro e dezembro, parou. A decisão de dezembro teve o voto de todos os membros listados no comunicado.',
        'Pausar não é o mesmo que subir. O Banco Central está dizendo que o nível atual já freia a economia, mas que ainda não há segurança para aliviar mais.' ] },
      { heading: 'Os dois lados da balança', paragraphs: [
        'De um lado, a economia dá sinais de desaceleração, principalmente nos setores mais sensíveis ao ciclo, e o mercado de trabalho, embora resistente, começa a perder fôlego. Isso favoreceria juros menores.',
        'Do outro, a inflação cheia acelerou e segue acima do limite superior da meta. O comunicado cita os conflitos no Oriente Médio, que encarecem o petróleo, e juros mais altos nas economias avançadas. As [[expectativas de inflação]] do mercado estavam em 5,2% para 2026 e 5,3% para 2027.' ] },
      { heading: 'O que observar', paragraphs: [
        'O comitê olha para a frente: seu alvo agora é a inflação do segundo trimestre de 2028, projetada em 3,6%. Isso ocorre porque os juros demoram a fazer efeito. Uma decisão tomada hoje afeta crédito, consumo e preços ao longo de muitos meses.',
        'O comunicado não informa quando os cortes voltarão. Qualquer data que você ouvir é previsão, não anúncio.' ] } ],
    conversationHook: 'Quando alguém reclamar do preço do financiamento, vale perguntar: “você acha que o problema maior hoje é o juro alto ou a inflação que não cede?”. A conversa costuma sair do óbvio.',
    glossaryTerms: [
      { term: 'Selic', definition: 'Taxa básica de juros do Brasil. Serve de referência para empréstimos, financiamentos e investimentos.' },
      { term: 'Copom', definition: 'Comitê de Política Monetária do Banco Central. Reúne-se periodicamente para definir a Selic.' },
      { term: 'expectativas de inflação', definition: 'Previsões de analistas sobre a alta futura dos preços. Importam porque influenciam reajustes feitos hoje.' } ],
    timelineEvents: [
      { date: '2026-01-28', label: '28 jan. 2026', description: 'Selic mantida em 15%.', sourceId: 'bcb-lista' },
      { date: '2026-03-18', label: '18 mar. 2026', description: 'Primeiro corte do ano, para 14,75%.', sourceId: 'bcb-lista' },
      { date: '2026-09-16', label: '16 set. 2026', description: 'Quinto corte seguido, para 13,75%.', sourceId: 'bcb-lista' },
      { date: '2026-12-09', label: '9 dez. 2026', description: 'Segunda manutenção seguida em 13,75%.', sourceId: 'bcb-283' } ],
    sources: [
      { id: 'bcb-283', title: 'Comunicado da 283ª reunião do Copom', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/controleinflacao/comunicadoscopom', publicationDate: '2026-12-09', type: 'primaria' },
      { id: 'bcb-lista', title: 'Histórico das taxas de juros fixadas pelo Copom', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/controleinflacao/historicotaxasjuros', type: 'primaria' } ],
    relatedIds: ['plano-real', 'acordo-mercosul-ue'],
    cards: [
      { q: 'Em quanto o Copom manteve a Selic em dezembro de 2026?', a: '13,75% ao ano.' },
      { q: 'Por que o Copom mira a inflação de mais de um ano à frente?', a: 'Porque os juros demoram a afetar crédito, consumo e preços.' } ],
  },
  {
    id: 'acordo-mercosul-ue', title: 'Mercosul e União Europeia: o acordo já vale, mas não por inteiro',
    categoryIds: ['geopolitica', 'economia'], tags: ['comércio', 'Europa', 'Mercosul'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-05-01', verificationStatus: 'primaria',
    summary: 'Desde 1º de maio de 2026, a parte comercial do acordo é aplicada de forma provisória. Tarifas começaram a cair, aos poucos. A palavra “provisória” importa: ainda há etapas jurídicas na Europa.',
    sections: [
      { heading: 'O que mudou', paragraphs: [
        'Depois de mais de duas décadas de negociação, o Brasil notificou a Comissão Europeia em 18 de março de 2026 de que havia concluído sua ratificação. A resposta europeia veio no dia 24, e a aplicação começou em 1º de maio.',
        'O acordo prevê eliminar gradualmente os impostos de importação sobre mais de 91% das mercadorias que a União Europeia vende ao Mercosul. Carros, remédios, vinhos e azeite estão entre os produtos citados pela Comissão. O mercado somado passa de 700 milhões de pessoas.' ] },
      { heading: 'Por que “provisória”', paragraphs: [
        'A [[aplicação provisória]] permite que as regras comerciais funcionem antes de o processo político terminar. A Comissão Europeia seguiu esse caminho apesar da oposição da França, onde agricultores temem a concorrência sul-americana.',
        'O Parlamento Europeu também enviou o texto ao Tribunal de Justiça da União Europeia, que analisa sua legalidade. As fontes consultadas não registram uma decisão final.',
        'Para reduzir essa resistência, o acordo inclui proteções para setores agrícolas europeus considerados sensíveis.' ] },
      { heading: 'O detalhe dos nomes', paragraphs: [
        'O texto também protege no Mercosul 344 [[indicações geográficas]] europeias. São nomes ligados a um lugar, como certos queijos, vinhos e azeites, que não podem ser usados por imitações.',
        'Os efeitos no bolso não são imediatos nem iguais para todos. Redução gradual de tarifa não garante preço menor na prateleira: câmbio, frete e margem das lojas também contam.' ] } ],
    conversationHook: 'Com quem gosta de vinho ou de carro, o acordo vira assunto fácil: “você já notou alguma diferença de preço nos importados ou ainda não chegou na prateleira?”.',
    glossaryTerms: [
      { term: 'aplicação provisória', definition: 'Uso de partes de um tratado antes da conclusão de todas as aprovações necessárias.' },
      { term: 'indicações geográficas', definition: 'Nomes que identificam produtos cuja qualidade ou reputação vem do lugar de origem.' } ],
    timelineEvents: [
      { date: '2026-03-18', label: '18 mar. 2026', description: 'Brasil informa à Comissão Europeia que concluiu a ratificação.', sourceId: 'ab-acordo' },
      { date: '2026-03-24', label: '24 mar. 2026', description: 'União Europeia responde e cumpre a exigência para o início.', sourceId: 'ab-acordo' },
      { date: '2026-05-01', label: '1º mai. 2026', description: 'Começa a aplicação provisória.', sourceId: 'ce-acordo' } ],
    sources: [
      { id: 'ce-acordo', title: 'Acordo comercial provisório UE-Mercosul entra em aplicação', publisher: 'Comissão Europeia, Representação em Portugal', url: 'https://portugal.representation.ec.europa.eu/atualidade-e-eventos/atualidade/acordo-comercial-provisorio-ue-mercosul-entra-em-aplicacao-2026-04-30_pt', publicationDate: '2026-04-30', type: 'primaria' },
      { id: 'ab-acordo', title: 'Acordo Mercosul-UE valerá provisoriamente em maio, confirma governo', publisher: 'Agência Brasil', author: 'Wellton Máximo', url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-03/acordo-mercosul-ue-valera-provisoriamente-em-maio-confirma-governo', publicationDate: '2026-03-24', type: 'imprensa' },
      { id: 'swi-acordo', title: 'União Europeia anuncia aplicação provisória do acordo com o Mercosul', publisher: 'SWI swissinfo.ch', url: 'https://www.swissinfo.ch/por/uni%C3%A3o-europeia-anuncia-aplica%C3%A7%C3%A3o-provis%C3%B3ria-do-acordo-com-o-mercosul/91009227', type: 'imprensa' } ],
    relatedIds: ['terroir', 'poder-de-veto', 'selic-dezembro-2026'],
    cards: [
      { q: 'Desde quando o acordo comercial Mercosul-UE é aplicado provisoriamente?', a: '1º de maio de 2026.' },
      { q: 'O que significa aplicar um tratado provisoriamente?', a: 'Usar parte das regras antes de concluir todas as aprovações.' } ],
  },
  {
    id: 'cop31-sem-pacto', title: 'COP31 terminou sem o grande acordo que prometia',
    categoryIds: ['politica-sociedade', 'geografia'], tags: ['clima', 'diplomacia'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-11-22', verificationStatus: 'referencia',
    summary: 'A conferência do clima em Antália, na Turquia, não aprovou seu texto político principal. O “pacto de Antália” foi rejeitado por não tratar com clareza dos combustíveis fósseis. Decisões técnicas, porém, avançaram.',
    sections: [
      { heading: 'O que falhou', paragraphs: [
        'A presidência da conferência, dividida entre Turquia e Austrália, propôs um texto geral para resumir os compromissos do encontro. Esse tipo de documento é chamado de [[decisão de capa]].',
        'Nas horas finais, a União Europeia, o Reino Unido e vários países vulneráveis ao clima rejeitaram a proposta. O texto não trazia referência clara à redução de combustíveis fósseis. Países produtores de petróleo resistiam justamente a essa menção.' ] },
      { heading: 'A outra disputa: dinheiro', paragraphs: [
        'Muitos países em desenvolvimento tinham uma queixa diferente: a falta de avanço no financiamento. A tentativa de definir em US$ 120 bilhões a meta para [[adaptação climática]] até 2035 não entrou nos textos finais.',
        'São duas prioridades legítimas que nem sempre andam juntas: cortar as emissões e pagar pelos danos que já chegam.' ] },
      { heading: 'O que avançou', paragraphs: [
        'A conferência não terminou de mãos vazias. Houve decisões sobre transição justa, adaptação e cooperação, e um avanço para direcionar receitas de mercados de carbono ao fundo de adaptação da ONU.',
        'Como interpretar? Há quem veja o fracasso do pacto como sinal de crise do modelo. Especialistas ouvidos pelo Carbon Brief foram mais cautelosos: a aposta política que falhou era da presidência, e uma decisão de capa nem sempre é obrigatória.' ] } ],
    conversationHook: 'Uma boa pergunta para quem acompanha o tema: “é melhor um acordo fraco assinado por todos ou nenhum acordo?”. Não há resposta certa, e os dois lados têm argumentos.',
    glossaryTerms: [
      { term: 'decisão de capa', definition: 'Texto político geral que resume os resultados de uma conferência do clima.' },
      { term: 'adaptação climática', definition: 'Medidas para conviver com efeitos do clima, como obras contra enchentes e lavouras mais resistentes.' } ],
    timelineEvents: [],
    sources: [
      { id: 'cb-cop31', title: 'COP31: Key outcomes agreed at the UN climate talks in Antalya', publisher: 'Carbon Brief', url: 'https://www.carbonbrief.org/cop31-key-outcomes-agreed-at-the-un-climate-talks-in-antalya', publicationDate: '2026-11', type: 'imprensa', licenseNote: 'Publicação especializada em clima. A página oficial da ONU não abriu durante a consulta.' } ],
    relatedIds: ['rios-voadores', 'poder-de-veto'],
    cards: [
      { q: 'Por que o “pacto de Antália” foi rejeitado na COP31?', a: 'Principalmente por não tratar com clareza dos combustíveis fósseis.' },
      { q: 'O que é adaptação climática?', a: 'Medidas para conviver com os efeitos do clima, além de reduzir emissões.' } ],
  },
  {
    id: 'copa-2026-espanha', title: 'Espanha, bicampeã na maior Copa da história',
    categoryIds: ['esportes'], tags: ['futebol', 'Copa do Mundo'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-07-19', verificationStatus: 'primaria',
    summary: 'A Espanha venceu a Argentina por 1 a 0, na prorrogação, e conquistou a Copa de 2026. Ferran Torres fez o gol aos 106 minutos. Foi a primeira edição com 48 seleções e três países-sede.',
    sections: [
      { heading: 'O jogo', paragraphs: [
        'A final foi disputada em 19 de julho de 2026, no estádio de Nova York/Nova Jersey, nos Estados Unidos, diante de 80.663 pessoas. Depois de 90 minutos sem gols, a decisão foi para a [[prorrogação]].',
        'Aos 106 minutos, Nico Williams desviou de cabeça e Ferran Torres marcou. A Argentina ainda teve chances no fim, mas não empatou. Rodri, capitão espanhol, recebeu a taça.' ] },
      { heading: 'O que o título representa', paragraphs: [
        'É a segunda estrela da Espanha. A primeira veio em 2010, também por 1 a 0 e também na prorrogação, contra a Holanda.',
        'A Argentina defendia o título conquistado em 2022.' ] },
      { heading: 'Um torneio diferente', paragraphs: [
        'Pela primeira vez, a Copa reuniu 48 seleções, em vez de 32, e foi organizada por três países: Estados Unidos, México e Canadá. A final também teve um show no intervalo, com Madonna, Shakira, BTS e Justin Bieber, algo inédito em finais de Copa.',
        'O formato divide opiniões. Mais seleções significam mais países representados. Críticos apontam o calendário mais cheio e o risco de jogos desequilibrados.' ] } ],
    conversationHook: 'Futebol abre portas com quase todo mundo. Em vez de perguntar “gostou da Copa?”, experimente: “você prefere a Copa com 48 seleções ou sente falta do formato antigo?”.',
    glossaryTerms: [ { term: 'prorrogação', definition: 'Tempo extra de 30 minutos, em duas partes de 15, usado quando um jogo eliminatório termina empatado.' } ],
    timelineEvents: [],
    sources: [
      { id: 'fifa-final', title: 'España gana su segunda estrella y pone el broche de oro a la Copa Mundial de la FIFA 2026', publisher: 'FIFA', url: 'https://inside.fifa.com/es/organisation/news/estadio-nueva-york-jersey-espana-campeona-del-mundo-mbappe-haaland', publicationDate: '2026-07-19', type: 'primaria' },
      { id: 'wiki-final', title: '2026 FIFA World Cup final', publisher: 'Wikipedia (inglês)', url: 'https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_final', type: 'referencia', licenseNote: 'Usada para autor do gol, minuto e público.' } ],
    relatedIds: ['maratona-42km'],
    cards: [
      { q: 'Quem venceu a Copa do Mundo de 2026, e contra quem?', a: 'Espanha, 1 a 0 sobre a Argentina, na prorrogação.' },
      { q: 'O que mudou no número de seleções na Copa de 2026?', a: 'Passou de 32 para 48.' } ],
  },
  {
    id: 'artemis-ii', title: 'Artemis II: quatro pessoas foram mais longe do que qualquer outra',
    categoryIds: ['ciencia'], tags: ['espaço', 'Lua', 'NASA'], type: 'current_affairs', series: 'a-ciencia-explica',
    eventAt: '2026-04-10', verificationStatus: 'primaria',
    summary: 'Em abril de 2026, quatro astronautas deram a volta na Lua e voltaram à Terra. Chegaram a cerca de 406,8 mil quilômetros de casa, um recorde. Eles não pousaram: o objetivo era testar a nave com gente a bordo.',
    sections: [
      { heading: 'A viagem', paragraphs: [
        'A missão partiu da Flórida em 1º de abril de 2026 e terminou no oceano Pacífico, perto de San Diego, no dia 10. A bordo da nave Orion estavam Reid Wiseman, Victor Glover, Christina Koch e o canadense Jeremy Hansen.',
        'Foram as primeiras pessoas a viajar até a vizinhança da Lua em mais de meio século. No ponto mais distante, estavam a 252.756 milhas da Terra.' ] },
      { heading: 'Por que não pousaram', paragraphs: [
        'A Artemis II foi um [[voo de teste]]. Antes de tentar um pouso, a NASA precisava verificar como a nave protege e mantém uma tripulação no espaço profundo.',
        'A rota escolhida foi um [[sobrevoo]]: a nave passa pela Lua e retorna, sem entrar em órbita nem descer.' ] },
      { heading: 'O que ainda é incerto', paragraphs: [
        'Teste concluído não é pouso garantido. A volta de pessoas à superfície depende de outros veículos, como o módulo de pouso, e de novas missões. Datas de programas espaciais mudam com frequência.',
        'Por isso, vale separar o que foi feito, uma viagem tripulada ao redor da Lua, do que está planejado.' ] } ],
    conversationHook: 'Funciona com crianças e adultos: “se oferecessem dez dias numa cabine apertada com três colegas para ver a Lua de perto, você iria?”.',
    glossaryTerms: [
      { term: 'voo de teste', definition: 'Missão feita para verificar se o veículo e os procedimentos funcionam antes de tarefas mais arriscadas.' },
      { term: 'sobrevoo', definition: 'Passagem perto de um corpo celeste sem entrar em órbita nem pousar.' } ],
    timelineEvents: [
      { date: '2026-04-01', label: '1º abr. 2026', description: 'Lançamento na Flórida.', sourceId: 'nasa-missao' },
      { date: '2026-04-10', label: '10 abr. 2026', description: 'Retorno, no oceano Pacífico.', sourceId: 'nasa-retorno' } ],
    sources: [
      { id: 'nasa-retorno', title: 'NASA Welcomes Record-Setting Artemis II Moonfarers Back to Earth', publisher: 'NASA', url: 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/', publicationDate: '2026-04-10', type: 'primaria', licenseNote: 'Texto atualizado pela NASA em 7/5/2026 com a distância oficial.' },
      { id: 'nasa-missao', title: 'Artemis II', publisher: 'NASA', url: 'https://www.nasa.gov/mission/artemis-ii/', type: 'primaria' } ],
    relatedIds: ['repeticao-espacada'],
    cards: [
      { q: 'A Artemis II pousou na Lua?', a: 'Não. Fez um sobrevoo tripulado e voltou à Terra.' },
      { q: 'Qual recorde a tripulação da Artemis II alcançou?', a: 'A maior distância da Terra já atingida por pessoas, cerca de 406,8 mil km.' } ],
  },
  {
    id: 'lei-ia-europa', title: 'A Europa adiou parte da sua lei de inteligência artificial',
    categoryIds: ['tecnologia', 'politica-sociedade'], tags: ['inteligência artificial', 'regulação'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-07-27', verificationStatus: 'referencia',
    summary: 'A União Europeia mudou o calendário da sua lei de IA. As regras para usos de alto risco, previstas para agosto de 2026, ficaram para o fim de 2027 e para 2028. Os deveres de transparência continuam.',
    sections: [
      { heading: 'A lógica da lei', paragraphs: [
        'A lei europeia não trata toda inteligência artificial da mesma forma. Ela separa os usos por [[nível de risco]]. Quanto maior o possível dano às pessoas, maiores as exigências.',
        'Um filtro de spam quase não tem obrigações. Um sistema que ajuda a decidir quem será contratado tem muitas.' ] },
      { heading: 'O que foi adiado', paragraphs: [
        'O regulamento de mudança foi adotado em 8 de julho de 2026 e entrou em vigor no dia 27. Sistemas de alto risco independentes passam a ter até 2 de dezembro de 2027 para cumprir as regras. Os embutidos em produtos, como brinquedos e equipamentos médicos, têm até 2 de agosto de 2028.',
        'A justificativa foi prática: faltavam normas técnicas e autoridades nacionais prontas para aplicar a lei no prazo original.' ] },
      { heading: 'O que continua', paragraphs: [
        'Seguem previstos deveres de [[transparência]], como avisar que a pessoa conversa com uma máquina e identificar vídeos falsificados por IA.',
        'Defensores do adiamento falam em dar tempo às empresas. Críticos temem que a proteção chegue tarde. No Brasil, o tema também espera: a votação do projeto de lei geral de IA na Câmara ficou para fevereiro de 2027.' ] } ],
    conversationHook: 'O tema rende porque todos já esbarraram nele: “você acha que deveria ser obrigatório avisar quando quem responde é um robô?”.',
    glossaryTerms: [
      { term: 'nível de risco', definition: 'Critério da lei europeia que define obrigações conforme o dano que o uso da IA pode causar.' },
      { term: 'transparência', definition: 'Dever de informar às pessoas que há IA envolvida em uma conversa ou conteúdo.' } ],
    timelineEvents: [
      { date: '2026-07-27', label: '27 jul. 2026', description: 'Entra em vigor o adiamento.', sourceId: 'ey-ia' },
      { date: '2027-12-02', label: '2 dez. 2027', description: 'Novo prazo para sistemas de alto risco independentes.', sourceId: 'ey-ia' },
      { date: '2028-08-02', label: '2 ago. 2028', description: 'Novo prazo para IA embutida em produtos regulados.', sourceId: 'ey-ia' } ],
    sources: [
      { id: 'ey-ia', title: 'Regulation (EU) 2026/1744 – Digital Omnibus on AI', publisher: 'EY Grécia', url: 'https://www.ey.com/en_gr/technical/tax/tax-alerts/regulation-eu-2026-1744-digital-omnibus-on-ai', publicationDate: '2026-11-06', type: 'referencia', licenseNote: 'Análise jurídica. O texto oficial no EUR-Lex não abriu durante a consulta.' },
      { id: 'ce-ia', title: 'AI Act', publisher: 'Comissão Europeia', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai', type: 'primaria' },
      { id: 'camara-ia', title: 'Votação do projeto da Lei Geral de Inteligência Artificial fica para fevereiro', publisher: 'Agência Câmara de Notícias', url: 'https://www.camara.leg.br/noticias/1331837-votacao-do-projeto-da-lei-geral-de-inteligencia-artificial-fica-para-fevereiro', publicationDate: '2026-12', type: 'primaria' } ],
    relatedIds: ['toyota-parar-a-linha', 'rapido-e-devagar'],
    cards: [
      { q: 'Qual é o critério central da lei europeia de IA?', a: 'O nível de risco do uso: quanto maior o dano possível, maiores as exigências.' },
      { q: 'O que a União Europeia adiou em 2026?', a: 'A aplicação das regras para sistemas de IA de alto risco.' } ],
  },
  {
    id: 'anne-carson-nobel', title: 'Anne Carson: a Nobel que conversa com a Grécia Antiga',
    categoryIds: ['literatura'], tags: ['Nobel', 'poesia'], type: 'current_affairs', series: 'alem-das-paginas',
    eventAt: '2026-10-08', verificationStatus: 'primaria',
    summary: 'A canadense Anne Carson recebeu o Nobel de Literatura de 2026. Professora de estudos clássicos, ela mistura poesia, ensaio e tradução para criar formas novas a partir de textos antigos.',
    sections: [
      { heading: 'Quem é', paragraphs: [
        'Carson nasceu em Toronto, em 1950. Seu doutorado, publicado em 1981, já era sobre o mundo clássico. Desde então, ela escreve poesia, traduz do grego antigo e dá aulas, sem separar bem uma atividade da outra.',
        'A Academia Sueca premiou sua obra “ousada e inventiva”, que dialoga de modo lúdico com a [[tradição clássica]]. Ela própria aponta a origem das palavras como ponto de partida do que escreve.' ] },
      { heading: 'Um livro para entender', paragraphs: [
        '“Autobiography of Red”, de 1998, é um romance em versos. Parte de fragmentos do poeta grego Estesícoro sobre Gerião, monstro vermelho e alado morto por Héracles.',
        'No mito, Gerião é apenas um obstáculo na aventura do herói. Carson inverte o olhar: o monstro vira um personagem sensível, em um mundo contemporâneo. A pergunta por trás é simples e forte: como seria a história contada por quem perdeu?' ] },
      { heading: 'Precisa conhecer os gregos?', paragraphs: [
        'Conhecer o mito ajuda, mas não é requisito. A emoção do livro vem de temas comuns: paixão, vergonha, sentir-se diferente.',
        'Outro título marcante é “Nox”, publicado em 2010 e nascido como um [[epitáfio]] para o irmão da autora.' ] } ],
    conversationHook: 'Recontar pelo lado do “vilão” é uma ideia que todos conhecem do cinema. Dá para perguntar: “qual vilão você gostaria de ouvir contando a própria versão?”.',
    glossaryTerms: [
      { term: 'tradição clássica', definition: 'Conjunto de obras e ideias da Grécia e da Roma antigas, e o que se criou a partir delas.' },
      { term: 'epitáfio', definition: 'Texto em memória de alguém que morreu.' } ],
    timelineEvents: [],
    sources: [
      { id: 'nobel-26', title: 'The Nobel Prize in Literature 2026 – Press release', publisher: 'Academia Sueca / NobelPrize.org', url: 'https://www.nobelprize.org/prizes/literature/2026/press-release/', publicationDate: '2026-10-08', type: 'primaria' },
      { id: 'nobel-bio', title: 'Anne Carson – Biobibliography', publisher: 'Academia Sueca / NobelPrize.org', url: 'https://www.nobelprize.org/prizes/literature/2026/bio-bibliography/', type: 'primaria' },
      { id: 'wiki-carson', title: 'Anne Carson', publisher: 'Wikipedia (inglês)', url: 'https://en.wikipedia.org/wiki/Anne_Carson', type: 'referencia' } ],
    relatedIds: ['bras-cubas', 'epicteto-controle'],
    cards: [
      { q: 'Quem venceu o Nobel de Literatura de 2026?', a: 'A canadense Anne Carson.' },
      { q: 'O que Anne Carson faz com o mito de Gerião em “Autobiography of Red”?', a: 'Conta a história pelo lado do monstro, como personagem sensível e contemporâneo.' } ],
  },
  {
    id: 'turismo-brasil-2026', title: 'Menos chegadas, mais dinheiro: o turismo estrangeiro em 2026',
    categoryIds: ['turismo'], tags: ['viagens', 'Brasil', 'economia'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-11-17', verificationStatus: 'primaria',
    summary: 'O Brasil recebeu 7,59 milhões de turistas estrangeiros de janeiro a outubro de 2026. É o segundo melhor resultado para o período, atrás de 2025. Já a receita foi recorde nos nove primeiros meses.',
    sections: [
      { heading: 'Os números', paragraphs: [
        'O recorde anual de chegadas continua sendo o de 2025, com 9,3 milhões de visitantes, 37,1% a mais que em 2024. Em 2026, o total até outubro ficou em segundo lugar na série histórica.',
        'O dinheiro contou outra história. De janeiro a setembro, estrangeiros gastaram US$ 8,3 bilhões no país, valor recorde para o período, segundo a Embratur.' ] },
      { heading: 'Quem vem', paragraphs: [
        'A Argentina lidera com folga: 2,4 milhões de chegadas. Depois vêm Chile, com 647,2 mil, e Estados Unidos, com 625,6 mil.',
        'As chegadas por avião cresceram 8,7% até outubro, para 5,39 milhões. Uma explicação possível para a receita maior é a mudança no perfil dos visitantes, mas o comunicado não demonstra essa relação. É uma hipótese, não uma conclusão.' ] },
      { heading: 'Como ler esses dados', paragraphs: [
        '[[Chegadas]] contam entradas, não pessoas únicas: quem vem duas vezes entra duas vezes na conta. E a [[receita turística]] em dólar também varia com câmbio e preços.',
        'Outra cautela: a fonte é o próprio governo, que tem interesse em destacar bons resultados. Os números são oficiais; os adjetivos pedem distância.' ] } ],
    conversationHook: 'Em conversa sobre viagem, troque o “já foi para onde?” por “que lugar do Brasil você mostraria primeiro a um estrangeiro?”. A resposta revela muito do que a pessoa valoriza.',
    glossaryTerms: [
      { term: 'Chegadas', definition: 'Número de entradas de visitantes. A mesma pessoa pode ser contada mais de uma vez.' },
      { term: 'receita turística', definition: 'Quanto visitantes estrangeiros gastam no país durante a viagem.' } ],
    timelineEvents: [],
    sources: [
      { id: 'secom-tur', title: 'Brasil amplia presença no mercado internacional e registra recordes no turismo', publisher: 'Secretaria de Comunicação Social / Embratur', url: 'https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/11/brasil-amplia-presenca-no-mercado-internacional-e-registra-recordes-no-turismo', publicationDate: '2026-11-17', type: 'primaria' } ],
    relatedIds: ['terroir', 'rios-voadores'],
    cards: [
      { q: 'Qual país mais envia turistas ao Brasil?', a: 'A Argentina, com 2,4 milhões de chegadas até outubro de 2026.' },
      { q: 'Por que “chegadas” não é o mesmo que “pessoas”?', a: 'Porque conta entradas: quem vem duas vezes é contado duas vezes.' } ],
  },
]
