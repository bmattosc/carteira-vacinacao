// Busca postos de vacinação no Google Places (Text Search, API nova).
// A chave fica só no Netlify (variável de ambiente GOOGLE_PLACES_KEY) e nunca vai para o navegador.
// Sem a variável, responde 501 e o site esconde a opção do Google.

const CAMPOS = [
  'places.id', 'places.displayName', 'places.formattedAddress', 'places.location', 'places.googleMapsUri',
  'places.nationalPhoneNumber', 'places.currentOpeningHours.openNow', 'places.regularOpeningHours.weekdayDescriptions'
].join(',');

const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...extra }
});

export default async (req) => {
  const key = Netlify.env.get('GOOGLE_PLACES_KEY');
  if (!key) return json({ erro: 'nao-configurado' }, 501);

  // Só aceita chamadas vindas do próprio site, para ninguém gastar a cota de fora.
  const url = new URL(req.url);
  const ref = req.headers.get('referer') || req.headers.get('origin') || '';
  let refHost = '';
  try { refHost = new URL(ref).host; } catch {}
  if (refHost !== url.host) return json({ erro: 'origem' }, 403);

  if (url.searchParams.has('ping')) return json({ ok: true }, 200, { 'Cache-Control': 'public, max-age=300' });

  const q = (url.searchParams.get('q') || '').replace(/[^\p{L}\p{N}\s,.-]/gu, '').trim().slice(0, 80);
  const lat = Number(url.searchParams.get('lat')), lng = Number(url.searchParams.get('lng'));
  const temPonto = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && url.searchParams.has('lat');
  if (!q && !temPonto) return json({ erro: 'parametros' }, 400);

  const body = {
    textQuery: `posto de saúde sala de vacinação${q ? ' em ' + q : ''}`,
    languageCode: 'pt-BR', regionCode: 'BR', pageSize: 20
  };
  if (temPonto) body.locationBias = { circle: { center: { latitude: lat, longitude: lng }, radius: 8000 } };

  let r;
  try {
    r = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': CAMPOS },
      body: JSON.stringify(body)
    });
  } catch {
    return json({ erro: 'google-indisponivel' }, 502);
  }
  if (!r.ok) return json({ erro: 'google', status: r.status }, 502);

  const d = await r.json();
  const lugares = (d.places || []).map(p => ({
    id: p.id,
    nome: p.displayName?.text || '',
    end: p.formattedAddress || '',
    lat: p.location?.latitude ?? null,
    lon: p.location?.longitude ?? null,
    tel: p.nationalPhoneNumber || '',
    aberto: p.currentOpeningHours?.openNow ?? null,
    horarios: p.regularOpeningHours?.weekdayDescriptions || [],
    link: p.googleMapsUri || ''
  }));
  // Guarda a resposta no CDN do Netlify por 1 dia: buscas repetidas não gastam cota.
  return json({ lugares }, 200, { 'Cache-Control': 'public, max-age=3600', 'Netlify-CDN-Cache-Control': 'public, max-age=86400' });
};

// Limite de chamadas por pessoa (IP): no máximo 30 por minuto. Protege a cota do Google contra abuso.
export const config = {
  path: '/api/postos',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
