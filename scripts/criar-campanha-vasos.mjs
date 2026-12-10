// Vasos de Pedra Lucrativos (09/12/2026, "pode fazer uma campanha nova para começar 10/12 00:01"). Cópia do script da Pastilhas.
// Conta CA - CROCHE - DOLAR, pixel 1483026233961097, página Fio Encantado + @fio_encantado.ofc. 3 packs x 4 criativos, CBO, SEM gasto mínimo.
//   BUDGET=2000 INICIO=2026-12-10T00:01:00-0300 node scripts/criar-campanha-vasos.mjs [--dry]
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const DRY = process.argv.includes('--dry');
const SO_VIDEOS = process.argv.includes('--so-videos');
const env = Object.fromEntries(fs.readFileSync(path.join(RAIZ, '.env.meta'), 'utf8').split(/\r?\n/).filter(l => l.includes('=') && !l.startsWith('#'))
  .map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const T = env.META_TOKEN_TALKIE;
const A = 'act_1627152718501173'; // CA - CROCHE - DOLAR (estrutura do Jardim, pedido dela)
const PIXEL = '1483026233961097'; // VASOS DE PEDRA LUCRATIVOS
const BUDGET = Number(process.env.BUDGET);
if (!DRY && !SO_VIDEOS && !(BUDGET > 0)) { console.log('Falta BUDGET (centavos de dólar/dia).'); process.exit(1); }
const MINIMO = 0; // sem mínimo (pedido dela no Sabonete)
const PAGE = '1376169902248411';   // Fio Encantado
const IG = '17841433153730871';    // @fio_encantado.ofc
const LINK = 'https://vasos.revitamulher.online';
const INICIO = process.env.INICIO || '';
const TAG = '10-12';
const UTM = 'utm_source=FB&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_medium={{adset.name}}|{{adset.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{placement}}&xcod=FBhQwK21wXxR{{campaign.name}}|{{campaign.id}}hQwK21wXxR{{adset.name}}|{{adset.id}}hQwK21wXxR{{ad.name}}|{{ad.id}}hQwK21wXxR{{placement}}';
const PASTA = 'C:/Users/maria/Documents/Vasos de Pedra Lucrativos/';
const CORPO = `✅ 20 vasos de pedra com passo a passo em vídeo
✅ 4 acabamentos de pedra e as 10 cores que mais vendem
✅ Fácil até pra quem nunca mexeu com cimento
👉 Toque em Saiba mais`;
const TIT = ['Vasos de Pedra Lucrativos', '20 vasos de pedra em vídeo', 'Vaso com cara de loja'];
const DESC = ['Passo a passo fácil', 'Faz 10 de uma vez', 'Quase ninguém vende'];
const PACKS = {
  1: { textos: ['🏺 Vamos vender mais de 90 vasos de pedra por mês?', '💰 3 vasos por dia, a 50 reais cada, dão 4.500 reais no mês!', '🌿 Vaso de pedra é novidade: quase ninguém vende perto de você!'], titulos: TIT, descricoes: DESC },
  2: { textos: ['🏺 Vem comigo fazer 90 vasos de pedra pra vender esse mês!', '🪴 É só misturar, encher a forma e desenformar no outro dia!', '💰 Cada vaso custa uns 6 reais pra fazer e sai a partir de 50!'], titulos: TIT, descricoes: DESC },
  3: { textos: ['🏺 Eu transformei 60 reais de pó de pedra e cimento em 500 reais vendendo esses vasos!', '✨ Não é vaso de cimento liso: é vaso com cara de pedra, igual de loja!', '💰 3 vasos por dia, a 50 reais cada: 4.500 reais no mês!'], titulos: TIT, descricoes: DESC },
};
for (const p of Object.values(PACKS)) p.textos = p.textos.map(t => `${t}
${CORPO}`);
const KS = [1, 2, 3, 4];
const arquivo = (n, k) => `${PASTA}Pack ${n} - Criativo ${k} - 2026-12-09.mp4`;

const B = 'https://graph.facebook.com/v21.0/';
const pausa = ms => new Promise(r => setTimeout(r, ms));
const limite = r => r.error && (r.error.code === 17 || r.error.code === 80004 || /too many calls/i.test(r.error.message || ''));
async function api(metodo, u, body) {
  for (let k = 0; ; k++) {
    const opt = { method: metodo, headers: { Authorization: 'Bearer ' + T } };
    if (body) opt.body = body instanceof FormData ? body : new URLSearchParams(Object.fromEntries(Object.entries(body).map(([a, v]) => [a, typeof v === 'string' ? v : JSON.stringify(v)])));
    const r = await (await fetch(B + u, opt)).json();
    if (limite(r) && k < 10) { console.log('Meta pediu pra esperar (2 min)…'); await pausa(120000); continue; }
    if (r.error) throw new Error(`${u}: ${r.error.error_user_title || ''} ${r.error.error_user_msg || r.error.message}`.trim());
    return r;
  }
}
const PROG = path.join(RAIZ, 'scratch/vasos-progresso.json');
fs.mkdirSync(path.dirname(PROG), { recursive: true });
const P = fs.existsSync(PROG) ? JSON.parse(fs.readFileSync(PROG, 'utf8')) : {};
const salva = () => fs.writeFileSync(PROG, JSON.stringify(P, null, 1));
async function uma(chave, fn) { if (P[chave]) return P[chave]; if (DRY) { console.log('[dry]', chave); return 'DRY'; } P[chave] = await fn(); salva(); console.log('ok', chave, P[chave]); return P[chave]; }

const faltam = [];
for (const n of [1, 2, 3]) for (const k of KS) if (!fs.existsSync(arquivo(n, k))) faltam.push(`Pack ${n} - Criativo ${k}`);
if (faltam.length) { console.log('FALTAM VÍDEOS:', faltam.join(', ')); process.exit(1); }
for (const [n, p] of Object.entries(PACKS)) for (const t of p.titulos) if (t.length > 40) { console.log(`título longo no pack ${n}: ${t}`); process.exit(1); }
const targeting = { geo_locations: { countries: ['BR'] }, age_min: 18, age_max: 65, targeting_automation: { advantage_audience: 1 } };
const attribution_spec = [{ event_type: 'CLICK_THROUGH', window_days: 7 }, { event_type: 'VIEW_THROUGH', window_days: 1 }];
console.log('conta', A, '| pixel', PIXEL, '| página', PAGE, '| IG', IG, '| início', INICIO, '| BUDGET (cent. US$/dia)', BUDGET || '(dry)', '(CBO) | link', LINK);

// 1) vídeos
const videoId = {};
for (const n of [1, 2, 3]) for (const k of KS) {
  videoId[`${n}-${k}`] = await uma(`video:${n}-${k}`, async () => {
    const fd = new FormData();
    fd.append('name', `vasos-P${n}-C${k}`);
    fd.append('source', new Blob([fs.readFileSync(arquivo(n, k))]), `vasos-P${n}-C${k}.mp4`);
    return (await api('POST', `${A}/advideos`, fd)).id;
  });
}
if (!DRY) for (const id of Object.values(videoId)) for (let k = 0; k < 150; k++) {
  const s = await api('GET', `${id}?fields=status`); if (s.status?.video_status === 'ready') break; if (s.status?.video_status === 'error') throw new Error('vídeo com erro ' + id); await pausa(5000);
}
if (SO_VIDEOS) { console.log('vídeos prontos'); process.exit(0); }
const capa = async id => DRY ? 'DRY' : (await api('GET', `${id}?fields=picture`)).picture;

/* 3 textos, 3 títulos e 3 descrições num anúncio só (a Meta testa as combinações). 01/11/2026: asset_feed_spec com
   videos/link_urls/ad_formats dá "The link field is required"; o que funciona é o video_data completo (com o 1º texto e o
   link no CTA) no object_story_spec + asset_feed_spec só com bodies/titles/descriptions e optimization_type DEGREES_OF_FREEDOM. */
const criativo = async (n, vid, img, nome) => api('POST', `${A}/adcreatives`, { name: nome, url_tags: UTM,
  object_story_spec: { page_id: PAGE, instagram_user_id: IG, video_data: { video_id: vid, image_url: img, message: PACKS[n].textos[0],
    title: PACKS[n].titulos[0], link_description: PACKS[n].descricoes[0], call_to_action: { type: 'LEARN_MORE', value: { link: LINK } } } },
  asset_feed_spec: { bodies: PACKS[n].textos.map(text => ({ text })), titles: PACKS[n].titulos.map(text => ({ text })),
    descriptions: PACKS[n].descricoes.map(text => ({ text })), optimization_type: 'DEGREES_OF_FREEDOM' } });

/* --trocar-criativos: troca o criativo dos anúncios já criados pelo de 3 textos (os anúncios continuam os mesmos) */
if (process.argv.includes('--trocar-criativos')) {
  for (const n of [1, 2, 3]) for (const k of KS) {
    const ad = P[`ad:${n}-${k}`], vid = videoId[`${n}-${k}`];
    if (!ad || P[`cr3:${n}-${k}`]) continue;
    const cr = await criativo(n, vid, await capa(vid), `ADS${k} P${n} ${TAG}`);
    await api('POST', ad, { creative: { creative_id: cr.id } });
    P[`cr3:${n}-${k}`] = cr.id; salva(); console.log('3 textos no anúncio', `ADS${k} P${n}`, cr.id);
  }
  process.exit(0);
}

// 2) campanha (CBO)
const camp = await uma('camp', async () => (await api('POST', `${A}/campaigns`, { name: `VASOS DE PEDRA - ESCALA ${TAG}`, objective: 'OUTCOME_SALES', status: 'ACTIVE',
  special_ad_categories: [], bid_strategy: 'LOWEST_COST_WITHOUT_CAP', daily_budget: BUDGET })).id);
// 3) 1 conjunto por pack, com os 3 anúncios do pack
for (const n of [1, 2, 3]) {
  const cj = await uma('adset:P' + n, async () => (await api('POST', `${A}/adsets`, {
    name: `PACK P${n} ${TAG}`, campaign_id: camp, status: 'ACTIVE', ...(INICIO ? { start_time: INICIO } : {}), billing_event: 'IMPRESSIONS', optimization_goal: 'OFFSITE_CONVERSIONS',
    promoted_object: { pixel_id: PIXEL, custom_event_type: 'PURCHASE' }, targeting, attribution_spec, ...(MINIMO ? { daily_min_spend_target: MINIMO } : {}) })).id);
  for (const k of KS) {
    await uma(`ad:${n}-${k}`, async () => {
      const vid = videoId[`${n}-${k}`], img = await capa(vid);
      const nome = `ADS${k} P${n} ${TAG}`;
      const cr = await criativo(n, vid, img, nome);
      return (await api('POST', `${A}/ads`, { name: nome, adset_id: cj, creative: { creative_id: cr.id }, status: 'ACTIVE' })).id;
    });
  }
}
console.log(DRY ? 'dry-run terminado' : 'tudo criado');
