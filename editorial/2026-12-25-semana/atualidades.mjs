// Atualidades da semana. Fatos conferidos em 25/12/2026 nas fontes listadas em cada artigo.
// [[termo]] no texto abre o glossário.
export default [
  {
    id: 'onu-lideranca-interina', title: 'A ONU começa 2027 com uma chefe temporária',
    categoryIds: ['geopolitica'], tags: ['ONU', 'Conselho de Segurança', 'diplomacia'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-12-23', verificationStatus: 'primaria',
    summary: 'Sem acordo sobre quem substituirá António Guterres, a ONU escolheu a guianense Catherine Pollard para comandar a organização por dois meses, a partir de 1º de janeiro. É a primeira mulher no posto e a primeira solução interina desde 1961.',
    sections: [
      { heading: 'O que foi decidido', paragraphs: [
        'O segundo mandato de Guterres termina em 31 de dezembro de 2026. No dia 21, o Conselho de Segurança recomendou Pollard. No dia 23, a Assembleia Geral, com 193 países, confirmou o nome por [[aclamação]]. Ela fica até 28 de fevereiro de 2027.',
        'Pollard está na ONU desde 1989 e hoje cuida da área de gestão. O papel previsto é manter a casa funcionando enquanto a escolha definitiva continua.' ] },
      { heading: 'Por que ninguém foi eleito', paragraphs: [
        'A Carta da ONU exige duas etapas: o Conselho recomenda, a Assembleia nomeia. No Conselho, são necessários nove votos entre quinze, sem oposição de nenhum dos cinco membros permanentes: China, Estados Unidos, França, Reino Unido e Rússia.',
        'De julho a dezembro houve onze [[votações informais]]. Na última, no dia 16, a costa-riquenha Rebeca Grynspan teve dez apoios, mas dois votos contrários de membros permanentes. Lana Nusseibeh, dos Emirados Árabes Unidos, teve oito apoios e um contrário desse grupo. Os votos são secretos; os números vieram de diplomatas.' ] },
      { heading: 'O precedente de 1961', paragraphs: [
        'A única situação parecida ocorreu quando o secretário-geral Dag Hammarskjöld morreu em um acidente aéreo. Depois de semanas de disputa entre Estados Unidos e União Soviética, o birmanês U Thant assumiu para completar o mandato. Acabou ficando até 1971.',
        'Desta vez, a resolução do Conselho diz que Pollard não poderá ser considerada para o cargo definitivo. A da Assembleia deixou esse trecho de fora.' ] },
      { heading: 'O que ainda não se sabe', paragraphs: [
        'Não há favorito com caminho livre, nem garantia de acordo até fevereiro. Em janeiro, cinco dos dez membros temporários do Conselho mudam, o que pode alterar as contas.',
        'A imprensa atribui vetos a países específicos, mas isso se baseia em relatos: o voto não é público.' ] } ],
    conversationHook: 'Boa pergunta para uma mesa com opiniões diferentes: “o veto dos cinco evita decisões ruins ou só impede que se decida?”.',
    glossaryTerms: [
      { term: 'aclamação', definition: 'Aprovação sem contagem de votos, quando ninguém pede votação formal.' },
      { term: 'votações informais', definition: 'Consultas secretas em que os membros do Conselho indicam se apoiam ou desencorajam cada nome, sem efeito oficial.' } ],
    timelineEvents: [
      { date: '1961-11-03', label: '3 nov. 1961', description: 'U Thant é nomeado para completar o mandato de Hammarskjöld.', sourceId: 'w-thant' },
      { date: '2026-12-16', label: '16 dez. 2026', description: 'A 11ª votação informal termina sem acordo.', sourceId: 'aj-11' },
      { date: '2026-12-21', label: '21 dez. 2026', description: 'O Conselho de Segurança recomenda Pollard como interina.', sourceId: 'cfr' },
      { date: '2026-12-23', label: '23 dez. 2026', description: 'A Assembleia Geral aprova a nomeação.', sourceId: 'onu-news' },
      { date: '2027-01-01', label: '1º jan. 2027', description: 'Início previsto do período interino.', sourceId: 'onu-news' } ],
    sources: [
      { id: 'onu-news', title: 'Assembleia Geral da ONU aprova Catherine Pollard como secretária-geral interina', publisher: 'ONU News', url: 'https://news.un.org/pt/story/2026/12/1855245', publicationDate: '2026-12-23', type: 'imprensa', licenseNote: 'Serviço de notícias da própria ONU.' },
      { id: 'carta', title: 'Carta das Nações Unidas, capítulo XV (artigo 97)', publisher: 'Nações Unidas', url: 'https://www.un.org/en/about-us/un-charter/chapter-15', type: 'primaria' },
      { id: 'cfr', title: 'A Caretaker Secretary-General Won’t End the UN Leadership Deadlock', publisher: 'Council on Foreign Relations', url: 'https://www.cfr.org/articles/a-caretaker-secretary-general-wont-end-the-uns-leadership-deadlock', type: 'referencia', licenseNote: 'Análise assinada, com opiniões do autor. Usada para datas, regras e composição do Conselho.' },
      { id: 'aj-11', title: 'Security Council fails to break deadlock over next UN secretary-general', publisher: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/12/17/security-council-fails-to-break-deadlock-over-next-un-secretary-general', publicationDate: '2026-12-17', type: 'imprensa', licenseNote: 'Os números da votação secreta vêm de diplomatas não identificados.' },
      { id: 'w-thant', title: 'U Thant', publisher: 'Wikipedia (inglês)', url: 'https://en.wikipedia.org/wiki/U_Thant', type: 'referencia' } ],
    relatedIds: ['poder-de-veto', 'muro-de-berlim'],
    cards: [
      { q: 'Quem comanda a ONU interinamente a partir de 1º de janeiro de 2027?', a: 'Catherine Pollard, da Guiana, até 28 de fevereiro.' },
      { q: 'Quais são as duas etapas para escolher o secretário-geral da ONU?', a: 'O Conselho de Segurança recomenda um nome e a Assembleia Geral nomeia.' } ],
  },
  {
    id: 'fim-escala-6x1', title: 'O fim da 6x1: o que mudou, o que muda depois e o que está em disputa',
    categoryIds: ['economia', 'politica-sociedade'], tags: ['trabalho', 'Constituição', 'STF'], type: 'current_affairs', series: 'entenda-o-cenario',
    eventAt: '2026-12-16', verificationStatus: 'referencia',
    summary: 'Desde 16 de dezembro de 2026, a regra geral no Brasil é de dois dias de descanso por semana e jornada máxima de 42 horas, sem corte de salário. Em dezembro de 2027, o limite cai para 40 horas.',
    sections: [
      { heading: 'Como a regra nasceu', paragraphs: [
        'A Câmara aprovou a proposta em 27 de maio, por 461 votos a 19 no segundo turno. O Senado concluiu a votação em 14 de outubro, com 75 votos a 1. Dois dias depois, o Congresso promulgou a [[emenda constitucional]] 141.',
        'As propostas originais iam além: previam semana de 36 horas. O texto final ficou em 40, com uma transição.' ] },
      { heading: 'O que vale agora', paragraphs: [
        'O limite semanal caiu de 44 para 42 horas, em cinco dias de trabalho. Divididas por igual, são 8 horas e 24 minutos por dia. A etapa das 40 horas chega doze meses depois.',
        'Isso não significa que todo comércio fecha dois dias, nem que a folga será sempre no fim de semana. Convenções e acordos coletivos podem organizar escalas diferentes, desde que a média de duas folgas semanais seja respeitada dentro do mês.',
        'Há exceções. Quem tem diploma superior e ganha a partir de R$ 21.188,87 pode negociar a duração da jornada, empresas que prestam serviço ao Estado têm prazo maior e servidores públicos dependem de regra própria.' ] },
      { heading: 'A disputa no Supremo', paragraphs: [
        'Confederações do comércio, da indústria e das associações comerciais pediram mais prazo. Em 15 de dezembro, véspera da mudança, o STF formou maioria para manter o calendário.',
        'Os ministros discordaram em um ponto: se os 24 minutos acima das oito horas diárias devem ser pagos como hora extra. O relator, Flávio Dino, entendeu que não, durante o primeiro ano. Edson Fachin defendeu que sim, quando não houver negociação coletiva.' ] },
      { heading: 'Fato, promessa e previsão', paragraphs: [
        'A nova regra é fato. Seus efeitos ainda são hipótese. Defensores esperam mais saúde e convivência familiar; críticos preveem custo maior e dificuldade para pequenas empresas.',
        'Relatos de empresas que se adiantaram apontam em direções diferentes: uma rede de farmácias diz ter menos faltas, um grupo de supermercados diz não ter notado mudança. Com poucos dias de vigência, não há dados para dizer quem acertou.' ] } ],
    conversationHook: 'Em vez de perguntar “contra ou a favor?”, tente: “o que você faria com um dia livre a mais por semana?”. A resposta costuma contar mais sobre a pessoa.',
    glossaryTerms: [
      { term: 'emenda constitucional', definition: 'Mudança no texto da Constituição. Exige três quintos dos votos, em dois turnos, na Câmara e no Senado.' } ],
    timelineEvents: [
      { date: '1988', label: '1988', description: 'A Constituição reduz o limite semanal de 48 para 44 horas.', sourceId: 'tvsim' },
      { date: '2026-05-27', label: '27 mai. 2026', description: 'A Câmara aprova a proposta em dois turnos.', sourceId: 'ab-camara' },
      { date: '2026-10-16', label: '16 out. 2026', description: 'O Congresso promulga a emenda 141.', sourceId: 'ab-promulga' },
      { date: '2026-12-15', label: '15 dez. 2026', description: 'O STF forma maioria para manter o calendário.', sourceId: 'sbt-stf' },
      { date: '2026-12-16', label: '16 dez. 2026', description: 'Começam as duas folgas e o limite de 42 horas.', sourceId: 'sbt-stf' },
      { date: '2027-12', label: 'dez. 2027', description: 'Etapa prevista de 40 horas semanais.', sourceId: 'ab-promulga' } ],
    sources: [
      { id: 'ab-promulga', title: 'Congresso promulga emenda do fim da 6x1; escala 5x2 começa em 60 dias', publisher: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-10/congresso-promulga-emenda-do-fim-da-6x1-escala-5x2-comeca-em-60-dias', publicationDate: '2026-10-16', type: 'imprensa', licenseNote: 'O texto oficial da emenda não abriu na consulta; as regras seguem esta reportagem. Conteúdo informativo, não orientação jurídica.' },
      { id: 'ab-camara', title: 'Câmara aprova, em dois turnos, a PEC pelo fim da escala 6x1', publisher: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-05/camara-aprova-em-dois-turnos-pec-pelo-fim-da-escala-6x1', publicationDate: '2026-05-27', type: 'imprensa' },
      { id: 'sbt-stf', title: 'STF forma maioria para manter calendário do fim da 6x1', publisher: 'SBT News', url: 'https://sbtnews.sbt.com.br/noticia/politica/stf-forma-maioria-para-manter-calendario-do-fim-da-6x1', publicationDate: '2026-12-15', type: 'imprensa', licenseNote: 'Publicada antes do fim da votação; o placar final não foi conferido.' },
      { id: 'tvsim', title: 'O que muda para 14,8 milhões de trabalhadores com o fim da escala 6x1', publisher: 'TV Sim Brasil', url: 'https://tvsimbrasil.com.br/brasil/economia/noticia/2026/12/12/fim-escala-6x1-o-que-muda-para-trabalhadores', publicationDate: '2026-12-12', type: 'imprensa', licenseNote: 'Os resultados citados são declarações das próprias empresas.' } ],
    relatedIds: ['selic-dezembro-2026', 'toyota-parar-a-linha'],
    cards: [
      { q: 'Qual é o limite semanal de trabalho no Brasil desde 16 de dezembro de 2026?', a: '42 horas, com dois dias de descanso. Cai para 40 horas em dezembro de 2027.' },
      { q: 'O fim da 6x1 obriga as lojas a fechar dois dias por semana?', a: 'Não. A regra trata da folga de cada empregado, não do funcionamento do negócio.' } ],
  },
  {
    id: 'novembro-2-graus', title: 'O primeiro mês acima de 2 °C, e por que isso não encerra o Acordo de Paris',
    categoryIds: ['ciencia', 'geopolitica'], tags: ['clima', 'El Niño', 'Acordo de Paris'], type: 'current_affairs', series: 'a-ciencia-explica',
    eventAt: '2026-11', verificationStatus: 'primaria',
    summary: 'Novembro de 2026 ficou 2,05 °C acima da média estimada para a era pré-industrial. Foi o primeiro mês a passar de 2 °C na série do serviço europeu Copernicus. Um El Niño recorde ajudou, mas ele age sobre um planeta que já vinha aquecendo.',
    sections: [
      { heading: 'O número', paragraphs: [
        'A temperatura média do ar no planeta foi de 14,53 °C, 1,16 °C acima da média de 1991 a 2020 para novembro. O recorde anterior do mês, de 2023, foi superado por 0,30 °C, uma diferença grande para esse tipo de medida.',
        'O calor não foi igual em toda parte. Canadá e Sibéria tiveram áreas mais de 8 °C acima da média, enquanto boa parte da Europa central e do norte ficou mais fria que o normal.' ] },
      { heading: 'Duas causas somadas', paragraphs: [
        'O [[El Niño]] é natural e temporário: águas mais quentes no Pacífico tropical liberam calor para a atmosfera. A Organização Meteorológica Mundial (OMM) classifica o episódio atual como o mais forte desde o início dos registros modernos, em 1950.',
        'Só que um El Niño costuma somar cerca de 0,1 a 0,2 °C à média global. A maior parte do aquecimento vem dos gases de efeito estufa acumulados pela queima de carvão, petróleo e gás. Padrões incomuns de vento e pouca neve no norte também contribuíram em novembro.' ] },
      { heading: 'O limite foi rompido?', paragraphs: [
        'Não no sentido do [[Acordo de Paris]]. As metas de 1,5 °C e 2 °C tratam da tendência de muitos anos, não de um mês ou de um ano isolado.',
        'Ainda assim, o sinal é sério. O Copernicus considera praticamente certo que 2026 feche acima de 1,5 °C, o segundo ano da série a fazer isso, depois de 2024. E estimava em cerca de 75% a chance de o ano igualar ou superar 2024, o mais quente até agora.' ] },
      { heading: 'E daqui para a frente', paragraphs: [
        'A OMM prevê o pico do El Niño por volta de janeiro de 2027, seguido de enfraquecimento. Para janeiro a março, a tendência é de menos chuva no norte da América do Sul, incluindo a Amazônia, e mais chuva no leste do continente.',
        'Isso é probabilidade para uma estação inteira, não previsão do tempo para a sua cidade. Os números consolidados de 2026 devem sair em 14 de janeiro.' ] } ],
    conversationHook: 'Se alguém disser que “é só o El Niño”, uma resposta tranquila: “ele explica o empurrão, mas não a altura do degrau”.',
    glossaryTerms: [
      { term: 'El Niño', definition: 'Aquecimento periódico das águas do Pacífico tropical, que altera chuva e temperatura em várias regiões.' },
      { term: 'Acordo de Paris', definition: 'Tratado de 2015 em que os países se comprometeram a manter o aquecimento bem abaixo de 2 °C e a tentar limitá-lo a 1,5 °C.' } ],
    timelineEvents: [
      { date: '2015-12', label: 'dez. 2015', description: 'Países adotam o Acordo de Paris.', sourceId: 'tc-clima' },
      { date: '2024', label: '2024', description: 'Primeiro ano da série acima de 1,5 °C.', sourceId: 'c3s-nov' },
      { date: '2026-11', label: 'nov. 2026', description: 'Primeiro mês da série acima de 2 °C.', sourceId: 'c3s-nov' },
      { date: '2027-01', label: 'jan. 2027', description: 'Pico previsto do El Niño.', approximate: true, sourceId: 'omm-dez' } ],
    sources: [
      { id: 'c3s-nov', title: 'Surface air temperature for November 2026', publisher: 'Copernicus Climate Change Service', url: 'https://climate.copernicus.eu/surface-air-temperature-november-2026', type: 'primaria', licenseNote: 'Dados ERA5. Outras séries de temperatura podem dar valores um pouco diferentes.' },
      { id: 'omm-dez', title: 'Exceptional El Niño nears its peak, impacts will persist into 2027', publisher: 'Organização Meteorológica Mundial', url: 'https://wmo.int/media/news/exceptional-el-nino-nears-its-peak-impacts-will-persist-2027', type: 'primaria' },
      { id: 'omm-recorde', title: 'Record-breaking El Niño set to continue until at least March 2027', publisher: 'Organização Meteorológica Mundial', url: 'https://wmo.int/media/press-release/record-breaking-el-nino-set-continue-until-least-march-2027', type: 'primaria' },
      { id: 'tc-clima', title: 'O que alimentou as tempestades e o calor extraordinários de 2026? O El Niño é apenas parte da resposta', publisher: 'The Conversation Brasil', url: 'https://theconversation.com/o-que-alimentou-as-tempestades-e-o-calor-extraordinarios-de-2026-o-el-nino-e-apenas-parte-da-resposta-299593', publicationDate: '2026-12-22', type: 'referencia', licenseNote: 'Escrito por Shuang-Ye Wu, da Universidade de Dayton.' } ],
    relatedIds: ['cop31-sem-pacto', 'rios-voadores'],
    cards: [
      { q: 'Um mês acima de 2 °C significa que a meta do Acordo de Paris foi rompida?', a: 'Não. A meta se refere à tendência de muitos anos, não a um mês isolado.' },
      { q: 'Quanto um El Niño costuma somar à temperatura média global?', a: 'Cerca de 0,1 a 0,2 °C, de forma temporária.' } ],
  },
]
