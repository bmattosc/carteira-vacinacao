# Ligar as contas e guardar os dados na nuvem (Supabase, grátis)

O site já tem o código pronto. Falta criar o projeto no Supabase e colar dois valores no `index.html`. Leva uns 10 minutos.

## 1. Criar o projeto

1. Entre em https://supabase.com e crie uma conta (dá para entrar com o GitHub).
2. Clique em **New project**:
   - **Name:** `carteira-vacinacao`
   - **Database password:** gere uma senha e guarde num lugar seguro. Ela não vai no site.
   - **Region:** South America (São Paulo)
   - **Plano:** Free
3. Espere o projeto ficar pronto (1 a 2 minutos).

## 2. Criar a tabela

1. No menu da esquerda, abra **SQL Editor** e clique em **New query**.
2. Cole todo o conteúdo do arquivo [supabase/carteiras.sql](supabase/carteiras.sql) e clique em **Run**.
3. Deve aparecer "Success. No rows returned".

O arquivo cria a tabela, as regras de acesso e a função `excluir_minha_conta`, que deixa cada pessoa apagar a própria conta sem o site precisar da chave secreta. Se você já tinha rodado uma versão antiga do arquivo, rode de novo: ele não apaga nada do que já existe.

## 3. Configurar o login por e-mail

1. Abra **Authentication > Sign In / Providers > Email**:
   - **Enable Email provider:** ligado.
   - **Confirm email:** ligado. A pessoa confirma o e-mail antes de entrar.
   - **Minimum password length:** 8.
2. Abra **Authentication > URL Configuration**:
   - **Site URL:** `https://carteira-vacinacao-fqdh.netlify.app`
   - **Redirect URLs:** adicione `https://carteira-vacinacao-fqdh.netlify.app` e `http://localhost:5173`.
3. Opcional: em **Authentication > Emails**, traduza os textos dos e-mails de confirmação e de troca de senha.

## 4. Pegar a URL e a chave pública

1. Abra **Project Settings > API** (ou **API Keys**).
2. Copie:
   - **Project URL**, algo como `https://abcd1234.supabase.co`
   - a chave **publishable** (começa com `sb_publishable_`) ou, em projetos antigos, a **anon public**.
3. **Não copie** a `service_role` nem a `secret`. Essas nunca vão no site.

## 5. Colar no site

Você pode me mandar os dois valores no chat, porque os dois são públicos por natureza. Se preferir colar você mesma, procure no `index.html`:

```js
const SUPABASE = {url:'', anonKey:''};
```

e preencha:

```js
const SUPABASE = {url:'https://abcd1234.supabase.co', anonKey:'sb_publishable_...'};
```

## Como fica depois

- **Criar conta:** a pessoa cria a conta e recebe um e-mail de confirmação. Ao abrir o link, já entra na carteira.
- **Onde ficam os dados:** registros e lembretes ficam na tabela `carteiras`, com uma linha por pessoa. As regras de acesso garantem que cada pessoa só lê a própria linha.
- **Sem internet:** uma cópia fica no aparelho, e as mudanças vão para a nuvem quando a conexão volta.
- **Dois aparelhos:** o site junta as mudanças registro por registro. O que foi criado, editado ou apagado em cada aparelho é mantido. Se o mesmo registro foi editado nos dois, fica a versão do aparelho que salvou por último, e o site avisa para conferir. Se um aparelho apagou e o outro editou, a edição fica, para nada se perder. Ao voltar para o site, ele traz o que mudou no outro aparelho.
- **Excluir conta:** no Perfil, "Excluir minha conta" (pede para digitar EXCLUIR) apaga o login e todos os dados.
- **Menu da foto:** traz Ver perfil, Baixar PDF da carteira e Sair da conta.
- **Modo de teste:** continua existindo ("Experimentar com dados de teste"), com dados fictícios só no navegador.

## Limites do plano grátis (para saber)

- Um projeto sem uso por 7 dias é pausado. É só entrar no painel e clicar em **Restore**.
- O envio de e-mails embutido é limitado a poucos por hora e serve para testes. Para muita gente, ligue um serviço de e-mail próprio (por exemplo, Resend, também grátis no começo) em **Authentication > Emails > SMTP**.
- São 500 MB de banco, o que dá para milhares de carteiras.

## Busca de postos no Google Maps (opcional, não ativada)

**Decisão (11/12/2026):** não ativar. O Google exige cadastro de pagamento e, nesta conta, pediu um pré-pagamento de R$ 170. Em vez disso, cada unidade da lista do SUS tem o botão **"Ver horário"**, que abre a unidade no Google Maps (horário, "aberto agora" e avaliações). É só um link: não usa a API e não custa nada.

A função `netlify/functions/postos.mjs` continua no projeto, parada. Sem a chave, a aba Google Maps não aparece. Se um dia quiser ativar:

1. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto e ative a **Places API (New)**. O Google pede um cartão para o faturamento, mas há uma cota grátis mensal (confira o valor atual na página de preços do Google Maps Platform).
2. Em **APIs e serviços > Credenciais**, crie uma **chave de API**. Em **Restrições da API**, deixe só a Places API (New).
3. Em **Orçamentos e alertas** do faturamento, crie um alerta de gasto baixo (por exemplo, R$ 10), para ser avisada se algo sair do esperado.
4. No Netlify, abra o site > **Site configuration > Environment variables** e crie `GOOGLE_PLACES_KEY` com a chave. Depois faça um novo deploy.

A chave **não** vai no `index.html`: quem fala com o Google é a função `netlify/functions/postos.mjs`, que roda no servidor do Netlify. Ela só aceita chamadas vindas do próprio site e guarda as respostas por 1 dia, para buscas repetidas não gastarem cota. Sem a variável, a aba Google Maps simplesmente não aparece.

## Ainda falta (depois)

- **Fotos dos comprovantes na nuvem:** hoje só o nome do arquivo é guardado. Guardar as fotos usaria o Storage do Supabase (1 GB grátis).
