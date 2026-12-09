/* ==================== TELAS · VASOS DE PEDRA LUCRATIVOS ==================== */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const reais = (v) => "R$ " + Number(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const sR = (v) => reais(v).replace(",00", "");
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem("vasos_" + k)) ?? d; } catch (e) { return d; } };
const gravar = (k, v) => { try { localStorage.setItem("vasos_" + k, JSON.stringify(v)); } catch (e) {} };
const ir = (r) => { location.hash = "#/" + r; };
const copos = (n) => (n < 1 ? String(n).replace(".", ",") : String(n).replace(".", ",")) + (n === 1 ? " copo" : " copos");

/* ---------- desenho do vaso (SVG feito por código; some quando chega a foto do Codex) ---------- */
const SIL = {
  ondulado: { p: ["M18,40 Q26,30 34,40 T50,38 T66,40 T82,38 C88,70 78,104 64,110 L36,110 C22,104 12,70 18,40Z"], b: [50, 39, 31, 5] },
  bolha: { p: ["M30,40 L70,40 C92,50 92,100 70,110 L30,110 C8,100 8,50 30,40Z"], b: [50, 40, 20, 4] },
  grego: { p: ["M38,14 L62,14 L60,24 C84,34 86,72 70,98 L66,110 L34,110 L30,98 C14,72 16,34 40,24Z"], b: [50, 14, 12, 3] },
  cilindro: { p: ["M28,22 L72,22 L72,110 L28,110Z"], b: [50, 22, 22, 4] },
  duplo: { p: ["M6,66 C6,104 22,112 34,110 L66,110 C78,112 94,104 94,66 L72,64 C66,72 56,74 50,70 C44,74 34,72 28,64Z"], b: [[30, 65, 14, 3.2], [70, 65, 14, 3.2]] },
  moringa: { p: ["M42,18 L58,18 L58,32 C90,42 92,98 66,110 L34,110 C8,98 10,42 42,32Z"], b: [50, 18, 8, 2.5] },
  garrafa: { p: ["M30,10 L70,10 L70,110 L30,110Z"], b: [50, 10, 9, 2.5] },
  esfera: { p: ["M42,34 L58,34 C86,42 90,98 64,110 L36,110 C10,98 14,42 42,34Z"], b: [50, 34, 8, 2.5] },
  alcas: { p: ["M28,32 L72,32 C76,70 72,100 66,110 L34,110 C28,100 24,70 28,32Z"], b: [50, 32, 22, 4], alca: true },
  mini: { p: ["M36,74 L64,74 L61,110 L39,110Z"], b: [50, 74, 14, 3] },
  cubo: { p: ["M28,62 L72,62 L72,110 L28,110Z"], b: [50, 62, 16, 3] },
  torcido: { p: ["M32,24 L68,24 C70,60 72,90 76,110 L24,110 C28,90 30,60 32,24Z"], b: [50, 24, 18, 3.5], tor: true },
  pealto: { p: ["M12,18 L88,18 C86,42 70,56 57,58 L57,92 L72,101 L72,110 L28,110 L28,101 L43,92 L43,58 C30,56 14,42 12,18Z"], b: [50, 18, 38, 5] },
  canelado: { p: ["M30,28 L70,28 L67,110 L33,110Z"], b: [50, 28, 20, 4], can: true },
  gota: { p: ["M26,20 L74,20 C76,60 62,98 56,110 L44,110 C38,98 24,60 26,20Z"], b: [50, 20, 24, 4] },
  ovo: { p: ["M24,54 L76,54 C80,86 68,110 50,110 C32,110 20,86 24,54Z"], b: [50, 54, 26, 4] },
  largo: { p: ["M6,72 L94,72 C92,96 80,110 68,110 L32,110 C20,110 8,96 6,72Z"], b: [50, 72, 44, 5] },
  escultura: { p: ["M50,22 C76,22 94,42 94,66 C94,92 76,106 62,108 L62,112 L38,112 L38,108 C24,106 6,92 6,66 C6,42 24,22 50,22Z"], b: [50, 24, 7, 2.2] },
  jarro: { p: ["M32,28 L62,28 L76,20 L70,34 C80,54 78,96 66,110 L34,110 C22,96 22,54 32,34Z"], b: [48, 28, 15, 3] },
  trio: { p: ["M6,24 L34,24 L34,110 L6,110Z", "M38,52 L64,52 L64,110 L38,110Z", "M68,76 L94,76 L94,110 L68,110Z"], b: [[20, 24, 14, 3], [51, 52, 13, 3], [81, 76, 13, 3]], cores: ["offwhite", "areia", "terracota"] }
};
let _sv = 0;
function textura(acabId, corId, veioId, k) {
  const c = cor(corId).hex, v = veioId ? cor(veioId).hex : "#3B3936";
  const r = (i, m) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1 * m;
  if (acabId === "travertino") return Array.from({ length: 9 }, (_, i) => `<path d="M0,${16 + i * 11} Q50,${12 + i * 11 + r(i, 6)} 100,${16 + i * 11}" stroke="#00000014" stroke-width="1.4" fill="none"/>`).join("")
    + Array.from({ length: 26 }, (_, i) => `<ellipse cx="${r(i + 3, 100)}" cy="${r(i + 7, 110) + 8}" rx="${1 + r(i, 2.2)}" ry="${0.6 + r(i + 1, 1)}" fill="#00000026"/>`).join("");
  if (acabId === "marmore") return Array.from({ length: 4 }, (_, i) => `<path d="M${-10 + i * 30},0 C${20 + r(i, 30)},${30 + r(i + 1, 20)} ${r(i + 2, 80)},${70} ${30 + i * 20},120" stroke="${v}" stroke-opacity=".55" stroke-width="${0.8 + r(i, 1.6)}" fill="none"/>`).join("")
    + Array.from({ length: 3 }, (_, i) => `<path d="M${r(i + 5, 100)},${10 + i * 30} q15,10 8,30" stroke="${v}" stroke-opacity=".35" stroke-width=".6" fill="none"/>`).join("");
  if (acabId === "granilite") { const pal = ["#B86A45", "#3F5E66", "#C9A24E", "#45423E", "#9DAE93", "#D4A699"]; return Array.from({ length: 70 }, (_, i) => `<path d="M${r(i, 100)},${r(i + 9, 112)} l${1 + r(i + 2, 3)},${r(i + 4, 2.5)} l${-r(i + 6, 2)},${1 + r(i + 8, 2.5)}Z" fill="${pal[i % pal.length]}" fill-opacity=".85"/>`).join(""); }
  return `<rect width="100" height="120" fill="url(#ps${k})"/>`;
}
function vasoSVG(v, tam) {
  const s = SIL[v.d], k = ++_sv;
  const corDe = (i) => (s.cores ? s.cores[i] : v.cor);
  const bocas = Array.isArray(s.b[0]) ? s.b : [s.b];
  const corpo = s.p.map((p, i) => {
    const cc = cor(corDe(i)).hex, ac = s.cores ? ["marmore", "travertino", "pedrasabao"][i] : v.acab;
    return `<clipPath id="c${k}_${i}"><path d="${p}"/></clipPath>
      <path d="${p}" fill="${cc}"/>
      <g clip-path="url(#c${k}_${i})">${textura(ac, corDe(i), v.veio, k + i)}<rect x="0" y="0" width="100" height="120" fill="url(#lz${k})"/></g>
      <path d="${p}" fill="none" stroke="#00000022" stroke-width="1"/>`;
  }).join("");
  const extra = (s.alca ? `<path d="M28,40 C12,40 12,62 27,62" stroke="#B89466" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M72,40 C88,40 88,62 73,62" stroke="#B89466" stroke-width="3.4" fill="none" stroke-linecap="round"/>` : "")
    + (s.tor ? `<g clip-path="url(#c${k}_0)">${Array.from({ length: 8 }, (_, i) => `<path d="M${10 + i * 12},20 C${30 + i * 12},50 ${i * 12 - 4},80 ${20 + i * 12},115" stroke="#00000020" stroke-width="2.2" fill="none"/>`).join("")}</g>` : "")
    + (s.can ? `<g clip-path="url(#c${k}_0)">${Array.from({ length: 9 }, (_, i) => `<path d="M${32 + i * 4.4},28 L${33.5 + i * 4},110" stroke="#0000001c" stroke-width="1.6"/>`).join("")}</g>` : "");
  const sombra = `<ellipse cx="50" cy="113" rx="${v.d === "trio" ? 48 : 40}" ry="4" fill="#00000018"/>`;
  return `<svg viewBox="0 0 100 120" width="${tam || 110}" height="${Math.round((tam || 110) * 1.2)}" aria-hidden="true">
    <defs><linearGradient id="lz${k}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
    <linearGradient id="ps${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient></defs>
    ${sombra}${corpo}${extra}
    ${bocas.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2E221899"/>`).join("")}
  </svg>`;
}
const fotoVaso = (v) => FOTOS_CODEX["demo-" + (VASOS.indexOf(v) + 1)];
function arteVaso(v, tam) {
  const f = fotoVaso(v);
  return f ? `<img class="foto-vaso" src="${f}" alt="${esc(v.n)}" loading="lazy" width="${tam}" height="${tam}">` : vasoSVG(v, tam);
}

/* ---------- pedaços ---------- */
function topo(eyebrow, titulo, texto, voltar) {
  return `${voltar ? `<button class="voltar" onclick="history.length>1?history.back():ir('home')">← Voltar</button>` : ""}
  <div class="eyebrow">${eyebrow}</div><h1 class="h1">${titulo}</h1>${texto ? `<p class="lead">${texto}</p>` : ""}`;
}
function video(v) {
  const url = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${v.start ? "&start=" + v.start : ""}`;
  return `<div class="video">
    <button class="video-capa" onclick="this.outerHTML='<iframe src=&quot;${url}&quot; allow=&quot;autoplay; encrypted-media; fullscreen&quot; allowfullscreen title=&quot;vídeo&quot;></iframe>'" aria-label="Assistir o vídeo">
      <img src="${YT_THUMB(v.id)}" alt="" loading="lazy" width="320" height="180" onerror="this.style.visibility='hidden'"><span class="play">▶</span>
    </button>
    <div class="video-info"><b>${esc(v.titulo)}</b><span>${esc(v.canal)}</span>
    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir no YouTube ↗</a></div>
  </div>`;
}
function checklista(chave, itens) {
  const feito = ler(chave, {});
  return `<ol class="passos">${itens.map((t, i) => `<li class="${feito[i] ? "feito" : ""}" onclick="marca('${chave}',${i})"><span class="n">${i + 1}</span><span class="t">${t}</span><span class="ck">${feito[i] ? "✓" : ""}</span></li>`).join("")}</ol>`;
}
function marca(chave, i) { const f = ler(chave, {}); f[i] = !f[i]; gravar(chave, f); render(true); }
function copiar(btn, txt) {
  const fim = () => { btn.textContent = "Copiado ✓"; setTimeout(() => (btn.textContent = "Copiar"), 1600); };
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(fim, fim); else { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); fim(); }
}
const BONUS = [
  { n: 1, r: "b/1", t: "O plano de 30 dias para faturar R$ 4.500 no primeiro mês", s: "Dia a dia: quantos vasos fazer, para quem oferecer e quanto cobrar.", e: "📅" },
  { n: 2, r: "b/2", t: "Mais 12 peças de decoração na mesma mistura", s: "Bandeja, porta-vela, incensário, porta-joias, castiçal, saboneteira e mais seis.", e: "🕯️" },
  { n: 3, r: "b/3", t: "Os 5 kits de lembrancinha com orçamento pronto", s: "Chá de bebê, casamento, aniversário, empresa e professores.", e: "🎀" },
  { n: 4, r: "b/4", t: "Os 10 vasos personalizados com nome, letra ou data", s: "Marcados na pedra com carimbo de letrinhas. Vaso com nome vende mais caro.", e: "🔠" },
  { n: 5, r: "b/5", t: "As 25 etiquetas e cartões prontos para imprimir", s: "Selo feito à mão, etiqueta de presente, cartão de cuidados e cartão fidelidade.", e: "🏷️" },
  { n: 6, r: "b/6", t: "As 20 mensagens prontas para vender no WhatsApp", s: "Status, grupo do bairro, quem perguntou o preço e quem comprou e sumiu.", e: "💬" }
];
const PARTES = [
  { r: "vasos", t: "Os 20 vasos", s: "Cada um com vídeo, a forma que você já tem em casa e o passo a passo escrito", e: "🪴", n: 1 },
  { r: "mistura", t: "A mistura de pó de pedra", s: "Medida em copo, a cura e o que fazer para não rachar", e: "🪨", n: 2 },
  { r: "acabamentos", t: "Os 4 acabamentos de pedra", s: "Travertino, mármore, granilite e pedra-sabão", e: "✨", n: 3 },
  { r: "cores", t: "As 10 cores que mais vendem", s: "Quantas gotas de tinta em cada mistura", e: "🎨", n: 4 },
  { r: "vendas", t: "Custo, preço e a calculadora do mês", s: "Quanto custa cada vaso, o kit de R$ 80 e quanto entra", e: "💰", n: 5 }
];

/* ---------- INÍCIO ---------- */
function telaHome() {
  return `<section class="hero">
    <div class="eyebrow">VASOS DE PEDRA LUCRATIVOS · ACESSO VITALÍCIO</div>
    <h1 class="h1 grande">20 vasos com cara de pedra.<br><em>Feitos com pó de pedra e cimento branco.</em></h1>
    <p class="lead">Você mistura, enche a forma que já tem em casa e desenforma no outro dia. Com 5 dias de cura, o vaso está pronto para vender.</p>
    ${FOTOS_CODEX.produto ? `<img class="hero-foto" src="${FOTOS_CODEX.produto}" alt="Vasos de Pedra Lucrativos">` : ""}
    <div class="nums"><div><b>20</b><span>vasos</span></div><div><b>4</b><span>acabamentos</span></div><div><b>R$ 50</b><span>cada vaso</span></div></div>
    <div class="vitrine">${VASOS.slice(0, 8).map((v) => `<button onclick="ir('v/${v.id}')" aria-label="${esc(v.n)}">${arteVaso(v, 58)}</button>`).join("")}</div>
  </section>
  ${isStandalone() ? "" : `<button class="instalar-card" onclick="abrirInstalar()"><span class="ic">📲</span><div><b>Instale o app no celular</b><small>Fica com ícone na tela, como um aplicativo. Leva 30 segundos.</small></div><i>Instalar</i></button>`}
  <section class="comece" onclick="ir('mistura')">
    <span class="selo">★ COMECE POR AQUI</span>
    <h2>A mistura de pó de pedra</h2>
    <p>Antes do primeiro vaso: a medida em copo, o ponto certo, a cura e o que fazer para não rachar.</p>
    <button class="btn">Ver a mistura →</button>
  </section>
  <div class="atalhos">
    <button class="atalho" onclick="ir('compras')"><span>🛒</span><div><b>Lista de compras: o kit de R$ 80</b><small>Cimento, pó de pedra, tinta e resina, e onde achar o pó de graça</small></div><i>→</i></button>
    <button class="atalho" onclick="ir('vendas')"><span>💰</span><div><b>Calculadora e planilha de vendas</b><small>Quanto custa cada vaso, quanto entra no mês, seus pedidos</small></div><i>→</i></button>
  </div>
  <div class="aviso"><b>⚠️ Vaso de pedra não segura água sozinho.</b> Para flor seca e capim-dos-pampas, está pronto. Para planta de verdade, passe 3 demãos de resina por dentro e use um vasinho de plástico dentro. <a href="#/mistura">Veja como →</a></div>
  <h3 class="sec">O QUE VOCÊ RECEBEU · 5 PARTES</h3>
  <div class="grade-partes">${PARTES.map((p) => `<button class="parte" onclick="ir('${p.r}')"><span class="pn">PARTE ${p.n}</span><span class="pe">${p.e}</span><b>${p.t}</b><small>${p.s}</small></button>`).join("")}</div>
  <h3 class="sec">OS 6 BÔNUS DO SEU ACESSO</h3>
  <div class="lista-bonus">${BONUS.map(cardBonus).join("")}</div>
  ${expert()}`;
}
function cardBonus(b) {
  const capa = FOTOS_CODEX["bonus-" + b.n];
  return `<button class="bonus" onclick="ir('${b.r}')">${capa ? `<img class="bcapa" src="${capa}" alt="" loading="lazy">` : `<span class="be">${b.e}</span>`}<div><span class="bn">BÔNUS ${b.n}</span><b>${b.t}</b><small>${b.s}</small></div><i>→</i></button>`;
}
function expert() {
  return `<div class="expert"><img src="${EXPERT_IMG}" alt="Fernanda" loading="lazy" onerror="this.remove()">
    <div><div class="eyebrow">QUEM ESTÁ POR TRÁS</div><h3>Fernanda</h3>
    <p>Depois das flores de sabonete e das pastilhas, comecei a fazer os vasos de pó de pedra. Quem vê na minha sala pergunta de que loja é, e as clientes encomendam para dar de presente. Coloquei aqui o que eu faço no dia a dia, do jeito que eu faço.</p></div></div>`;
}

/* ---------- OS 20 VASOS ---------- */
function telaVasos() {
  const filtro = ler("filtro", "todos");
  const lista = VASOS.filter((v) => filtro === "todos" || v.acab === filtro);
  return `${topo("PARTE 1", "Os 20 vasos", "Todos na mesma mistura: o que muda é a forma e o acabamento. Cada um tem vídeo, a lista do que usar e o passo a passo escrito. Comece pela Bolha de mármore: é o mais fácil.")}
  <div class="filtros">${[["todos", "Todos"], ...ACABAMENTOS.map((a) => [a.id, a.n])].map(([id, n]) => `<button class="${filtro === id ? "on" : ""}" onclick="gravar('filtro','${id}');render(true)">${n}</button>`).join("")}</div>
  <div class="grade-flores">${lista.map((v) => { const i = VASOS.indexOf(v); return `<button class="card-flor" onclick="ir('v/${v.id}')">
    <div class="cf-arte">${arteVaso(v, 96)}</div><span class="cf-n">${String(i + 1).padStart(2, "0")}</span><b>${esc(v.n)}</b>
    <small>${v.oc} · ${sR(v.preco).replace(" ", "&nbsp;")}</small><small class="cf-a">${acab(v.acab).n}</small>${Object.values(ler("v_" + v.id, {})).filter(Boolean).length >= v.passos.length ? `<span class="feita">✓ feito</span>` : ""}</button>`; }).join("")}</div>`;
}
function telaVaso(id) {
  const v = vaso(id); if (!v) return telaVasos();
  const i = VASOS.indexOf(v), prox = VASOS[(i + 1) % VASOS.length], a = acab(v.acab), c = cor(v.cor);
  const custo = custoVaso(v.copos, v.extra);
  return `${topo("VASO " + (i + 1) + " DE 20", esc(v.n), "", true)}
  <div class="flor-topo"><div class="ft-arte">${arteVaso(v, 150)}</div>
    <div class="chips"><span>📍 ${v.oc}</span><span>📏 ${v.alt} cm</span><span>${a.e} ${a.n}</span><span>🎨 ${c.n}${v.veio ? " com veio " + cor(v.veio).n.toLowerCase() : ""}</span><span>🪨 ${copos(v.copos)} de mistura</span><span>💰 custa ${reais(custo)}</span><span>🏷️ vende por ${sR(v.preco)}</span></div></div>
  <h3 class="sec">A FORMA (O QUE VOCÊ JÁ TEM EM CASA)</h3>
  <div class="forma2"><div><small>Forma (por fora)</small><b>${v.forma}</b></div><div><small>Contramolde (no meio)</small><b>${v.contra}</b></div></div>
  <h3 class="sec">O VÍDEO</h3>${video(V[v.video])}
  <p class="nota">O vídeo mostra a técnica com outra forma ou outra cor. As medidas e a forma deste vaso estão escritas aqui embaixo, passo a passo.</p>
  <h3 class="sec">O QUE USAR</h3>
  <ul class="mat">${v.usar.map((u) => `<li>${u}</li>`).join("")}</ul>
  <h3 class="sec">PASSO A PASSO POR ESCRITO <small>toque para marcar</small></h3>${checklista("v_" + v.id, v.passos)}
  <div class="caixa"><b>Acabamento ${a.n.toLowerCase()}:</b> ${a.s.toLowerCase()}. <a href="#/acabamentos">Ver como fazer →</a> · <b>Cura:</b> 5 dias no saco plástico, borrifando água, antes de lixar e vender. <a href="#/mistura">Ver a cura →</a></div>
  <div class="dica"><b>💡 Dica de venda</b><p>${v.dica}</p></div>
  <div class="erro"><b>⚠️ O erro mais comum deste vaso</b><p>${v.erro}</p></div>
  <button class="btn largo" onclick="ir('v/${prox.id}')">Próximo: ${esc(prox.n)} →</button>`;
}

/* ---------- A MISTURA ---------- */
function telaMistura() {
  return `${topo("PARTE 2", "A mistura de pó de pedra", "Uma mistura só serve para os 20 vasos. Leia uma vez, faça o primeiro e depois é sempre igual. Tudo medido em copo: um copo descartável de 200 ml.", true)}
  <div class="ponto">${MISTURA.ponto.map((p) => `<div><b>${p.b}</b><span>${p.s}</span></div>`).join("")}</div>
  <h3 class="sec">O LOTE DE 10 VASOS PEQUENOS</h3><ul class="mat">${MISTURA.lote.map((x) => `<li>${x}</li>`).join("")}</ul>
  <p class="nota">Para um vaso só, use a mesma conta menor: <b>meio copo de cimento + 1 copo de pó de pedra</b>. A regra nunca muda: 1 de cimento para 2 de pó.</p>
  <h3 class="sec">O VÍDEO: A MISTURA DE 1 PARA 2</h3>${video(V.valdemir)}
  <h3 class="sec">POR ESCRITO <small>toque para marcar</small></h3>
  ${checklista("mistura", MISTURA.passos.map((p) => `<b>${p.t}.</b> ${p.x}`))}
  <h3 class="sec">A CURA: OS 5 DIAS QUE DEIXAM O VASO FORTE</h3>${checklista("cura", CURA)}
  <h3 class="sec">VEJA: DA FORMA À RESINA, COM A CURA</h3>${video(V.amelia)}
  <h3 class="sec">ONDE ACHAR PÓ DE PEDRA BARATO OU DE GRAÇA</h3>
  <div class="combos">
    <div class="combo"><div class="pe-ic">🏭</div><div><b>1. Marmoraria do bairro</b><span>É o pó que sobra quando eles cortam pia e piso de mármore e granito. Muitas dão de graça, porque teriam que pagar para jogar fora.</span><small>Leve um balde com tampa e peça "o pó branco e fininho do corte, seco". Volte toda semana: vira parceria.</small></div></div>
    <div class="combo"><div class="pe-ic">🧱</div><div><b>2. Loja de material de construção</b><span>Peça "pó de mármore" ou "mármore moído". Sai barato, uns R$ 2 o quilo.</span><small>Se não tiver, peça "pó de pedra branco" ou "pó de calcário".</small></div></div>
    <div class="combo"><div class="pe-ic">📦</div><div><b>3. Internet</b><span>Procure "pó de mármore" no Mercado Livre ou na Shopee. Compare o frete: pó é pesado.</span><small>Vale para quem não tem marmoraria perto.</small></div></div>
  </div>
  <div class="caixa"><b>Peça pó branco.</b> O pó de granito escuro deixa a mistura acinzentada: serve para cinza pedra e preto grafite, mas não para off-white e areia. <b>Sempre peneire:</b> pó de marmoraria vem com pedrinhas e lasca.</div>
  <h3 class="sec">DEU ERRADO? O CONSERTO</h3>
  <div class="problemas">${PROBLEMAS.map((p) => `<details><summary>${p.p}</summary><p>${p.s}</p></details>`).join("")}</div>
  <h3 class="sec">VEJA: COMO IMPERMEABILIZAR (PARA PLANTA DE VERDADE)</h3>${video(V.impermeabilizar)}
  <h3 class="sec">O CARTÃO DE CUIDADOS PARA A CLIENTE</h3>
  <div class="msg"><pre>${esc(CUIDADOS)}</pre><button class="btn peq" onclick="copiar(this, CUIDADOS)">Copiar</button></div>
  <div class="caixa"><b>Segurança:</b> luva e máscara sempre que mexer com cimento e pó. Se cair no olho, lave com bastante água. Guarde o cimento fechado, longe de umidade e de criança.</div>
  <button class="btn largo" onclick="ir('v/bolha')">Agora faça a Bolha de mármore →</button>`;
}

/* ---------- 4 ACABAMENTOS ---------- */
function telaAcabamentos() {
  return `${topo("PARTE 3", "Os 4 acabamentos de pedra", "A mesma mistura vira quatro pedras diferentes. O que muda é um detalhe na hora de misturar e na hora de lixar.", true)}
  ${ACABAMENTOS.map((a, i) => { const usam = VASOS.filter((v) => v.acab === a.id); return `<div class="acab">
    <div class="acab-t"><div class="acab-arte">${vasoSVG({ d: "bolha", acab: a.id, cor: a.cor, veio: a.id === "marmore" ? "preto" : null }, 74)}</div><div><span class="bn">ACABAMENTO ${i + 1}</span><b>${a.n}</b><small>${a.s}</small></div></div>
    ${checklista("ac_" + a.id, a.como)}
    <div class="dica"><b>💡 Dica</b><p>${a.dica}</p></div>
    <p class="usam">Vasos neste acabamento: ${usam.map((v) => `<a href="#/v/${v.id}">${esc(v.n)}</a>`).join(", ")}.</p>
    ${video(V[a.video])}</div>`; }).join("")}
  <div class="caixa"><b>Resina ou cera?</b> Travertino, mármore e granilite levam resina acrílica à base de água (2 ou 3 demãos, 4 horas entre elas). Pedra-sabão leva cera incolor em pasta, esfregada com pano: fica fosca e macia.</div>`;
}

/* ---------- 10 CORES ---------- */
function telaCores() {
  return `${topo("PARTE 4", "As 10 cores que mais vendem", "Gotas de tinta líquida para cimento (tipo xadrez) para <b>uma mistura de 3 copos</b> (1 de cimento + 2 de pó). Para o lote de 10 vasos, multiplique por 4.", true)}
  <div class="cores">${CORES.map((c, i) => { const usam = VASOS.filter((v) => v.cor === c.id || v.veio === c.id); return `<div class="corc"><span class="amostra" style="background:${c.hex}"></span><div><b>${i + 1}. ${c.n}</b><span class="gt">${c.gotas}</span><small>${c.pra}</small>
    ${usam.length ? `<span class="usam">Vasos: ${usam.map((v) => `<a href="#/v/${v.id}">${esc(v.n)}</a>`).join(", ")}</span>` : ""}</div></div>`; }).join("")}</div>
  <div class="caixa"><b>A cor seca mais clara:</b> o cimento clareia uns 2 tons quando seca. Faça um vasinho de teste (um copinho) com cada cor nova e anote as gotas que deram certo.<br><b>Tinta em pó (pó xadrez):</b> mistura no seco, antes da água. Pinta mais forte: comece com meia colher de chá.<br><b>Nunca passe de 10% de tinta:</b> tinta demais enfraquece o vaso.</div>
  <h3 class="sec">VEJA: CONTANDO AS GOTAS PARA ACERTAR O TOM</h3>${video(V.mesclado)}`;
}

/* ---------- LISTA DE COMPRAS ---------- */
function telaCompras() {
  const feito = ler("compras", {});
  let total = 0, casa = 0; COMPRAS.forEach((g) => g.it.forEach((x) => (x.casa ? (casa += x.p) : (total += x.p))));
  return `${topo("LISTA DE COMPRAS", "O kit para começar", "O que comprar e onde. Os preços mudam: confira na hora de comprar.", true)}
  <div class="total">Para começar: <b>uns ${sR(Math.round(total / 5) * 5)}</b> <small>(com o pó de pedra de graça na marmoraria). Os 3 primeiros vasos vendidos já pagam o kit. Os itens marcados "pode já ter em casa" somam mais ${sR(casa)} se precisar comprar.</small></div>
  ${COMPRAS.map((g) => `<h3 class="sec">${g.g.toUpperCase()}</h3><div class="compras">${g.it.map((x) => {
    const k = x.n; return `<label class="item ${feito[k] ? "feito" : ""}"><input type="checkbox" ${feito[k] ? "checked" : ""} onchange="marcaCompra('${esc(k).replace(/'/g, "\\'")}')">
      <div><b>${x.n}</b>${x.casa ? `<em class="casa">pode já ter em casa</em>` : ""}<span>${x.onde}</span>${x.q ? `<small>${x.q}</small>` : ""}${x.fonte ? `<em>Fonte: ${x.fonte}</em>` : ""}</div><strong>${x.p ? sR(x.p) : "grátis"}</strong></label>`;
  }).join("")}</div>`).join("")}
  <p class="nota">Cimento: peça sempre o <b>cimento branco estrutural</b>. O "cimento branco" de rejunte (o pacotinho de 1 kg) não serve: o vaso esfarela.</p>`;
}
function marcaCompra(k) { const f = ler("compras", {}); f[k] = !f[k]; gravar("compras", f); render(true); }

/* ---------- VENDAS: calculadora + custo + planilha ---------- */
function contaMes(c) { const n = c.dia * DIAS_MES, fat = n * c.preco, custo = n * CUSTO_PAG; return { n, fat, custo, lucro: fat - custo }; }
function telaVendas() {
  const c = ler("calc", { dia: 3, preco: PRECO_PAG });
  const m = contaMes(c);
  const ped = ler("pedidos", []);
  const tot = ped.reduce((a, p) => a + Number(p.v || 0), 0), pago = ped.filter((p) => p.pago).reduce((a, p) => a + Number(p.v || 0), 0), qtd = ped.reduce((a, p) => a + Number(p.q || 0), 0);
  return `${topo("PARTE 5", "Custo, preço e a calculadora do mês", "Mexa nas duas bolinhas e veja quanto entra no mês. Na conta, cada vaso custa cerca de R$ 6 para fazer.")}
  <div class="calc">
    <label>Vasos vendidos por dia <b id="vDia">${c.dia}</b><input type="range" min="1" max="10" value="${c.dia}" oninput="setCalc('dia',this.value)"></label>
    <label>Preço de cada vaso <b id="vPreco">${sR(c.preco)}</b><input type="range" min="15" max="90" step="5" value="${c.preco}" oninput="setCalc('preco',this.value)"></label>
    <div class="res"><span>Entra no mês</span><b id="vFat">${sR(m.fat)}</b><small id="vDet">${m.n} vasos × ${sR(c.preco)} · sobram ${sR(m.lucro)} depois de ${sR(m.custo)} de custo</small></div>
  </div>
  <p class="nota">São valores de exemplo, não garantia de ganho. A conta começa no vaso de R$ 50, mas tem modelo que chega a R$ 90 (Pé alto e Escultura) e o Trio sai por R$ 140.</p>
  <h3 class="sec">QUANTO CUSTA CADA VASO</h3>
  <table class="tabela"><tr><th>Vaso</th><th>Custo</th><th>Embalado</th><th>Vende</th></tr>
  ${VASOS.map((v) => { const cu = custoVaso(v.copos, v.extra); return `<tr><td><a href="#/v/${v.id}">${esc(v.n)}</a></td><td>${reais(cu)}</td><td>${reais(cu + EMB)}</td><td>${sR(v.preco)}</td></tr>`; }).join("")}</table>
  <p class="nota">Conta: 1 copo de mistura seca custa uns ${reais(CUSTO_COPO)} (cimento branco estrutural a uns R$ 5 o quilo e pó de pedra a R$ 2 o quilo; de graça na marmoraria, fica ainda mais barato). Mais R$ 0,50 de tinta e R$ 0,90 de resina, lixa e vaselina por vaso. Cordas, arames e suculentas entram no vaso que usa. Etiqueta, papel de seda e ráfia somam mais ${reais(EMB)} (coluna "Embalado"). A calculadora usa R$ 6 por vaso, a conta da página.</p>
  <h3 class="sec">PLANILHA DE PEDIDOS</h3>
  <div class="resumo"><div><b>${qtd}</b><span>vasos</span></div><div><b>${sR(tot)}</b><span>vendido</span></div><div><b>${sR(pago)}</b><span>já no Pix</span></div></div>
  <form class="novo" onsubmit="addPedido(event)"><input name="c" placeholder="Cliente" required><input name="f" placeholder="Vaso e cor"><input name="q" type="number" min="1" value="1" aria-label="Quantidade"><input name="v" type="number" min="0" step="0.01" placeholder="Valor R$" required><button class="btn">Anotar</button></form>
  ${ped.length ? `<div class="pedidos">${ped.map((p, i) => `<div class="ped"><div><b>${esc(p.c)}</b><span>${esc(p.f || "")} · ${p.q} un · ${reais(p.v)}</span></div>
    <button class="tg ${p.pago ? "on" : ""}" onclick="togPed(${i},'pago')">${p.pago ? "Pago ✓" : "Pago?"}</button><button class="tg ${p.ent ? "on" : ""}" onclick="togPed(${i},'ent')">${p.ent ? "Entregue ✓" : "Entregue?"}</button><button class="x" onclick="delPed(${i})" aria-label="Apagar">✕</button></div>`).join("")}</div>`
    : `<p class="vazio">Nenhum pedido ainda. Poste o primeiro status (bônus 6) e anote aqui o primeiro pedido.</p>`}`;
}
function setCalc(k, v) {
  const c = ler("calc", { dia: 3, preco: PRECO_PAG }); c[k] = Number(v); gravar("calc", c);
  const m = contaMes(c);
  $("#vDia").textContent = c.dia; $("#vPreco").textContent = sR(c.preco); $("#vFat").textContent = sR(m.fat);
  $("#vDet").textContent = `${m.n} vasos × ${sR(c.preco)} · sobram ${sR(m.lucro)} depois de ${sR(m.custo)} de custo`;
}
function addPedido(e) { e.preventDefault(); const d = new FormData(e.target); const p = ler("pedidos", []); p.unshift({ c: d.get("c"), f: d.get("f"), q: Number(d.get("q") || 1), v: Number(d.get("v") || 0) }); gravar("pedidos", p); render(true); }
function togPed(i, k) { const p = ler("pedidos", []); p[i][k] = !p[i][k]; gravar("pedidos", p); render(true); }
function delPed(i) { if (!confirm("Apagar este pedido?")) return; const p = ler("pedidos", []); p.splice(i, 1); gravar("pedidos", p); render(true); }

/* ---------- ETIQUETAS E CARTÕES (bônus 5) ---------- */
function marca_() { return ler("marca", { nome: "Seu nome aqui", zap: "(00) 00000-0000" }); }
function arteSelo(c) { const m = marca_(); return `<div class="arte etq" style="--c:#7A3B1D"><span class="sw" style="background:${c.hex}"></span><b>Vaso de pedra</b><small>${esc(c.n)} · feito à mão com pó de pedra</small><em>Cada peça é única.</em><i>${esc(m.nome)} · ${esc(m.zap)}</i></div>`; }
function arteTag(t) { const m = marca_(); return `<div class="arte tagp" style="--c:${t.c}"><span class="furo"></span><b>${esc(t.t)}</b><i>${esc(m.nome)}</i></div>`; }
function arteCuidado(a) { const m = marca_(); const extra = a.id === "pedrasabao" ? "Acabamento com cera: se perder o brilho suave, passe um pouquinho de cera incolor com um pano." : a.id === "travertino" ? "Os furinhos são da pedra travertino: não é defeito." : a.id === "granilite" ? "As pedrinhas são parte da peça: cada vaso sai com um desenho." : "Os veios do mármore nunca saem iguais: o seu é único."; return `<div class="arte rot" style="--c:#5E6B4E"><small>CUIDADOS · ${a.n.toUpperCase()}</small><b>Seu vaso de pedra</b><em>Limpe com pano seco. Para planta de verdade, use um vasinho por dentro. ${extra}</em><i>${esc(m.nome)} · ${esc(m.zap)}</i></div>`; }
function arteFid(f) {
  const m = marca_();
  return `<div class="arte fid" style="--c:${f.c};--c2:${f.c2}"><b>Cartão fidelidade</b><small>A cada vaso, um carimbo. No 5º, você ganha um mini vaso!</small>
    <div class="selos">${[1, 2, 3, 4, 5].map((n) => `<span>${n === 5 ? "🎁" : n}</span>`).join("")}</div><i>${esc(m.nome)} · ${esc(m.zap)}</i></div>`;
}
function todasArtes() {
  return [...CORES.map((c, i) => ({ g: "Selos “feito à mão com pó de pedra”", h: arteSelo(c), k: "s" + i })), ...TAGS.map((t, i) => ({ g: "Etiquetas de presente", h: arteTag(t), k: "t" + i })),
    ...ACABAMENTOS.map((a, i) => ({ g: "Cartões de cuidados do vaso", h: arteCuidado(a), k: "c" + i })), ...FIDELIDADE.map((f, i) => ({ g: "Cartões fidelidade", h: arteFid(f), k: "f" + i }))];
}
function imprimir(k) {
  const a = todasArtes().find((x) => x.k === k); if (!a) return;
  const n = a.g === "Cartões fidelidade" || a.g.startsWith("Cartões de cuidados") ? 8 : a.g === "Etiquetas de presente" ? 12 : 15;
  const w = window.open("", "_blank");
  if (!w) { alert("O celular bloqueou a janela de impressão. Abra o app no Chrome ou no computador para imprimir."); return; }
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Imprimir</title><style>${document.querySelector("style").textContent}
    body{background:#fff;padding:10mm}.folha{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.bottom,.topbar{display:none}@page{size:A4;margin:8mm}</style></head>
    <body><div class="folha">${Array(n).fill(a.h).join("")}</div><script>setTimeout(()=>print(),600)<\/script></body></html>`);
  w.document.close();
}
function salvaMarca(e) { e.preventDefault(); const d = new FormData(e.target); gravar("marca", { nome: d.get("nome") || "Seu nome aqui", zap: d.get("zap") || "" }); render(true); }

/* ---------- BÔNUS ---------- */
function telaBonusLista() { return `${topo("SEUS BÔNUS", "Os 6 bônus", "Tudo o que ajuda a fazer mais peças e a vender os vasos.")}<div class="lista-bonus">${BONUS.map(cardBonus).join("")}</div>`; }
function telaBonus(n) {
  const b = BONUS[n - 1]; if (!b) return telaBonusLista();
  const capa = FOTOS_CODEX["bonus-" + n];
  const cab = topo("BÔNUS " + n, b.t, b.s, true) + (capa ? `<img class="capa-bonus" src="${capa}" alt="" loading="lazy">` : "");
  const prox = n < 6 ? `<button class="btn largo" onclick="ir('b/${n + 1}')">Próximo bônus →</button>` : "";
  if (n === 1) return cab + `<div class="meta">3 vasos por dia × 30 dias = 90 vasos. A R$ 50 cada, são <b>R$ 4.500 no mês</b>. O custo é de uns R$ 540 (R$ 6 por vaso). Sobram uns <b>R$ 3.960</b>. Valores de exemplo: o resultado depende da sua rotina e da sua região.</div>
    <div class="caixa"><b>O segredo do plano é o lote:</b> uma mistura vira 10 vasos, e vaso não estraga. Você faz 2 lotes por semana e sempre tem vaso pronto na prateleira quando o pedido chega.</div>`
    + PLANO.map((s, si) => `<h3 class="sec">${s.s.toUpperCase()}</h3><div class="meta peq">Meta: ${s.meta}</div>${checklista("plano" + si, s.dias.map((d) => `<b>${d[0]}.</b> ${d[1]}`))}`).join("") + prox;
  if (n === 2) return cab + `<p class="txt">As mesmas formas de casa, a mesma mistura e os mesmos acabamentos. Com os 20 vasos, você fecha <b>32 peças</b> na vitrine. Peça pequena gasta pouca mistura: aproveite a sobra de cada lote de vasos.</p>
    <div class="combos">${PECAS.map((p, i) => `<div class="combo"><div class="pe-ic">${p.e}</div><div><b>${i + 1}. ${p.n}</b><span><b class="in">Forma:</b> ${p.forma}</span><span><b class="in">Mistura:</b> ${copos(p.copos)} · <b class="in">Vende:</b> ${sR(p.preco)}</span><small>${p.como}</small></div></div>`).join("")}</div>
    <h3 class="sec">VEJA: BANDEJA COM PÓ DE MÁRMORE</h3>${video(V.bandeja)}
    <h3 class="sec">VEJA: PEÇAS PARA VELA COM POTES DE CASA</h3>${video(V.vela)}
    <h3 class="sec">VEJA: O INCENSÁRIO</h3>${video(V.incenso)}
    <div class="caixa"><b>Kit presente:</b> bandeja + porta-vela + mini vaso, no mesmo acabamento, numa caixa com papel de seda. Vende por R$ 90 a R$ 110.</div>` + prox;
  if (n === 3) return cab + `<p class="txt">Lembrancinha é o Mini vaso (vaso 10) com uma suculenta. Uma mistura de 3 copos faz uns 10 minis, então 50 vasinhos são 5 misturas: dá para fazer em 2 dias. Cada mini custa uns ${reais(MINI_CUSTO)} já com a suculenta.</p>
    ${KITS.map((k, i) => { const custo = (MINI_CUSTO + (k.un > 15 ? 1 : 0) + 0.8) * k.q, tot = k.q * k.un; return `<div class="kitc"><div class="kit-t"><span class="pe-ic">${k.e}</span><div><span class="bn">KIT ${i + 1}</span><b>${k.n}</b></div></div>
      <div class="kit-n"><div><b>${k.q}</b><span>vasinhos</span></div><div><b>${sR(tot)}</b><span>o orçamento</span></div><div><b>${sR(Math.round(tot - custo))}</b><span>sobra</span></div></div>
      <p class="txt peq"><b>Vaso:</b> ${k.vaso}<br><b>Planta:</b> ${k.planta}<br><b>Embalagem:</b> ${k.emb}<br><b>Preço:</b> ${reais(k.un)} cada · pronto em ${k.prazo}</p>
      <div class="msg"><pre>${esc(ORCAMENTO(k))}</pre><button class="btn peq" onclick="copiar(this, ORCAMENTO(KITS[${i}]))">Copiar orçamento</button></div></div>`; }).join("")}
    <h3 class="sec">COMO FAZER 50 SEM CORRER</h3>${checklista("kit50", ["Cobre 50% no pedido e 50% na entrega.", "Faça 5 misturas de 3 copos, uma depois da outra, com 10 copinhos em fila em cada bandeja.", "Desenforme no dia seguinte e coloque todos na cura juntos, num saco plástico grande.", "Lixe e passe a cera em fila, como numa linha de montagem.", "Plante as suculentas 2 dias antes da festa, para chegarem bonitas.", "Imprima as etiquetas com o nome do evento (bônus 5) e embale no mesmo dia."])}` + prox;
  if (n === 4) return cab + `<p class="txt">Vaso com nome não se acha em loja: a cliente não compara preço, e ele vira encomenda. O nome é marcado na pedra com <b>carimbo de letrinhas</b>, com a mistura ainda macia.</p>
    <h3 class="sec">COMO CARIMBAR <small>toque para marcar</small></h3>${checklista("carimbo", CARIMBO)}
    <h3 class="sec">OS 10 PERSONALIZADOS</h3>
    <div class="combos">${PERSONALIZADOS.map((p, i) => `<div class="combo"><div class="pe-ic">${p.e}</div><div><b>${i + 1}. ${p.n}</b><span><b class="in">Vaso:</b> ${p.vaso}</span><span><b class="in">O que escrever:</b> ${p.txt}</span><span><b class="in">Vende:</b> ${sR(p.preco)}</span><small>${p.pra}</small></div></div>`).join("")}</div>
    <div class="caixa"><b>Preço:</b> o personalizado sai de R$ 10 a R$ 20 mais caro que o mesmo vaso sem nome. Peça o nome escrito certinho por mensagem e mande a foto antes de entregar.</div>` + prox;
  if (n === 5) {
    const m = marca_(), artes = todasArtes(), grupos = [...new Set(artes.map((a) => a.g))];
    return cab + `<p class="txt">${artes.length} artes: 10 selos "feito à mão com pó de pedra" (um por cor), 6 etiquetas de presente, 4 cartões de cuidados do vaso (um por acabamento) e 5 cartões fidelidade. Coloque seu nome e WhatsApp uma vez e todas ficam com eles. Toque em Imprimir: sai uma folha A4 cheia.</p>
    <form class="novo marca" onsubmit="salvaMarca(event)"><input name="nome" placeholder="Seu nome ou da sua marca" value="${esc(m.nome === "Seu nome aqui" ? "" : m.nome)}"><input name="zap" placeholder="Seu WhatsApp" value="${esc(m.zap === "(00) 00000-0000" ? "" : m.zap)}"><button class="btn">Colocar nas artes</button></form>
    ${grupos.map((g) => `<h3 class="sec">${g.toUpperCase()}</h3><div class="artes">${artes.filter((a) => a.g === g).map((a) => `<div class="arte-c">${a.h}<button class="btn peq" onclick="imprimir('${a.k}')">Imprimir</button></div>`).join("")}</div>`).join("")}
    <div class="caixa"><b>Como funciona o cartão fidelidade:</b> a cliente leva o cartão junto com o primeiro vaso. A cada vaso comprado, você carimba (ou faz um X com caneta). No 5º, ela ganha um mini vaso. <b>Papel:</b> selo em papel adesivo A4; etiqueta e cartões em papel 180 g.</div>` + prox;
  }
  if (n === 6) {
    const grupos = [...new Set(MENSAGENS.map((x) => x.g))];
    return cab + `<p class="txt">Troque o que está entre [colchetes] e mande. Mensagem curta, foto do vaso logo depois: é o que mais vende.</p>
    ${grupos.map((g) => `<h3 class="sec">${g.toUpperCase()}</h3><div class="msgs">${MENSAGENS.map((x, i) => x.g === g ? `<div class="msg"><b class="mt">${i + 1}. ${x.t}</b><pre>${esc(x.m)}</pre><button class="btn peq" onclick="copiar(this, MENSAGENS[${i}].m)">Copiar</button></div>` : "").join("")}</div>`).join("")}`;
  }
}

/* ---------- INSTALAR (PWA) ---------- */
let pedidoInstalar = null;
const UA = navigator.userAgent || "";
const isIOS = /iphone|ipad|ipod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isInApp = /Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|musical_ly|; wv\)/i.test(UA);
const isSafari = isIOS && /Safari/i.test(UA) && !/CriOS|FxiOS|EdgiOS/i.test(UA);
function isStandalone() { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; }
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; });
window.addEventListener("appinstalled", () => { pedidoInstalar = null; fecharFolha(); render(true); });
async function instalarAgora() { if (!pedidoInstalar) return; pedidoInstalar.prompt(); const c = await pedidoInstalar.userChoice.catch(() => null); pedidoInstalar = null; if (c && c.outcome === "accepted") fecharFolha(); else abrirInstalar(); }
function copiarLink(btn) { const u = location.href.split("#")[0]; copiar(btn, u); }
let abaSO = null;
function abrirInstalar(so) {
  abaSO = so || abaSO || (isIOS ? "ios" : "android");
  const inApp = isInApp ? `<div class="aviso">⚠️ Você abriu pelo navegador de outro aplicativo (Instagram, Facebook, e-mail). Para instalar, abra este link no <b>${isIOS ? "Safari" : "Google Chrome"}</b>: toque nos <b>três pontinhos ⋯</b> e escolha <b>"Abrir no navegador"</b>.<div style="margin-top:10px"><button class="btn peq" onclick="copiarLink(this)">Copiar o link do app</button></div></div>` : "";
  const android = `${pedidoInstalar ? `<div style="text-align:center;margin:6px 0 14px"><button class="btn" onclick="instalarAgora()">📲 Instalar agora</button><p class="nota">Um toque e pronto. Se não aparecer nada, siga os passos abaixo.</p></div>` : ""}
    <ol class="passos"><li><span class="n">1</span><span class="t">Abra este app no <b>Google Chrome</b>.</span></li>
    <li><span class="n">2</span><span class="t">Toque nos <b>três pontinhos ⋮</b> no canto de cima, à direita.</span></li>
    <li><span class="n">3</span><span class="t">Toque em <b>"Instalar app"</b> ou <b>"Adicionar à tela inicial"</b>.</span></li>
    <li><span class="n">4</span><span class="t">Confirme em <b>"Instalar"</b>. O ícone aparece na sua tela, junto com os outros aplicativos.</span></li></ol>`;
  const ios = `${isIOS && !isSafari ? `<div class="aviso">No iPhone, a instalação funciona pelo <b>Safari</b> (a bússola azul). Copie o link e cole no Safari.<div style="margin-top:10px"><button class="btn peq" onclick="copiarLink(this)">Copiar o link do app</button></div></div>` : ""}
    <ol class="passos"><li><span class="n">1</span><span class="t">Abra este app no <b>Safari</b> 🧭.</span></li>
    <li><span class="n">2</span><span class="t">Toque no botão <b>Compartilhar</b> (o quadrado com a setinha para cima), na barra de baixo.</span></li>
    <li><span class="n">3</span><span class="t">Role a lista e toque em <b>"Adicionar à Tela de Início"</b>.</span></li>
    <li><span class="n">4</span><span class="t">Toque em <b>"Adicionar"</b>, no canto de cima. Pronto: o ícone fica na sua tela.</span></li></ol>`;
  $("#folha").innerHTML = `<div class="folha-c"><div class="folha-t"><div><div class="eyebrow">LEVA 30 SEGUNDOS</div><h2>Instale o app no celular</h2></div><button class="x" onclick="fecharFolha()" aria-label="Fechar">✕</button></div>
    ${inApp}<div class="so"><button class="${abaSO === "android" ? "on" : ""}" onclick="abrirInstalar('android')">🤖 Android</button><button class="${abaSO === "ios" ? "on" : ""}" onclick="abrirInstalar('ios')"> iPhone</button></div>
    ${abaSO === "android" ? android : ios}
    <p class="nota">Depois de instalado, é só tocar no ícone para abrir. Os passos que você marcou e seus pedidos ficam salvos no celular.</p></div>`;
  $("#folha").classList.add("aberta");
}
function fecharFolha() { $("#folha").classList.remove("aberta"); }

/* ---------- roteador ---------- */
function render(manter) {
  const y = window.scrollY;
  const r = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  let h;
  if (r[0] === "vasos") h = telaVasos();
  else if (r[0] === "v") h = telaVaso(r[1]);
  else if (r[0] === "mistura") h = telaMistura();
  else if (r[0] === "acabamentos") h = telaAcabamentos();
  else if (r[0] === "cores") h = telaCores();
  else if (r[0] === "compras") h = telaCompras();
  else if (r[0] === "vendas") h = telaVendas();
  else if (r[0] === "bonus") h = telaBonusLista();
  else if (r[0] === "b") h = telaBonus(Number(r[1]));
  else h = telaHome();
  $("#tela").innerHTML = h;
  const aba = { home: "home", vasos: "vasos", v: "vasos", mistura: "mistura", acabamentos: "mistura", cores: "mistura", compras: "vendas", vendas: "vendas", bonus: "bonus", b: "bonus" }[r[0]] || "home";
  document.querySelectorAll("[data-aba]").forEach((b) => b.classList.toggle("on", b.dataset.aba === aba));
  const bi = $("#btnInstalar"); if (bi) bi.style.display = isStandalone() ? "none" : "";
  if (manter) window.scrollTo(0, y);
}
let ultimaRota = "";
window.addEventListener("hashchange", () => { render(); if (location.hash !== ultimaRota) window.scrollTo(0, 0); ultimaRota = location.hash; });
render();
