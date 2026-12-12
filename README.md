# Carteira de Vacinação Digital

Protótipo de uma carteira de vacinação no navegador, para quem já perdeu (ou tem medo de perder) a carteirinha de papel. Você registra as doses e elas aparecem num quadriculado parecido com o da carteirinha. Também dá para criar lembretes e conferir registros lidos de uma foto. Tudo com dados fictícios, salvos só no seu navegador.

**[Ver online](https://carteira-vacinacao-fqdh.netlify.app)** · [Repositório](https://github.com/bmattosc/carteira-vacinacao)

![Minha carteira](assets/illustrations/medalha.png)

## Pitch e motion

- **Pitch (30 s):** _link a preencher_
- **Motion (cerca de 39 s):** https://carteira-vacinacao-fqdh.netlify.app/video.html (arquivo `video.html`; o prompt usado está em `prompt-motion.md`). Para gravar sem a barrinha de progresso, abra com `?rec`.

## O problema

A carteirinha de papel se perde, molha e rasga, e muita gente não sabe dizer quais doses já tomou. Quando precisa provar uma vacina (para uma viagem, um trabalho ou uma campanha), a pessoa não encontra o registro. Este MVP testa se organizar as próprias doses num formato familiar, parecido com a carteirinha, ajuda a ter essa informação à mão.

## Como funciona

1. **Registre uma dose:** digite vacina, data e dose (como aparecem no comprovante), revise o resumo e confirme.
2. **Veja a carteira:** cada vacina vira uma linha com a sua medalha e cada dose ganha um carimbo (“Registrado” ou “Conferir”). Também existe a visão em lista.
3. **Acompanhe:** crie lembretes, veja o que precisa conferir no calendário e busque unidades de saúde (busca pronta para o CNES, ainda não conectado).

### Telas

| Tela | O que faz |
|---|---|
| Visão geral | Resumo das doses, comprovantes, lembretes e registros para revisar |
| Minha carteira | Quadriculado (linhas = vacinas, colunas = doses) e visão em lista, com busca e filtro |
| Adicionar / editar vacina | Formulário com validação e confirmação antes de salvar |
| Ler carteirinha por foto | Envia a foto e preenche os registros olhando a imagem; nada é salvo sem revisão |
| Calendário | Lembretes, registros que precisam ser conferidos e doses registradas |
| Lembretes | Criar, editar, concluir e excluir lembretes |
| Unidades de saúde | Busca por município, UF ou CEP e uso opcional da localização |
| Perfil | Restaurar os dados de exemplo ou apagar tudo |

## Regras do produto

- Só dados fictícios. Nenhum registro é oficial.
- Integrações não são simuladas: a leitura automática da foto (OCR) e a lista de unidades (CNES) aparecem como “ainda não conectadas”.
- Um registro vindo de foto nunca é salvo sem a revisão da pessoa.
- O app não inventa recomendações clínicas, intervalos entre doses nem unidades de saúde.
- A medalha identifica a vacina; ela não indica esquema completo.

## Stack e decisões técnicas

- **HTML, CSS e JavaScript puros** em um único `index.html`, sem build, para publicar arrastando a pasta no Netlify.
- **LocalStorage** para salvar registros e lembretes no navegador (chave `carteira-vacinacao.v1`). Sem servidor e sem login.
- **Ícones Lucide em SVG inline**, sem depender de CDN de ícones.
- **Design system no Figma:** as cores, espaçamentos e raios do CSS usam os mesmos nomes das variáveis do Figma (`--color-bg-surface`, `--space-lg`, `--radius-md`…).
- **Ilustrações 3D** geradas no Figma e salvas em `assets/illustrations/` (PNG 480 px). Os caminhos são relativos, então as imagens não quebram no deploy.
- **Responsivo:** no celular a sidebar vira uma barra inferior e o quadriculado vira um card por vacina.
- **Acessibilidade:** navegação por teclado, foco visível, rótulos nos campos e botões de ícone, tooltip com o nome dos itens quando o menu está recolhido.

```
.
├── index.html               # app inteiro
├── assets/
│   ├── favicon.svg
│   └── illustrations/       # medalha, carimbo, vírus e germe (3D)
├── handoff-vacinacao.md     # notas de design e decisões
└── README.md
```

## Estrutura do projeto

Tudo o que o site precisa está neste repositório, então dá para levar para outra hospedagem (Cloudflare Pages, Vercel etc.) sem depender do computador de ninguém.

| Caminho | O que é |
|---|---|
| `index.html` | O app inteiro (HTML, CSS e JavaScript, sem etapa de build) |
| `video.html` | Motion de apresentação, também embutido na página inicial |
| `assets/illustrations/` | Ilustrações usadas nas telas |
| `assets/avatares/` | Avatares da foto do perfil (192 px) |
| `netlify.toml` | Cabeçalhos de segurança (CSP) e redirecionamento da API do CNES. Em outra hospedagem, esses cabeçalhos precisam ser recriados no formato dela |
| `netlify/functions/postos.mjs` | Função de servidor da busca de unidades no Google (a chave fica em variável de ambiente, nunca no código) |
| `supabase/carteiras.sql` | Tabela e regras de acesso do banco (Supabase) |
| `Ilustrações/`, `carteira_vacinacao_microorganismos/` | Arquivos originais das ilustrações, em tamanho grande (não carregados pelo site) |
| `motion/` | GIF do motion para redes sociais e Notion |
| `*.md` | Documentação: handoff, planos, segurança, análise de UX e prompts |

## Como rodar localmente

Não precisa instalar nada nem ter chave de API.

```bash
git clone https://github.com/bmattosc/carteira-vacinacao.git
cd carteira-vacinacao
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Também funciona abrindo o `index.html` direto no navegador.

Para começar do zero, vá em **Perfil → Restaurar dados de exemplo**.

## Testes e próximos passos

**Testado à mão:** cadastro com validação (campos obrigatórios e data futura), confirmação antes de salvar, edição, exclusão, filtros da carteira, fluxo da foto com registros sem data (ficam como “Precisa conferir”), lembretes, menu recolhido e layout no celular.

**Próximos passos:**

- Conectar a leitura automática da foto (OCR), mantendo a revisão obrigatória.
- Conectar os dados abertos do CNES para listar unidades de saúde.
- Exportar a carteira em PDF.
- Testar com pessoas usuárias e medir se encontram uma dose mais rápido do que na carteirinha de papel.

## Autora

Beatriz Matos, projeto do curso Vibe Coding.
