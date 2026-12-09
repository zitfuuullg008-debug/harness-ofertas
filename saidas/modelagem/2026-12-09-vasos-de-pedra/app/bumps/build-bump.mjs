// Monta os apps dos order bumps do Vasos de Pedra (velas no vaso, arranjos de flor seca) com a cara do app principal.
// node app/bumps/build-bump.mjs   → app/bumps/app-velas.html e app/bumps/app-arranjos.html
// O desenho do vaso (SIL, textura, vasoSVG) e as 10 cores vêm do app principal, para os dois ficarem iguais.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const W = path.dirname(fileURLToPath(import.meta.url));
const APP = path.join(W, "..");
const D = path.join(APP, "..");
const ler = (f) => fs.readFileSync(path.join(W, f), "utf8");
const lerApp = (f) => fs.readFileSync(path.join(APP, f), "utf8");
const foto = "data:image/webp;base64," + fs.readFileSync(path.join(D, "..", "2026-11-29-rosa-de-sabonete", "autoridade-fernanda.webp")).toString("base64");
const dadosApp = lerApp("dados.js"), telasApp = lerApp("telas.js");
const cores = dadosApp.slice(dadosApp.indexOf("const CORES"), dadosApp.indexOf("const ACABAMENTOS"));
const desenhoVaso = telasApp.slice(telasApp.indexOf("const SIL ="), telasApp.indexOf("const fotoVaso"));
if (!cores.includes("const cor =") || !desenhoVaso.includes("function vasoSVG")) { console.log("ERRO: não achei CORES/vasoSVG no app principal"); process.exit(1); }
const css = lerApp("estilo.css") + `
.ponto b.peq{font-size:16px;line-height:1.25}
.calc select{font:inherit;padding:10px 12px;border:1.5px solid var(--linha);border-radius:12px;background:#fff;width:100%}
.tabela td:nth-child(n+2){white-space:nowrap}`;
for (const slug of ["velas", "arranjos"]) {
  const dados = ler(`dados-${slug}.js`);
  const titulo = dados.match(/titulo: "([^"]+)"/)[1];
  const emoji = dados.match(/emoji: "([^"]+)"/)[1];
  const n = titulo.match(/^\+(\d+)/)[1];
  const NAV = [["home", "🏠", "Início"], ["lista", emoji, "Os " + n], ["antes", "✨", "Comece aqui"], ["conta", "💰", "A conta"]];
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="theme-color" content="#A0522D">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://i.ytimg.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,700;1,600&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${emoji}</text></svg>">
<style>
${css}
</style>
</head>
<body>
<header class="topbar"><div class="topbar-in"><div class="logo">${titulo.replace(/^(\+\d+) /, "$1 <span>").replace(/$/, "</span>")}</div>
<nav class="navtop">${NAV.map(([r, , t]) => `<button data-aba="${r}" onclick="ir('${r}')">${t}</button>`).join("")}</nav></div></header>
<main id="tela"></main>
<nav class="bottom">${NAV.map(([r, e, t]) => `<button data-aba="${r}" onclick="ir('${r}')"><span>${e}</span>${t}</button>`).join("")}</nav>
<script>
const EXPERT_IMG = "${foto}";
const YT_THUMB = (id) => \`https://i.ytimg.com/vi/\${id}/mqdefault.jpg\`;
${cores}
${desenhoVaso}
${dados}
${ler("telas-bump.js")}
</script>
</body>
</html>
`;
  const semUrl = html.replace(/https?:\/\/[^"' )]+/g, "").replace(/data:[^"']+/g, "");
  const proibido = semUrl.match(/.{0,40}(\b(Mari Dias|Lourdes|Lurdes|receita|massa|bolo|doce|forno|assar|assad|sorvete|leite|suco|requeij|mingau|farinha|sopa|iogurte|pão|delícia|gostos)|açúcar|numa tarde|passo a passo com foto).{0,40}/i);
  if (proibido) { console.log("PALAVRA PROIBIDA em " + slug + ":", proibido[0]); process.exit(1); }
  const saida = path.join(W, `app-${slug}.html`); // fica em app/bumps: o lancar.mjs pega o primeiro app-*.html da pasta do produto
  fs.writeFileSync(saida, html);
  console.log("ok", saida, Math.round(Buffer.byteLength(html) / 1024) + " KB");
}
