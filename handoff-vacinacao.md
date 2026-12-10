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
| Telas no Figma | Feito (20 telas, alinhadas ao index em 10/12/2026) |
| Ajustes da Beatriz nas telas | Feitos |
| Ilustrações 3D (Figma, página Fundamentos, frame `35:3303`) | Feito: medalha, carimbo, vírus, germe. Os personagens de Figma AI (`52:4`–`52:7`) foram substituídos e não estão em uso |
| Microrganismos da Beatriz (frame `57:4` em Fundamentos) | Feito: trocados em 10/12/2026 pelos do pack final (`Ilustrações/pack_final_vacinacao/`), em todas as telas e componentes. A pasta antiga `carteira_vacinacao_microorganismos/` não é mais usada |
| Detalhes da imunização: sobre a vacina e a doença (10/12/2026) | Feito em desktop (`127:5747` dentro de `72:4828`) e mobile (`127:5783` dentro de `72:5092`), entre o Resumo e as Doses. Card com o microrganismo, "Sobre a vacina e a doença" e três partes: A vacina, A doença e Quantas doses e quando (no desktop em 3 colunas, no mobile empilhadas). HPV, conferido em 10/12/2026: quadrivalente no SUS (tipos 6, 11, 16, 18); 9 a 14 anos dose única; imunossuprimidos de 9 a 45 anos 3 doses com prescrição (0, 2 e 6 meses); sem reforço. Fonte no rodapé: nota técnica do Ministério da Saúde sobre a dose única (abril de 2024). O exemplo do HPV foi ajustado para a dose única: bloco de 2 células, uma dose ("Dose única", 12/09/2024), 0 lembretes, sem o card da 2ª dose. Versão com várias doses: Hepatite B, desktop `128:5958` e mobile `128:6224` (3 doses em 2005, bloco de 4 células; no mobile o bloco usa Tamanho=Mobile e datas dd/mm/aa). Texto da Hepatite B conferido no Calendário Nacional de Vacinação 2026 do adulto (3 doses; 1 mês entre a 1ª e a 2ª e 6 meses entre a 1ª e a 3ª; protege também contra a hepatite D; sem reforço periódico) e na página Hepatite B do Ministério da Saúde (transmissão, cirrose e câncer de fígado; bebês com dose ao nascer e pentavalente aos 2, 4 e 6 meses). Na Minha carteira (`61:4406`, `66:4512`) o bloco do HPV também virou dose única (2 células, 12/09/2024) e a casa que sobrou na camada ficou como espaço livre |
| Ilustração na linha da tabela (10/12/2026) | Feito: o componente Table Row (`10:491`) ganhou a propriedade de troca "Ilustração" (`Ilustração#115:0`), com o microrganismo de 40x40 antes do nome da vacina nas variantes Row; no Header, a coluna Vacina tem recuo de 52 para alinhar. As 25 linhas das telas usam a doença da vacina: Hepatite B, Influenza, Febre amarela, Covid-19 e Difteria (para dT). A Tríplice viral (SCR) não tem microrganismo no pack (sarampo, caxumba e rubéola), então usa o objeto Carteira até existir essa ilustração. No mobile, o Record List Item (`10:629`) trocou o chip com lápis pela mesma propriedade "Ilustração" (`Ilustração#118:0`), com o mesmo mapeamento |
| Dashboard com atalhos coloridos (10/12/2026) | Padrão definido pela Beatriz no teste `104:6983` e levado para `15:5`, `25:2895` (localização ativa), `30:3878` (menu recolhido) e `16:391` (mobile). Ordem do conteúdo: Indicadores no topo; depois três atalhos coloridos (Adicionar vacina verde-limão, Ler carteirinha roxo, Próximos lembretes laranja), cada um com adesivo à esquerda e título, texto e botão à direita, raio 32; depois Próximos lembretes + Unidades e o Histórico. Saíram a saudação, os botões do cabeçalho, o banner "Dados fictícios" e o bloco azul. No mobile os atalhos ficam empilhados, com adesivo de 72 e raio 24 |
| Perfil com dados da conta (10/12/2026) | Feito em desktop (`37:4944` conta ativa, `89:5251` e-mail não confirmado) e mobile (`91:5299`, `91:5512`). Os indicadores saíram (já estão na Visão geral). Regras: **e-mail** só para ver, campo desativado (trocar o e-mail exigiria a senha ou uma autorização pelo e-mail original, então não fica disponível aqui); **senha** só para ver, campo desativado com máscara fixa de 8 pontos (não mostra o número real de caracteres), sem botão de mostrar; o botão "Trocar senha" manda um link para o e-mail cadastrado (sem formulário de senha atual/nova); **confirmação do e-mail**: se ainda não foi confirmado, o card mostra só "Reenviar e-mail de confirmação" e o "Trocar senha" fica desativado até a confirmação. O nome continua editável. Cards: topo (nome, e-mail, selo, Sair da conta), Dados da conta, Senha, Confirmação do e-mail, Excluir conta. No mobile o Perfil não está na barra de baixo; o acesso é pelo avatar do cabeçalho. Desde 10/12/2026 o Perfil também saiu da Sidebar (as duas variantes do componente `30:1062`): o único caminho no desktop é o bloco do usuário na Top Bar |
| Ilustrações como componentes (página Componentes) | Feito: `Ilustração / Cena` `80:1359` (Cena=Defesa, Ataque, Vitória), `Ilustração / Microrganismo` `80:1384` (Doença=12 variantes), `Ilustração / Objeto` `80:1397` (Objeto=Carteira, Calendário, Lembrete, Scanner, Computador, Perfil protegido). Adesivo, Célula de imunização, Feedback State (Illustrated) e Banner ilustrado agora têm a propriedade de troca "Ilustração" em vez de imagem solta. Os quadros vazios do álbum escondem a ilustração. O frame `57:4` dos Fundamentos usa instâncias |
| Site (`index.html`) | Feito: troquei carimbo/germe/medalha/vírus pelos objetos novos em `assets/illustrations/` (computador-painel, lembrete-sino, carteira-vacinacao, calendario, scanner-celular e microrganismo-busca = tuberculose). Sem commit |
| Pack final de ilustrações (arquivos) | Feito: 3 cenas da batalha (defesa, ataque, vitória), 12 microrganismos e 6 objetos de interface transparentes (`Ilustrações/ilustracoes_interface_transparentes/`). Os 12 de `ilustracoes_interface_vacinacao/` têm fundo e vêm cortados; não foram usados |
| `index.html` (HTML/CSS/JS puro) | Feito e testado à mão (desktop e mobile) |
| README e repositório no GitHub | Feito: https://github.com/bmattosc/carteira-vacinacao (público) |
| Deploy no Netlify | Feito: https://carteira-vacinacao-fqdh.netlify.app (público) |
| Plano de abertura, contas e preset de teste | Feito: `plano-abertura-onboarding.md` |
| Telas de abertura e contas no Figma (página `41:4`) | Feito (22 telas); faltam algumas versões de celular |
| Versão expressiva v2 (abertura, criar conta, boas-vindas) | Feito (8 telas, y=9200 na `41:4`). **Beatriz escolheu a v2**; cores vivas e microrganismos aplicados |
| Projeto no Supabase | **Pendente** (Beatriz cria e passa URL e chave pública) |
| Contas, preset e abertura no `index.html` | **Pendente** |
| Pitch e motion (`video.html`) | **Pendente** |

## Páginas do Figma

- **Capa** `0:1`
- **Fundamentos** `4:2`: cores, tipografia, espaçamento, raios, sombras
- **Ícones** `4:3`: 34 ícones estilo Lucide (24px, traço 2), componentes `Icon/<nome>`
- **Componentes** `4:4`: um frame "Doc / X" por componente, alguns com "Exemplos de uso"
- **Telas** `15:4`
- **Abertura e contas** `41:4`: site de abertura, contas, boas-vindas, modo de teste, Perfil e Privacidade (plano em `plano-abertura-onboarding.md`)

### Telas (página Telas)

| Tela | ID |
|---|---|
| Desktop / Dashboard | `15:5` |
| Desktop / Dashboard — localização ativa | `25:2895` |
| Desktop / Dashboard — menu recolhido | `30:3878` |
| Mobile / Dashboard (390) | `16:391` |
| Desktop / Minha carteira — versão anterior (selos, quadriculada) | `28:2196` |
| Desktop / Minha carteira — versão anterior (selos) — histórico da vacina (diálogo; substituído por Detalhes da imunização) | `37:3552` |
| Desktop / Minha carteira — lista (aba Lista ativa) | `18:629` |
| Desktop / Minha carteira — vazia (blocos) · versão anterior | `126:5520` · `37:3962` |
| Desktop / Minha carteira — busca sem resultado (blocos) · versão anterior | `126:5679` · `37:4336` |
| Mobile / Minha carteira — versão anterior (selos, cards 2×2) | `39:4300` |
| Desktop / Cadastro de vacina | `18:956` |
| Desktop / Cadastro — confirmação (diálogo) | `20:2104` |
| Desktop / Leitura por foto (revisão) | `19:1082` |
| Desktop / Leitura por foto — envio (etapa 1, carimbo) | `36:3763` |
| Desktop / Leitura por foto — confirmação (diálogo) | `36:3924` |
| Desktop / Calendário vacinal | `19:1579` |
| Desktop / Lembretes | `20:1659` |
| Desktop / Lembretes — sem pendentes (germe) | `37:4706` |
| Desktop / Unidades de saúde | `20:1932` |
| Desktop / Perfil (conta ativa) · conta não ativada | `37:4944` · `89:5251` |
| Mobile / Perfil (conta ativa) · conta não ativada | `91:5299` · `91:5512` |
| **Desktop / Minha carteira (padrão, blocos)** | `61:4406` |
| **Mobile / Minha carteira (padrão, blocos)** | `66:4512` |
| Desktop / Detalhes da imunização (HPV) | `72:4828` |
| Desktop / Detalhes da imunização — várias doses (Hepatite B) · Mobile | `128:5958` · `128:6224` |
| Mobile / Detalhes da imunização (HPV) | `72:5092` |

Versões mobile: Dashboard e Minha carteira. Ainda não estão no Figma: Editar vacina, menu ⋯ / excluir / toast, lembrete em edição, aba Concluídos, Unidades com localização ativa e o mobile das demais telas.

### Abertura e contas (página Abertura e contas, `41:4`)

| Tela | ID |
|---|---|
| Desktop / Abertura | `41:195` |
| Mobile / Abertura | `41:585` |
| Desktop / Criar conta · Mobile | `42:290` · `42:783` |
| Desktop / Confirme seu e-mail · Mobile | `42:391` · `42:869` |
| Desktop / Entrar · Mobile | `42:439` · `42:914` |
| Desktop / Entrar — erro | `42:527` |
| Desktop / Esqueci minha senha · enviado | `42:635` · `42:678` |
| Desktop / Nova senha | `42:730` |
| Boas-vindas — primeiro registro (desktop · mobile) | `43:801` · `43:941` |
| Boas-vindas — lembrete (desktop · mobile) | `43:873` · `43:1013` |
| Desktop / Visão geral — modo de teste | `44:763` |
| Desktop / Visão geral — conta nova | `44:1233` |
| Desktop / Perfil — conta · modo de teste | `44:1587` · `44:1726` |
| Desktop / Perfil — excluir conta (diálogo) | `44:1874` |
| Desktop / Privacidade (rascunho) | `44:2897` |

**Versão expressiva v2 (10/12/2026)**, linha y=9200 da mesma página. Bento com blocos de cor, adesivos 3D e marcos. As v1 continuam acima para comparar.

| Tela v2 | ID |
|---|---|
| Desktop / Abertura v2 · Mobile | `53:1608` · `53:1823` |
| Desktop / Criar conta v2 · Mobile | `56:1735` · `56:1833` |
| Desktop / Entrar v2 · Mobile | `78:1864` · `78:1968` |
| Desktop / Boas-vindas v2 · Mobile | `56:1926` · `56:1992` |

Ainda sem versão de celular: Esqueci/Nova senha, Visão geral no modo de teste (a Faixa é horizontal e precisa de uma variante empilhada), Perfis e Privacidade.

## Tokens (variáveis)

Coleções: Primitives, Color (modo Light), Spacing, Radius, Size. Code syntax WEB em `var(--...)`, pronto para virar CSS.

- **Cores:** `color/bg/*`, `color/text/*`, `color/icon/*`, `color/border/*` (semânticas apontam para as primitivas). Azul de destaque `#1F5BD6`; cinzas de `#14171C` a `#FFFFFF`.
- **Espaçamento:** `space/2xs` 2 · `xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 20 · `2xl` 24 · `3xl` 32 · `4xl` 40 · `5xl` 48
- **Raio:** `radius/xs` 4 · `sm` 6 · `md` 10 · `lg` 14 · `xl` 18 · `full` 999
- **Tamanho:** controles 32 / 40 / 48; ícones 16 / 20; borda 1
- **Estilos de texto:** Display/LG, Heading/H1–H3, Metric/XL e LG, Body/LG, Body/MD, Body/MD Strong, Label/MD e SM, Caption/MD e Strong
- **Sombras:** Elevation/1–3, Focus/Ring, Focus/Ring Danger
- **Expressivas (v2, cores vivas desde 10/12/2026):** primitivas `lime/400` #B4F01E, `grape/500` #8B3CF6, `tangerine/500` #FF7A1A, `electric/600` #1F4BF2, `ink/900` #1B1E3C. Semânticas `color/bg/expressive-lime` (hero, Criar conta, opção Adicionar), `-purple` (passo 1, chamada final, opção Foto), `-orange` (passo 2, opção Carteira), `-blue` (passo 3, álbum, Boas-vindas) e `-ink` (privacidade). Os anéis dos marcos alternam as quatro cores. São só para fundo, nunca para texto. Sobre lima e laranja, o texto usa `color/text/primary`; sobre azul, roxo e ink, `color/text/inverse`. A Beatriz achou os pastéis suaves demais e quis as cores da referência (lima ácido, azul elétrico, roxo).
- **Novos:** `radius/2xl` 32 (blocos bento) e estilo de texto `Display/XL` (Inter Semi Bold 64, só títulos de destaque no desktop).

## Componentes

Button, Icon Button, Badge, Checkbox, Text Field, Select, Menu (+ Menu Option), Date Field, Calendar (+ Calendar Day), Tabs (+ Tab), Sidebar (+ item), Bottom Nav (+ item), Top Bar, Stat Card, Card, Table (+ Table Row), Record List Item, Dialog, Toast, Alert, Feedback State, Upload Area, Reminder Item, Schedule Item, Review Record, Campo de senha (`40:1096`: Default, Filled, Visible, Error; Text Field com cadeado e botão mostrar/ocultar), Faixa de modo de teste (`40:1097`, props Título e Descrição, botões Sair do teste e Criar conta), Opção de início (`43:791`, props Título, Descrição e Ícone), Banner ilustrado (`36:3737`, props Título e Descrição, imagem do carimbo em Multiply; substitui o Alert Info no Dashboard), Feedback State com variante Type=Illustrated (`36:3724`, troque o preenchimento da camada "Ilustração"), Card Unidades (`25:1014`, variante Localização=Desativada|Ativada), Medalha de vacina (`27:1021`: Hepatite B, Influenza, Febre amarela, Tríplice viral, Covid-19, Genérica), Vacina na carteira (`27:988`, cabeçalho de linha, horizontal 300×136), Dose da carteira (`27:1031`: Registrado, Conferir, Vazio). Sidebar Item tem as props Rótulo, Mostrar rótulo, Mostrar contador e Contador. A Sidebar virou um component set (`30:1062`) com Estado=Aberta (220 px) e Estado=Fechada (68 px, só ícones, ponto azul no lugar do contador). Logo e divisor saíram da Sidebar (a marca fica na Top Bar). Célula de imunização (`70:1087`: Tipo=Vacina|Registrada|Próxima × Contraste=Escuro|Claro × Tamanho=Desktop|Mobile; props Nome, Dose, Data), Bloco de imunização (`71:1401`: Células=2–5 × Estado=Default|Hover|Pressed × Tamanho; estados descritos na descrição do componente e no frame `Doc / Bloco de imunização` `71:1402`), Adesivo (`52:1049`, Forma=Quadrado|Círculo: tile branco com sombra e a ilustração na camada "Ilustração"; pode girar ±6–12°). Ícones novos: Icon/panel-left-close, Icon/panel-left-open, Icon/eye, eye-off, mail, lock, log-in, log-out, flask-conical e arrow-right. A Top Bar não tem mais abas de navegação.

## Regras do produto (do prompt original — valem para o index.html)

- `index.html` único, HTML/CSS/JS puro, LocalStorage, ícones Lucide, sem API keys.
- Só dados fictícios.
- Não simular integrações: OCR e CNES aparecem como "ainda não conectados".
- OCR nunca salva sem revisão do usuário.
- Nada de status "oficial" ou "confirmado" sem dados reais.
- Não inventar recomendações clínicas, intervalos de dose nem unidades de saúde.
- Exceção desde 10/12/2026 (pedido da Beatriz): a tela Detalhes da imunização mostra informação geral sobre a vacina, a doença, o número de doses e os intervalos, sempre do calendário do SUS e com a fonte citada no card. É informação geral, não é calculada para a pessoa: o app continua sem gerar datas nem dizer que o esquema dela está completo. Cada vacina precisa do seu texto conferido numa fonte oficial antes de entrar.

## Pegadinhas conhecidas no Figma

- **Ícone trocado em botão escuro fica preto:** ao trocar o ícone de um Button Primary/Destructive (ou item ativo de Sidebar/Bottom Nav, Stat Card Highlight) pelo seletor de ícone, o traço volta para preto. Ajustar o traço para `color/icon/inverse`.
- **Opacidade em instâncias:** preenchimento ligado a variável + opacidade aparece opaco em instâncias. Nas células do Bloco de imunização, o tom é cor solta (ink #1B1E3C a 14%/22%; branco a 72% na Próxima), definido também em cada instância. Ao trocar Tipo numa instância, refazer o preenchimento.
- **Ícone de item da Sidebar some ao trocar Active → Default:** o traço fica branco. Copiar o traço de outro item (cor `color/icon/secondary`).
- Propriedades de texto são iguais em todas as variantes de um componente; os textos certos de cada caso estão nos "Exemplos de uso" da página Componentes.

## Decisões de design

- **Onde entra cada ilustração (desde 10/12/2026):** cena de defesa no hero da Abertura v2 e no Entrar v2; cena de ataque na Criar conta v2; cena de vitória na Boas-vindas v2 e na chamada final da Abertura. Objetos: scanner (passo 1, "Registre pela foto", Ler carteirinha, envio da foto), carteira (passo 2, carteira vazia, Adicionar vacina, miniatura do comprovante), sino (passo 3, lembretes sem pendentes), calendário (Ir para a carteira), computador-painel (banner de dados fictícios, Visão geral de conta nova), perfil protegido (privacidade e "Só você vê"). A busca sem resultado usa o microrganismo da tuberculose (o pack não tem objeto de busca).

- **Card Unidades no dashboard** (substituiu o card "Ações rápidas"): busca por município, UF ou CEP e um mapa. Sem permissão, o mapa fica com opacidade baixa, com o botão "Habilitar localização". Com permissão, aparece o marcador "Você está aqui". Nenhuma unidade aparece no mapa até o CNES ser conectado.

- **Uma navegação só, a sidebar com rótulos:** as abas da Top Bar saíram. A sidebar (220 px, ícone e nome, contador em Lembretes) foi escolhida porque comporta mais seções no futuro e deixa o topo livre. No mobile continua a barra inferior.
- **Botão de recolher no topo da sidebar** (linha "MENU" + ícone de painel). Ele fica na mesma posição nos dois estados, junto do que controla. Na versão fechada, o nome de cada item deve aparecer em tooltip no hover (implementar no index.html).
- **Minha carteira quadriculada (invertida em 09/12/2026):** cada linha é uma vacina (medalha, nome, detalhe) e cada coluna é uma dose (1ª, 2ª, 3ª, Reforço), mais uma coluna "Histórico" com todas as doses. Assim a lista cresce para baixo sem limite e sem paginação. "Dose única" fica na coluna 1ª dose; doses extras aparecem como "+N registros". No celular, cada vacina vira um card com quadrinhos 2×2. Carimbo em cada dose registrada. A medalha identifica a vacina; não indica esquema completo nem validação. "Sem registro" não sugere dose pendente. As abas "Carteira | Lista" alternam com a versão em tabela.

- **Ilustrações 3D:** usadas no topo do Dashboard (carimbo), estados vazios (medalha, vírus, germe) e envio de foto (carimbo). Ficam em `assets/illustrations/` com caminho relativo; no CSS usam `mix-blend-mode: multiply` para sumir o fundo branco.
- **Calendário no index:** não calcula próximas doses nem cita um calendário oficial (regra de não inventar recomendação). Mostra lembretes da pessoa, registros para conferir e doses registradas.
- **Leitura por foto no index:** a imagem fica só na tela. Os campos começam vazios; há um botão "Preencher com exemplo fictício". Registro sem data entra como "Precisa conferir".

- **Versão expressiva v2 (10/12/2026):** a Beatriz pediu algo mais apelativo, "divertido mas sóbrio", a partir de uma referência de gamificação em bento. Só o estilo foi usado (blocos de cor grandes e arredondados, personagens 3D gordinhos, colecionáveis); os personagens são originais. Cuidados: "Marcos da sua carteira" comemoram organização (primeiro registro, comprovante, lembrete, carteira conferida), nunca tomar ou deixar de tomar vacina; sem pontos nem barra de progresso; quadros vazios do álbum são "espaço livre, não doses pendentes". O app por dentro segue sóbrio; a camada expressiva fica na abertura e no onboarding.
- **Personagem solto x adesivo:** o destaque de cada bloco (hero, Boas-vindas, Criar conta, chamada final) é o microrganismo grande e solto, sem tile. No hero do desktop, ele vaza pela borda (o hero recorta). Os menores ficam em adesivos brancos.
- **Ilustrações v2 nas telas:** são os microrganismos da Beatriz (`carteira_vacinacao_microorganismos/`), dentro do Adesivo (tile branco). O PNG já tem fundo transparente, então não precisa de multiply. Na implementação, copiar para `assets/illustrations/`. Cada microrganismo representa a doença contra a qual a vacina protege; vale usar o da vacina certa no álbum e na carteira.

- **Carteira em blocos (tetris), padrão desde 10/12/2026, `61:4406`:** cada vacina vira uma peça única e horizontal na cor dela (raio 22, relevo com sombra interna), dividida por dentro em quadrados: 1 com o nome e o microrganismo, mais 1 por dose. Os quadrados internos usam um tom escuro translúcido (`expressive-ink` a 14%, e a 22% no quadrado do nome), que dá mais contraste que o branco. O raio deles é concêntrico ao da peça (raio da peça − espaço interno: 22 − 6 = 16 no desktop, 16 − 4 = 12 no celular). Dose registrada tem ✓ e data; a próxima dose é um quadrado claro (branco a 72%) com contorno tracejado, "Lembrete" e a data que a pessoa escolheu. A largura de cada peça é igual à de N casas da grade (112 px + 8 px de espaço), então as peças encaixam nas camadas. Dose única fica com 2 cubos. As peças entram numa pilha de 9 casas, de baixo (mais antigo, pela 1ª dose) para cima (mais recente); a sobra da última camada fica como "espaço livre". Regras: o tamanho da peça vem do que a pessoa registra (o app não sabe quantas doses cada vacina tem) e a data da próxima é sempre um lembrete dela, nunca calculada. Peças vizinhas não podem ter a mesma cor. No celular (`66:4512`): pilha de 5 casas de 62 px, datas em dd/mm/aa, nomes curtos (Hep. B, Covid, Gripe, Mening.) e a dose pendente sem a palavra "Lembrete" (a nota abaixo explica o tracejado). As peças das duas telas agora são instâncias do componente Bloco de imunização. Estados: Hover sobe 2 px, a sombra cresce e as células clareiam (cursor pointer, 150 ms); Pressed desce 1 px, perde a sombra externa, inverte o relevo e as células escurecem; o foco usa Focus/Ring. A peça inteira abre "Detalhes da imunização". Virou o padrão da Minha carteira em 10/12/2026: as telas em blocos ficaram com o nome "Minha carteira" e no lugar das antigas; a grade quadriculada com selos (`28:2196`, `39:4300`) ficou como "versão anterior". Variações: vazia (`126:5520`) e busca sem resultado (`126:5679`) foram refeitas a partir dos blocos (mesmo cabeçalho, abas e filtros; o card mostra o Feedback State no lugar da pilha e a legenda some). A Lista (`18:629`) ganhou as abas Carteira/Lista com Lista ativa. O diálogo "histórico da vacina" saiu do padrão, porque clicar num bloco abre a tela Detalhes da imunização. As versões antigas com selos (`28:2196`, `39:4300`, `37:3552`, `37:3962`, `37:4336`) ficaram juntas numa linha embaixo da página Telas (y 11569), com "versão anterior" no nome. O site ainda não segue os blocos.
- **Detalhes da imunização (`72:4828` desktop, `72:5092` celular):** voltar para Minha carteira; título e descrição; Editar vacina e Excluir; resumo com a peça e os números (doses registradas, lembretes, última dose); um card por dose (registrada: data, lote, local e comprovante com "você revisou os dados"; próxima: card tracejado com lembrete criado pela pessoa, Registrar dose e Editar lembrete, e o aviso de que o app não calcula a data); "Adicionar outra dose"; lateral com Alert "Registro feito por você" (não oficial) e o histórico do registro.

- **Contas reais + preset de teste (10/12/2026):** a Beatriz quer conta de verdade. Decisão: Supabase (Auth + Postgres com RLS) para quem cria conta; o preset de teste fica no navegador (LocalStorage + `seed()`), sem conta de teste compartilhada e sem converter teste em conta (conta nova começa vazia). A regra "sem API keys" vira "nenhuma chave secreta no front": a chave pública do Supabase pode ir no `index.html`. Dados de vacina são dado sensível (LGPD): consentimento no cadastro, página de Privacidade e excluir conta via Edge Function. SQL e detalhes no plano.

## Repositório

- Pasta: `/Users/beatrizmatos/Documents/carteira-vacinacao/` (`index.html`, `assets/`, `README.md`, `.gitignore`, este handoff).
- GitHub: https://github.com/bmattosc/carteira-vacinacao (público, branch `main`). Commits com o e-mail noreply.
- Netlify: https://carteira-vacinacao-fqdh.netlify.app (produção pública).
- Para testar no preview do app: o servidor Python não lê `Documents` (permissão do macOS), então o teste roda numa cópia temporária.

## Próximos passos

1. Beatriz: revisar as cores vivas da v2 e fazer os ajustes de usabilidade no Figma. A v1 pode ser apagada quando ela quiser.
2. Beatriz: criar o projeto no Supabase e passar a URL e a chave pública (ver `plano-abertura-onboarding.md`).
3. Implementar contas, preset de teste e abertura no `index.html`; commit e push quando ela pedir.
4. Pitch de 30 s e motion (`video.html`), e colocar os links no README.
5. Opcional: desligar o selo "Powered by Netlify", que cobre a barra inferior no celular.

## Site atualizado a partir do Figma (10/12/2026)
- Visão geral: indicadores no topo e 3 atalhos coloridos (Adicionar vacina, Ler carteirinha, Próximos lembretes), como em `15:5`. Saiu o banner "Dados fictícios" e a saudação.
- Minha carteira: a visão Carteira virou a pilha de blocos (`61:4406`): um bloco por vacina, empilhado pela data da primeira dose, 9 casas no desktop, 5 no tablet e 4 no celular; casas que sobram ficam como espaço livre. Lembretes ligados à vacina aparecem como casa tracejada "Lembrete"; registros a conferir em amarelo. A Lista usa a ilustração da doença.
- Nova rota `#/vacina?n=<nome>`: Detalhes da imunização (`72:4828`, `128:5958`), com bloco, números, card "Sobre a vacina e a doença" (só HPV e Hepatite B, os textos conferidos), doses, lembretes, histórico e excluir vacina.
- Perfil: dados da conta (`37:4944`) com aviso de que o login ainda não está conectado; os botões de conta mostram esse aviso. O nome é salvo no navegador. Ficaram "Restaurar dados de exemplo" e "Apagar todos os dados".
- Lembretes ganharam o campo opcional "Dose".
- Ilustrações das doenças exportadas do Figma para `assets/illustrations/doenca-*.png` (256 px).
- Dados de exemplo trocados pelos do Figma; a chave do LocalStorage passou para `carteira-vacinacao.v2`, então quem já abriu o site vê os dados novos.
- Diferença do Figma: no atalho laranja o texto ficou escuro, porque branco sobre #ff7a1a não passa no contraste.

## Site público: abertura, criar conta e entrar (10/12/2026)
- Seguem o padrão da seção "padrão" (`131:9745`): Abertura v2 (`53:1608`, mobile `53:1823`) e Criar conta v2 (`56:1735`).
- Rotas: `#/` e `#/inicio` (abertura), `#/criar-conta`, `#/entrar` e `#/privacidade`. Essas páginas escondem o menu e a barra do app. "Experimentar com dados de teste" leva para `#/visao-geral`.
- A tela de Entrar não existia no Figma: ela usa o mesmo lado verde e o mesmo card da Criar conta, com e-mail, senha, "Esqueceu a senha?" e o link para criar conta.
- Contas ainda não conectadas: os formulários validam (nome, e-mail, senha com 8 caracteres e aceite) e, se tudo estiver certo, mostram um aviso de que nenhuma conta foi criada. Nada do que é digitado é salvo, e a senha é apagada do campo.
- A página Privacidade é curta e só descreve o que o protótipo faz hoje.
- Diferenças do Figma: o passo 3 laranja usa texto escuro por contraste. O link "Termos de uso" saiu do rodapé porque a página não existe. O texto do passo 2 fala de blocos e casas, não de linhas e colunas, porque a carteira agora é em blocos. O marco "Carteira conferida" virou "Carteira revisada" porque o produto não usa a palavra "conferida/confirmada" como validação.
- Novas imagens em `assets/illustrations`: `mascote-abertura.png`, `mascote-conta.png`, `mascote-chamada.png`, `privacidade.png`, `doenca-coqueluche.png`, `doenca-tetano.png`.
