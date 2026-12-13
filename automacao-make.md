# Automação com o Make: opinião (CSAT)

A Carteira de Vacinação Digital tem um formulário **"Deixe sua opinião"**. A pessoa dá uma nota de 1 a 5 e, se quiser, escreve um comentário. Uma automação no **Make** recebe essa opinião, grava numa planilha do Google e manda um e-mail de aviso. Assim dá para acompanhar a satisfação de quem testa o MVP sem abrir nenhum painel.

A automação segue a lógica do Módulo 4 do curso: **gatilho → ações → resultado**.

| | O que é |
|---|---|
| **Gatilho** | Alguém envia o formulário "Deixe sua opinião" no site |
| **Ações** | O Make grava uma linha na planilha e manda um e-mail |
| **Resultado** | Uma planilha com todas as respostas, para calcular o CSAT, e um aviso por e-mail a cada resposta nova |

## Como funciona

```mermaid
flowchart LR
  A[Pessoa no site<br>nota 1 a 5 + comentário] --> B[Função do Netlify<br>/api/opiniao]
  B -->|confere e limpa| C[Webhook do Make]
  C --> D[Google Sheets<br>nova linha]
  C --> E[Gmail<br>e-mail de aviso]
```

1. **No site:** a pessoa abre "Deixe sua opinião", que aparece no menu da foto do perfil, no Perfil e no rodapé da página inicial. Ela escolhe uma nota: Muito ruim, Ruim, Regular, Bom ou Muito bom. O comentário é opcional e tem até 500 caracteres. A tela pede para não escrever dados de saúde, nome, e-mail ou telefone.
2. **No servidor do site** (`netlify/functions/opiniao.mjs`), antes de passar adiante, a função:
   - aceita só envios que vêm do próprio site;
   - ignora robôs, com um campo invisível que só robôs preenchem;
   - aceita no máximo 5 envios por minuto da mesma pessoa;
   - confere se a nota está entre 1 e 5;
   - apaga e-mails e números longos (telefone, CPF, cartão) que alguém tenha escrito no comentário;
   - junta a data e hora de Brasília.
3. **No Make**, o cenário tem 3 módulos:
   - **Webhooks (Custom webhook):** recebe a opinião;
   - **Google Sheets (Add a row):** grava na planilha "Opiniões (CSAT) - Carteira de Vacinação", aba "Respostas";
   - **Gmail (Send an email):** manda o aviso com a nota, o comentário, a tela e a data.

## O que é enviado

| Campo | Exemplo | Para quê |
|---|---|---|
| `nota` | `5` | Calcular o CSAT |
| `nota_texto` | `Muito bom` | Leitura rápida na planilha |
| `comentario` | `Fácil de usar` | Entender o porquê da nota |
| `tela` | `carteira` | Saber em qual parte do app a pessoa estava |
| `modo` | `teste` ou `conta` | Separar quem testou sem cadastro de quem criou conta |
| `aparelho` | `celular`, `tablet` ou `computador` | Ver se a experiência muda por aparelho |
| `enviado_em` | `2026-12-12T14:41:00` | Data e hora de Brasília |

**Nenhum dado da carteira é enviado:** nem vacinas, datas de doses, nomes ou e-mail da conta. A página de Privacidade do site explica isso.

## Como ler o resultado

**CSAT = porcentagem de notas 4 e 5.** Exemplo: em 10 respostas, 8 com nota 4 ou 5 dão CSAT de 80%.

Na planilha, as colunas são: Data, Nota, Avaliação, Comentário, Tela, Modo e Aparelho. A coluna **Tela** mostra onde as pessoas ficam mais insatisfeitas, e os comentários dizem o porquê.

## Segurança

- O endereço do webhook do Make **não está no código nem no GitHub**. Ele fica só numa variável de ambiente do Netlify, a `MAKE_OPINIAO_URL`, e o navegador nunca vê esse endereço.
- Se a variável não existir, a função responde que o envio não está ligado, e o site mostra a mensagem "O envio de opiniões ainda não está ligado neste site."
- O comentário é tratado como texto simples, sem HTML, e os dados pessoais são removidos antes de sair do site.

## Testes

- **12/12/2026, direto no Make:** uma opinião de teste chegou na planilha e o histórico do Make mostra os 3 módulos com sucesso.
- **12/12/2026, pelo site publicado:** uma opinião enviada pelo formulário apareceu na planilha e o e-mail chegou. O site mostrou "Obrigada pela sua opinião!".
- Também foram testados os casos de bloqueio: um pedido que não é POST recebe "método" (405) e um envio de outro site recebe "origem" (403).

## Custo

Cada opinião gasta 3 créditos do Make, um por módulo. No plano grátis, isso cobre com folga um teste com 50 pessoas.

## Próximos passos

- Juntar as notas por semana e mandar um resumo do CSAT por e-mail, com um segundo cenário agendado no Make.
- Avisar só quando chegar uma nota baixa (1 ou 2), com um filtro no cenário, para responder rápido.
