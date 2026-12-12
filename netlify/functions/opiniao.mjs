// Recebe a opinião do formulário "Deixe sua opinião" (nota de 1 a 5 = CSAT e um comentário opcional)
// e repassa para o cenário do Make, que grava na planilha e manda um e-mail de aviso.
// O endereço do Make fica só no Netlify (variável de ambiente MAKE_OPINIAO_URL) e nunca vai para o navegador.
// Sem a variável, responde 501 e o site avisa que o envio ainda não está ligado.
// Nenhum dado de saúde passa por aqui: só a nota, o comentário, a tela e o tipo de aparelho.

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});
const NOTAS = { 1: 'Muito ruim', 2: 'Ruim', 3: 'Regular', 4: 'Bom', 5: 'Muito bom' };   // CSAT = % de notas 4 e 5
const TELAS = /^[a-z-]{1,30}$/;

export default async (req) => {
  const destino = Netlify.env.get('MAKE_OPINIAO_URL');
  if (!destino) return json({ erro: 'nao-configurado' }, 501);
  if (req.method !== 'POST') return json({ erro: 'metodo' }, 405);

  // Só aceita envios vindos do próprio site.
  const url = new URL(req.url);
  let origem = '';
  try { origem = new URL(req.headers.get('origin') || req.headers.get('referer') || '').host; } catch {}
  if (origem !== url.host) return json({ erro: 'origem' }, 403);

  let d;
  try { d = await req.json(); } catch { return json({ erro: 'formato' }, 400); }
  if (d && d.site) return json({ ok: true });   // campo invisível preenchido = robô; finge que deu certo

  const nota = Number(d?.nota);
  if (!Number.isInteger(nota) || nota < 1 || nota > 5) return json({ erro: 'nota' }, 400);
  // Comentário: texto simples, até 500 caracteres. E-mails e números longos (telefone, CPF, cartão) são escondidos.
  const comentario = String(d?.comentario || '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, 500)
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[e-mail removido]')
    .replace(/(?:\d[\s.\-/]?){8,}/g, '[número removido]');
  const tela = TELAS.test(d?.tela || '') ? d.tela : 'outra';
  const modo = d?.modo === 'conta' ? 'conta' : 'teste';
  const aparelho = ['celular', 'tablet', 'computador'].includes(d?.aparelho) ? d.aparelho : 'outro';
  const enviado_em = new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).replace(' ', 'T');

  try {
    const r = await fetch(destino, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nota, nota_texto: NOTAS[nota], comentario, tela, modo, aparelho, enviado_em })
    });
    if (!r.ok) return json({ erro: 'make', status: r.status }, 502);
  } catch {
    return json({ erro: 'make-indisponivel' }, 502);
  }
  return json({ ok: true });
};

// No máximo 5 envios por minuto por pessoa (IP), contra spam.
export const config = {
  path: '/api/opiniao',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
