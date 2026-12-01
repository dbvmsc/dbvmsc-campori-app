// Relatórios em formato infográfico (A4). Abrem numa nova janela, prontos a imprimir ou a guardar em PDF.
// Usa os dados já carregados no painel (D, REL, IGREJAS, ORD, COR, kIg, kClube, esc, fmt).
const LOGO = new URL("logo-msc.png", location.href).href;
const corC = c => c === "Guia" ? "#C99A1E" : COR[c];
const pctN = (a, b) => b ? Math.round(a / b * 100) : 0;
const dataPT = d => (d || "").split("-").reverse().join("/");
const hoje = () => new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" });
const porNome = (a, b) => (a.nome || "").localeCompare(b.nome || "", "pt");

function stats(L) {
  const av = L.length, ok = L.filter(x => x.resultado === "Transita").length;
  const tot = L.map(x => +x.total).filter(v => !isNaN(v));
  return { av, ok, no: av - ok, taxa: pctN(ok, av), media: tot.length ? tot.reduce((a, b) => a + b, 0) / tot.length : null };
}
function inscritos(IG) { const n = [0, 0, 0, 0, 0, 0]; IG.forEach(x => x.n.forEach((v, i) => n[i] += v)); return n; }

function donut(p) {
  const r = 46, c = 2 * Math.PI * r, v = c * p / 100;
  return `<svg width="128" height="128" viewBox="0 0 120 120" aria-label="${p}% transitam">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#E6EAF0" stroke-width="13"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#2E7D32" stroke-width="13" stroke-dasharray="${v} ${c}" stroke-linecap="round" transform="rotate(-90 60 60)"/>
    <text x="60" y="61" text-anchor="middle" font-size="27" font-weight="800" fill="#14304F">${p}%</text>
    <text x="60" y="80" text-anchor="middle" font-size="10.5" fill="#5A6573">transitam</text></svg>`;
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@page{size:A4;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;background:#E9EDF2;font:10.5pt/1.4 Inter,system-ui,"Segoe UI",Arial,sans-serif;color:#1B2430}
.barra{position:sticky;top:0;z-index:5;background:#14304F;color:#fff;padding:10px 16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.barra button{font:inherit;font-weight:700;background:#E3A81B;color:#14304F;border:0;border-radius:9px;padding:9px 16px;cursor:pointer}
.barra span{font-size:.85rem;opacity:.85}
.pag{background:#fff;max-width:210mm;margin:14px auto;padding:0 0 10mm;box-shadow:0 2px 18px rgba(20,48,79,.12)}
.cab{background:#14304F;color:#fff;display:flex;gap:16px;align-items:center;padding:16px 20px 14px}
.cab .lg{background:#fff;border-radius:12px;padding:5px;flex:none}
.cab img{display:block;height:64px}
.cab .t1{font-size:8.5pt;letter-spacing:.12em;text-transform:uppercase;color:#E3A81B;font-weight:700}
.cab h1{margin:2px 0 3px;font-size:17pt;line-height:1.15;font-weight:800}
.cab .t2{font-size:9.5pt;opacity:.9}
.faixa{display:flex;height:6px}.faixa i{flex:1}
.cx{padding:0 20px}
h2{font-size:11.5pt;color:#14304F;margin:16px 0 8px;display:flex;align-items:center;gap:8px}
h2::before{content:"";width:5px;height:16px;border-radius:3px;background:#E3A81B}
.kp{display:grid;grid-template-columns:repeat(4,1fr) 140px;gap:10px;margin-top:16px;align-items:stretch}
.k{border:1px solid #DDE3EA;border-radius:12px;padding:11px 12px;border-top:4px solid var(--c,#14304F)}
.k b{display:block;font-size:20pt;font-weight:800;line-height:1.05;color:var(--c,#14304F)}
.k span{font-size:8.5pt;color:#5A6573}
.dn{display:flex;align-items:center;justify-content:center;border:1px solid #DDE3EA;border-radius:12px}
.cl{display:grid;grid-template-columns:110px 1fr 70px 70px 70px;gap:8px 10px;align-items:center;font-size:9.5pt}
.cl .hd{font-size:7.8pt;font-weight:700;color:#5A6573;text-transform:uppercase;letter-spacing:.04em;text-align:center;border-bottom:1px solid #DDE3EA;padding-bottom:4px}
.cl .hd.e{text-align:left}
.cl .v{text-align:center;font-variant-numeric:tabular-nums;font-weight:700}.cl .v.ok2{color:#2E7D32}.cl .v.mu{color:#5A6573;font-weight:500}
.cl .nm{font-weight:700;display:flex;align-items:center;gap:7px}.cl .nm i{width:11px;height:11px;border-radius:50%;background:var(--c)}
.br{height:16px;background:#EEF1F5;border-radius:8px;position:relative;overflow:hidden}
.br .a{position:absolute;inset:0 auto 0 0;background:var(--c);opacity:.28;border-radius:8px}
.br .o{position:absolute;inset:0 auto 0 0;background:var(--c);border-radius:8px}
.cl .nu{text-align:right;font-variant-numeric:tabular-nums;color:#5A6573}.cl .nu b{color:#1B2430}
.leg{font-size:8pt;color:#5A6573;margin-top:6px;display:flex;gap:14px}.leg i{display:inline-block;width:18px;height:8px;border-radius:4px;background:#14304F;margin-right:5px;vertical-align:middle}
table{width:100%;border-collapse:collapse;font-size:9.3pt}
th{background:#F2F5F9;color:#14304F;text-align:left;font-weight:700;padding:6px 8px;white-space:nowrap;border-bottom:2px solid #DDE3EA;font-size:8.5pt;text-transform:uppercase;letter-spacing:.03em}
td{padding:5.5px 8px;border-bottom:1px solid #EDF0F4;vertical-align:middle}
tr{break-inside:avoid}
td.n{text-align:right;font-variant-numeric:tabular-nums}
.ob{font-size:8pt;color:#5A6573}
.pl{display:inline-block;border-radius:999px;padding:2px 9px;font-size:8pt;font-weight:800;white-space:nowrap}
.ok{background:#E2F1E1;color:#2E7D32}.no{background:#F8E2E0;color:#B3312A}.md{background:#EEF1F5;color:#5A6573}
.mb{display:flex;align-items:center;gap:7px}.mb .br{height:8px;width:70px;flex:none}.mb .br .o{opacity:1}
.mb .m70{position:absolute;left:70%;top:-2px;bottom:-2px;width:2px;background:#14304F}
.cls{margin-top:14px;break-inside:auto}
.cls .ct{background:var(--c);color:#fff;border-radius:10px 10px 0 0;padding:7px 12px;display:flex;justify-content:space-between;font-weight:700}
.cls.guia .ct{color:#2E2205}
.cls table{border:1px solid #DDE3EA;border-top:0}
.cx2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.bx{border:1px solid #DDE3EA;border-radius:12px;padding:10px 12px;font-size:9.3pt}
.bx b{color:#14304F}
.as{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px;font-size:8.5pt;color:#5A6573;text-align:center}
.as div{border-top:1px solid #8A96A6;padding-top:5px}
.rod{margin-top:18px;font-size:8pt;color:#5A6573;display:flex;justify-content:space-between;border-top:1px solid #EDF0F4;padding-top:8px}
.qb{break-before:page}
.vazio{padding:16px;border:1px dashed #C9D1DB;border-radius:12px;color:#5A6573;text-align:center}
.cert h3{font-size:10.5pt;color:#14304F;margin:14px 0 4px;border-bottom:2px solid #E3A81B;padding-bottom:3px}
.cert h4{font-size:9.5pt;margin:8px 0 3px;color:var(--c)}
.cert ol{margin:0;padding-left:20px;columns:2;column-gap:24px;font-size:9.3pt}
.pt{width:100%;border-collapse:collapse}.pt>thead td,.pt>tfoot td,.pt>tbody>tr>td{padding:0;border:0}.pt .sp{height:0}
@media print{body{background:#fff}.barra{display:none}.pag{box-shadow:none;margin:0;max-width:none;padding:0 11mm}.pt .sp{height:11mm}}
h2{break-after:avoid;page-break-after:avoid}.cls .ct{break-after:avoid;page-break-after:avoid}
@media screen and (max-width:700px){.kp{grid-template-columns:1fr 1fr}.cl{grid-template-columns:84px 1fr 54px 54px 54px;gap:8px 5px}.cl .hd{font-size:6pt;letter-spacing:0;text-transform:none}.cx2{grid-template-columns:1fr}.cert ol{columns:1}}
@media print{.kp{grid-template-columns:repeat(4,1fr) 140px!important}.cl{grid-template-columns:110px 1fr 70px 70px 70px!important;gap:8px 10px!important}.cl .hd{font-size:7.8pt!important}.cx2{grid-template-columns:1fr 1fr!important}.cert ol{columns:2!important}}
`;

function cabecalho(t1, titulo, sub) {
  return `<div class="cab"><div class="lg"><img src="${LOGO}" alt="Missão Sul de Luanda e Cabinda"></div>
    <div><div class="t1">${esc(t1)}</div><h1>${esc(titulo)}</h1><div class="t2">${sub}</div></div></div>
    <div class="faixa">${ORD.map(c => `<i style="background:${corC(c)}"></i>`).join("")}</div>`;
}
function kpis(L, insTot) {
  const s = stats(L);
  return `<div class="kp">
    <div class="k"><b>${s.av}</b><span>avaliados${insTot ? ` de ${insTot} inscritos (${pctN(s.av, insTot)}%)` : ""}</span></div>
    <div class="k" style="--c:#2E7D32"><b>${s.ok}</b><span>transitam de classe</span></div>
    <div class="k" style="--c:#B3312A"><b>${s.no}</b><span>não transitam</span></div>
    <div class="k" style="--c:#C99A1E"><b>${s.media == null ? "–" : fmt(s.media)}</b><span>pontuação média (/100)</span></div>
    <div class="dn">${donut(s.taxa)}</div></div>`;
}
function porClasse(L, ins) {
  const max = Math.max(1, ...ORD.map((c, i) => Math.max(ins ? ins[i] : 0, L.filter(x => x.classe === c).length)));
  const rows = ORD.map((c, i) => {
    const A = L.filter(x => x.classe === c), o = A.filter(x => x.resultado === "Transita").length, n = ins ? ins[i] : null;
    if (!A.length && !n) return "";
    return `<div class="nm" style="--c:${corC(c)}"><i></i>${c}</div>
      <div class="br" style="--c:${corC(c)}"><div class="a" style="width:${(n || A.length) / max * 100}%"></div><div class="o" style="width:${o / max * 100}%"></div></div>
      <div class="v ok2">${o}</div><div class="v">${A.length}</div><div class="v mu">${n != null ? n : "–"}</div>`;
  }).join("");
  const hd = `<div class="hd e">Classe</div><div class="hd e">Gráfico</div><div class="hd">Transitam</div><div class="hd">Avaliados</div><div class="hd">Inscritos</div>`;
  return `<h2>Resultados por classe</h2><div class="cl">${hd}${rows || '<div class="vazio" style="grid-column:1/-1">Sem dados.</div>'}</div>
    <div class="leg"><span><i></i>Barra escura: transitam</span><span><i style="opacity:.28"></i>Barra clara: ${ins ? "inscritos" : "avaliados"}</span></div>`;
}
function miniTotal(v) {
  const p = Math.max(0, Math.min(100, +v || 0)), c = p >= 70 ? "#2E7D32" : "#B3312A";
  return `<div class="mb"><div class="br"><div class="o" style="width:${p}%;background:${c}"></div><div class="m70"></div></div><b>${fmt(v)}</b></div>`;
}
const pill = r => `<span class="pl ${r === "Transita" ? "ok" : r === "Não transita" ? "no" : "md"}">${esc(r || "—")}</span>`;
function pautas(L) {
  return ORD.map(c => {
    const A = L.filter(x => x.classe === c).sort(porNome); if (!A.length) return "";
    const o = A.filter(x => x.resultado === "Transita").length;
    return `<div class="cls${c === "Guia" ? " guia" : ""}" style="--c:${corC(c)}"><div class="ct"><span>${c}</span><span>${o} de ${A.length} transitam</span></div>
      <table><tr><th style="width:28px">N.º</th><th>Nome do Desbravador</th><th style="width:96px">Grupo 1 /90</th><th style="width:96px">Grupo 2 /10</th><th style="width:120px">Total /100</th><th style="width:96px">Resultado</th></tr>
      ${A.map((x, i) => `<tr><td class="n">${i + 1}</td><td><b>${esc(x.nome)}</b>${x.extra && x.extra.obs ? `<div class="ob">${esc(x.extra.obs)}</div>` : ""}</td>
        <td class="n">${fmt(x.g1)}</td><td class="n">${fmt(x.g2)}</td><td>${miniTotal(x.total)}</td><td>${pill(x.resultado)}</td></tr>`).join("")}</table></div>`;
  }).join("");
}
function rodape(txt) {
  return `<div class="rod"><span>${esc(txt)}</span><span>Gerado em ${hoje()} · Painel da Coordenação</span></div>`;
}
function abrir(titulo, corpo) {
  const w = window.open("", "_blank");
  if (!w) { alert("O navegador bloqueou a janela do relatório. Permita janelas pop-up para este site e tente de novo."); return; }
  w.document.open();
  w.document.write(`<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title><style>${CSS}</style></head><body>
    <div class="barra"><button onclick="print()">Imprimir / Guardar em PDF</button><span>No destino da impressão, escolha «Guardar como PDF». Depois pode enviar o ficheiro por WhatsApp ou e-mail.</span></div>
    <div class="pag"><table class="pt"><thead><tr><td><div class="sp"></div></td></tr></thead><tbody><tr><td>${corpo}</td></tr></tbody><tfoot><tr><td><div class="sp"></div></td></tr></tfoot></table></div></body></html>`);
  w.document.close();
}
const avaliadores = L => { const m = {}; L.forEach(x => { const k = (x.avaliador || "—").trim(); m[k] = m[k] || { n: 0, tel: x.telefone }; m[k].n++; }); return m; };
const NOTA = "Resultados sujeitos a confirmação pela Coordenação dos Desbravadores da Missão Sul de Luanda e Cabinda.";

// ---------- 1. relatório de uma igreja / clube (para o director do clube) ----------
function relatorioIgreja(regiao, igreja) {
  const k = kIg(regiao, igreja), L = D.filter(x => kClube(x) === k), R = REL.filter(x => kClube(x) === k);
  const ig = IGREJAS.find(x => kIg(x.r, x.i) === k), ins = ig ? ig.n : null, insTot = ins ? ins.reduce((a, b) => a + b, 0) : 0;
  const clube = (ig && ig.c.join(" / ")) || (L[0] && L[0].clube) || (R[0] && R[0].clube) || "";
  const datas = [...new Set(L.map(x => x.data).filter(Boolean))].map(dataPT).join(", ") || "29/11/2026";
  const AV = avaliadores(L), dir = R.map(x => x.extra && x.extra.director).filter(Boolean), obs = R.map(x => x.extra && x.extra.obs).filter(Boolean);
  const corpo = cabecalho("Avaliação de Transição de Classe 2026", `Igreja ${igreja}`,
      `${clube ? `Clube <b>${esc(clube)}</b> · ` : ""}Região ${esc(regiao)} · Avaliação de ${esc(datas)}`) +
    `<div class="cx">${kpis(L, insTot)}${porClasse(L, ins)}
     <h2>Pauta por classe</h2>${pautas(L) || '<div class="vazio">Ainda não há avaliações registadas para esta igreja.</div>'}
     <div class="cx2" style="margin-top:14px">
       <div class="bx"><b>Avaliadores</b><br>${Object.entries(AV).map(([n, a]) => `${esc(n)} <span class="ob">(${a.n} avaliados${a.tel ? " · " + esc(a.tel) : ""})</span>`).join("<br>") || "—"}${dir.length ? `<br><br><b>Director do clube</b><br>${[...new Set(dir)].map(esc).join(", ")}` : ""}</div>
       <div class="bx"><b>Observações</b><br>${obs.length ? obs.map(esc).join("<br>") : '<span class="ob">Sem observações registadas.</span>'}
         <br><br><b>Como ler</b><br><span class="ob">Grupo 1: 6 requisitos da classe (até 90 pontos). Grupo 2: actividades do clube (até 10). Transita com 70 pontos ou mais.</span></div>
     </div>
     <div class="as"><div>Director do Clube</div><div>Avaliador</div><div>Regional</div></div>
     ${rodape(NOTA)}</div>`;
  abrir(`Relatório – ${igreja}`, corpo);
}

// ---------- 2. relatório de uma região (resumo por igreja; nomes opcionais) ----------
function linhasIgrejas(L, IG, rel) {
  const relK = new Set(rel.map(kClube)), g = {};
  IG.filter(x => x.n.some(v => v > 0)).forEach(x => g[kIg(x.r, x.i)] = { i: x.i, c: x.c.join(" / "), ins: x.n.reduce((a, b) => a + b, 0), L: [] });
  L.forEach(x => { const k = kClube(x); g[k] = g[k] || { i: x.igreja, c: x.clube, ins: null, L: [] }; g[k].L.push(x); });
  return Object.entries(g).map(([k, o]) => ({ ...o, k, est: relK.has(k) ? "Fechado" : o.L.length ? "Em curso" : "Sem dados" }))
    .sort((a, b) => (a.i || "").localeCompare(b.i || "", "pt"));
}
function tabelaIgrejas(rows) {
  const cls = { "Fechado": "ok", "Em curso": "md", "Sem dados": "no" };
  return `<table><tr><th>Igreja · Clube</th><th style="width:90px">Avaliados</th><th style="width:80px">Transitam</th><th style="width:130px">Taxa</th><th style="width:86px">Estado</th></tr>
    ${rows.map(o => { const s = stats(o.L); return `<tr><td><b>${esc(o.i)}</b><div class="ob">${esc(o.c || "")}</div></td>
      <td class="n">${s.av}${o.ins != null ? ` <span class="ob">/ ${o.ins}</span>` : ""}</td><td class="n">${s.ok}</td>
      <td>${s.av ? `<div class="mb"><div class="br"><div class="o" style="width:${s.taxa}%;background:#2E7D32"></div></div><b>${s.taxa}%</b></div>` : '<span class="ob">—</span>'}</td>
      <td><span class="pl ${cls[o.est]}">${o.est}</span></td></tr>`; }).join("")}</table>`;
}
function relatorioRegiao(regiao, comNomes) {
  const L = D.filter(x => x.regiao === regiao), IG = IGREJAS.filter(x => x.r === regiao), rel = REL.filter(x => x.regiao === regiao);
  const ins = inscritos(IG), rows = linhasIgrejas(L, IG, rel), comD = rows.filter(o => o.L.length).length, comI = rows.filter(o => o.ins).length;
  let corpo = cabecalho("Avaliação de Transição de Classe 2026", `Região ${regiao}`,
      `${comD} de ${comI} igrejas com dados · ${rows.filter(o => o.est === "Fechado").length} relatórios fechados`) +
    `<div class="cx">${kpis(L, ins.reduce((a, b) => a + b, 0))}${porClasse(L, ins)}<h2>Situação por igreja</h2>${tabelaIgrejas(rows)}${rodape(NOTA)}</div>`;
  if (comNomes) rows.filter(o => o.L.length).forEach(o => {
    corpo += `<div class="qb"></div>` + cabecalho(`Região ${regiao}`, `Igreja ${o.i}`, `${o.c ? `Clube <b>${esc(o.c)}</b> · ` : ""}${stats(o.L).ok} de ${o.L.length} transitam`) +
      `<div class="cx">${pautas(o.L)}${rodape(NOTA)}</div>`;
  });
  abrir(`Relatório – Região ${regiao}`, corpo);
}

// ---------- 3. relatório geral da Missão ----------
function relatorioMissao() {
  const regs = [...new Set(IGREJAS.map(x => x.r).concat(D.map(x => x.regiao)))].filter(Boolean).sort((a, b) => a.localeCompare(b, "pt"));
  const ins = inscritos(IGREJAS);
  const linhas = regs.map(r => {
    const L = D.filter(x => x.regiao === r), IG = IGREJAS.filter(x => x.r === r), rows = linhasIgrejas(L, IG, REL.filter(x => x.regiao === r)), s = stats(L);
    const it = IG.reduce((a, x) => a + x.n.reduce((p, q) => p + q, 0), 0);
    return `<tr><td><b>${esc(r)}</b></td><td class="n">${rows.filter(o => o.L.length).length} / ${rows.filter(o => o.ins).length}</td>
      <td class="n">${s.av} <span class="ob">/ ${it}</span></td><td class="n">${s.ok}</td>
      <td>${s.av ? `<div class="mb"><div class="br"><div class="o" style="width:${s.taxa}%;background:#2E7D32"></div></div><b>${s.taxa}%</b></div>` : '<span class="ob">—</span>'}</td></tr>`;
  }).join("");
  const corpo = cabecalho("Avaliação de Transição de Classe 2026", "Relatório geral da Missão", "Missão Sul de Luanda e Cabinda · Coordenação dos Desbravadores") +
    `<div class="cx">${kpis(D, ins.reduce((a, b) => a + b, 0))}${porClasse(D, ins)}
     <h2>Situação por região</h2><table><tr><th>Região</th><th style="width:110px">Igrejas com dados</th><th style="width:110px">Avaliados</th><th style="width:80px">Transitam</th><th style="width:130px">Taxa</th></tr>${linhas}</table>
     ${rodape("Números provisórios até ao fecho das pautas em papel.")}</div>`;
  abrir("Relatório geral – Missão", corpo);
}

// ---------- 4. lista para certificados ----------
function relatorioCertificados(L, titulo) {
  const T = L.filter(x => x.resultado === "Transita"), g = {};
  T.forEach(x => { const a = x.regiao || "—", b = (x.igreja || "—") + (x.clube ? " · " + x.clube : ""); g[a] = g[a] || {}; g[a][b] = g[a][b] || {}; (g[a][b][x.classe] = g[a][b][x.classe] || []).push(x); });
  let h = "";
  for (const a of Object.keys(g).sort((x, y) => x.localeCompare(y, "pt"))) {
    h += `<h2>Região ${esc(a)}</h2>`;
    for (const b of Object.keys(g[a]).sort((x, y) => x.localeCompare(y, "pt"))) {
      h += `<h3>${esc(b)} <span class="ob">(${Object.values(g[a][b]).flat().length})</span></h3>`;
      for (const c of ORD) { const R = g[a][b][c]; if (R) h += `<h4 style="--c:${corC(c)}">${c} (${R.length})</h4><ol>${R.sort(porNome).map(x => `<li>${esc(x.nome)}</li>`).join("")}</ol>`; }
    }
  }
  abrir("Lista para certificados", cabecalho("Avaliação de Transição de Classe 2026", "Lista para certificados", `${esc(titulo)} · ${T.length} Desbravadores aprovados`) +
    `<div class="cx cert">${h || '<div class="vazio" style="margin-top:16px">Ainda não há aprovados com estes filtros.</div>'}${rodape(NOTA)}</div>`);
}
