// Monta o app (um arquivo só) a partir de estilo.css + dados.js + telas.js.
// node saidas/modelagem/2026-12-09-vasos-de-pedra/app/build.mjs
// Fotos: usa as imagens do Codex que já estiverem na pasta do produto (demo-N = vaso N, bonuses-N = capa do bônus N,
// produto-1 = mockup). As que faltarem ficam com o desenho do vaso feito por código (SVG).
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const W = path.dirname(fileURLToPath(import.meta.url));
const D = path.join(W, "..");
const RAIZ = path.join(D, "..", "..", "..");
const ler = (f) => fs.readFileSync(path.join(W, f), "utf8");
const b64 = (f, tipo) => `data:${tipo};base64,` + fs.readFileSync(f).toString("base64");
const foto = b64(path.join(RAIZ, "saidas", "modelagem", "2026-11-29-rosa-de-sabonete", "autoridade-fernanda.webp"), "image/webp");

// ---- fotos do Codex, comprimidas em webp pequeno ----
const CACHE = path.join(W, ".fotos");
fs.mkdirSync(CACHE, { recursive: true });
function webp(orig, chave, largura) {
  const dest = path.join(CACHE, chave + ".webp");
  if (!fs.existsSync(dest) || fs.statSync(dest).mtimeMs < fs.statSync(orig).mtimeMs)
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", orig, "-vf", `scale=${largura}:-2`, "-quality", "72", dest]);
  return b64(dest, "image/webp");
}
const FOTOS = {};
for (const f of fs.readdirSync(D)) {
  let m;
  if ((m = f.match(/^demo-(\d+)\.(png|jpe?g|webp)$/i))) FOTOS["demo-" + m[1]] = webp(path.join(D, f), "demo-" + m[1], 480);
  else if ((m = f.match(/^bonuses-(\d+)\.(png|jpe?g|webp)$/i))) FOTOS["bonus-" + m[1]] = webp(path.join(D, f), "bonus-" + m[1], 360);
  else if (/^produto-1\.(png|jpe?g|webp)$/i.test(f)) FOTOS.produto = webp(path.join(D, f), "produto", 720);
}
console.log("fotos do Codex no app:", Object.keys(FOTOS).sort().join(", ") || "nenhuma (desenhos)");

// ---- ícones do app (feitos pelo icones.py da skill app-entregavel) ----
const ic = (f) => b64(path.join(W, "icones", f), "image/png");
const ICONES = { i192: ic("icon-192.png"), i512: ic("icon-512.png"), mask: ic("icon-maskable-512.png"), apple: ic("apple-touch-icon.png") };

const NOME = "Vasos de Pedra Lucrativos";
const NAV = [["home", "🏠", "Início"], ["vasos", "🪴", "Vasos"], ["mistura", "🪨", "Mistura"], ["vendas", "💰", "Vendas"], ["bonus", "🎁", "Bônus"]];
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${NOME}</title>
<meta name="theme-color" content="#A0522D">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Vasos de Pedra">
<link rel="apple-touch-icon" href="${ICONES.apple}">
<link rel="icon" type="image/png" href="${ICONES.i192}">
<script>
// Manifesto montado na hora, com o endereço onde o app está (funciona em qualquer endereço, um arquivo só).
(function(){try{var base=location.href.split("#")[0];var m={name:"${NOME}",short_name:"Vasos de Pedra",start_url:base,scope:base.replace(/[^\\/]*$/,""),display:"standalone",orientation:"portrait",background_color:"#F7F2EA",theme_color:"#A0522D",
icons:[{src:"${ICONES.i192}",sizes:"192x192",type:"image/png"},{src:"${ICONES.i512}",sizes:"512x512",type:"image/png"},{src:"${ICONES.mask}",sizes:"512x512",type:"image/png",purpose:"maskable"}]};
var l=document.createElement("link");l.rel="manifest";l.href="data:application/manifest+json;charset=utf-8,"+encodeURIComponent(JSON.stringify(m));document.head.appendChild(l);}catch(e){}})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://i.ytimg.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,700;1,600&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
${ler("estilo.css")}
</style>
</head>
<body>
<header class="topbar"><div class="topbar-in"><div class="logo">Vasos de Pedra <span>Lucrativos</span></div>
<nav class="navtop">${NAV.map(([r, , t]) => `<button data-aba="${r}" onclick="ir('${r}')">${t}</button>`).join("")}<button id="btnInstalar" onclick="abrirInstalar()">📲 Instalar</button></nav></div></header>
<main id="tela"></main>
<div id="folha" class="folha" onclick="if(event.target===this)fecharFolha()"></div>
<nav class="bottom">${NAV.map(([r, e, t]) => `<button data-aba="${r}" onclick="ir('${r}')"><span>${e}</span>${t}</button>`).join("")}</nav>
<script>
${ler("dados.js").replace("{{EXPERT_IMG}}", foto).replace("const FOTOS_CODEX = {};", "const FOTOS_CODEX = " + JSON.stringify(FOTOS) + ";")}
${ler("telas.js")}
</script>
</body>
</html>
`;
if (!html.includes("const FOTOS_CODEX = {") ) { console.log("ERRO: FOTOS_CODEX não encontrado em dados.js"); process.exit(1); }

// ---- conferências ----
const semUrl = html.replace(/https?:\/\/[^"' )]+/g, "").replace(/data:[^"']+/g, "");
// Expert desta família é a Fernanda. Produto de artesanato: nada de palavra de comida. Frases proibidas por ela.
const proibido = semUrl.match(/.{0,40}(\b(Mari Dias|Lourdes|Lurdes|receita|massa|bolo|doce|forno|assar|assad|sorvete|leite|suco|requeij|mingau|farinha|sopa|iogurte|delícia|gostos)|açúcar|numa tarde|passo a passo com foto).{0,40}/i);
if (proibido) { console.log("PALAVRA PROIBIDA:", proibido[0]); process.exit(1); }
const saida = path.join(D, "app-vasos-de-pedra-lucrativos.html");
fs.writeFileSync(saida, html);
console.log("ok", saida, Math.round(Buffer.byteLength(html) / 1024) + " KB");
