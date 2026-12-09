/* ==================== TELAS · ORDER BUMPS DO VASOS DE PEDRA LUCRATIVOS (velas no vaso / arranjos de flor seca) ==================== */
/* Adaptado de pastilhas-aromaticas/app/bumps/telas-bump.js. O desenho do vaso é o mesmo do app principal (vasoSVG, colado pelo build),
   com a vela ou as flores secas desenhadas por cima. */
const N = BUMP.itens.length;
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const reais = (v) => "R$ " + Number(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const sR = (v) => reais(v).replace(",00", "");
const CHAVE = "bumpvasos_" + BUMP.slug + "_";
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(CHAVE + k)) ?? d; } catch (e) { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(CHAVE + k, JSON.stringify(v)); } catch (e) {} };
const ir = (r) => { location.hash = "#/" + r; };
const item = (id) => BUMP.itens.find((i) => i.id === id);
const custo = (it) => BUMP.custoItem(it);

/* ---------- desenho: vaso de pedra + vela ou flores secas ---------- */
function bocas(d) { const b = SIL[d].b; return Array.isArray(b[0]) ? b : [b]; }
function desenho(it, tam) {
  let s = vasoSVG(it, tam);
  const bs = bocas(it.d);
  let extra = "";
  if (BUMP.slug === "velas") {
    extra = bs.map(([x, y, rx, ry], i) => {
      const n = it.pavios > 1 && bs.length === 1 ? it.pavios : 1;
      const xs = n === 1 ? [x] : Array.from({ length: n }, (_, k) => x - rx * 0.5 + (rx * k) / (n - 1));
      return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${it.cera || "#F6EFE2"}"/>` + xs.map((xx) =>
        `<path d="M${xx},${y} l0,-5" stroke="#3B2F28" stroke-width="1"/><path d="M${xx},${y - 15} q4,6 0,10 q-4,-4 0,-10Z" fill="#F4A938"/><path d="M${xx},${y - 11} q1.6,3 0,5.5 q-1.6,-2.5 0,-5.5Z" fill="#FFE7A3"/>`).join("");
    }).join("");
  } else {
    const cores = it.flores || ["#E9DCC4"];
    extra = bs.map(([x, y, rx], bi) => {
      const alt = it.alto || 34, n = it.hastes || 7; let g = "";
      for (let k = 0; k < n; k++) {
        const ang = (-0.75 + (1.5 * k) / Math.max(1, n - 1)) * (it.abre || 1);
        const ex = x + Math.sin(ang) * alt * 0.9, ey = y - Math.cos(ang) * alt;
        const c = cores[(k + bi) % cores.length];
        g += `<path d="M${x + (k - n / 2) * (rx / n)},${y} Q${(x + ex) / 2},${y - alt * 0.4} ${ex},${ey}" stroke="#9C8B6E" stroke-width="0.9" fill="none"/>`;
        if (it.tipo === "pluma") g += `<ellipse cx="${ex}" cy="${ey}" rx="4" ry="11" fill="${c}" opacity=".95" transform="rotate(${ang * 57} ${ex} ${ey})"/>`;
        else if (it.tipo === "espiga") g += `<ellipse cx="${ex}" cy="${ey}" rx="1.6" ry="5" fill="${c}" transform="rotate(${ang * 57} ${ex} ${ey})"/>`;
        else if (it.tipo === "folha") g += [0, 4, 8].map((o) => `<circle cx="${ex + Math.sin(ang) * -o}" cy="${ey + o}" r="2.6" fill="${c}"/>`).join("");
        else g += `<circle cx="${ex}" cy="${ey}" r="${2.4 + (k % 3)}" fill="${c}"/>`;
      }
      return g;
    }).join("");
    s = s.replace('viewBox="0 0 100 120"', 'viewBox="0 -36 100 156"').replace(/height="(\d+)"/, (m, h) => `height="${Math.round(h * 1.3)}"`);
  }
  return s.replace("</svg>", extra + "</svg>");
}

/* ---------- pedaços ---------- */
function topo(eyebrow, titulo, texto, voltar) {
  return `${voltar ? `<button class="voltar" onclick="history.length>1?history.back():ir('home')">← Voltar</button>` : ""}<div class="eyebrow">${eyebrow}</div><h1 class="h1">${titulo}</h1>${texto ? `<p class="lead">${texto}</p>` : ""}`;
}
function video(v) {
  const url = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${v.start ? "&start=" + v.start : ""}`;
  return `<div class="video"><button class="video-capa" onclick="this.outerHTML='<iframe src=&quot;${url}&quot; allow=&quot;autoplay; encrypted-media; fullscreen&quot; allowfullscreen title=&quot;vídeo&quot;></iframe>'" aria-label="Assistir o vídeo"><img src="${YT_THUMB(v.id)}" alt="" loading="lazy" width="320" height="180" onerror="this.style.visibility='hidden'"><span class="play">▶</span></button>
    <div class="video-info"><b>${esc(v.titulo)}</b><span>${esc(v.canal)}${v.start ? " · começa em " + Math.floor(v.start / 60) + " min " + (v.start % 60) + " s" : ""}</span><a href="https://www.youtube.com/watch?v=${v.id}${v.start ? "&t=" + v.start + "s" : ""}" target="_blank" rel="noopener">Abrir no YouTube ↗</a></div></div>`;
}
function checklista(chave, itens) {
  const feito = ler(chave, {});
  return `<ol class="passos">${itens.map((t, i) => `<li class="${feito[i] ? "feito" : ""}" onclick="marca('${chave}',${i})"><span class="n">${i + 1}</span><span class="t">${t}</span><span class="ck">${feito[i] ? "✓" : ""}</span></li>`).join("")}</ol>`;
}
function marca(chave, i) { const y = window.scrollY; const f = ler(chave, {}); f[i] = !f[i]; gravar(chave, f); render(); window.scrollTo(0, y); }
function expert() {
  return `<div class="expert"><img src="${EXPERT_IMG}" alt="Fernanda" loading="lazy" onerror="this.remove()"><div><div class="eyebrow">QUEM ESTÁ POR TRÁS</div><h3>Fernanda</h3>
    <p>${BUMP.expert}</p></div></div>`;
}

/* ---------- telas ---------- */
function telaHome() {
  return `<section class="hero"><div class="eyebrow">BÔNUS DO VASOS DE PEDRA LUCRATIVOS</div>
    <h1 class="h1 grande">${BUMP.titulo}</h1><p class="lead">${BUMP.intro}</p>
    <div class="nums"><div><b>${N}</b><span>${BUMP.palavra}</span></div><div><b>${sR(Math.round(Math.min(...BUMP.itens.map(custo))))}</b><span>custo a partir de</span></div><div><b>${sR(Math.max(...BUMP.itens.map((i) => i.preco)))}</b><span>vende por até</span></div></div>
    <div class="vitrine">${BUMP.itens.slice(0, 8).map((i) => `<button onclick="ir('item/${i.id}')" aria-label="${esc(i.nome)}">${desenho(i, 58)}</button>`).join("")}</div></section>
  <section class="comece" onclick="ir('antes')"><span class="selo">★ COMECE POR AQUI</span><h2>${BUMP.antes.titulo}</h2><p>${BUMP.antes.chamada}</p><button class="btn">Ver o passo a passo →</button></section>
  ${BUMP.alerta ? `<div class="aviso">${BUMP.alerta}</div>` : ""}
  <h3 class="sec">OS ${N} ${BUMP.palavra.toUpperCase()}</h3>${grade()}
  ${expert()}`;
}
function grade() {
  return `<div class="grade-flores">${BUMP.itens.map((it, i) => `<button class="card-flor" onclick="ir('item/${it.id}')"><div class="cf-arte">${desenho(it, 96)}</div><span class="cf-n">${String(i + 1).padStart(2, "0")}</span><b>${esc(it.nome)}</b><small>${it.uso} · vende por ${sR(it.preco).replace(" ", "&nbsp;")}</small>${Object.values(ler("item_" + it.id, {})).filter(Boolean).length >= it.passos.length ? `<span class="feita">✓ feito</span>` : ""}</button>`).join("")}</div>`;
}
function telaLista() { return topo("OS " + N + " " + BUMP.palavra.toUpperCase(), BUMP.titulo, BUMP.listaTexto) + grade(); }
function telaAntes() {
  const a = BUMP.antes;
  return `${topo("COMECE POR AQUI", a.titulo, a.aviso, true)}
  <h3 class="sec">O VÍDEO</h3>${video(a.video)}
  <h3 class="sec">O QUE VOCÊ PRECISA</h3><ul class="mat">${a.materiais.map((m) => `<li>${m}</li>`).join("")}</ul>
  <h3 class="sec">POR ESCRITO <small>toque para marcar</small></h3>${checklista("antes", a.passos.map((p) => `<b>${p.t}.</b> ${p.x}`))}
  ${(BUMP.extras || []).map((x) => `<h3 class="sec">${x.titulo.toUpperCase()}</h3>${x.video ? video(x.video) : ""}<div class="caixa">${x.texto}</div>`).join("")}
  <button class="btn largo" onclick="ir('item/${BUMP.itens[0].id}')">Agora o primeiro: ${esc(BUMP.itens[0].nome)} →</button>`;
}
function telaItem(id) {
  const it = item(id); if (!it) return telaLista();
  const i = BUMP.itens.indexOf(it), prox = BUMP.itens[(i + 1) % N];
  const v = BUMP.videos[it.video] || BUMP.videos[0], c = custo(it), lucro = it.preco - c;
  return `${topo(BUMP.palavraUm.toUpperCase() + " " + (i + 1) + " DE " + N, esc(it.nome), "", true)}
  <div class="flor-topo"><div class="ft-arte">${desenho(it, 140)}</div>
    <div class="chips"><span>📍 ${it.uso}</span>${BUMP.chips(it).map((x) => `<span>${x}</span>`).join("")}</div></div>
  <div class="ponto"><div><b>${reais(c)}</b><span>custo de tudo, com o vaso</span></div><div><b>${sR(it.preco)}</b><span>preço de venda</span></div><div><b>${reais(lucro)}</b><span>sobra em cada venda</span></div><div><b class="peq">${it.tempo}</b><span>trabalho e espera</span></div></div>
  <h3 class="sec">O VASO</h3>
  <div class="caixa">${it.vasoTxt} <a href="${BUMP.linkApp}#/v/${it.base}">Ver como fazer este vaso no app →</a></div>
  <h3 class="sec">O VÍDEO</h3>${video(v)}
  <p class="nota">${BUMP.notaVideo}</p>
  <h3 class="sec">O QUE USAR</h3><ul class="mat">${it.usar.map((u) => `<li>${u}</li>`).join("")}<li>Embalagem: ${it.embalagem}</li></ul>
  <h3 class="sec">PASSO A PASSO POR ESCRITO <small>toque para marcar</small></h3>${checklista("item_" + it.id, it.passos)}
  <div class="dica"><b>💡 Dica de venda</b><p>${it.dica}</p></div>
  <p class="nota">Conta do custo: ${BUMP.conta}</p>
  <button class="btn largo" onclick="ir('item/${prox.id}')">Próximo: ${esc(prox.nome)} →</button>`;
}
function telaConta() {
  const c = ler("conta", { qtd: 20, idx: 0 }), it = BUMP.itens[c.idx] || BUMP.itens[0];
  const cu = custo(it), fat = c.qtd * it.preco, gasto = c.qtd * cu;
  return `${topo("A CONTA", "Quanto sobra", "Escolha " + BUMP.palavraUm + " e quantos você vende no mês.")}
  <div class="calc"><label>${BUMP.palavraUm.charAt(0).toUpperCase() + BUMP.palavraUm.slice(1)}<select onchange="setConta('idx',this.value)">${BUMP.itens.map((x, i) => `<option value="${i}" ${i === Number(c.idx) ? "selected" : ""}>${esc(x.nome)} (${sR(x.preco)})</option>`).join("")}</select></label>
  <label>Quantos vende no mês <b>${c.qtd}</b><input type="range" min="1" max="60" value="${c.qtd}" oninput="setConta('qtd',this.value)"></label>
  <div class="res"><span>Sobra no mês</span><b>${sR(Math.round(fat - gasto))}</b><small>${c.qtd} × ${sR(it.preco)} = ${sR(fat)} · menos ${sR(Math.round(gasto))} de material, vaso e embalagem</small></div></div>
  <p class="nota">Valores de exemplo, não garantia de ganho.</p>
  <h3 class="sec">CUSTO E PREÇO DE CADA UM</h3>
  <table class="tabela"><tr><th>Nome</th><th>Custo</th><th>Vende por</th></tr>${BUMP.itens.map((x) => `<tr><td><a href="#/item/${x.id}">${esc(x.nome)}</a></td><td>${reais(custo(x))}</td><td>${sR(x.preco)}</td></tr>`).join("")}</table>
  <p class="nota">${BUMP.conta}</p>`;
}
function setConta(k, v) { const c = ler("conta", { qtd: 20, idx: 0 }); c[k] = Number(v); gravar("conta", c); render(); }

function render() {
  const r = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  let h;
  if (r[0] === "lista") h = telaLista();
  else if (r[0] === "item") h = telaItem(r[1]);
  else if (r[0] === "antes") h = telaAntes();
  else if (r[0] === "conta") h = telaConta();
  else h = telaHome();
  $("#tela").innerHTML = h;
  const aba = { home: "home", lista: "lista", item: "lista", antes: "antes", conta: "conta" }[r[0]] || "home";
  document.querySelectorAll("[data-aba]").forEach((b) => b.classList.toggle("on", b.dataset.aba === aba));
}
let ultimaRota = "";
window.addEventListener("hashchange", () => { render(); if (location.hash !== ultimaRota) window.scrollTo(0, 0); ultimaRota = location.hash; });
render();
