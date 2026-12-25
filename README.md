# harvey.

Aplicativo pessoal de repertório e conversa. PWA para celular, em português, sem conta, sem anúncios e sem servidor próprio.

## O que é real e o que falta
| Funciona | Observação |
|---|---|
| Hoje, Radar, Explorar, Artigo, Revisar, Perfil | Fase A |
| 24 artigos, 48 cartões e 15 perguntas | Conteúdo real, com fontes consultadas em 25/12/2026. Não há dados de demonstração |
| Fotos em 21 dos 24 artigos | Wikimedia Commons, com autoria e licença na legenda. Plano Real, Toyota e Hábitos seguem sem foto |
| Radar | Manchetes de feeds públicos e assuntos em alta na Wikipédia. Atualizado todo dia pelo GitHub |
| Artigos semanais | Rotina ativa desde 25/12/2026: prepara cerca de 6 artigos por semana e só publica depois da aprovação da leitora |
| Trilhas, especiais de 10 a 15 minutos | Fase B, ainda não existem |

Limites: o acervo inicial soma menos de uma hora de leitura; com 8 atualidades, a mistura 50/50 ainda não é atingida, e o app avisa. A maioria dos artigos de história usa obras de referência, não fontes primárias; cada artigo informa isso.

## Rodar no computador
Requer Node 24.
```bash
npm install
npm run radar
npm run build
npm run preview
```
`npm test` roda os testes. `npm run dev` abre o modo de desenvolvimento.

## Publicar a R$ 0 (GitHub Pages)
Publicado em https://ericavercosa.github.io/harvey/ desde 25/12/2026. Os passos abaixo servem para refazer ou copiar o projeto.

Conferido em 25/12/2026 na documentação do GitHub: Pages e Actions com runner padrão são gratuitos em repositório **público**. O código e os artigos ficam públicos; seu progresso, não.
1. Criar um repositório público e enviar esta pasta para o ramo `main`.
2. Em Settings > Pages > Source, escolher **GitHub Actions**.
3. Em Actions, abrir **Publicar Harvey** e tocar em **Run workflow**.

O fluxo coleta o Radar todo dia, por volta das 6h, testa e publica. O GitHub desativa agendamentos em repositórios públicos após 60 dias sem atividade; se o Radar parar, reative em Actions. Não é preciso cadastrar cartão.

## Instalar no Galaxy S24 Ultra
1. Abrir o endereço no Chrome e esperar os artigos aparecerem.
2. Menu ⋮ > **Adicionar à tela inicial** > **Instalar**.
3. Abrir pelo ícone. Depois do primeiro carregamento, funciona sem internet.

## Backup
Perfil > **Exportar backup** cria um arquivo JSON. Guarde uma cópia fora do celular, por exemplo no Drive. **Importar backup** mostra o conteúdo antes, soma sem duplicar e não altera nada se o arquivo for inválido. Limpar os dados do Chrome apaga o progresso.

## Tela Hoje
Abre no painel econômico; deslizar passa para o feed, com um assunto por tela: artigos, perguntas, termos, datas, ganchos de conversa, manchetes e assuntos em alta (`src/domain/pulse.ts`). Depois de 30 minutos fora do app, volta ao painel com outra ordem.

O celular busca os números direto das fontes públicas, sem chave (`src/domain/market.ts`): dólar e euro pela PTAX de venda, IPCA (série 433) e INCC-M (série 7456) no Banco Central; Ibovespa na B3, com atraso. O acumulado de 12 meses é calculado a partir das variações mensais. A PTAX sai em boletins nos dias úteis e não é a cotação minuto a minuto. Se uma fonte falhar, o app mantém o último valor, com a data.

## Conteúdo
Os artigos ficam em `editorial/`, `npm run fotos -- <pasta>` busca as imagens e `npm run conteudo` valida e gera `public/content/`. Veja [docs/EDITORIAL.md](docs/EDITORIAL.md).

## Decisões técnicas
- React, TypeScript e Vite. Regras em `src/domain` (testadas), dados em `src/data`, telas em `src/ui`.
- IndexedDB com conteúdo e progresso separados. O cache do service worker guarda só o aplicativo.
- Atualiza ao abrir, ao voltar ao app (no máximo a cada 10 minutos) e pelo botão. Nada roda com o app fechado.
- Revisão: novos em 1, 1, 3 ou 5 dias; depois 1 dia, 1,2×, 2× ou 3×, arredondado para cima, até 180 dias. É uma escolha prática, não uma validação científica.
- Feeds do Radar em `scripts/radar.mjs`. O app guarda título, data e link, nunca o texto da notícia.
- Visual: Design System v1.0. Cores, tipografia e medidas ficam em `src/ui/tokens.css`; um teste confere o contraste e impede cores soltas nas telas.
- Fotos em `public/media`, em preto e branco, geradas por `npm run fotos`. No celular, ficam em um cache próprio junto com os artigos baixados.
- Ícones Lucide, licença ISC.
- Fontes Newsreader e Inter, licença SIL OFL, incluídas no app.
