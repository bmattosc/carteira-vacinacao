# Análise de UX do site — Carteira de Vacinação Digital (11/12/2026)

**O que foi analisado:** o site publicado (https://carteira-vacinacao-fqdh.netlify.app), no computador (1440 px) e no tamanho do iPhone (390 px). Telas vistas: Início, Criar conta, Visão geral, Minha carteira (blocos e lista), Detalhes da imunização, Adicionar vacina, Ler carteirinha, Calendário, Lembretes, Unidades de saúde e Perfil.

**Como foi feito:** heurísticas de Nielsen, princípios da Gestalt, arquitetura de informação, UX writing, acessibilidade (WCAG 2.1 AA) e confiança em produtos de saúde. Contraste, títulos, rótulos e tamanho dos alvos foram medidos no navegador. Não houve teste com pessoas: as severidades são uma estimativa e precisam ser confirmadas com usuários.

**Severidade:** 🔴 alta (atrapalha a tarefa ou quebra a confiança) · 🟠 média (gera dúvida ou retrabalho) · 🟡 baixa (acabamento).

---

## Resumo: o que resolver primeiro

| # | Problema | Sev. | Onde |
|---|---|---|---|
| 1 | Lembretes não avisam: nenhuma notificação, e-mail ou evento na agenda do celular | 🔴 | Lembretes, Calendário |
| 2 | Textos prometem o que ainda não existe ("abrem em qualquer aparelho", "baixe a conta") | 🔴 | Criar conta, Início |
| 3 | Os mesmos lembretes aparecem em 4 lugares; "Calendário" é uma lista, não um calendário | 🟠 | Navegação |
| 4 | Não há como exportar os dados nem fazer backup, e eles somem se o navegador for limpo | 🔴 | Perfil |
| 5 | Cores dos blocos não têm significado, mas o olho agrupa por cor | 🟠 | Minha carteira |
| 6 | "Espaço livre" tracejado parece dose faltando | 🟠 | Minha carteira |
| 7 | Moldura azul aparece em volta do conteúdo sempre que a página muda | 🟠 | Todas as telas do app |
| 8 | Visão geral longa e repetida: atalhos e listas dizem a mesma coisa | 🟠 | Visão geral |
| 9 | Formulário de lembrete não usa o seletor novo de vacina | 🟡 | Lembretes |
| 10 | Texto cinza pequeno abaixo do contraste mínimo (4,39:1) | 🟡 | Várias |

---

## 1. Arquitetura de informação

**Como está hoje**
- Menu: Visão geral · Minha carteira · Calendário · Lembretes · Unidades de saúde.
- O Perfil só abre pelo avatar no topo. Ler carteirinha e Adicionar vacina ficam dentro de Minha carteira.

**Problemas**
- 🟠 **Lembretes repetidos.** Os lembretes aparecem na Visão geral (atalho laranja e card "Próximos lembretes"), no Calendário (aba "Próximos lembretes"), em Lembretes e nos blocos da carteira. São quatro caminhos para o mesmo conteúdo, e a pessoa não sabe qual é "o lugar" dos lembretes.
- 🟠 **"Calendário" promete uma grade de dias.** A tela é uma lista com abas: Próximos lembretes, Precisa conferir, Registrados. Na prática ela mistura Lembretes com o filtro de status da Minha carteira.
- 🟠 **O sino do topo leva para Lembretes.** Na maioria dos apps o sino é central de avisos. Como o app não avisa nada (item 1 da tabela), o ícone cria uma expectativa errada.
- 🟡 **A lupa do topo** só leva para o campo de busca da carteira, e a busca não procura em lembretes nem em unidades.
- 🟡 **No celular, "Adicionar vacina"** (a ação mais importante) não está na barra de baixo. Fica dentro de Carteira ou na Visão geral.

**Recomendações**
1. Juntar **Calendário + Lembretes** numa aba só, **Agenda**, com duas vistas: "Lista" e "Mês". A vista Mês dá sentido ao nome "calendário".
2. Levar "Precisa conferir" e "Registrados" para os filtros de **Minha carteira**, que já tem o filtro de status.
3. No celular, colocar um botão central **"+ Adicionar"** na barra de baixo que abre duas opções: "Digitar dados" e "Ler foto".
4. Trocar o sino por **"Agenda"** no menu ou só ativar o sino quando existirem avisos de verdade.
5. Menu final sugerido: **Início · Carteira · + · Agenda · Unidades** (Perfil no avatar).

---

## 2. Usabilidade (heurísticas de Nielsen)

**Visibilidade do estado do sistema**
- 🟢 Bons estados de carregamento, vazio e erro na busca de unidades. A leitura por foto mostra as etapas.
- 🟠 Depois de salvar uma vacina, a pessoa volta para a carteira só com um aviso rápido (toast). Destacar por alguns segundos o bloco que acabou de mudar ajuda a confirmar *onde* a dose entrou.

**Correspondência com o mundo real**
- 🟢 A ideia da grade "igual à de papel" e os nomes de dose ("1ª dose", "Dose única") batem com a carteirinha.
- 🟠 **A ordem dos blocos**: "mais recente em cima" é o contrário da carteirinha de papel, que vai acumulando para baixo. Vale testar com pessoas. Se confundir, oferecer "Mais antigo primeiro".

**Controle e liberdade**
- 🔴 **Sem desfazer.** Excluir registro, excluir vacina e apagar todos os dados só pedem confirmação. Um "Desfazer" no aviso, por 10 segundos, é mais seguro e mais rápido que um diálogo.
- 🟠 O formulário de Adicionar vacina não avisa quando a pessoa sai da tela com dados preenchidos.

**Consistência**
- 🟡 Lembretes ainda usa um `select` simples para "Vacina relacionada" e "Dose". Adicionar vacina já usa o seletor com busca e os botões de dose. Usar o mesmo padrão nos dois.
- 🟡 Os botões principais mudam de cor entre telas: preto no app, preto/branco/lilás no site público. Definir uma regra: preto = ação principal, contorno = secundária.

**Prevenção de erros**
- 🟢 Data futura bloqueada, confirmação antes de salvar e campos obrigatórios marcados.
- 🟠 Não há aviso de **dose duplicada**: dá para registrar "1ª dose" da mesma vacina duas vezes sem nenhum alerta. Hoje aparece só "já registrada" no botão. Na confirmação, mostrar "Você já tem uma 1ª dose de Hepatite B em 10/02/2005. Salvar mesmo assim?".

**Reconhecer em vez de lembrar**
- 🟢 Seletor com apelidos ("gripe", "scr") e "Você já registrou…" no campo de dose.
- 🟡 Na lista, a coluna "Origem" some no celular, mas é ela que explica o "Precisa conferir". No card do celular, mostrar "Lido da foto" quando for o caso.

**Eficiência**
- 🟠 Para registrar 3 doses da mesma vacina é preciso preencher o formulário 3 vezes. Um botão **"Salvar e adicionar outra dose desta vacina"** resolve.

**Design minimalista**
- 🟠 **Visão geral muito longa** no celular: 4 números, 3 atalhos coloridos grandes, lembretes, unidades com mapa, dicas e histórico. Os atalhos e os cards abaixo repetem as mesmas informações.
- Sugestão: manter os números, **um** atalho principal ("Adicionar vacina"), os próximos 2 lembretes e as dicas. Unidades e histórico já têm telas próprias.

**Ajuda e documentação**
- 🟢 Bons textos explicando limites ("não é recomendação médica").
- 🟡 Falta uma ajuda curta sobre **como ler a carteirinha de papel**: onde ficam lote, data e dose, o que significa "reforço".

---

## 3. Gestalt e hierarquia visual

- 🟠 **Similaridade (cor).** Cada vacina tem uma cor, mas a cor não significa nada. HPV e Hepatite B são laranjas e o olho entende que elas têm algo em comum.
  - Opção A: cor por **tipo de informação** (registrada, lembrete, conferir) e a vacina identificada só pela ilustração.
  - Opção B: cor por **grupo**: vírus × bactéria, ou infância × adulto. Se usar, explicar na legenda.
- 🟠 **Fechamento.** As casas tracejadas de "Espaço livre" formam uma grade incompleta, e o cérebro tende a "completar" a grade. A pessoa pode ler aquilo como dose que falta, o que vai contra a regra do produto.
  - Deixar o espaço livre **sem borda**, só com o fundo da página, ou remover as casas vazias.
- 🟢 **Proximidade.** Cada bloco junta o nome da vacina e as doses lado a lado, e a leitura de "uma vacina = uma linha" funciona.
- 🟠 **Figura e fundo no bloco.** O texto das células tem 11 px no celular, com nome, dose e data empilhados. Fica difícil de ler à luz do sol.
  - No celular, mostrar só a dose e a data, e o nome da vacina só na primeira célula, como já acontece.
  - Subir para 12 px e cortar o ano para 2 dígitos, como no Figma.
- 🟠 **Excesso de destaque na Visão geral.** Três atalhos saturados (lima, roxo e laranja) mais um card preto disputam a atenção. Com tudo gritando, nada se destaca.
  - Deixar só um elemento de cor forte por tela.
- 🟡 **Ilustrações de doença como "monstrinhos".** São simpáticas na abertura. Em telas de registro, um personagem "bravo" ao lado de uma dose já tomada pode passar a mensagem de ameaça.
  - Testar a versão "derrotada" ou "calma" do personagem nas doses registradas.
- 🟡 **Ritmo.** Os espaços entre os cards variam (12, 16, 20 e 24 px) entre telas. Fixar uma escala de 8 em 8 px.

---

## 4. UX writing

**O que está bom**
- Linguagem simples, segunda pessoa e limites honestos: "Não é registro oficial", "O app não calcula intervalos".
- Erros que dizem o que fazer: "Não encontramos esse CEP. Confira os números ou busque pelo município."

**Problemas**

| Onde | Texto hoje | Problema | Sugestão |
|---|---|---|---|
| Criar conta, lado verde | "Seus registros ficam salvos na sua conta e abrem em qualquer aparelho." | 🔴 Ainda não é verdade: contas não estão conectadas | "Quando as contas forem ligadas, seus registros abrirão em qualquer aparelho." Ou esconder até o Supabase entrar |
| Início, card escuro | "Baixe ou apague a conta e todos os dados quando quiser." | 🔴 Não existe "baixar" | "Apague todos os dados quando quiser." Ou criar a exportação (item 4 da tabela) |
| Benefício "Só você vê" | "Seus dados ficam protegidos na sua conta." | 🔴 Mesmo caso: no modo de teste os dados ficam só no navegador | "No modo de teste, os dados ficam só neste navegador." |
| Unidades | "Ver postos de vacinação próximos a mim" | 🟠 O CNES não diz se há sala de vacina | Manter o botão e trazer o aviso para perto: "Ligue antes: nem toda unidade aplica todas as vacinas." |
| Calendário, card lateral | "Quando o calendário oficial for integrado…" | 🟡 Usa "oficial" fora de negação, o que fere a regra de texto | "Quando o calendário do SUS for integrado…" |
| Adicionar vacina | "Revisar e salvar" | 🟡 Duas ações num botão | "Revisar antes de salvar" |
| Blocos | "Espaço livre" | 🟠 Pode soar como "falta algo" | Remover o rótulo, ou usar "Sem registro aqui" |
| Página Início | "Pronta(o) para organizar a sua carteira?" | 🟡 Flexão de gênero com parênteses pesa na leitura | "Vamos organizar a sua carteira?" |
| Lembretes | "Lembretes que você criou. Eles não são recomendações médicas." | 🟡 Repete o aviso que já está no Calendário e na Visão geral | Dizer uma vez por tela, perto do formulário |
| Geral | "Registro", "dose", "imunização" e "vacina" usados como sinônimos | 🟠 Confunde o modelo mental | Glossário: **vacina** = o produto; **dose** = cada aplicação; **registro** = o que a pessoa salvou. Evitar "imunização" fora do título técnico |

---

## 5. Acessibilidade (medido no navegador)

- 🟢 Um `h1` por tela. Todos os campos têm rótulo. O seletor de vacina funciona com setas, Enter e Esc. Os botões de dose são `radio` de verdade.
- 🟠 **Moldura azul em volta da página toda.** Ao trocar de tela, o foco vai para o conteúdo principal (correto para leitores de tela), mas o anel de foco aparece como uma borda azul grande.
  - Esconder o anel só nesse caso: `main:focus{box-shadow:none}`.
- 🟡 **Contraste.** Textos cinza de 12–13 px sobre o fundo claro ficam em 4,39:1, um pouco abaixo de 4,5:1. Exemplos: subtítulos dos cards, legenda da carteira e rodapé. Escurecer `--color-text-tertiary` para `#5f6773`.
- 🟡 **Ordem dos títulos.** No Calendário há `h1` seguido de `h3`, pulando o `h2`.
- 🟡 **Alvos pequenos.** 1 a 4 alvos por tela têm menos de 32 px, como o "⋯" dos lembretes e os links do rodapé. No celular, o mínimo é 44 px.
- 🟡 **Blocos da carteira** são links que viram uma frase longa no leitor de tela. Dar um `aria-label` curto: "Hepatite B, 3 doses registradas, ver detalhes".
- 🟡 **Cor como única pista.** "Precisa conferir" usa amarelo e um ícone. Bom. "Lembrete" usa só a borda tracejada e a palavra; manter a palavra sempre visível.

---

## 6. Confiança e ética em saúde

- 🟢 Nunca diz "esquema completo", não sugere datas e explica que não é registro oficial.
- 🟢 Localização só com permissão, com o destino explicado (OpenStreetMap).
- 🔴 **Dados frágeis.** Tudo fica no navegador. Basta limpar o histórico para perder a carteira, e a pessoa não é avisada disso no primeiro uso.
  - Mostrar isso no primeiro registro e oferecer **"Baixar cópia (PDF ou arquivo)"** no Perfil.
- 🟠 **Comprovante.** Hoje só o nome do arquivo é guardado, mas a interface parece guardar o arquivo. Dizer isso no momento do envio (já está no texto pequeno) e no card do comprovante na tela de detalhes.
- 🟠 **Uso por família.** Pais e cuidadores costumam cuidar da carteira de mais de uma pessoa. Não há perfis. Vale planejar "Carteiras da família" antes de ligar as contas.

---

## 7. Responsivo (iPhone)

- 🟢 Nenhuma tela vaza para o lado em 375 px e 390 px. Os campos têm 16 px (sem zoom no Safari), a lista vira cards e o seletor abre de baixo para cima.
- 🟠 **Filtros ocupam meia tela** antes do conteúdo em Minha carteira (busca + status + abas). No celular, juntar tudo num botão "Filtrar" ou num campo só.
- 🟡 **Selo do Netlify** fica acima do menu, mas ainda cobre um pedaço do conteúdo enquanto a tela não rola. Só some num plano pago ou com outra hospedagem.
- 🟡 Testar num iPhone de verdade: localização, câmera ("Ler carteirinha" deveria abrir a câmera direto) e a barra do Safari.

---

## 8. O que falta para ser um bom produto

Em ordem de impacto:
1. **Avisos de lembrete.** Pelo menos "Adicionar à agenda do celular" (arquivo `.ics`, sem servidor). Depois, notificação ou e-mail quando houver contas.
2. **Exportar e importar os dados.** Um PDF para mostrar no posto e um arquivo para backup.
3. **Contas (Supabase)**, para os textos de "qualquer aparelho" virarem verdade.
4. **Carteiras da família** (várias pessoas na mesma conta).
5. **Leitura da foto (OCR)** no navegador, com revisão obrigatória.
6. **Conteúdo por vacina** (o que o calendário do SUS diz, com fonte), já combinado no plano.
7. **Medição**: saber quantas pessoas registram a 1ª vacina, usam a foto e criam lembretes, sem coletar dado de saúde.

---

## 9. Doenças sem ilustração própria

Essas vacinas aparecem hoje com a ilustração genérica da carteira. Os prompts prontos para o GPT estão em [prompts-ilustracoes-doencas.md](prompts-ilustracoes-doencas.md).

| # | Arquivo para salvar | Doença | Vacinas que vão usar |
|---|---|---|---|
| 1 | `sarampo.png` | Sarampo (e caxumba/rubéola) | Tríplice viral (SCR), Tetraviral (SCRV) |
| 2 | `varicela.png` | Varicela (catapora) | Varicela |
| 3 | `rotavirus.png` | Rotavírus | Rotavírus |
| 4 | `hepatite-a.png` | Hepatite A | Hepatite A |
| 5 | `dengue.png` | Dengue | Dengue |
| 6 | `herpes-zoster.png` | Herpes-zóster (cobreiro) | Herpes-zóster |
| 7 | `vsr.png` | Vírus sincicial respiratório | VSR |
| 8 | `raiva.png` | Raiva | Raiva |
| 9 | `chikungunya.png` | Chikungunya | Chikungunya |
| 10 | `febre-tifoide.png` | Febre tifoide | Febre tifoide |
| 11 | `mpox.png` | Mpox | Mpox |

**Opcionais** (hoje usam o personagem de outra doença):
- `haemophilus.png` (Hib): usado junto com difteria na Pentavalente e na Hexavalente.
- `caxumba.png` e `rubeola.png`: se quiser personagens separados do sarampo.

**Já existem** (12): hepatite B, influenza, febre amarela, covid-19, difteria, HPV, meningite, coqueluche, tétano, pneumococo, poliomielite e tuberculose.

Salve em `Ilustrações/pack_final_vacinacao/` com esses nomes, em PNG transparente, e me avise que eu coloco no site.

---

## Status das correções (11/12/2026, ainda não publicado)

**Feito no `index.html`:**
- **Agenda:** Calendário e Lembretes viraram uma tela só, com as vistas Lista e Mês. Os endereços antigos levam para a Agenda.
- **Navegação:**
  - Menu: Visão geral · Minha carteira · Agenda · Unidades.
  - No celular, há um botão central "+" com "Digitar os dados" e "Ler foto da carteirinha".
  - O sino saiu do topo.
- **Agenda do celular:** "Pôr na agenda do celular" funciona em cada lembrete, em todos de uma vez e logo depois de criar um lembrete. Gera um arquivo .ics com alarme na véspera.
- **Cópia dos dados (Perfil):** baixar cópia, importar cópia e imprimir ou salvar em PDF.
- **Aviso de dados no navegador:** aparece na Visão geral e na Carteira até a pessoa baixar uma cópia ou tocar em "Entendi".
- **Textos:** todos os da tabela de UX writing foram corrigidos. "Detalhes da imunização" virou "Detalhes da vacina".
- **Carteira:**
  - A cor do bloco agora mostra contra o que a vacina protege (vírus, bactéria ou os dois), e a legenda explica.
  - O "espaço livre" não tem mais borda.
  - Há um botão para mostrar o mais antigo em cima.
  - O texto das casas no celular passou para 12 px.
  - Busca e status ficam numa linha no celular.
  - O card da lista mostra "lido da foto".
  - O bloco salvo pisca ao voltar para a carteira.
- **Visão geral:** um atalho só, 2 lembretes, mapa e dicas. O card preto e o histórico repetido saíram.
- **Formulários:**
  - Aviso de dose repetida e "Salvar e registrar outra dose".
  - Aviso ao sair sem salvar.
  - "Desfazer" depois de excluir.
  - O lembrete usa o seletor de vacina e mostra as doses certas.
  - Ajuda "Como ler a carteirinha de papel".
  - Botão "Tirar foto agora" no celular.
- **Acessibilidade:** sem moldura azul ao trocar de página, cinza mais escuro (#5f6773), alvos de 44 px no celular e aviso (toast) acima do menu.

**Fica para depois (precisa de você ou de outra etapa):**
- Contas (Supabase) e avisos por e-mail ou notificação.
- Leitura da foto (OCR), carteiras da família e medição de uso.
- Personagens "calmos" das doenças e as 11 ilustrações que faltam.
- Selo do Netlify, que só some num plano pago.
- Teste com pessoas e num iPhone de verdade.
