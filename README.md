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
| Automação com o Make | [automacao-make.md](automacao-make.md) |
| Abertura do pitch (8 s, fundo para o vídeo vertical) | [MP4](motion/abertura-pitch-carteira-vacinacao.mp4) · [HTML](https://carteira-vacinacao-fenl.netlify.app/intro.html) |
| Demonstração do cadastro | [MP4](motion/demonstracao-carteira-vacinacao.mp4) · [HTML](https://carteira-vacinacao-fenl.netlify.app/demo.html) |

## Pitch e motion

- **Pitch (30 s):** [https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing](https://drive.google.com/file/d/1ePHTmFk_IG_RZHNkEcqJsN6-7AXmRGW_/view?usp=sharing). Mostra o problema, a solução e a demonstração do cadastro de uma vacina.
- **Demonstração do cadastro manual (27 s):** [vídeo MP4](motion/demonstracao-carteira-vacinacao.mp4) · [versão em HTML](https://carteira-vacinacao-fenl.netlify.app/demo.html). É o próprio site, no formato de celular, sendo usado para cadastrar uma vacina à mão. O arquivo é o `demo.html`; para gravar de novo, abra com `?rec`.
- **Motion (cerca de 39 s):** https://carteira-vacinacao-fenl.netlify.app/video.html, também embutido na página inicial. O arquivo é o `video.html`, e o prompt usado está em `prompt-motion.md`. Para gravar sem a barrinha de progresso, abra com `?rec`.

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
- **Estatísticas de uso (Google Analytics 4 e Amplitude, planos grátis):** ligadas, só carregam depois do consentimento da pessoa ("Pode medir") e recebem só o nome da tela, sem o que vem depois do `#`, e eventos com contagens. No GA4, a métrica otimizada fica desligada. O Microsoft Clarity foi descartado porque os termos dele proíbem dados de saúde.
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

## Testes e próximos passos

**Testes funcionais (à mão, no computador e no celular):** cadastro com validação (campos obrigatórios e data futura), confirmação antes de salvar, edição, exclusão com desfazer, filtros e busca da carteira, leitura da foto com sugestões e registros sem data (ficam como "Precisa conferir"), lembretes em lista e mês, envio para a agenda, carteiras da família e de pets, PDF, cópia de segurança, foto do perfil, busca de unidades e login.

**Testes não funcionais:** avaliação pelas 10 heurísticas de Nielsen, Gestalt, UX writing e acessibilidade (WCAG 2.1 AA), registrada em `analise-ux-site.md`, com as correções aplicadas. Revisão de segurança em `seguranca.md`.

**Próximos passos:**

- Testar com três pessoas que não conhecem o projeto e registrar o resultado.
- Testar a leitura automática com fotos reais de carteirinhas.
- Configurar um serviço de e-mail próprio no Supabase para os e-mails de confirmação.
- Acompanhar nas estatísticas (GA4 e Amplitude) e nas opiniões (CSAT) onde as pessoas travam.

## Autora

Beatriz Matos, projeto do curso Vibe Coding.
