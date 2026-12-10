# Plano: integrações e conteúdo (10/12/2026)

Legenda: **[eu]** dá para fazer sem você · **[você]** precisa de uma ação ou decisão sua · **[aprovar]** eu preparo e você aprova antes de ir para o site.

## 1. Campo de vacina com lista (autocompletar) [eu]
- Catálogo local de vacinas do SUS, com apelidos e siglas ("gripe" → Influenza, "scr" → Tríplice viral).
- A busca ignora acentos e maiúsculas, funciona pelo teclado e com leitor de tela, e mostra a ilustração da doença.
- Mostra primeiro as vacinas que a pessoa já tem na carteira. A última opção é "Usar o que você digitou".
- Onde: Adicionar vacina e Ler carteirinha por foto.
- Status: **feito no site local (10/12/2026)**, ainda não publicado. Os nomes do catálogo são só nomes; nenhum esquema de dose entra sem a etapa 3.

## 2. Unidades de saúde pelo CNES [eu] + publicar [você]
Teste feito em 10/12/2026:
- `https://apidadosabertos.saude.gov.br/cnes/estabelecimentos` responde sem chave.
- Filtros que funcionam: `codigo_municipio` (6 dígitos do IBGE), `codigo_uf`, `codigo_tipo_unidade`, `limit` e `offset`.
- Cada unidade traz nome, endereço, CEP, telefone, latitude, longitude, se atende pelo SUS e a data de atualização.
- A API **não libera chamadas direto do navegador** (sem cabeçalho CORS). Solução: um redirecionamento no `netlify.toml` (`/api/cnes/*` → API do Ministério). Não precisa de chave nem de função.
- Limites:
  - O tipo de unidade 2 (centro de saúde/UBS) também traz clínicas privadas, então é preciso filtrar por "atende SUS = SIM".
  - Essa rota não diz se a unidade tem sala de vacina. O site vai continuar pedindo para confirmar com a unidade.
- CEP → município: ViaCEP, que devolve o código do IBGE. Nome → município: API de localidades do IBGE.
- Localização do aparelho → município: precisa de uma busca reversa. Fica para depois.
- Status: **feito no site local (10/12/2026)**, ainda não publicado.
  - Busca por CEP (ViaCEP) ou município + UF (IBGE). Traz postos (tipo 1) e centros de saúde/UBS (tipo 2) que atendem pelo SUS e não estão desativados.
  - Botão "Ordenar pela distância" usa a localização só na memória da página.
  - Teste: Campinas–SP → 69 unidades; CEP 01001-000 → 493 unidades em São Paulo (cerca de 8 s); nome errado mostra mensagem clara.
  - O redirecionamento do `netlify.toml` só funciona publicado; no teste local, um servidor Python faz o mesmo papel.

## 3. Conteúdo das vacinas (esquema geral do calendário do SUS) [eu] → [aprovar]
- Levantar, para cada vacina do catálogo, o que o calendário de 2026 diz, por grupo (criança, adolescente, adulto, gestante, idoso), com a fonte.
- Usar no card "Sobre a vacina e a doença" e numa linha discreta na lista do campo de vacina.
- Regras:
  - Sempre informação geral, com fonte.
  - Nunca "faltam X doses", "esquema completo" ou data sugerida.
- Entrega: um arquivo com os textos para você aprovar antes de entrar no site.

## 4. Leitura da foto (OCR) no navegador [eu]
- Tesseract.js: grátis, sem chave, e a foto não sai do aparelho.
- Os campos chegam preenchidos como sugestão, e nada é salvo sem a revisão da pessoa.
- Lê mal letra à mão: a tela deve deixar isso claro.
- Depois, se quiser: IA paga, sem uso dos dados para treino e com chave guardada no Netlify. **[você]** decide.

## 5. Contas e dados na nuvem (Supabase) [você] → [eu]
- Você: criar o projeto, mandar a URL e a chave **anon**, colar o script do banco e ligar a confirmação por e-mail.
- Eu: escrever o script (tabelas e regras de acesso por pessoa), ligar criar conta, entrar, sair, esqueci a senha e reenviar confirmação, e migrar os dados do navegador para a conta.
- A chave service role nunca vai para o chat nem para o código.

## 6. Publicar [você]
- Commit e push só com o seu OK.
