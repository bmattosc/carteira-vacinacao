# Handoff — Carteira de Vacinação Digital

Atualizado em 13/12/2026. Projeto do curso de Vibe Coding (MVP).

> **Para retomar:** leia **"Entrega do projeto final"**, depois **"Pets, eventos novos, excluir conta e boas-vindas"** e **"Site novo no Netlify"** (onde o site está hoje e como publicar), depois os **Próximos passos**. **"Mudanças de 12/12/2026"**, **"Opinião com Make"**, **"Versão com família"** e **"Estado do site em 11/12/2026"** descrevem o que o site tem. O resto do arquivo é referência do Figma e histórico de decisões.

## Entrega do projeto final (13/12/2026)

- O ramo `main` foi atualizado com tudo o que estava em `preparacao`. A versão entregue tem a tag `v1.0` e uma release no GitHub chamada "v1.0 · Projeto final", com o MP4 da demonstração anexado.
- O "Website" do repositório no GitHub (em About) aponta para o site novo.
- Pela regra do curso (Módulo 4, slide do Projeto final), o formulário recebe dois links: o da app e o do repositório. Os links do pitch e do motion ficam no README, na tabela "Entrega do projeto final".
- **Pitch entregue (13/12/2026):** https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing (Google Drive, aberto para quem tem o link). Está na tabela de entrega e na seção "Pitch e motion" do README. É o vídeo da Beatriz falando, montado no CapCut com a abertura e a demonstração.
- **Abertura do pitch (`intro.html`, 8 s):** é o fundo, no mesmo visual da demonstração, para o vídeo vertical da Beatriz falando. Mostra a pergunta "Onde está a sua carteirinha?", os problemas (no papel, espalhada, difícil de acompanhar) e a frase "reúne tudo em um só lugar". A moldura da direita tem 540×960 px, com o centro em x 1420 e y 540, e fica no mesmo lugar do celular da demonstração: um vídeo 1080×1920 cabe com escala de 50%. Termina no fundo escuro vazio, igual ao primeiro quadro da demonstração. O MP4 está em `motion/abertura-pitch-carteira-vacinacao.mp4`.
- O MP4 foi gravado com Playwright (Chromium) e convertido com ffmpeg, numa pasta temporária. Para gravar de novo, abra `demo.html?rec` em tela cheia e grave com o QuickTime.

## Publicação pausada no Netlify até 12/01/2027 (14/12/2026)

- Os créditos da conta belizmount acabaram: o Netlify pausou as publicações de produção. O site continua no ar, no mesmo link, com a versão de 13/12/2026.
- **Não estão no ar** (só no GitHub): eventos de funil do cadastro, endereços sem nome de vacina e o Clarity.
- O ciclo atual vai de 12/12/2026 a 11/01/2027. A Beatriz decidiu **esperar os créditos renovarem**, sem upgrade.
- **Em 12/01/2027:** no Netlify, abrir o app carteira-vacinacao-fenl → Deploys → Trigger deploy (ou fazer um push no `preparacao`). Depois conferir se o site tem `zt07qijwbl` e `revisao_aberta` no código e testar o Clarity com "Pode medir".

## Endereços sem nome de vacina e volta do Clarity (14/12/2026)

- **Endereços com código:** `#/vacina?n=`, `#/adicionar?vacina=&dose=`, `#/carteira?hl=` e as buscas (`q`) não levam mais o valor escrito. A função `cod()` troca o valor por um código aleatório de 6 letras e guarda a tabela em `sessionStorage` (chave `carteira-vacinacao.nav`, só na aba aberta, até 300 itens). O `qs()` devolve os valores já traduzidos; `qsBruto()` lê o endereço como está; `semNome(p)` é usado sempre que o código reescreve o endereço. Links antigos com o nome escrito continuam abrindo.
- Testado no navegador local: detalhes da vacina, recarregar a página, "Adicionar dose" com a dose preenchida, busca da carteira, link antigo (`#/vacina?n=Hepatite%20B`) e Privacidade. Sem erros no console.
- **Clarity:** o código voltou (`ANALISE.clarity`), só carrega depois do "Pode medir" e marca o `body` com `data-clarity-mask` (todos os textos como ***). Os textos do aviso, do Perfil e da Privacidade citam o Clarity só quando o ID está preenchido (`FERRAMENTAS()`). A CSP do `netlify.toml` voltou a aceitar `*.clarity.ms` e `c.bing.com`.
- Projeto do Clarity criado pela Beatriz em 14/12/2026 (setor Saúde e Bem-estar, termos adicionais aceitos por ela). Project ID `zt07qijwbl` em `ANALISE.clarity`. Falta conferir no painel se o mascaramento está em "Estrito".

## Eventos de funil do cadastro (14/12/2026)

- Novos eventos: `adicionar_aberto` (abriu o "+", em `openAddSheet`), `adicionar_escolha` (forma: digitar, foto ou planejar, pela função `escolhaAdd`) e `revisao_aberta` (modo novo ou edição, perfil e dose repetida, antes do diálogo "Confirmar registro").
- Funil do cadastro manual: `adicionar_aberto` → `adicionar_escolha` → `tela_vista` (adicionar) → `revisao_aberta` → `vacina_adicionada`. O README tem a tabela dos funis.
- Testado no navegador local com o `rastrear` trocado por um registro na página (nada foi enviado ao Amplitude): os 4 eventos saíram na ordem, sem erros no console.

## Notion e visão de prontuário no README (13/12/2026)

- O README ganhou a seção "Um projeto teste para um prontuário digital" e uma linha na tabela de entrega com o link público da página "Projeto - Prontuário - vacinação" no Notion (https://app.notion.com/p/projetos-beatrizmatos/Projeto-Prontu-rio-vacina-o-42d28f5733c6801f9398d84047f0e2ef), que reúne a Documentação mestre, o plano do MVP e o guia das ilustrações.
- As fases vieram do roadmap da própria Documentação mestre (MVP, integrações e família, prontuário).
- A Beatriz mandou esse link em 13/12/2026 como o link público.

## Testes com pessoas e estatísticas no README (13/12/2026)

- O README ganhou as seções **"Estatísticas de uso"** (GA4 e Amplitude, com a tabela de eventos) e **"Testes com pessoas"**.
- Resultado dos testes: as 3 pessoas concluíram o cadastro manual de vacina, os lembretes e o perfil da família. Funciona bem no iPhone e no Android. O OCR não lê bem carteirinhas escritas à mão.
- As anotações da Beatriz viraram duas tabelas no README: testes funcionais (passou, falhou, falta) e não funcionais (por aspecto). Ainda **não foram corrigidas**; são a lista da v2. Ordem sugerida: lista de seleção atrás do teclado, aviso de datas fora de ordem, informações da doença nos detalhes.

## Pets, eventos novos, excluir conta e boas-vindas (13/12/2026)

**Carteira de pet**
- Em Carteiras da família, o formulário agora pergunta "Familiar" ou "Pet". Para o pet, pede a espécie (cão ou gato) em vez do parentesco. Os dados ficam em `db.pessoas` com `tipo:'pet'` e `especie:'cao'|'gato'`, validados em `cleanPessoas`.
- O avatar do pet ganha um selo preto com a patinha branca no canto superior esquerdo. Isso vale em todo lugar onde o avatar aparece: faixa "Carteira de quem?" no topo das páginas, lista da família, aviso do formulário e busca. Na aba "Avatar", o pet tem 8 ilustrações próprias (`assets/avatares/pet-*.png`, tiradas de `Ilustrações/avatares_pets` e reduzidas para 192 px), com as da espécie primeiro. Pet novo já começa com o primeiro avatar da espécie.
- O avatar do canto de cima à direita continua sendo o da dona da conta, que nunca é um pet.
- Com a carteira de um pet aberta, o seletor de vacina e a leitura por foto usam o catálogo `VACINAS_PET`, filtrado pela espécie:
  - "Obrigatória por lei": Antirrábica, para cães e gatos. É exigida em leis municipais e estaduais, e o Ministério da Saúde diz que é a única obrigatória por lei.
  - "Essenciais (confirme com o veterinário)": V8 e V10 para cães; V3, V4 e V5 para gatos. São os grupos que a diretriz WSAVA 2024 chama de essenciais.
  - O app não diz quantas doses o animal precisa nem quando. As doses têm só nomes: 1ª, 2ª, 3ª dose e Reforço anual.
- No formulário de vacina do pet, o campo "Unidade de saúde" vira "Clínica ou local", e aparece um aviso com as fontes.
- Fontes: [Prefeitura de SP: vacinação contra a raiva](https://prefeitura.sp.gov.br/web/saude/w/vigilancia_em_saude/controle_de_zoonoses/vacinacao_raiva), [Instituto Pasteur (SES-SP): informe técnico](https://www.saude.sp.gov.br/resources/instituto-pasteur/pdf/nota-tecnica/informetecnicoip01_vacinacaoantirrabicaparacaes-gatos.pdf), [Diretrizes WSAVA 2024 (PT)](https://wsava.org/wp-content/uploads/2024/07/WSAVA-VC-Guidelines-2024-Portuguese.pdf).
- Ainda não tem: outras espécies, ilustração própria para as polivalentes (usam a ilustração padrão), e a seção "Sobre a vacina" das vacinas de pet.

**Excluir conta e boas-vindas**
- "Excluir conta e todos os dados" aparece no menu da conta, em vermelho, só com login. Também continua no fim do Perfil.
- Para confirmar, a pessoa digita EXCLUIR. Isso chama a função `excluir_minha_conta` do Supabase (`supabase/carteiras.sql`), que já está instalada: uma chamada sem login recebe "permission denied". A função apaga o login e a carteira na nuvem, e o app apaga a cópia do aparelho. Evento: `conta_excluida`.
- Tela de boas-vindas: ao voltar pelo link de confirmação do e-mail (`?code=`), aparece uma tela toda azul (#1f4bf2), com texto branco: "Bem-vindo à sua carteira de vacinação digital". Ela fica pelo menos 2,4 s, enquanto a conta conecta, e depois some. Evento: `email_confirmado`.
- Para ver a tela sem criar conta, abra o site com `?boas-vindas=1` no endereço. Ela não aparece no link de nova senha.

**Demonstração para o pitch (`demo.html`)**
- Tem uns 30 s, em 1920×1080. O próprio site (`index.html`) roda num iframe dentro de um celular, no modo de teste, e o roteiro clica e digita nele. O roteiro mostra a Visão geral (família e pet), a Carteira e o cadastro manual: Hepatite A, 10/03/2026, 1ª dose, revisar e salvar. Depois a dose aparece destacada na carteira, e o vídeo termina com a assinatura em azul.
- Antes de começar, a página guarda os dados do modo de teste e a escolha de estatísticas do navegador e devolve tudo no fim. Durante a demonstração, a escolha de estatísticas fica em "não medir", então nada é medido.
- O canto inferior esquerdo fica livre para o rosto. Os parâmetros do endereço são: `?rec` grava sem a barra de progresso e `?vel=1.2` deixa mais rápido.
- Movimentos inspirados no prompt "Showreel de estúdio digital" do SuperHumano Motion.

**Eventos (GA4 e Amplitude, só depois do consentimento)**

Nenhum evento leva o nome da vacina, datas, lote, nomes ou e-mail. Só categorias e contagens.

| Evento | Quando | Propriedades |
|---|---|---|
| `tela_vista` | troca de tela | tela |
| `vacina_adicionada` | vacina digitada e salva | origem, perfil (eu/familiar/pet), do_catalogo, dose_repetida, com_lembrete, com_comprovante, de_lembrete |
| `vacina_erro` | tentou salvar com campo faltando ou inválido | motivo, campos, modo, perfil |
| `vacina_editada` | editou um registro | perfil |
| `registros_da_foto` | salvou registros lidos da foto | quantidade, leitura_automatica, perfil |
| `leitura_automatica` | o OCR terminou | sugeridos, achou_texto, perfil |
| `leitura_automatica_erro` | o OCR falhou | motivo (falha/sem_conexao) |
| `ocr_resultado` | salvou depois de uma leitura automática | sugeridos, salvos_sem_mudar, salvos_corrigidos, descartados, adicionados_a_mao, acerto_pct, corrigiu_vacina, corrigiu_data, corrigiu_dose, corrigiu_lote |
| `lembrete_criado` | criou lembrete (na Agenda ou em "Ainda vou tomar") | origem, perfil |
| `familiar_adicionado` | adicionou familiar ou pet | tipo (pessoa/pet), parentesco ou especie, total_familia |
| `familiar_removido` | removeu da família | tipo |
| `carteira_trocada` | abriu a carteira de outra pessoa | para (eu/familiar/pet) |
| `conta_criada` / `cadastro_erro` | criar conta | motivo no erro |
| `login_feito` / `login_erro` | entrar | motivo no erro (credenciais, email_nao_confirmado, sem_conexao…) |
| `recuperacao_senha_pedida` / `recuperacao_senha_erro` | "Esqueceu a senha?" (entrar) ou "Trocar senha" (perfil) | origem, motivo no erro |
| `senha_redefinida` / `senha_nova_erro` | salvou a senha nova pelo link | motivo no erro |
| `email_confirmado` / `conta_excluida` | voltou pelo link de confirmação / excluiu a conta | — |
| `salvar_nuvem_erro` | a sincronização com o Supabase falhou (uma vez por visita) | — |
| `pdf_baixado`, `opiniao_enviada` (nota), `foto_perfil` (tipo) | já existiam | — |

- Acerto do OCR: no Amplitude, a média de `acerto_pct` em `ocr_resultado`. Os campos `corrigiu_*` mostram qual campo o OCR mais erra.
- Pessoas que adicionam familiares: usuários únicos com `familiar_adicionado`, separados por `tipo`.
- Recuperar senha já existia: o link "Esqueceu a senha?" fica na tela Entrar, e a pessoa precisa digitar o e-mail antes. Em Perfil há "Trocar senha".

## Site novo no Netlify da conta belizmount (site principal desde 12/12/2026)

**No ar:** https://carteira-vacinacao-fenl.netlify.app, publicado a partir do ramo **`preparacao`**, com tudo de 12/12/2026.
- **Por quê:** a conta principal do Netlify (time "Beatriz Matos's team") gastou os créditos do ciclo de 21/11 a 20/12 e está com os deploys de produção pausados. 71 dos 211 créditos foram do Agent Runner. O site antigo, https://carteira-vacinacao-fqdh.netlify.app, continua no ar com a versão de 11/12.
- **Conta nova:** Netlify do e-mail belizmount (time "Beliz Mount's team", plano grátis), projeto `carteira-vacinacao-fenl`, ligado ao GitHub `bmattosc/carteira-vacinacao`. **Cada push no `preparacao` publica de novo e gasta créditos**: juntar as mudanças antes de enviar.
- **Configurado:** variável `MAKE_OPINIAO_URL` (marcada como secreta) com o webhook do Make da conta belizmount; visibilidade de produção **pública** e prévias privadas (a conta nova vinha com tudo privado, pedindo login do Netlify).
- **Conferido de fora (sem login):** páginas, vídeo, cabeçalhos de segurança e proxy do CNES respondem; `/api/opiniao` está ligada e recusa envio de outro site; `/api/postos` responde "não configurado", como esperado. Visão geral sem erros no console.
- **Não usar** a tela "Agent run" do Netlify, que aparece depois de importar: ela gasta muitos créditos.
- **Opinião testada pelo site novo (12/12/2026, 14:41):** nota 5, comentário "Teste do site novo (pode apagar)"; o site mostrou "Obrigada pela sua opinião!" e o histórico do Make registrou a execução com sucesso (3 passos: webhook, planilha, e-mail). A linha pode ser apagada da planilha.
- **Estatísticas ligadas (12/12/2026, commit `fcc9068`):** GA4 `G-64SQMKWT2L` (conta Google principal da Beatriz, fluxo "Carteira de Vacinação", **métrica otimizada desligada** para não mandar o endereço completo nem interações de formulário) e Amplitude, projeto "default", região us, API Key pública em `ANALISE.amplitude` (conta da Beatriz). Conferido no site publicado: depois do "Pode medir", os dois recebem dados (GA4 `g/collect`, Amplitude 200) e o endereço enviado não leva o nome da vacina. Há eventos de teste no Amplitude (`teste_instalacao`, `teste_instalacao_2`, `teste_site_publicado`).
- **Supabase (12/12/2026):** `https://carteira-vacinacao-fenl.netlify.app/**` foi acrescentado às Redirect URLs (agora são 3: site antigo, site novo e localhost). A Site URL continua sendo o site antigo. Como o site manda o próprio endereço no cadastro, no reenvio e no "esqueci a senha" (`emailRedirectTo`/`redirectTo` = `location.origin`), os links dos e-mails voltam para o site de onde a pessoa pediu. Se o site novo virar o principal, trocar a Site URL para ele.
- **README** aponta para o site novo desde 13/12/2026.
- **Ainda falta:** testar de ponta a ponta um cadastro com e-mail real no site novo; decidir se o site novo fica como principal (aí trocar a Site URL do Supabase) e o que fazer com o antigo (deixar parado, desligar ou atualizar quando os créditos voltarem em 21/12).

## Mudanças de 12/12/2026 (no ar no site novo; o site antigo não tem)

**Onde está:** no GitHub, ramo `preparacao`, que é o que o site novo publica. O `main` ficou na versão de 11/12 (site antigo). Desde 12/12/2026 também estão no GitHub os originais das ilustrações (`Ilustrações/`, `carteira_vacinacao_microorganismos/`), o plano de abertura e o GIF do motion (`motion/`).

Combinado com a Beatriz: juntar as mudanças e publicar poucas vezes (o plano grátis tem 300 créditos por mês e cada publicação gasta créditos). Depois ela decide se assina o Netlify pago (US$ 9) ou se o site vai para o Cloudflare Pages (avaliado em 12/12/2026: daria certo, mas as funções e os cabeçalhos teriam de ser reescritos no formato do Cloudflare).

- **Cores da página inicial:** a primeira seção é lima em todos os tamanhos (antes era azul no computador e lima no celular). Os 3 passos ficaram roxo, laranja e azul, iguais no computador e no celular.
- **Foto do perfil:** no Perfil (e na foto de cada pessoa em Família), dá para escolher iniciais numa das 8 cores, um dos 14 avatares ilustrados (`assets/avatares/`, recortados e reduzidos para 192 px a partir de `Ilustrações/avatares_imunizacao_segunda_versao/`; já têm fundo roxo e borda, então não usam a cor), ou uma foto (cortada e reduzida para 160 × 160 no aparelho, JPEG de poucos KB). Fica no campo `av` de cada pessoa e vai junto com a carteira (navegador ou Supabase). `okAv()` só aceita o formato esperado. As bolinhas de cor são lisas, sem borda; a escolhida mostra um ✓.
- **Leitura automática (OCR) em teste:** Tesseract.js 5.1.1 (grátis, roda no navegador; a imagem não sai do aparelho). Na primeira leitura baixa cerca de 4 MB do unpkg (programa + português). Começa sozinha ao enviar a foto; reconhece nomes do catálogo (com apelidos), datas dd/mm/aaaa, "Lote" e, quando escrito, a dose ("1a dose", "reforço", "dose única"). Tudo vira sugestão para revisar; o texto lido aparece em "Ver o texto lido". Letra à mão costuma falhar. Textos de "ainda não conectada" foram trocados.
- **Estatísticas de uso (GA4 e Amplitude, planos grátis):** ligadas (IDs em `ANALISE` no `index.html`, não são segredos; ver "Site novo no Netlify"). Só carregam depois do "Pode medir" no aviso (LGPD); a escolha muda no Perfil. Nenhum dado de saúde é enviado: só o nome da tela e eventos com contagens (`registro_adicionado`, `registros_da_foto`, `leitura_automatica`, `lembrete_criado`, `conta_criada`, `pdf_baixado`, `foto_perfil`). No GA4, `page_location` vai sem o que vem depois do `#` (o endereço pode ter o nome da vacina). **Clarity descartado em 12/12/2026:** ao criar o projeto com o setor Saúde, ele exige aceitar termos que proíbem dados de saúde (informação médica, dados de saúde do consumidor), e ele grava o endereço completo, que traz o nome da vacina (`#/vacina?n=HPV`). Saiu do código, do aviso, do Perfil, da privacidade, do README e da CSP. Nenhum projeto foi criado no Clarity. A política de privacidade foi atualizada (OCR, foto do perfil e estatísticas).
- **`netlify.toml`:** a CSP passou a aceitar `'wasm-unsafe-eval'`, `worker-src blob:` e `connect-src` unpkg/data: (OCR) e os domínios do Google e da Amplitude (os do Clarity saíram em 12/12/2026).
- **Tela Ler carteirinha:** em telas até 1100 px, imagem e registros ficam empilhados (antes apertavam lado a lado).
- **README reescrito** para a entrega (problema, como funciona, telas, regras, stack, segurança, como rodar). O link do pitch foi colocado em 13/12/2026.
- **Deixe sua opinião (pesquisa de satisfação):** ver a seção "Opinião com Make" logo abaixo.
- **Conferido no site publicado (12/12/2026):** OCR (imagem de teste digitada, leu vacina, dose, data e lote), PDF, aviso de estatísticas, opinião, CNES, ViaCEP, IBGE, Nominatim e mapa, todos com os cabeçalhos do Netlify. **Ainda falta:** testar o OCR com uma foto real de carteirinha.
- **Teste com 50 pessoas:** cabe nos planos grátis (Supabase até 50 mil usuários ativos por mês). O gargalo é o e-mail de confirmação do Supabase sem SMTP próprio (poucos e-mails por hora): configurar um SMTP grátis (por exemplo, Resend) antes de chamar as pessoas, ou pedir que testem no modo de teste.

## Opinião com Make (no ar no site novo desde 12/12/2026)

**Resumo:** funciona de ponta a ponta no site novo: a opinião enviada pelo site chega à planilha e ao e-mail.

**Como funciona, passo a passo:**
1. A pessoa clica em **"Deixe sua opinião"** (no menu da foto, no Perfil ou no rodapé da página inicial).
2. Escolhe uma nota de 1 a 5 (Muito ruim, Ruim, Regular, Bom, Muito bom) e, se quiser, escreve um comentário de até 500 letras. A tela pede para não escrever dados de saúde, nome, e-mail ou telefone.
3. O site manda a opinião para o servidor do próprio site (arquivo `netlify/functions/opiniao.mjs`). Ele confere se veio do site, apaga e-mails e números longos que alguém tenha escrito, ignora robôs e aceita no máximo 5 envios por minuto da mesma pessoa.
4. O servidor repassa para o **Make**, que:
   - escreve uma linha na planilha **"Opiniões (CSAT) - Carteira de Vacinação"**, aba **"Respostas"** (colunas: Data, Nota, Avaliação, Comentário, Tela, Modo, Aparelho);
   - manda um e-mail de aviso para a conta Google **belizmount**, com a nota, o comentário, a tela e a data.

Nada da carteira de vacinação é enviado. A página de Privacidade explica isso.

**Como ler o resultado (CSAT):** CSAT é a porcentagem de notas 4 e 5. Exemplo: 10 respostas com 8 notas 4 ou 5 = CSAT de 80%.

**Onde fica cada coisa no Make:**
- Conta do Make **belizmount** (a conta principal da Beatriz estava com metade dos créditos).
- Cenário "Integration Webhooks, Google Sheets", **ligado** (roda na hora que chega uma opinião).
- A planilha e o e-mail usam a conta Google **belizmount**. A planilha foi criada pelo próprio Make, porque o Make só consegue escrever em planilhas que ele mesmo criou.
- Cada opinião gasta 3 créditos do Make. Mesmo 50 pessoas cabem com folga no plano grátis.
- A conexão do Gmail pede para entrar de novo na conta Google até **10/06/2027**.

**Teste feito em 12/12/2026:** mandei uma opinião de teste direto para o Make. A linha "Teste da automação (pode apagar)" apareceu na planilha e o histórico do Make mostra os 3 passos com sucesso. Depois, também pelo site novo publicado (12/12/2026, 14:41): sucesso nos 3 passos.

**Como está ligado:** no Netlify da conta belizmount, a variável `MAKE_OPINIAO_URL` tem o endereço do webhook do Make (no Make, em Webhooks, "Carteira de Vacinação - Opinião (CSAT)"). Esse endereço não vai para o código nem para o GitHub. Num site sem essa variável (como o antigo), o formulário mostra "O envio de opiniões ainda não está ligado neste site."

**Limpeza:** uma primeira planilha com o mesmo nome, criada à mão na conta Google principal da Beatriz, ficou sem uso e pode ir para a lixeira. As duas linhas de teste da planilha do Make ("Teste da automação" e "Teste do site novo") também podem ser apagadas.

## Versão com família (no ar desde 11/12/2026 à noite)

**No ar:** a versão de teste foi juntada à `main` pela PR #1 (https://github.com/bmattosc/carteira-vacinacao/pull/1), commit de junção `1def91a`. Conferido no site: faixa da família, busca global e nenhum erro no console. Os dois sites (antigo e novo) têm tudo que está abaixo.

**Para voltar à versão anterior, se precisar:** no Netlify, em *Deploys*, abrir o deploy do commit `76b17ac` e clicar em "Publish deploy" (volta na hora, sem mexer no código). Ou, no código, desfazer a junção com `git revert -m 1 1def91a` e enviar para a `main`. Só com o OK da Beatriz.

**O que tem nessa versão:**
- **Carteiras da família:** até 10 pessoas (`db.pessoas`, `'eu'` sempre primeiro). Cada registro e lembrete tem `pessoa`. Faixa de pessoas no topo da Visão geral, Carteira e Agenda (sem o texto "Carteira de"); página `#/familia` para adicionar, editar e remover (com desfazer). Títulos "Minha carteira" / "Carteira de Lia"; PDF, .ics e exportação levam o nome da pessoa. Na memória, `db.records`/`db.reminders` guardam só a pessoa aberta e `db.outros` as demais (`setDb`, `splitData`, `fullData`). A junção entre aparelhos (`merge3`) agora cobre pessoas também. Chave do modo de teste passou a `carteira-vacinacao.v3` (dados de exemplo: Lia, filha, e Antônio, pai).
- **Lembretes no cadastro de vacina:** opção "Já tomei" / "Ainda vou tomar". "Ainda vou tomar" cria só um lembrete na data que a pessoa escolher. Em "Já tomei" dá para marcar "Lembrete da próxima dose" (dose sugerida pela lista, data escolhida pela pessoa; o app não calcula). Botão "Registrar dose" no lembrete abre o cadastro preenchido e conclui o lembrete ao salvar. Vacinas só com lembrete aparecem na Carteira como "planejada por você".
- **Alertas no estilo do Figma** (`12:610`): fundo `#eceef1`, ícone branco num círculo colorido. O aviso de modo de teste foi para o fim da Visão geral e da Carteira, sem ícone.
- **Busca global:** a lupa do topo abre um campo que procura vacinas, pessoas, lembretes e funções. Atalhos "/" e Ctrl/⌘+K.
- **Ajustes de layout pedidos pela Beatriz:** indicadores da Visão geral sem a linha de baixo; na Carteira, Carteira/Lista, busca e status na mesma linha, sem os botões repetidos no celular e sem a legenda das casas (ficou só a de cor); seta dos selects com respiro de 12 px; nos detalhes da vacina, check da dose na cor da vacina, ilustração grande à esquerda no "Sobre a vacina e a doença" e voltar só com ícone ao lado do título, tudo alinhado por cima com os botões; na Agenda, sem "Novo lembrete" no computador (formulário sempre aberto) e, no celular, formulário fechado que o botão abre; Lista/Mês e Pendentes/Concluídos lado a lado quando cabem.

**Para continuar:** trabalhar na `main` como antes. A branch `teste-familia` já foi juntada e pode ser ignorada.

## Estado do site em 11/12/2026

**No ar:** https://carteira-vacinacao-fqdh.netlify.app · último commit `76b17ac` na `main` (GitHub https://github.com/bmattosc/carteira-vacinacao). Nada ficou sem commit além das pastas de origem `Ilustrações/`, `carteira_vacinacao_microorganismos/` e `plano-abertura-onboarding.md`, que nunca foram para o repositório.

### Contas e dados na nuvem (Supabase)
- Projeto Supabase `exgweyoisjiytfmfzpct` (plano grátis, ligado ao GitHub). No `index.html`: `const SUPABASE = {url, anonKey}` com a **chave publishable** (pública por natureza). A chave secreta nunca vai para o site nem para o chat.
- Banco: tabela `carteiras` (uma linha por pessoa, `dados` jsonb com `records` e `reminders`), RLS só para o dono, permissões só para `authenticated`, função `excluir_minha_conta()` (security definer, apaga só `auth.uid()`). Tudo em `supabase/carteiras.sql`; já foi rodado no projeto.
- Login: e-mail com confirmação; senha mínima de 8 caracteres com letras e números (no Supabase e no site); Site URL = Netlify; redirects = Netlify `/**` e `http://localhost:5173/**`.
- Telas: Criar conta, Entrar, Esqueceu a senha, Nova senha (`#/nova-senha`), Perfil com dados reais, trocar senha por link, excluir conta (digitar EXCLUIR) e "Só apagar os registros".
- Modo de teste continua: dados fictícios só no navegador (`carteira-vacinacao.v2`). Com conta, a cópia local fica em `carteira-vacinacao.conta.<id>` e é apagada ao sair.
- **Dois aparelhos:** junção registro por registro (base × aparelho × nuvem, `merge3`), com trava pela data de gravação (`atualizado_em`) e nova rodada se outro aparelho gravou no meio. Ao voltar para a aba, busca o que mudou. Se os dois editaram o mesmo registro, fica o deste aparelho e aparece um aviso.
- Guia passo a passo: `configurar-conta-supabase.md`.

### Menu da conta e PDF
- Clicar na foto abre: Ver perfil, **Baixar PDF da carteira** (jsPDF, gerado no aparelho), Sair. A Beatriz escreveu "importar PDF"; foi interpretado como baixar.

### Unidades de saúde
- Fonte principal: CNES (dados abertos do Ministério da Saúde) via proxy `/api/cnes/*` no Netlify; CEP pelo ViaCEP; município pelo IBGE; localização pelo Nominatim; mapa OpenStreetMap/Leaflet.
- Cada unidade mostra o turno em frase simples ("Atende de manhã e à tarde") e os botões **"Ver horário"** (link grátis para o Google Maps, sem API) e "Como chegar".
- **API do Google Places: não ativada** (decisão de 11/12/2026). O Google pediu cartão e pré-pagamento de R$ 170. A função `netlify/functions/postos.mjs` e a aba "Google Maps" estão prontas, mas a aba só aparece se existir a variável `GOOGLE_PLACES_KEY` no Netlify. No Google Cloud, a Places API (New) ficou parada na verificação da conta (nada cobrado).

### Segurança (relatório em `seguranca.md`)
- Security Advisor do Supabase: 0 erros (1 aviso esperado sobre `excluir_minha_conta`).
- Teste de isolamento entre contas feito e desfeito: uma conta não vê, altera, apaga nem toma a carteira de outra.
- Site: limpeza de todos os dados que entram (`cleanData`), CSP e cabeçalhos de segurança no `netlify.toml`, SRI nas bibliotecas externas, limite de 30 buscas/min na função do Google.

### Ilustrações
- Todas as vacinas da lista têm personagem. As 11 novas (chikungunya, dengue, febre tifoide, hepatite A, herpes-zóster, mpox, raiva, rotavírus, sarampo, varicela, VSR) vieram de `Ilustrações/personagens_novas_doencas/`, reduzidas para 256 px em `assets/illustrations/doenca-*.png` e listadas em `ILLU_OK`. Tríplice viral e Tetraviral usam a de sarampo.

### Correções de UX (análise em `analise-ux-site.md`)
- Agenda única (Lista/Mês) no lugar de Calendário + Lembretes; barra inferior no celular (Início, Carteira, +, Agenda, Unidades); "Desfazer" ao excluir; aviso de dose duplicada; "Salvar e registrar outra dose"; aviso ao sair sem salvar; "Tirar foto agora"; lembretes para a agenda do celular (.ics); cores da carteira por agente (vírus roxo, bactéria lima, os dois laranja, outra azul).

### Como testar localmente
- Preview: configuração "carteira-vacinacao" em `/Users/beatrizmatos/Documents/.claude/launch.json` (porta 5173). Ela serve uma **cópia** em `/private/tmp/claude-501/s/444900484782/scratchpad/site` (o servidor não lê `Documents`). Antes de testar: `rsync -a index.html assets <cópia>/`. O `devserver.py` da cópia também faz o proxy do CNES; se o scratchpad tiver sido limpo, é preciso recriar os dois.
- Não há node no computador; para achar erro de sintaxe, carregar o script e ler `window.onerror`.
- Cuidado: não testar cadastro direto na API com e-mail válido (cria conta real no projeto).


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
| Site (`index.html`) | Feito e publicado (ver "Estado do site em 11/12/2026") |
| Pack final de ilustrações (arquivos) | Feito: 3 cenas da batalha (defesa, ataque, vitória), 12 microrganismos e 6 objetos de interface transparentes (`Ilustrações/ilustracoes_interface_transparentes/`). Os 12 de `ilustracoes_interface_vacinacao/` têm fundo e vêm cortados; não foram usados |
| `index.html` (HTML/CSS/JS puro) | Feito e testado à mão (desktop e mobile) |
| README e repositório no GitHub | Feito: https://github.com/bmattosc/carteira-vacinacao (público) |
| Deploy no Netlify | Feito: site novo https://carteira-vacinacao-fenl.netlify.app (conta belizmount, ramo `preparacao`); antigo https://carteira-vacinacao-fqdh.netlify.app (conta principal, ramo `main`, parado na versão de 11/12) |
| Plano de abertura, contas e preset de teste | Feito: `plano-abertura-onboarding.md` |
| Telas de abertura e contas no Figma (página `41:4`) | Feito (22 telas); faltam algumas versões de celular |
| Versão expressiva v2 (abertura, criar conta, boas-vindas) | Feito (8 telas, y=9200 na `41:4`). **Beatriz escolheu a v2**; cores vivas e microrganismos aplicados |
| Projeto no Supabase | Feito (11/12/2026), projeto `exgweyoisjiytfmfzpct` |
| Contas, preset e abertura no `index.html` | Feito e publicado (11/12/2026) |
| Motion (`video.html`) | Feito em 12/12/2026: cerca de 39 s, 7 cenas, no ar em `/video.html` e embutido na página inicial (seção "Veja o app em 40 segundos", depois dos 3 passos; `video.html?embed` toca quando aparece na tela, pausa ao sair e repete; o `netlify.toml` passou a permitir que só o próprio site embuta páginas dele); prompt em `prompt-motion.md`; GIF em `motion/` (fora do GitHub) |
| Pitch de 30 s | **Entregue** (link no README) |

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

- `index.html` único, HTML/CSS/JS puro, ícones Lucide. Desde 10/12/2026: **nenhuma chave secreta no front** (a chave pública do Supabase pode ficar no site; chaves secretas e do Google só no servidor).
- Só dados fictícios.
- Não simular integrações: o OCR aparece como "ainda não conectado". O CNES está conectado de verdade desde 10/12/2026.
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

- Pasta: `/Users/beatrizmatos/Documents/carteira-vacinacao/` (`index.html`, `assets/`, `netlify.toml`, `netlify/functions/`, `supabase/`, `README.md`, guias `.md`, este handoff).
- GitHub: https://github.com/bmattosc/carteira-vacinacao (público, branch `main`). Commits com o e-mail noreply.
- Netlify: site novo https://carteira-vacinacao-fenl.netlify.app (conta belizmount, publica o `preparacao`); site antigo https://carteira-vacinacao-fqdh.netlify.app (conta principal, publica o `main`; deploys pausados até 21/12/2026).
- Para testar no preview do app: o servidor Python não lê `Documents` (permissão do macOS), então o teste roda numa cópia temporária.

## Próximos passos (atualizado em 13/12/2026)

1. **Beatriz:** criar uma conta com e-mail real no site novo, confirmar pelo link e registrar uma vacina, para testar o salvamento na nuvem (o envio de e-mail do Supabase é limitado a poucos por hora).
2. **Beatriz:** testar a leitura automática com uma foto real de carteirinha.
3. **Beatriz:** testar num iPhone de verdade (Safari: criar conta, foto, agenda .ics, carteiras da família).
4. ~~Pitch de 30 s e colocar o link no README.~~ Feito em 13/12/2026.
5. Antes de chamar as 50 pessoas: serviço de e-mail próprio no Supabase (SMTP grátis, ex.: Resend).
6. Decidir qual site fica como principal (ver "Site novo no Netlify").
7. Limpeza: linhas de teste da planilha de opiniões, a primeira planilha sem uso e, se quiser, os eventos de teste no Amplitude. No GA4, o nome da propriedade está "Defaut" e o setor "Artes e entretenimento" (cosmético; muda em Administrador → Detalhes da propriedade).
8. Figma: faltam telas de família, busca, Agenda única, menu da conta, nova senha, excluir conta com EXCLUIR e várias versões de celular. O site está à frente do Figma nesses pontos.
9. Opcional: desligar o selo "Powered by Netlify", que cobre a barra inferior no celular; fotos dos comprovantes no Storage do Supabase (hoje só o nome do arquivo é guardado); apagar `assets/illustrations/computador-painel.png` se não for mais usado.
10. Antes de uso real com pessoas de verdade: revisão jurídica da política de privacidade (dados de saúde, LGPD).

## Histórico: site atualizado a partir do Figma (10/12/2026)
- Visão geral: indicadores no topo e 3 atalhos coloridos (Adicionar vacina, Ler carteirinha, Próximos lembretes), como em `15:5`. Saiu o banner "Dados fictícios" e a saudação.
- Minha carteira: a visão Carteira virou a pilha de blocos (`61:4406`): um bloco por vacina, empilhado pela data da primeira dose, 9 casas no desktop, 5 no tablet e 4 no celular; casas que sobram ficam como espaço livre. Lembretes ligados à vacina aparecem como casa tracejada "Lembrete"; registros a conferir em amarelo. A Lista usa a ilustração da doença.
- Nova rota `#/vacina?n=<nome>`: Detalhes da imunização (`72:4828`, `128:5958`), com bloco, números, card "Sobre a vacina e a doença" (só HPV e Hepatite B, os textos conferidos), doses, lembretes, histórico e excluir vacina.
- Perfil: dados da conta (`37:4944`) com aviso de que o login ainda não está conectado; os botões de conta mostram esse aviso. O nome é salvo no navegador. Ficaram "Restaurar dados de exemplo" e "Apagar todos os dados".
- Lembretes ganharam o campo opcional "Dose".
- Ilustrações das doenças exportadas do Figma para `assets/illustrations/doenca-*.png` (256 px).
- Dados de exemplo trocados pelos do Figma; a chave do LocalStorage passou para `carteira-vacinacao.v2`, então quem já abriu o site vê os dados novos.
- Diferença do Figma: no atalho laranja o texto ficou escuro, porque branco sobre #ff7a1a não passa no contraste.

## Histórico: abertura, criar conta e entrar (10/12/2026; contas ligadas em 11/12/2026)
- Seguem o padrão da seção "padrão" (`131:9745`): Abertura v2 (`53:1608`, mobile `53:1823`) e Criar conta v2 (`56:1735`).
- Rotas: `#/` e `#/inicio` (abertura), `#/criar-conta`, `#/entrar` e `#/privacidade`. Essas páginas escondem o menu e a barra do app. "Experimentar com dados de teste" leva para `#/visao-geral`.
- A tela de Entrar não existia no Figma: ela usa o mesmo lado verde e o mesmo card da Criar conta, com e-mail, senha, "Esqueceu a senha?" e o link para criar conta.
- Contas ainda não conectadas: os formulários validam (nome, e-mail, senha com 8 caracteres e aceite) e, se tudo estiver certo, mostram um aviso de que nenhuma conta foi criada. Nada do que é digitado é salvo, e a senha é apagada do campo.
- A página Privacidade é curta e só descreve o que o protótipo faz hoje.
- Diferenças do Figma: o passo 3 laranja usa texto escuro por contraste. O link "Termos de uso" saiu do rodapé porque a página não existe. O texto do passo 2 fala de blocos e casas, não de linhas e colunas, porque a carteira agora é em blocos. O marco "Carteira conferida" virou "Carteira revisada" porque o produto não usa a palavra "conferida/confirmada" como validação.
- Novas imagens em `assets/illustrations`: `mascote-abertura.png`, `mascote-conta.png`, `mascote-chamada.png`, `privacidade.png`, `doenca-coqueluche.png`, `doenca-tetano.png`.
