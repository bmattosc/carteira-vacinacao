# Plano — Site de abertura, contas e preset de teste

Carteira de Vacinação Digital · revisado em 10/12/2026

## Objetivo

Quem chega pelo link entende em poucos segundos o que a ferramenta faz e escolhe um de dois caminhos:

1. **Experimentar com dados de teste:** um clique, sem cadastro, com vacinas fictícias já registradas.
2. **Criar conta:** conta de verdade, com e-mail e senha. Os dados ficam salvos e abrem em qualquer aparelho.

## Arquitetura recomendada

| Parte | Como fica |
|---|---|
| Site e app | Continuam estáticos no Netlify (`index.html`) |
| Contas (cadastro, login, confirmação de e-mail, esqueci a senha) | **Supabase Auth** |
| Dados de quem tem conta (registros, lembretes, perfil) | **Banco Postgres do Supabase**, com Row Level Security (cada pessoa só lê e grava as próprias linhas) |
| Comprovantes (fotos ou PDF) | Supabase Storage, numa pasta por usuário (pode ficar para a fase 2) |
| Preset de teste | **Fica no navegador (LocalStorage)**, como o app funciona hoje, com o `seed()` |

### Por que o preset de teste fica fora do banco

- Cada pessoa testa a própria cópia. Ninguém apaga nem bagunça o teste do outro, o que aconteceria com uma conta de teste compartilhada (`teste@...` com senha pública).
- O banco não enche de usuários de teste abandonados.
- Não há senha de teste circulando.
- Os dados do teste são fictícios e nunca devem virar dados reais. Por isso não há "converter o teste em conta": quem cria conta começa com a carteira vazia.

### Por que Supabase

Junta autenticação, banco e arquivos num serviço com plano gratuito, e funciona direto do navegador (biblioteca `supabase-js` via CDN). Assim não é preciso criar um servidor. Alternativas parecidas: Firebase (Google), ou Auth0/Clerk com um banco à parte.

### Sobre a regra "sem API keys"

O front passa a ter a **URL do projeto e a chave pública (publishable/anon)** do Supabase. Essa chave foi feita para ficar exposta no navegador; quem protege os dados são as regras de RLS no banco. A chave secreta (service role) **nunca** vai para o `index.html` nem para o GitHub. A regra do produto passa a ser: "nenhuma chave secreta no front".

## Dados de saúde e LGPD

Com contas reais, pessoas podem registrar as próprias vacinas, e isso é **dado pessoal sensível** (dado de saúde). Para o MVP isso pede:

- Consentimento explícito no cadastro: caixa "Concordo em guardar meus dados de vacinação nesta conta", com link para a política.
- Página curta de **Privacidade**: o que é guardado, onde (Supabase, região escolhida no projeto), para quê, por quanto tempo e como apagar.
- **Excluir conta e todos os dados** no Perfil. Apagar o usuário do Auth exige a chave secreta, então isso roda numa Edge Function do Supabase, nunca no front.
- Aviso permanente: protótipo de curso, não é registro oficial.

## Fluxos

### A. Experimentar com dados de teste

1. Na abertura, clica em **Experimentar com dados de teste**.
2. O app carrega o preset (Pessoa Demo, 10 registros, 4 lembretes) no navegador.
3. Uma faixa fixa no topo avisa: "Modo de teste · dados fictícios, salvos só neste navegador. [Criar conta] [Sair do teste]".
4. **Sair do teste** apaga o preset e volta para a abertura. **Restaurar dados de exemplo** continua no Perfil.

### B. Criar conta

1. **Cadastro:** nome, e-mail, senha (mínimo de 8 caracteres, com olho para mostrar), consentimento de dados de saúde.
2. **Confirme seu e-mail:** tela "Enviamos um link para fulana@…", com reenvio e "trocar e-mail".
3. O link volta para o site, a conta é confirmada e abre o **boas-vindas** em 2 passos: (1) primeiro registro: adicionar vacina, ler foto ou pular; (2) criar um primeiro lembrete (opcional).
4. Visão geral vazia, com a medalha.

### C. Entrar

- E-mail e senha, **Esqueci minha senha** (link por e-mail, tela de nova senha), mensagens de erro claras (e-mail não confirmado, senha incorreta, muitas tentativas).
- Sessão lembrada no aparelho. **Sair** no menu do avatar.

### D. Abertura do site

- Sem sessão e sem modo de teste: `#/inicio` (abertura).
- Com sessão: Visão geral.
- No modo de teste: Visão geral com a faixa.

## Estrutura do site de abertura

| # | Seção | Conteúdo |
|---|---|---|
| 1 | Topo | Marca, "Como funciona", **Entrar**, **Criar conta** |
| 2 | Hero | "Sua carteirinha de vacinas, organizada", frase de apoio, botões **Criar conta** (primário) e **Experimentar com dados de teste** (secundário), ilustração |
| 3 | Como funciona | 3 passos: registre (digitando ou olhando a foto), veja na grade igual à de papel, crie lembretes |
| 4 | Prévia | Carteira quadriculada no desktop e no celular |
| 5 | O que o app não faz | Não é registro oficial, não recomenda doses, foto e busca de unidades ainda não conectadas |
| 6 | Privacidade | Onde os dados ficam, quem vê (só você), como apagar |
| 7 | Rodapé | Projeto do curso Vibe Coding · Beatriz Matos, GitHub, Privacidade |

## Banco de dados (Supabase)

```sql
-- perfil (1 linha por usuário)
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  nome text not null,
  consentiu_em timestamptz not null,
  criado_em timestamptz default now()
);

-- registros de vacina
create table records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  vacina text not null, dose text not null, data date,
  lote text, unidade text, fabricante text, obs text,
  origem text not null check (origem in ('digitado','foto')),
  status text not null check (status in ('registrado','conferir')),
  comprovante text,            -- caminho no Storage (fase 2)
  criado_em timestamptz default now()
);

-- lembretes
create table reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  titulo text not null, data date not null, vacina text, obs text,
  done boolean default false, done_at timestamptz,
  criado_em timestamptz default now()
);

-- cada pessoa só enxerga e altera o que é dela
alter table profiles  enable row level security;
alter table records   enable row level security;
alter table reminders enable row level security;
create policy "dono" on profiles  for all using (id = auth.uid())      with check (id = auth.uid());
create policy "dono" on records   for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "dono" on reminders for all using (user_id = auth.uid()) with check (user_id = auth.uid());
```

Os campos são os mesmos que o app já usa no LocalStorage, então o resto do app quase não muda.

## Mudanças no código

1. **Camada de dados com dois "modos"** atrás da mesma interface (`listar`, `salvar`, `excluir`):
   - `teste` → LocalStorage + `seed()` (o que existe hoje);
   - `conta` → Supabase.
   As telas chamam só essa camada.
2. Rotas novas: `#/inicio`, `#/entrar`, `#/criar-conta`, `#/confirme-email`, `#/nova-senha`, `#/boas-vindas`, `#/privacidade`.
3. "Pessoa Demo" e "PD" fixos passam a vir do perfil (nome e iniciais).
4. Estados de carregamento e erro de rede (hoje não existem, porque tudo é local).
5. Perfil: **Sair**, **Excluir conta e dados** (conta) ou **Sair do teste** e **Restaurar dados de exemplo** (teste).
6. Edge Function `excluir-conta` no Supabase.

## O que a Beatriz precisa fazer (não dá para eu fazer por você)

1. Criar a conta e o projeto no Supabase (escolher a região; São Paulo é a mais próxima, se estiver disponível).
2. Copiar para mim a **URL do projeto** e a **chave publishable/anon**. A chave secreta não deve ser colada no chat nem em arquivos do projeto.
3. Em Authentication → URL Configuration, cadastrar `https://carteira-vacinacao-fqdh.netlify.app` como Site URL e Redirect URL.
4. O envio de e-mails padrão do Supabase tem limite baixo e serve para testes. Se muita gente for testar, configure um SMTP próprio (Resend, Brevo e similares).

Eu escrevo o SQL, a Edge Function e as mudanças no `index.html`. Você executa o SQL no painel (SQL Editor) ou me dá acesso pelo CLI.

## Telas para desenhar no Figma

1. Abertura: desktop e celular
2. Criar conta, Confirme seu e-mail, Entrar, Esqueci a senha, Nova senha
3. Boas-vindas (2 passos)
4. Visão geral com a faixa do modo de teste
5. Perfil, versão conta e versão teste, e o diálogo "Excluir conta"
6. Privacidade

Componentes novos: Faixa de modo de teste, Campo de senha (com mostrar/ocultar), card de escolha do primeiro registro. O indicador de passos da Leitura por foto pode ser reaproveitado.

## Como medir se funciona (testes com pessoas)

- A pessoa entende o que o app faz só pela abertura?
- Quantas escolhem testar e quantas criam conta?
- Alguém confundiu o modo de teste com a própria conta, ou achou que os dados eram oficiais?
- Onde as pessoas travam no cadastro (confirmação de e-mail costuma ser o ponto de desistência)?

## Ordem sugerida

1. Beatriz cria o projeto no Supabase e manda a URL e a chave pública.
2. Desenhar as telas no Figma (abertura, contas, faixa de teste, Perfil).
3. Rodada de ajustes de usabilidade.
4. Banco + RLS + camada de dados no `index.html`.
5. Telas de conta e abertura no `index.html`.
6. Testes: cadastro, confirmação, login, esqueci a senha, isolamento entre duas contas, modo de teste, excluir conta.
7. Atualizar README (nova regra de chaves, como configurar o Supabase), handoff e deploy.
