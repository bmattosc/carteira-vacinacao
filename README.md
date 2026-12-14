# Carteira de Vacinação Digital

Uma carteira de vacinação no navegador, para quem já perdeu (ou tem medo de perder) a carteirinha de papel. Você registra as doses, elas aparecem em blocos parecidos com os da carteirinha, cria lembretes com as datas que escolher e guarda as carteiras da família numa conta só. Dá para testar sem cadastro, com dados fictícios, ou criar uma conta e abrir a carteira em qualquer aparelho.

**[Ver online](https://carteira-vacinacao-fenl.netlify.app)** · [Repositório](https://github.com/bmattosc/carteira-vacinacao) · Projeto do curso Vibe Coding (MVP)

![Minha carteira](assets/illustrations/carteira-vacinacao.png)

## Entrega do projeto final

Curso Vibe Coding, projeto final, entregue em 13/12/2026 (versão `v1.0`).

| Peça | Link |
|---|---|
| App online | https://carteira-vacinacao-fenl.netlify.app |
| Repositório | https://github.com/bmattosc/carteira-vacinacao |
| Pitch em vídeo (30 s) | [Assistir no Google Drive](https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing) |
| Motion da app | https://carteira-vacinacao-fenl.netlify.app/video.html |
| Testes e estatísticas | Seções "Testes com pessoas" e "Estatísticas de uso" abaixo |
| Documentação do produto (Notion) | [Projeto - Prontuário - vacinação](https://app.notion.com/p/projetos-beatrizmatos/Projeto-Prontu-rio-vacina-o-42d28f5733c6801f9398d84047f0e2ef) |
| Automação com o Make | [automacao-make.md](automacao-make.md) |
| Abertura do pitch (8 s, fundo para o vídeo vertical) | [MP4](motion/abertura-pitch-carteira-vacinacao.mp4) · [HTML](https://carteira-vacinacao-fenl.netlify.app/intro.html) |
| Demonstração do cadastro | [MP4](motion/demonstracao-carteira-vacinacao.mp4) · [HTML](https://carteira-vacinacao-fenl.netlify.app/demo.html) |

## Pitch e motion

- **Pitch (30 s):** [https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing](https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing). Mostra o problema, a solução e a demonstração do cadastro de uma vacina.
- **Demonstração do cadastro manual (27 s):** [vídeo MP4](motion/demonstracao-carteira-vacinacao.mp4) · [versão em HTML](https://carteira-vacinacao-fenl.netlify.app/demo.html). É o próprio site, no formato de celular, sendo usado para cadastrar uma vacina à mão. O arquivo é o `demo.html`; para gravar de novo, abra com `?rec`.
- **Motion (cerca de 39 s):** https://carteira-vacinacao-fenl.netlify.app/video.html, também embutido na página inicial. O arquivo é o `video.html`, e o prompt usado está em `prompt-motion.md`. Para gravar sem a barrinha de progresso, abra com `?rec`.

## Um projeto teste para um prontuário digital

A carteira de vacinação é o **primeiro módulo de teste** de uma ideia maior: um **prontuário digital de pacientes**, em que cada pessoa reúne e controla num só lugar as informações da sua saúde, com a origem de cada dado identificada, privacidade e portabilidade.

A vacinação foi escolhida para começar porque é um recorte pequeno e concreto. Ele testa as partes de que um prontuário vai precisar:

- conta e dados protegidos por pessoa;
- cadastro digitado e leitura de documentos por foto, sempre com revisão antes de salvar;
- histórico organizado e lembretes;
- perfis da família e dependentes;
- origem de cada registro, deixando claro que o dado pessoal não é um registro oficial.

**Como pode evoluir** (detalhes no Notion):

| Fase | O que entra |
|---|---|
| 1 · MVP (este projeto) | Carteira de vacinação pessoal, cadastro manual e por foto, histórico, lembretes, unidades de saúde |
| 2 · Integrações e família | Carteiras de dependentes com permissões; avaliar acesso formal à RNDS / Meu SUS Digital, só com autorização e validação jurídica |
| 3 · Prontuário | Exames, medicamentos, alergias, consultas e procedimentos, reaproveitando a conta, a segurança e o modelo de origem dos dados |

A expansão para o prontuário só faz sentido depois de validar o módulo de vacinação, reforçar a segurança (dados de saúde são dados sensíveis pela LGPD) e comprovar que as pessoas confiam no produto.

**Documentação completa do produto no Notion:** [Projeto - Prontuário - vacinação](https://app.notion.com/p/projetos-beatrizmatos/Projeto-Prontu-rio-vacina-o-42d28f5733c6801f9398d84047f0e2ef). Lá estão a Documentação mestre, o plano de construção do MVP e o guia das ilustrações, com o problema, o público, os fluxos, as regras, o modelo de dados, as fontes oficiais, os riscos, o roadmap e a visão de prontuário.

## O problema

A carteirinha de papel se perde, molha e rasga, e muita gente não sabe dizer quais doses já tomou. Quando precisa provar uma vacina (para uma viagem, um trabalho ou uma campanha), a pessoa não encontra o registro. Quem cuida de filhos ou dos pais tem o mesmo problema multiplicado. Este MVP testa se organizar as próprias doses num formato familiar, parecido com a carteirinha, ajuda a ter essa informação à mão.

## Como funciona (entrada → processamento → saída)

1. **Entrada:** a pessoa digita vacina, data, dose e lote, ou envia uma foto da carteirinha.
2. **Processamento:** o app valida os campos (data futura, campos obrigatórios) e mostra um resumo para confirmar. Na foto, a leitura automática (OCR) roda no próprio navegador e transforma o texto em sugestões. Nada é salvo sem a revisão da pessoa.
3. **Saída:** a carteira em blocos (uma peça por vacina, uma casa por dose), a lista, os lembretes na agenda, o PDF para mostrar no posto e a busca de unidades de saúde perto de você.

### Telas

| Tela | O que faz |
|---|---|
| Página inicial | Apresentação, motion, como funciona e privacidade |
| Criar conta / Entrar | Conta com e-mail e senha (Supabase), confirmação por e-mail com tela azul de boas-vindas e "esqueci a senha". Também há o modo de teste, sem cadastro |
| Visão geral | Resumo das doses, próximos lembretes e atalhos |
| Minha carteira | Blocos por vacina e visão em lista, com busca e filtro de situação |
| Detalhes da vacina | Doses registradas e "Sobre a vacina", com fonte |
| Adicionar / editar vacina | Formulário com validação e confirmação antes de salvar |
| Ler carteirinha por foto | Leitura automática (em teste) que sugere os registros para revisar |
| Agenda | Lembretes em lista ou mês, pendentes e concluídos, e envio para a agenda do celular (.ics) |
| Família | Carteiras de até 10 familiares ou pets (cães e gatos) na mesma conta. O pet tem avatar ilustrado, selo de patinha e as vacinas de cães e gatos: antirrábica (obrigatória por lei) e polivalentes (essenciais pela WSAVA) |
| Unidades de saúde | Busca por município, CEP ou localização, nos dados abertos do CNES e, quando configurado, no Google Maps |
| Perfil | Nome, foto do perfil (iniciais, avatar ou foto), senha, PDF, cópia de segurança, estatísticas e exclusão da conta com todos os dados (também no menu da conta) |

## Regras do produto

- Nenhum registro é oficial. O app não substitui a carteirinha.
- O app não calcula a próxima dose nem a data dela: quem escolhe a data de cada lembrete é a pessoa.
- Um registro vindo de foto nunca é salvo sem a revisão da pessoa, e a leitura automática não inventa dose, data nem lote.
- Integrações não são simuladas: o que ainda não funciona aparece como indisponível.
- Nenhum dado de saúde vai para ferramentas de estatística ou automação.

## Stack e decisões técnicas

- **HTML, CSS e JavaScript puros** num único `index.html`, sem etapa de build. Fica fácil de abrir, revisar e publicar.
- **Contas e dados na nuvem: Supabase** (Auth e Postgres). A carteira de cada conta fica numa linha da tabela `carteiras`, protegida por regras de acesso (RLS): cada pessoa só lê e grava a própria linha (`supabase/carteiras.sql`). O site usa só a chave **pública** do Supabase; a chave secreta nunca vai para o front.
- **Modo de teste no navegador:** sem conta, tudo fica no LocalStorage, com dados fictícios.
- **Unidades de saúde:** dados abertos do CNES (Ministério da Saúde). Como a API não libera chamadas direto do navegador, o `netlify.toml` tem um redirecionamento (`/api/cnes/*`) que busca os dados pelo Netlify, sem chave. Mapa com OpenStreetMap e Leaflet; município pelo ViaCEP, IBGE e Nominatim.
- **Google Maps (opcional):** a função `netlify/functions/postos.mjs` faz a busca no Google Places no servidor. A chave fica só na variável de ambiente `GOOGLE_PLACES_KEY` do Netlify; sem ela, a opção some do site.
- **Leitura automática da foto:** Tesseract.js (gratuito, código aberto), carregado do unpkg com verificação de integridade (SRI). Roda no navegador, então a imagem não é enviada para nenhum servidor.
- **PDF da carteira:** gerado no próprio aparelho.
- **Opinião (CSAT) com Make:** o formulário "Deixe sua opinião" manda a nota de 1 a 5 e o comentário para a função `netlify/functions/opiniao.mjs`, que valida e repassa ao Make. O cenário do Make grava numa planilha do Google e manda um e-mail de aviso. O endereço do Make fica só na variável `MAKE_OPINIAO_URL`. Detalhes em [automacao-make.md](automacao-make.md).
- **Estatísticas de uso (Google Analytics 4 e Amplitude, planos grátis):** ligadas, só carregam depois do consentimento da pessoa ("Pode medir") e recebem só o nome da tela, sem o que vem depois do `#`, e eventos com contagens. No GA4, a métrica otimizada fica desligada. O **Microsoft Clarity** (mapas de calor e gravação de sessões) entra do mesmo jeito, só depois do consentimento, com todos os textos mascarados.
- **Privacidade desde a concepção:** o endereço das páginas não leva o nome da vacina, a dose nem o texto buscado. Esses valores viram um código aleatório (ex.: `#/vacina?n=k3f9qa`), e a tabela que traduz o código fica só na aba aberta (`sessionStorage`). Assim nenhuma ferramenta que registra o endereço recebe dado de saúde, o que segue os princípios de necessidade e finalidade da LGPD (dado de saúde é dado sensível).
- **Segurança:** cabeçalhos no `netlify.toml` (CSP com a lista de endereços permitidos, proteção contra o site ser embutido por outros, HSTS) e limpeza de todos os dados que chegam de fora (arquivo importado, nuvem). Mais detalhes em `seguranca.md`.
- **Design system no Figma:** as cores, espaçamentos e raios do CSS usam os mesmos nomes das variáveis do Figma (`--color-bg-surface`, `--space-lg`, `--radius-md`…). Ilustrações 3D e avatares próprios em `assets/`.
- **Responsivo e acessível:** no celular, a barra lateral vira uma barra inferior. Navegação por teclado, foco visível, rótulos nos campos e nos botões de ícone, contraste conferido.

## Estrutura do projeto

Tudo o que o site precisa está neste repositório, então dá para levar para outra hospedagem (Cloudflare Pages, Vercel etc.) sem depender do computador de ninguém.

| Caminho | O que é |
|---|---|
| `index.html` | O app inteiro (HTML, CSS e JavaScript, sem etapa de build) |
| `video.html` | Motion de apresentação, também embutido na página inicial |
| `assets/illustrations/` | Ilustrações usadas nas telas |
| `assets/avatares/` | Avatares da foto do perfil (192 px) |
| `netlify.toml` | Cabeçalhos de segurança (CSP) e redirecionamento da API do CNES. Em outra hospedagem, precisam ser recriados no formato dela |
| `netlify/functions/postos.mjs` | Busca de unidades no Google (chave em variável de ambiente) |
| `netlify/functions/opiniao.mjs` | Recebe a opinião (CSAT) e repassa ao Make |
| `automacao-make.md` | Como funciona a automação de opiniões com o Make |
| `supabase/carteiras.sql` | Tabela e regras de acesso do banco (Supabase) |
| `Ilustrações/`, `carteira_vacinacao_microorganismos/` | Arquivos originais das ilustrações, em tamanho grande (não carregados pelo site) |
| `motion/` | GIF do motion para redes sociais e Notion |
| `*.md` | Documentação: handoff, planos, segurança, análise de UX e prompts |

## Como rodar localmente

Para o app básico, não precisa instalar nada nem ter chave de API.

```bash
git clone https://github.com/bmattosc/carteira-vacinacao.git
cd carteira-vacinacao
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` e entre em "Experimentar com dados de teste".

O que precisa do Netlify (busca do CNES, Google Maps e opinião) funciona com `netlify dev`, da Netlify CLI. Variáveis de ambiente usadas, todas opcionais e configuradas só no painel do Netlify, nunca no código:

- `GOOGLE_PLACES_KEY`: busca de unidades no Google Maps.
- `MAKE_OPINIAO_URL`: endereço do webhook do Make que recebe as opiniões.

## Estatísticas de uso (Google Analytics 4, Amplitude e Clarity)

O site mede o uso com o **Google Analytics 4**, o **Amplitude** e o **Microsoft Clarity**, nos planos grátis. Os dois só carregam depois que a pessoa aceita no aviso "Pode medir". Quem recusa não é medido.

- **Google Analytics 4:** visitas, telas mais vistas, aparelho e origem do acesso.
- **Amplitude:** os eventos do produto, para ver onde as pessoas avançam e onde travam.
- **Microsoft Clarity:** mapas de calor e gravações de sessão (cliques e rolagem), para ver onde as pessoas hesitam. Todos os textos aparecem como `***` e o endereço não leva o nome da vacina.

Eventos principais:

| Parte do app | Eventos |
|---|---|
| Cadastro de vacina | `adicionar_aberto` (abriu o "+"), `adicionar_escolha` (digitar, foto ou planejar), `revisao_aberta` (chegou na tela de revisão), `vacina_adicionada` (digitada ou por foto, com ou sem lembrete), `vacina_erro` (quais campos faltaram), `vacina_editada` |
| Leitura da foto (OCR) | `leitura_automatica`, `leitura_automatica_erro`, `ocr_resultado` (quantas sugestões foram salvas sem mudar, corrigidas ou descartadas, e a taxa de acerto) |
| Lembretes | `lembrete_criado` |
| Família e pets | `familiar_adicionado` (familiar ou pet, e o total da família), `familiar_removido`, `carteira_trocada` |
| Conta | `login_feito`, `login_erro`, `cadastro_erro`, `email_confirmado`, `recuperacao_senha_pedida`, `senha_redefinida`, `conta_excluida` |
| Nuvem | `salvar_nuvem_erro` |

**Funis que dá para montar** (no Amplitude, em Funnel Analysis; no GA4, em Explorar → Exploração de funil):

| Funil | Etapas |
|---|---|
| Cadastro manual | `adicionar_aberto` → `adicionar_escolha` (forma = digitar) → `tela_vista` (tela = adicionar) → `revisao_aberta` → `vacina_adicionada` |
| Ativação da conta | `conta_criada` → `email_confirmado` → `login_feito` → `vacina_adicionada` |
| Leitura por foto | `adicionar_escolha` (forma = foto) → `leitura_automatica` → `registros_da_foto` |
| Lembrete | `vacina_adicionada` → `lembrete_criado` |
| Família | `familiar_adicionado` → `carteira_trocada` → `vacina_adicionada` (perfil = familiar ou pet) |

O `vacina_erro` mostra quais campos faltaram quando a pessoa tenta seguir, e ajuda a entender a queda entre a tela de cadastro e a revisão. Os funis só contam quem aceitou "Pode medir".

**Nenhum dado de saúde é enviado:** nem nomes de vacinas, datas, doses, lotes ou nomes de pessoas. Os eventos levam só categorias e contagens, como "digitada ou por foto" e "familiar ou pet". O endereço da tela vai sem o que vem depois do `#`.

## Testes com pessoas

**Como foi feito:** testei o app com **3 pessoas que não conheciam o projeto**, seguindo o exercício do curso. A tarefa era cadastrar uma vacina digitando os dados, criar um lembrete e adicionar um perfil da família. Anotei o que cada uma pediu ou estranhou.

**Resultado:** as **3 pessoas concluíram** o fluxo principal: cadastrar uma vacina à mão, criar o lembrete e adicionar o perfil da família. O app funcionou bem no **iPhone e no Android**.

### Testes funcionais: o app faz o que deveria?

| Resultado | O que foi visto | Proposta |
|---|---|---|
| ✅ Passou | Cadastrar uma vacina digitando os dados, do começo ao fim (3 de 3 pessoas) | — |
| ✅ Passou | Criar lembrete (3 de 3 pessoas) | — |
| ✅ Passou | Adicionar perfil da família (3 de 3 pessoas) | — |
| ❌ Falhou | As informações sobre a doença não aparecem nos detalhes da vacina | Corrigir a exibição |
| ❌ Falhou | A lista de seleção que sobe de baixo fica atrás do teclado no celular | Subir a lista acima do teclado |
| ❌ Falhou | Datas fora de ordem entre as doses passam sem aviso (ex.: 2ª dose antes da 1ª) | Ordenar as doses e avisar quando a data não bate |
| ❌ Falhou | A leitura da foto (OCR) não lê bem carteirinhas escritas à mão. Com texto impresso, funciona. | Estudar um modelo de leitura de manuscrito. Até lá, a revisão antes de salvar continua obrigatória. |
| ➕ Falta | Quando a vacina pesquisada não existe no catálogo, não há como adicioná-la | Mostrar "Adicionar «nome pesquisado»" no resultado da busca |
| ➕ Falta | Só dá para marcar uma dose por vez | Permitir marcar várias doses tomadas de uma vez (1ª, 2ª, 3ª…) |
| ➕ Falta | Criar o lembrete da próxima dose a partir da própria vacina | Botão de lembrete nos detalhes da vacina e no card da lista |

### Testes não funcionais: a experiência é boa?

| Aspecto | Resultado | O que foi visto | Proposta |
|---|---|---|---|
| Compatibilidade e responsivo | ✅ Passou | Funciona bem no iPhone e no Android | — |
| Usabilidade em tela pequena | ⚠️ Melhorar | O filtro "mais recente / mais antigo" ocupa muito espaço | Trocar por um menu compacto com seta para baixo |
| Consistência visual | ⚠️ Melhorar | Algumas buscas mostram as vacinas sem as ilustrações | Usar as ilustrações em todas as buscas |
| Usabilidade no celular | ⚠️ Melhorar | A lista de seleção atrás do teclado também atrapalha a experiência, além de travar a escolha | Mesma correção da tabela funcional |

**O que corrigir primeiro (maior impacto, menor esforço):**

1. Lista de seleção atrás do teclado, porque trava o cadastro no celular.
2. Aviso de datas fora de ordem entre as doses, porque evita registro errado.
3. Informações sobre a doença nos detalhes da vacina.

**Testes funcionais (à mão, no computador e no celular):** cadastro com validação (campos obrigatórios e data futura), confirmação antes de salvar, edição, exclusão com desfazer, filtros e busca da carteira, leitura da foto com sugestões e registros sem data (ficam como "Precisa conferir"), lembretes em lista e mês, envio para a agenda, carteiras da família e de pets, PDF, cópia de segurança, foto do perfil, busca de unidades, login, recuperar senha e excluir conta.

**Testes não funcionais:** avaliação pelas 10 heurísticas de Nielsen, Gestalt, UX writing e acessibilidade (WCAG 2.1 AA), registrada em `analise-ux-site.md`, com as correções aplicadas. Revisão de segurança em `seguranca.md`. Responsivo conferido no iPhone e no Android.

## Próximos passos (v2)

- Aplicar as correções dos testes com pessoas, começando pelas três acima.
- Melhorar a leitura de carteirinhas escritas à mão.
- Configurar um serviço de e-mail próprio no Supabase para os e-mails de confirmação.
- Acompanhar nas estatísticas (GA4 e Amplitude) e nas opiniões (CSAT) onde as pessoas travam.

## Autora

Beatriz Matos, projeto do curso Vibe Coding.
