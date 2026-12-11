# Verificação de segurança — Carteira de Vacinação Digital

Feita em 11/12/2026, no projeto Supabase `exgweyoisjiytfmfzpct`, no código do site e no repositório do GitHub.

## Resultado em uma linha

Nenhum vazamento encontrado. Cada conta só acessa a própria carteira, nenhuma chave secreta está no site nem no GitHub, e foram feitas 5 melhorias no código para reduzir o risco de vazamento. As regras de senha do Supabase também foram reforçadas.

## O que foi testado

| Verificação | Resultado |
|---|---|
| Security Advisor do Supabase | 0 erros. 1 aviso esperado: a função `excluir_minha_conta` pode ser chamada por quem está logado, mas só apaga a conta de quem chama. |
| Visitante sem login lê, grava ou exclui conta | Bloqueado nos três casos. |
| Conta B tenta ver, alterar, apagar ou "tomar" a carteira da conta A | Bloqueado: B não vê nenhuma linha de A, não altera, não apaga e não troca o dono. Excluir a conta B não afeta A. (Teste feito com contas falsas, desfeito no final; o banco ficou vazio.) |
| Chaves secretas no site e no histórico do GitHub | Nenhuma. Só a chave pública (publishable), que é feita para ficar no site. |
| E-mail pessoal nos commits | Não aparece; os commits usam o e-mail protegido do GitHub. |
| Bibliotecas externas (Supabase, jsPDF, Leaflet) | Todas carregadas com verificação de integridade (SRI): se o servidor delas for adulterado, o navegador recusa o arquivo. |
| Arquivo de cópia adulterado (com código escondido) | Antes: um arquivo montado de propósito conseguia rodar código na página ao ser importado. Agora: neutralizado (o código vira texto comum). |

## Melhorias feitas no código

1. **Limpeza dos dados que entram.** Tudo o que vem de fora (arquivo importado, nuvem ou cópia guardada no aparelho) passa por uma limpeza: só os campos esperados, datas no formato certo e identificadores sem caracteres especiais. Isso fechou a falha do arquivo adulterado.
2. **Regras de conteúdo (CSP) no Netlify.** O navegador só aceita scripts, conexões e imagens dos endereços que o site usa. Mesmo que alguém consiga injetar código, ele não consegue mandar os dados nem o login para outro servidor (testado: a tentativa foi bloqueada).
3. **Outros cabeçalhos de segurança.** O site não pode ser embutido em outra página (evita golpe de clique), o navegador não "adivinha" tipos de arquivo, localização e câmera só para o próprio site, e o acesso fica sempre por HTTPS.
4. **Limite de chamadas na busca do Google.** No máximo 30 buscas por minuto por pessoa, para ninguém gastar a sua cota.
5. **Links do Google só para o Google.** O botão "Ver no Google Maps" só aparece se o link for mesmo do Google.

## Ajustes feitos no painel do Supabase (aprovados em 11/12/2026)

Em **Authentication > Sign In / Providers > Email**:

| Ajuste | Antes | Agora | Por quê |
|---|---|---|---|
| Tamanho mínimo da senha | 6 | 8 | O site já pede 8, mas o servidor aceita 6 se alguém chamar a API direto. |
| Exigência de caracteres | Nenhuma | Letras e números | Dificulta senhas fracas como "12345678". |
| Proteção contra senhas vazadas | Desligada | Desligada | Só existe no plano pago (Pro). |

O site também passou a checar a mesma regra antes de enviar, com uma mensagem clara ("Use letras e números na senha.").

## Riscos que continuam (e por quê)

- **O login fica guardado no navegador.** É o padrão do Supabase. Em computador compartilhado, a pessoa precisa sair da conta; ao sair, o site apaga a cópia da carteira do aparelho.
- **O site usa código "inline"** (botões com `onclick`), então a regra de scripts precisa permitir isso. A proteção principal contra roubo de dados é o bloqueio de conexões para fora, que está ativo.
- **E-mails de cadastro** usam o envio embutido do Supabase, limitado e sem domínio próprio. Para uso real, configurar um serviço de e-mail próprio.
- **Dados de saúde são sensíveis (LGPD).** Para uso real com pessoas de verdade, vale revisar a política de privacidade com alguém da área jurídica.
