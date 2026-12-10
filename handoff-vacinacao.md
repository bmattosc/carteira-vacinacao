# Handoff — Carteira de Vacinação Digital

Atualizado em 09/12/2026 (noite). Projeto do curso de Vibe Coding (MVP).

## Onde estão as coisas

- **Figma:** https://www.figma.com/design/1BqcaRbFQxfqHrPzGIZMWd/ (fileKey `1BqcaRbFQxfqHrPzGIZMWd`)
- **Notion:** página do projeto `42d28f5733c6801f9398d84047f0e2ef`; documentação mestre `43128f5733c6811f9e96d23f1afeb327`
- **Referências visuais:** Gridkeeper (dashboard SaaS, botão primário preto, sidebar compacta, abas no topo) e PulseView.
- **Estilo:** Apple antes do Liquid Glass. Sem vidro, sem gradientes, raios discretos. Fonte Inter. Ilustrações 3D simples (decisão da Beatriz em 09/12/2026, substitui o antigo "sem mascotes"), só em destaques.

## Status

| Etapa | Situação |
|---|---|
| Style guide / design system no Figma | Feito |
| Telas no Figma | Feito (9 telas) |
| Ajustes da Beatriz nas telas | Feitos |
| Ilustrações 3D (Figma, página Fundamentos, frame `35:3303`) | Feito: medalha, carimbo, vírus, germe |
| `index.html` (HTML/CSS/JS puro) | Feito e testado à mão (desktop e mobile) |
| README e repositório git local | Feito (`git init`, sem commit) |
| Deploy no Netlify, repo no GitHub, pitch, motion (`video.html`) | **Pendente** |

## Páginas do Figma

- **Capa** `0:1`
- **Fundamentos** `4:2`: cores, tipografia, espaçamento, raios, sombras
- **Ícones** `4:3`: 34 ícones estilo Lucide (24px, traço 2), componentes `Icon/<nome>`
- **Componentes** `4:4`: um frame "Doc / X" por componente, alguns com "Exemplos de uso"
- **Telas** `15:4`

### Telas (página Telas)

| Tela | ID |
|---|---|
| Desktop / Dashboard | `15:5` |
| Desktop / Dashboard — localização ativa | `25:2895` |
| Desktop / Dashboard — menu recolhido | `30:3878` |
| Mobile / Dashboard (390) | `16:391` |
| Desktop / Minha carteira (quadriculada, linhas = vacinas) | `28:2196` |
| Desktop / Minha carteira — lista (alternativa, à direita) | `18:629` |
| Desktop / Cadastro de vacina | `18:956` |
| Desktop / Cadastro — confirmação (diálogo) | `20:2104` |
| Desktop / Leitura por foto (revisão) | `19:1082` |
| Desktop / Calendário vacinal | `19:1579` |
| Desktop / Lembretes | `20:1659` |
| Desktop / Unidades de saúde | `20:1932` |

Só o dashboard tem versão mobile.

## Tokens (variáveis)

Coleções: Primitives, Color (modo Light), Spacing, Radius, Size. Code syntax WEB em `var(--...)`, pronto para virar CSS.

- **Cores:** `color/bg/*`, `color/text/*`, `color/icon/*`, `color/border/*` (semânticas apontam para as primitivas). Azul de destaque `#1F5BD6`; cinzas de `#14171C` a `#FFFFFF`.
- **Espaçamento:** `space/2xs` 2 · `xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 20 · `2xl` 24 · `3xl` 32 · `4xl` 40 · `5xl` 48
- **Raio:** `radius/xs` 4 · `sm` 6 · `md` 10 · `lg` 14 · `xl` 18 · `full` 999
- **Tamanho:** controles 32 / 40 / 48; ícones 16 / 20; borda 1
- **Estilos de texto:** Display/LG, Heading/H1–H3, Metric/XL e LG, Body/LG, Body/MD, Body/MD Strong, Label/MD e SM, Caption/MD e Strong
- **Sombras:** Elevation/1–3, Focus/Ring, Focus/Ring Danger

## Componentes

Button, Icon Button, Badge, Checkbox, Text Field, Select, Menu (+ Menu Option), Date Field, Calendar (+ Calendar Day), Tabs (+ Tab), Sidebar (+ item), Bottom Nav (+ item), Top Bar, Stat Card, Card, Table (+ Table Row), Record List Item, Dialog, Toast, Alert, Feedback State, Upload Area, Reminder Item, Schedule Item, Review Record, Card Unidades (`25:1014`, variante Localização=Desativada|Ativada), Medalha de vacina (`27:1021`: Hepatite B, Influenza, Febre amarela, Tríplice viral, Covid-19, Genérica), Vacina na carteira (`27:988`, cabeçalho de linha, horizontal 300×136), Dose da carteira (`27:1031`: Registrado, Conferir, Vazio). Sidebar Item tem as props Rótulo, Mostrar rótulo, Mostrar contador e Contador. A Sidebar virou um component set (`30:1062`) com Estado=Aberta (220 px) e Estado=Fechada (68 px, só ícones, ponto azul no lugar do contador). Logo e divisor saíram da Sidebar (a marca fica na Top Bar). Ícones novos: Icon/panel-left-close e Icon/panel-left-open. A Top Bar não tem mais abas de navegação.

## Regras do produto (do prompt original — valem para o index.html)

- `index.html` único, HTML/CSS/JS puro, LocalStorage, ícones Lucide, sem API keys.
- Só dados fictícios.
- Não simular integrações: OCR e CNES aparecem como "ainda não conectados".
- OCR nunca salva sem revisão do usuário.
- Nada de status "oficial" ou "confirmado" sem dados reais.
- Não inventar recomendações clínicas, intervalos de dose nem unidades de saúde.

## Pegadinhas conhecidas no Figma

- **Ícone trocado em botão escuro fica preto:** ao trocar o ícone de um Button Primary/Destructive (ou item ativo de Sidebar/Bottom Nav, Stat Card Highlight) pelo seletor de ícone, o traço volta para preto. Ajustar o traço para `color/icon/inverse`.
- Propriedades de texto são iguais em todas as variantes de um componente; os textos certos de cada caso estão nos "Exemplos de uso" da página Componentes.

## Decisões de design

- **Card Unidades no dashboard** (substituiu o card "Ações rápidas"): busca por município, UF ou CEP e um mapa. Sem permissão, o mapa fica com opacidade baixa, com o botão "Habilitar localização". Com permissão, aparece o marcador "Você está aqui". Nenhuma unidade aparece no mapa até o CNES ser conectado.

- **Uma navegação só, a sidebar com rótulos:** as abas da Top Bar saíram. A sidebar (220 px, ícone e nome, contador em Lembretes) foi escolhida porque comporta mais seções no futuro e deixa o topo livre. No mobile continua a barra inferior.
- **Botão de recolher no topo da sidebar** (linha "MENU" + ícone de painel). Ele fica na mesma posição nos dois estados, junto do que controla. Na versão fechada, o nome de cada item deve aparecer em tooltip no hover (implementar no index.html).
- **Minha carteira quadriculada (invertida em 09/12/2026):** cada linha é uma vacina (medalha, nome, detalhe) e cada coluna é uma dose (1ª, 2ª, 3ª, Reforço), mais uma coluna "Histórico" com todas as doses. Assim a lista cresce para baixo sem limite e sem paginação. "Dose única" fica na coluna 1ª dose; doses extras aparecem como "+N registros". No celular, cada vacina vira um card com quadrinhos 2×2. Carimbo em cada dose registrada. A medalha identifica a vacina; não indica esquema completo nem validação. "Sem registro" não sugere dose pendente. As abas "Carteira | Lista" alternam com a versão em tabela.

- **Ilustrações 3D:** usadas no topo do Dashboard (carimbo), estados vazios (medalha, vírus, germe) e envio de foto (carimbo). Ficam em `assets/illustrations/` com caminho relativo; no CSS usam `mix-blend-mode: multiply` para sumir o fundo branco.
- **Calendário no index:** não calcula próximas doses nem cita um calendário oficial (regra de não inventar recomendação). Mostra lembretes da pessoa, registros para conferir e doses registradas.
- **Leitura por foto no index:** a imagem fica só na tela. Os campos começam vazios; há um botão "Preencher com exemplo fictício". Registro sem data entra como "Precisa conferir".

## Repositório

- Pasta: `/Users/beatrizmatos/Documents/carteira-vacinacao/` (`index.html`, `assets/`, `README.md`, `.gitignore`, este handoff).
- Git iniciado, **sem commit e sem remoto**.
- Para testar no preview do app: o servidor Python não lê `Documents` (permissão do macOS), então o teste roda numa cópia temporária.

## Próximos passos

1. Commit e criação do repositório no GitHub (quando a Beatriz pedir).
2. Deploy no Netlify e trocar o link "Ver online" no README.
3. Pitch de 30 s e motion (`video.html`), e colocar os links no README.
4. Figma: versão mobile da carteira em cards (já existe no index) e tirar o botão "Buscar unidades" do Dashboard (redundante com o card Unidades).
