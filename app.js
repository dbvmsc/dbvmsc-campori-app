/* Campori — versão simples */
'use strict';
const VERSAO = '5.15';
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  painel: I('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
  pagamentos: I('<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>'),
  pessoas: I('<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><path d="M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9"/>'),
  tarefas: I('<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'),
  pais: I('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  material: I('<path d="M3 20h18L12 4z"/><path d="M12 20v-6"/>'),
  visao: I('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>'),
  sair: I('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
  lua: I('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  sol: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  mais: I('<path d="M12 5v14M5 12h14"/>'),
  documentos: I('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'),
  ficha: I('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="2.5"/><path d="M8 17c.6-2 2.1-3 4-3s3.4 1 4 3"/>'),
  secretaria: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v2h6V3M9 10h6M9 14h6M9 18h3"/>'),
  avisos: I('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>'),
  sino: I('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  gerir: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  editar: I('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  tel: I('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  ia: I('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7l1 2.5L15.5 10 13 11l-1 2.5L11 11l-2.5-1L11 9.5z"/>'),
  actividade: I('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
  embarque: I('<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>'),
  investidura: I('<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>'),
  desafio: I('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>'),
  lupa: I('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  ok: I('<path d="M20 6 9 17l-5-5"/>'),
  print: I('<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'),
  csv: I('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/>'),
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"/></svg>',
};
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kz = (n) => String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' Kz';
const dt = (s) => (s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '—');
const dias = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const st = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
const wa = (t, txt) => { t = (t || '').replace(/\D/g, ''); return `https://wa.me/${t ? (t.length === 9 ? '244' + t : t) : ''}?text=${encodeURIComponent(txt)}`; };
function toast(m, e) { const t = $('#toast'); t.textContent = m; t.className = 'toast' + (e ? ' err' : ''); t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => (t.hidden = true), e ? 4000 : 2000); }
function baixar(n, txt) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/csv;charset=utf-8' })); a.download = n; document.body.append(a); a.click(); a.remove(); }
const csv = (c, l) => [c, ...l].map((r) => r.map((v) => { v = String(v ?? ''); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';')).join('\n');

const S = { token: st.get('cs_token'), me: null, clube: null, clubes: [] };
// as leituras ficam guardadas: filtros e buscas redesenham sem voltar ao servidor
const CACHE = new Map(); let usarCache = false;
async function api(m, p, b) {
  if (m === 'GET' && usarCache && CACHE.has(p)) return CACHE.get(p);
  let r; try { r = await fetch('/api' + p, { method: m, headers: { 'content-type': 'application/json', ...(S.token ? { authorization: 'Bearer ' + S.token } : {}) }, body: b ? JSON.stringify(b) : undefined }); }
  catch { throw new Error('Sem ligação à internet.'); }
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && S.token && p !== '/login') { sair(true); throw new Error(d.erro); }
  if (!r.ok) throw new Error(d.erro || 'Erro ' + r.status);
  if (m === 'GET') CACHE.set(p, d); else CACHE.clear();
  return d;
}
const norm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// esconde as linhas que não correspondem à busca, sem redesenhar nada
function filtraLinhas(box, q, extra = () => true) {
  const n = norm(q).trim(); let k = 0;
  box.querySelectorAll('[data-txt]').forEach((r) => { const ok = (!n || r.dataset.txt.includes(n)) && extra(r, !!n); r.hidden = !ok; k += ok; });
  let v = box.querySelector(':scope > .semres');
  if (!k && n) { if (!v) { v = document.createElement('div'); v.className = 'empty semres'; v.textContent = 'Nada encontrado.'; box.append(v); } v.hidden = false; } else if (v) v.hidden = true;
  return k;
}
const papel = () => S.me?.user.papel;
const missao = () => papel() === 'missao';
const idade = (n) => (n ? Math.floor((Date.parse(S.me.evento.inicio) - Date.parse(n)) / 31557600000) : null);
const pode = () => papel() === 'missao' || (papel() === 'director' && S.clube === S.me.user.clube_id);
const tema = () => (document.documentElement.dataset.tema = st.get('cs_tema') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'));
tema();

// ---------- arranque / login ----------
async function iniciar() {
  if (location.hash.startsWith('#/registo')) return vRegisto();
  if (!S.token) return (await api('GET', '/estado').catch(() => ({ configurado: 1 }))).configurado ? vLogin() : vSetup();
  try { S.me = await api('GET', '/me'); S.clubes = S.me.user.convidada ? [] : await api('GET', '/clubes'); } catch (e) { return; }
  if (S.me.user.convidada) { location.hash = '#/desafio'; render(); if (S.me.user.trocar_senha) setTimeout(() => mSenha(true), 300); return; }
  mostrarDestaques();
  if (S.me.user.papel === 'director') api('GET', '/avisos').then((a) => { S.naoLidos = a.filter((x) => !x.lido_em).length; if (S.naoLidos) renderTudo(); }).catch(() => {});
  const g = +st.get('cs_clube');
  S.clube = papel() === 'director' ? S.me.user.clube_id : S.clubes.some((c) => c.id === g) ? g : null;
  if (!location.hash) location.hash = papel() === 'director' ? '#/painel' : '#/visao';
  render();
  if (S.me.user.trocar_senha) setTimeout(() => mSenha(true), 300);
}
async function sair(sil) { if (!sil) await api('POST', '/logout').catch(() => {}); S.token = null; S.me = null; st.set('cs_token', null); history.replaceState(null, '', '/'); vLogin(); }
// ---------- instalar a app no telemóvel / computador ----------
let pedidoInstalar = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalar = e; document.querySelectorAll('.inst').forEach((b) => (b.hidden = false)); });
addEventListener('appinstalled', () => { pedidoInstalar = null; document.querySelectorAll('.inst').forEach((b) => (b.hidden = true)); toast('App instalada ✓'); });
const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const botaoInstalar = (cls = 'btn gold') => (instalada() ? '' : `<button type="button" class="${cls} inst" onclick="mInstalar()">📲 Instalar a app</button>`);
async function mInstalar() {
  if (pedidoInstalar) { pedidoInstalar.prompt(); const r = await pedidoInstalar.userChoice; if (r.outcome === 'accepted') pedidoInstalar = null; return; }
  const ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && 'ontouchend' in document), android = /android/i.test(ua);
  const passos = ios ? `<p><b>iPhone / iPad</b> (no <b>Safari</b>):</p><ol><li>Toque no botão <b>Partilhar</b> (quadrado com seta para cima) em baixo.</li><li>Desça e toque em <b>Adicionar ao ecrã principal</b>.</li><li>Toque em <b>Adicionar</b>.</li></ol><p class="sub">Se abriu o link dentro do WhatsApp, toque primeiro em ⋯ → <b>Abrir no Safari</b>.</p>`
    : android ? `<p><b>Android</b> (no <b>Chrome</b>):</p><ol><li>Toque no menu <b>⋮</b> no canto de cima.</li><li>Toque em <b>Instalar aplicação</b> ou <b>Adicionar ao ecrã inicial</b>.</li><li>Confirme em <b>Instalar</b>.</li></ol><p class="sub">Se abriu o link dentro do WhatsApp, toque primeiro em ⋮ → <b>Abrir no Chrome</b>.</p>`
    : `<p><b>Computador</b> (Chrome ou Edge):</p><ol><li>Na barra do endereço, à direita, clique no ícone <b>Instalar</b> (ecrã com seta).</li><li>Ou no menu <b>⋮</b> → <b>Transmitir, guardar e partilhar</b> → <b>Instalar página como app</b>.</li></ol>`;
  modal(`<h3>📲 Instalar a app Campori 2026</h3><p class="sub">Fica com o ícone no ecrã, abre como uma app normal e não precisa de procurar o link.</p>${passos}<div class="acts"><button class="btn" onclick="fechar()">Percebi</button></div>`);
}
function ecraEntrada(titulo, sub, campos, botao, fn, rodape = '') {
  $('#app').innerHTML = `<div class="login"><form class="card" id="f"><img class="logo" src="/logo.png" alt=""><h1>${titulo}</h1><p class="sub">${sub}</p>${campos}<button class="btn">${botao}</button>${rodape}</form></div>`;
  $('#f').onsubmit = async (e) => { e.preventDefault(); const b = $('button', e.target); b.disabled = true; try { await fn(Object.fromEntries(new FormData(e.target))); } catch (er) { toast(er.message, 1); b.disabled = false; } };
}
async function entrar(l, s) { S.token = (await api('POST', '/login', { login: l, senha: s })).token; st.set('cs_token', S.token); history.replaceState(null, '', '/'); await iniciar(); }
function vLogin() {
  ecraEntrada('Campori 2026', 'Desbravadores · MSC', '<label>Telefone ou e-mail</label><input name="l" autocomplete="username" inputmode="email" required><label>Senha</label><input name="s" type="password" autocomplete="current-password" required>',
    'Entrar', (f) => entrar(f.l, f.s), '<p class="sub" style="margin-top:14px;font-size:13px">Esqueceu a senha? Peça à Coordenação da Missão.</p>' + (instalada() ? '' : `<div style="margin-top:10px">${botaoInstalar('btn sec')}</div>`));
}
// ---------- auto-registo de regionais (link com código; a Missão aceita depois) ----------
async function vRegisto() {
  const c = new URLSearchParams(location.hash.split('?')[1] || '').get('c') || '';
  let regs;
  try { regs = (await api('GET', '/registo?c=' + encodeURIComponent(c))).regioes; }
  catch (e) { $('#app').innerHTML = `<div class="login"><div class="card"><img class="logo" src="/logo.png" alt=""><h1>Link inválido</h1><p class="sub">${esc(e.message)}</p><a class="btn" href="/">Ir para a entrada</a></div></div>`; return; }
  ecraEntrada('Registo de Regional', 'Campori 2026 · Desbravadores MSC<br>Preencha os seus dados. A Coordenação vai confirmar o seu acesso.',
    `<label>Nome completo</label><input name="nome" required autocomplete="name"><label>Telefone (será o seu login)</label><input name="telefone" inputmode="tel" required placeholder="9XX XXX XXX">
     <label>Região</label><select name="regiao_id" required><option value="">Escolha a sua região</option>${regs.map((r) => `<option value="${r.id}">${esc(r.nome)}</option>`).join('')}</select>
     <label>Função</label><select name="funcao"><option value="regional">Regional</option><option value="vice">Vice-regional</option></select>
     <label>Escolha uma senha (mín. 6)</label><input name="senha" type="password" minlength="6" required autocomplete="new-password"><label>Repita a senha</label><input name="senha2" type="password" minlength="6" required autocomplete="new-password">`,
    'Enviar pedido', async (f) => {
      if (f.senha !== f.senha2) throw new Error('As senhas não são iguais');
      await api('POST', '/registo', { ...f, c });
      $('#app').innerHTML = `<div class="login"><div class="card"><img class="logo" src="/logo.png" alt=""><h1>Pedido enviado ✅</h1><p class="sub">Obrigado, ${esc(f.nome.split(' ')[0])}! A Coordenação vai confirmar o seu acesso. Depois entre com o seu <b>telefone</b> e a <b>senha que escolheu</b>.</p><a class="btn" href="/">Ir para a entrada</a></div></div>`;
    }, '<p class="sub" style="margin-top:14px;font-size:13px">Este registo é só para Regionais. Os directores recebem o acesso da Coordenação.</p>');
}
function vSetup() {
  ecraEntrada('Primeira configuração', 'Crie a conta da Coordenação da Missão.', '<label>Nome</label><input name="nome" required><label>E-mail</label><input name="email" type="email" required><label>Senha (mín. 6)</label><input name="senha" type="password" minlength="6" required>',
    'Criar e entrar', async (f) => { await api('POST', '/setup', f); await entrar(f.email, f.senha); });
}

// ---------- estrutura ----------
const V = {};
const coord = () => S.me && papel() !== 'director';
const lk = (x) => (coord() ? '#/clube/' + x : '#/' + x); // ligação para uma página do clube
const rota = () => (location.hash.replace(/^#\/?/, '') || 'painel').split('/')[0];
function abas() { // o Painel fica sempre ao centro da barra de baixo
  if (S.me?.user.convidada) return [['desafio', 'Desafio']];
  return papel() === 'director'
    ? [['pessoas', 'Acampantes'], ['pais', 'Pais'], ['painel', 'Painel'], ['secretaria', 'Secretaria'], ['mais', 'Mais']]
    : [['visao', 'Clubes'], ['secretaria', 'Secretaria'], ['painel', 'Painel'], ['avisos', 'Avisos'], ['documentos', 'Documentos']];
}
const naBarra = (r, k) => r === k || (r === 'clube' && k === 'visao') || (papel() === 'director' && ['pagamentos', 'material', 'tarefas', 'avisos', 'documentos'].includes(r) && k === 'mais');
let ultimaRota = '';
const vistaAtual = () => { const r = rota(); if (S.me.user.convidada) return V.desafio; return coord() ? (r === 'painel' ? V.geral : r === 'clube' ? V.clube : V[r] || V.geral) : r === 'secretaria' ? V.secClube : V[r] || V.painel; };
// redesenha só o conteúdo: sem tela em branco, mantém o scroll e o cursor
async function refrescar(rede = true) {
  const main = $('#main'), y = scrollY, a = document.activeElement, id = a && a.id, pos = a && a.selectionStart;
  usarCache = !rede;
  try { await vistaAtual()(main); barraFecho(); } catch (e) { toast(e.message, 1); } finally { usarCache = false; }
  scrollTo(0, y);
  if (id && a.matches('input,textarea')) { const b = document.getElementById(id); if (b && b !== document.activeElement) { b.focus(); try { b.setSelectionRange(pos, pos); } catch {} } }
}
const redesenhar = () => refrescar(false);
const renderTudo = () => { ultimaRota = ''; render(); };
function render() {
  if (!S.me) return;
  if (location.hash === ultimaRota && $('#main')) return refrescar(true);
  ultimaRota = location.hash;
  const r = rota(), u = S.me.user, escuro = document.documentElement.dataset.tema === 'escuro';
  $('#app').innerHTML = `${navigator.onLine ? '' : '<div class="off">Sem internet</div>'}
  <header class="top"><img class="logo" src="/logo.png" alt=""><div class="tt"><b>Maranata, ${esc(u.nome.split(' ')[0])}</b><small>${esc(S.me.user.missao_nome || S.me.clube?.nome || S.me.regiao?.nome || 'Coordenação da Missão')}</small></div>
   ${papel() === 'missao' ? `<a class="ib act-m" href="#/actividade" title="Actividade">${IC.actividade}</a>` : ''}${coord() ? `<button class="ib" id="lp" title="Procurar">${IC.lupa}</button>` : `<button class="ib" id="sn" title="Avisos">${IC.sino}${S.naoLidos ? `<span class="dot">${S.naoLidos}</span>` : ''}</button>`}<button class="ib ia" id="bia" title="Assistente">${IC.ia}</button><button class="ib" id="bt" title="Tema">${escuro ? IC.sol : IC.lua}</button><button class="sair" id="bs">${IC.sair}<span>Sair</span></button></header>
  <div class="wrap"><nav class="side">${[...abas()].sort((a, b) => (b[0] === 'painel') - (a[0] === 'painel')).map(([k, n]) => `<a href="#/${k}" class="${naBarra(r, k) ? 'on' : ''}">${IC[k]}${n}</a>`).join('')}${coord() && !u.convidada ? `<a href="#/desafio" class="${r === 'desafio' ? 'on' : ''}">${IC.desafio}Desafio</a>` : ''}${coord() && !u.convidada ? `<a href="#/embarque" class="${r === 'embarque' ? 'on' : ''}">${IC.embarque}Embarque</a>` : ''}${coord() && !u.convidada ? `<a href="#/investidura" class="${r === 'investidura' ? 'on' : ''}">${IC.investidura}Investidura</a>` : ''}${papel() === 'missao' ? `<a href="#/actividade" class="${r === 'actividade' ? 'on' : ''}">${IC.actividade}Actividade</a>` : ''}<a href="#" id="bia2" class="ia">${IC.ia}Assistente IA</a><div class="sep">v${VERSAO}</div></nav><main id="main"><div class="empty">A carregar…</div></main></div>
  <nav class="nav">${abas().map(([k, n]) => `<a href="#/${k}" class="${naBarra(r, k) ? 'on' : ''}${k === 'painel' ? ' centro' : ''}">${k === 'painel' ? `<span class="bola">${IC[k]}</span>` : IC[k]}${n}</a>`).join('')}</nav>`;
  $('#bs').onclick = () => sair();
  if (u.convidada) ['#bia', '#bia2', '#lp'].forEach((k) => $(k) && ($(k).style.display = 'none'));
  if ($('#lp')) $('#lp').onclick = mProcurar;
  $('#bia').onclick = mAssistente; $('#bia2').onclick = (e) => { e.preventDefault(); mAssistente(); };
  if ($('#sn')) $('#sn').onclick = () => (location.hash = '#/avisos');
  $('#bt').onclick = () => { st.set('cs_tema', escuro ? 'claro' : 'escuro'); tema(); renderTudo(); };
  const main = $('#main');
  vistaAtual()(main).then(barraFecho).catch((e) => (main.innerHTML = `<div class="alert">${esc(e.message)}</div>`));
  scrollTo(0, 0);
}
addEventListener('hashchange', render); addEventListener('online', renderTudo); addEventListener('offline', renderTudo);
(() => { let x = null, y; // deslizar entre abas
  addEventListener('touchstart', (e) => { x = e.target.closest('.modal,input,select,textarea,.marcos') ? null : e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', (e) => { if (x == null || !S.me || !$('#modal').hidden) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return; const a = abas().map((t) => t[0]), i = a.indexOf(rota()), j = i + (dx < 0 ? 1 : -1); if (i >= 0 && a[j]) location.hash = '#/' + a[j]; }, { passive: true });
})();

function modal(h, fn) { const m = $('#modal'); m.innerHTML = `<div class="sheet">${h}</div>`; m.hidden = false; m.onclick = (e) => { if (e.target === m) fechar(); }; fn && fn(m); }
function fechar() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }
const ro = () => '';
const barra = (n, p) => { p = Math.max(0, Math.min(100, p || 0)); return `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${n}</span><b>${p}%</b></div><div class="bar ${p < 40 ? 'r' : p < 80 ? 'o' : ''}"><span style="width:${p}%"></span></div></div>`; };
const fab = (fn) => { const b = document.createElement('button'); b.className = 'fab noprint'; b.innerHTML = IC.mais; b.onclick = fn; $('#main').append(b); };
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

// ---------- PAINEL ----------
V.painel = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const d = await api('GET', `/c/${S.clube}/painel`), m = d.m, ev = d.evento, f = dias(d.hoje, ev.inicio);
  const txt = `*${ev.nome}*\nClube ${d.clube.nome}\n\n👥 ${m.vao} acampantes (${m.vao_dbv} desbravadores, ${m.vao_dir} direcção)${m.desist ? `\n🚫 ${m.desist} desistiram` : ''}\n💰 ${m.pagos} de ${m.vao} com tudo pago (${kz(m.recebido)} de ${kz(m.devido)})\n🎒 Material individual ${m.pct_material}%\n📄 Sem autorização: ${m.sem_aut} · Sem ficha médica: ${m.sem_ficha}\n✅ Checklist ${m.feitas}/${m.total}\n⏳ Faltam ${f} dias`;
  el.innerHTML = `<div class="print-h"><b>${esc(ev.nome)}</b> — ${esc(d.clube.nome)} — ${dt(d.hoje)}</div>${coord() ? '' : `<a class="alert dsf" href="#/desafio">🏆 <b>Desafio entre Missões</b>: veja que desbravadores do seu clube vão representar a região.</a><h1>${esc(d.clube.nome)}</h1><p class="sub">${esc(d.clube.regiao)}</p>`}${ro()}
  <div class="card hero"><small>${f >= 0 ? 'Dias até à partida' : 'Campori a decorrer'}</small><div class="big">${Math.max(0, f)}</div><small>${esc(ev.local)} · ${dt(ev.inicio)} a ${dt(ev.fim)}</small>
   <div class="marcos">${[['Cobrar aos membros', ev.prazo_cobranca], ['Pagar transporte', ev.prazo_transporte], ['Partida', ev.inicio]].map(([n, x]) => { const k = dias(d.hoje, x); return `<div class="marco ${k < 0 ? 'feito' : k <= 7 ? 'perto' : ''}"><b>${dt(x)}</b>${n}</div>`; }).join('')}</div></div>
  <h2>Alertas</h2>${m.alertas.length ? m.alertas.map((a) => `<div class="alert">⚠️ ${esc(a)}</div>`).join('') : '<div class="alert ok">✅ Tudo em ordem.</div>'}
  <div class="grid">
   <a class="card kpi" href="${lk('pessoas')}" style="text-decoration:none"><small>Vão ao Campori</small><b>${m.vao}</b><i>${m.vao_dbv} dbv · ${m.vao_dir} direcção${m.desist ? ` · <span style="color:var(--red)">${m.desist} desistiram</span>` : ''}</i></a>
   <a class="card kpi ${m.pagos >= m.vao && m.vao ? 'green' : 'gold'}" href="${lk('pessoas')}" style="text-decoration:none"><small>Com tudo pago</small><b>${m.pagos}/${m.vao}</b><i>${kz(m.recebido)} de ${kz(m.devido)}</i></a>
  </div>
  <a class="card" href="${lk('pagamentos')}" style="display:block;margin-top:12px;text-decoration:none;color:inherit"><b>🚌 Transporte</b> <small class="sub">ver pagamentos →</small>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><span class="tag ok">Recolhido ${m.transp_rec}</span><span class="tag w">Reportado ${m.transp_rep}</span><span class="tag ok">✓✓ Validado ${m.transp_val}</span>${m.transp_rec - m.transp_rep - m.transp_val > 0 ? `<span class="tag no">Por reportar ${m.transp_rec - m.transp_rep - m.transp_val}</span>` : ''}</div>
   <small class="sub">Recolhido ${kz(m.transp_rec * ev.transporte)} · validado pela Missão ${kz(m.transp_val * ev.transporte)}</small></a>
  <div class="card" style="margin-top:12px">${barra('Pagamentos', m.pct_pago)}${barra('Autorizações dos pais', pct(m.vao_dbv - m.sem_aut, m.vao_dbv))}${barra('Fichas médicas', pct(m.vao - m.sem_ficha, m.vao))}${barra('Fichas individuais completas', pct(m.fichas, m.vao))}${barra('Material individual', m.pct_material)}${barra('Checklist', pct(m.feitas, m.total))}</div>
  <p class="sub" style="margin-top:10px">💰 Cada acampante paga: inscrição (${kz(ev.taxa_dbv)} dbv / ${kz(ev.taxa_dir)} direcção) + transporte ${kz(ev.transporte)}${d.contribuicoes.map((k) => ` + ${esc(k.nome)} (${k.valor_dbv === k.valor_dir ? kz(k.valor_dbv) : kz(k.valor_dbv) + ' / ' + kz(k.valor_dir)})`).join('')}.${d.editar ? ` <a href="${lk('pessoas')}" id="lc">Contribuições do clube</a>` : ''}</p>
  ${d.proximas.length ? `<h2>A seguir na checklist</h2><div class="list">${d.proximas.map((t) => { const k = dias(d.hoje, t.prazo); return `<a class="row" href="${lk('tarefas')}" style="text-decoration:none"><div class="t"><b>${esc(t.titulo)}</b></div><span class="tag ${k < 0 ? 'no' : k <= 7 ? 'w' : 'b'}">${k < 0 ? 'Atrasada' : dt(t.prazo)}</span></a>`; }).join('')}</div>` : ''}
  <div class="acts noprint"><a class="btn green" target="_blank" rel="noopener" href="${wa('', txt)}">${IC.wa} Partilhar no WhatsApp</a></div>`;
  if ($('#lc')) $('#lc').onclick = (e) => { e.preventDefault(); mContrib(); };
  if (!coord()) bannerTransporte(el);
};

// ---------- ACAMPANTES ----------
let filtro = '', destaque = 0, buscaP = '';
// transporte: 0 por pagar · 1 recolhido pelo director · 2 reportado à Missão · 3 validado pela Missão
const estT = (p) => (!p.pago_transporte ? 0 : p.transp_validado ? 3 : p.transp_remessa != null ? 2 : 1);
const ROT_T = ['por pagar', 'recolhido', 'reportado', 'validado'];
const tagT = (p, a) => { const e = estT(p); return `<button class="tag ${['no', 'ok', 'w', 'ok'][e]}" ${a}>${['✗', '✓', '⏳', '✓✓'][e]} Transporte${e ? ' · ' + ROT_T[e] : ''}</button>`; };
// marcar/desmarcar um pagamento ou documento: muda na hora, grava por trás; se falhar volta atrás
const fechou = () => Date.now() >= Date.parse(S.me?.fecho || '2026-12-16T16:30:00Z');
// contagem decrescente até ao fecho (para todos)
function barraFecho() {
  if (S.me?.user.convidada) return;
  const f = Date.parse(S.me?.fecho || '2026-12-16T16:30:00Z');
  const txt = () => { const d = f - Date.now(); if (d <= 0) return '🔒 Transporte, reportes e nomes <b>fechados</b> desde 16/12 às 17h30'; const t = Math.floor(d / 1000), D = Math.floor(t / 86400), H = Math.floor((t % 86400) / 3600), Mi = Math.floor((t % 3600) / 60), Se = t % 60;
    return `⏳ Transporte, reportes e nomes fecham em <b>${D ? D + 'd ' : ''}${String(H).padStart(2, '0')}h ${String(Mi).padStart(2, '0')}m ${String(Se).padStart(2, '0')}s</b> · 16/12 às 17h30`; };
  let b = document.getElementById('cdf'); if (!b) { b = document.createElement('div'); b.id = 'cdf'; const m = $('#main'); if (m) m.prepend(b); else return; }
  b.className = fechou() ? 'cdf on' : 'cdf'; b.innerHTML = txt();
  clearInterval(window._cdf); window._cdf = setInterval(() => { const x = document.getElementById('cdf'); if (!x) return clearInterval(window._cdf); x.innerHTML = txt(); x.className = fechou() ? 'cdf on' : 'cdf'; }, 1000);
}
async function alterna(p, b, pinta) {
  if (!pode()) return;
  const antes = JSON.parse(JSON.stringify(p)); let url = `/c/${S.clube}/participantes/${p.id}`, corpo;
  if (b.dataset.k) {
    const k = b.dataset.k;
    if (k === 'pago_transporte' && p.transp_remessa != null && !missao()) return toast('Transporte já reportado à Missão: só a Missão pode alterar', 1);
    if (k === 'pago_inscricao' && !missao()) return toast('A inscrição é confirmada pela Missão: só a Missão pode alterar', 1);
    if (k === 'pago_transporte' && fechou() && !missao()) return toast('Os pagamentos do transporte fecharam a 16/12 às 17h30', 1);
    if (p.desistiu) return toast('Esta pessoa desistiu. Abra o nome para anular a desistência.', 1);
    if (k === 'pago_transporte' && fechou() && missao()) {
      // depois do fecho, a Missão só pode validar (ou anular) à mão, como excepção
      const v = p.transp_validado ? 0 : 1;
      if (!confirm(v ? `Excepção da Missão: validar à mão o transporte de ${p.nome} (${kz(S.me.evento.transporte)})?` : `Anular a validação do transporte de ${p.nome}?`)) return;
      p.transp_validado = v; if (v) p.pago_transporte = 1; else p.transp_remessa = null;
      pinta(p); try { await api('PUT', url, { transp_validado: v }); } catch (er) { Object.assign(p, antes); pinta(p); toast(er.message, 1); }
      return;
    }
    p[k] = p[k] ? 0 : 1; if (k === 'pago_transporte' && !p[k]) { p.transp_remessa = null; p.transp_validado = 0; }
    corpo = { [k]: p[k] };
  } else {
    const c = +b.dataset.c, on = p.pagas.includes(c);
    p.pagas = on ? p.pagas.filter((x) => x !== c) : [...p.pagas, c]; url += '/contrib/' + c; corpo = { sim: on ? 0 : 1 };
  }
  pinta(p);
  try { await api('PUT', url, corpo); } catch (er) { Object.assign(p, antes); pinta(p); toast(er.message, 1); }
}
const FL = [['pago_inscricao', 'Inscrição'], ['pago_transporte', 'Transporte']], DOC = [['autorizacao', 'Autorização'], ['ficha_medica', 'Ficha']];
const valorK = (k, p) => (p.categoria === 'Desbravador' ? k.valor_dbv : k.valor_dir);
const minhas = (ks, p) => ks.filter((k) => valorK(k, p) > 0);
const MOTIVOS = ['Transporte', 'Falta de dinheiro', 'Saúde', 'Família / viagem', 'Escola / trabalho', 'Outro'];
const deve = (p, ks) => p.desistiu ? 0 : (p.pago_inscricao ? 0 : p.taxa) + (p.pago_transporte ? 0 : S.me.evento.transporte) + minhas(ks, p).filter((k) => !p.pagas.includes(k.id)).reduce((a, k) => a + valorK(k, p), 0);
V.pessoas = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const [ps, ks] = await Promise.all([api('GET', `/c/${S.clube}/participantes`), api('GET', `/c/${S.clube}/contribuicoes`)]), ed = pode();
  const F = { '': ['Vão ao Campori', (p) => !p.desistiu], deve: ['Por pagar', (p) => !p.desistiu && deve(p, ks) > 0], doc: ['Docs em falta', (p) => !p.desistiu && ((!p.autorizacao && p.categoria === 'Desbravador') || !p.ficha_medica)], des: ['Desistiram', (p) => !!p.desistiu] };
  if (!F[filtro]) filtro = '';
  const l = ps.filter(F[filtro][1]), nDes = ps.filter((p) => p.desistiu).length; const nome = S.clubes.find((c) => c.id === S.clube)?.nome || '';
  const tag = (on, n, a) => `<button class="tag ${on ? 'ok' : 'no'}" ${a}>${on ? '✓' : '✗'} ${esc(n)}</button>`;
  const linha = (p) => { const dv = deve(p, ks);
    if (p.desistiu) return `<div class="row desist" data-id="${p.id}" data-txt="${esc(norm(p.nome + ' ' + (p.encarregado || '')))}"><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria} · desistiu${p.desist_em ? ' a ' + dt(p.desist_em) : ''}</small><div><span class="tag no">🚫 Desistiu · ${esc(p.desist_motivo || 'Outro')}</span></div></div></div>`;
    return `<div class="row" data-id="${p.id}" data-txt="${esc(norm(p.nome + ' ' + (p.encarregado || '') + ' ' + (p.telefone || '')))}"><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria}${idade(p.nascimento) != null ? ' · ' + idade(p.nascimento) + ' anos' : ''}${p.encarregado ? ' · Enc. ' + esc(p.encarregado) : ''}${p.telefone ? ' · ' + esc(p.telefone) : ''}${dv ? ` · <span style="color:var(--red)">deve ${kz(dv)}</span>` : ' · <span style="color:var(--green)">tudo pago</span>'}</small>
     <div>${tag(p.pago_inscricao, 'Inscrição', `data-k="pago_inscricao"`)}${tagT(p, `data-k="pago_transporte"`)}${minhas(ks, p).map((k) => tag(p.pagas.includes(k.id), k.nome, `data-c="${k.id}"`)).join('')}${DOC.map(([k, n]) => tag(p[k], n, `data-k="${k}"`)).join('')}</div></div></div>`; };
  el.innerHTML = `<div class="print-h"><b>Lista de acampantes</b> — ${esc(nome)}</div><h1>Acampantes</h1><p class="sub">${ps.length} inscritos · <b>${ps.length - nDes} vão</b>${nDes ? ` · <span style="color:var(--red)">${nDes} desistiram</span>` : ''} · toque nas etiquetas para marcar</p>${ro()}
  ${papel() === 'director' ? `<div class="ro">🔒 Inscrições fechadas. Pode corrigir nomes e datas de nascimento; para incluir ou retirar alguém, faça um pedido à Missão.</div>` : ''}
  <div id="pd"></div>
  <div class="tools"><input type="search" id="bp" placeholder="Procurar acampante, encarregado ou telefone…" value="${esc(buscaP)}" autocomplete="off"></div>
  <div class="chips">${Object.entries(F).map(([k, [n, f]]) => `<button data-f="${k}" class="${filtro === k ? 'on' : ''}">${n} (${ps.filter(f).length})</button>`).join('')}</div>
  <div class="list" id="lst">${l.map(linha).join('') || '<div class="empty">Ninguém aqui.</div>'}</div>
  <div class="acts noprint">${ed ? `<button class="btn gold" id="ct">💰 Contribuições do clube (${ks.length})</button>` : ''}${missao() ? `<button class="btn sec" id="il">${IC.csv} Importar lista</button>` : ''}${papel() === 'director' ? '<div class="alert" style="margin-top:10px">🔒 <b>Lista fechada.</b> Já não é possível pedir inclusões, e as desistências são definitivas.</div>' : ''}<button class="btn sec" onclick="imprimirPagina()">${IC.print} Imprimir</button><button class="btn sec" id="ex">${IC.csv} Excel (CSV)</button></div>`;
  el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { filtro = b.dataset.f; redesenhar(); }));
  const lst = $('#lst', el); $('#bp', el).oninput = (e) => { buscaP = e.target.value; filtraLinhas(lst, buscaP); }; if (buscaP) filtraLinhas(lst, buscaP);
  lst.onclick = (e) => { const r = e.target.closest('.row[data-id]'); if (!r) return; const p = ps.find((x) => x.id === +r.dataset.id), b = e.target.closest('[data-k],[data-c]');
    if (b) return alterna(p, b, (q) => { const o = lst.querySelector(`.row[data-id="${q.id}"]`); if (o) o.outerHTML = linha(q); });
    if (ed) mPessoa(p, ks); };
  $('#ex').onclick = () => baixar(`acampantes_${nome}.csv`, csv(['Nome', 'Situação', 'Categoria', 'Encarregado', 'Telefone', 'Inscrição', 'Transporte', ...ks.map((k) => k.nome), 'Autorização', 'Ficha médica', 'Deve (Kz)', 'Obs'],
    ps.map((p) => [p.nome, p.desistiu ? 'Desistiu (' + (p.desist_motivo || 'Outro') + ')' : 'Vai', p.categoria, p.encarregado, p.telefone, p.pago_inscricao ? 'Pago' : 'Não', ['Não', 'Recolhido', 'Reportado à Missão', 'Validado pela Missão'][estT(p)], ...ks.map((k) => (!valorK(k, p) ? '—' : p.pagas.includes(k.id) ? 'Pago' : 'Não')), p.autorizacao ? 'Sim' : 'Não', p.ficha_medica ? 'Sim' : 'Não', deve(p, ks), p.obs])));
  if ($('#ct')) $('#ct').onclick = mContrib;
  if ($('#il')) $('#il').onclick = mImportarLista;
  if (destaque) { const r = el.querySelector(`.row[data-id="${destaque}"]`); destaque = 0; if (r) { r.classList.add('destaque'); setTimeout(() => r.scrollIntoView({ block: 'center' }), 50); } }
  api('GET', `/c/${S.clube}/pedidos`).then((pd) => { const h = $('#pd'); if (!h || !pd.length) return; const E = { pendente: ['w', 'Pendente'], aceite: ['ok', 'Aceite'], recusado: ['no', 'Recusado'] };
    h.innerHTML = `<div class="card" style="margin-bottom:12px"><b>Pedidos à Missão</b>${pd.slice(0, 6).map((x) => `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:14px"><span>${x.tipo === 'incluir' ? '➕ Incluir' : '➖ Retirar'} <b>${esc(x.nome)}</b>${x.resposta ? `<br><small style="color:var(--mut)">${esc(x.resposta)}</small>` : ''}</span><span class="tag ${E[x.estado][0]}">${E[x.estado][1]}</span></div>`).join('')}</div>`; }).catch(() => {});
  if (!ed) return;
  if (missao()) fab(() => mPessoa({ categoria: 'Desbravador', pagas: [], itens: [] }, ks));
};
async function mPessoa(p, ks) {
  const its = await api('GET', `/c/${S.clube}/itens`);
  const ck = (n, l, on, v = '') => `<label class="ck"><input type="checkbox" name="${n}" ${v ? `value="${v}"` : ''} ${on ? 'checked' : ''}> ${esc(l)}</label>`;
  modal(`<h3>${p.id ? 'Editar acampante' : 'Novo acampante'}</h3><form id="f">
   <label>Nome completo</label><input name="nome" value="${esc(p.nome)}" required ${fechou() && !missao() ? 'readonly title="Nomes fechados desde 16/12 às 17h30"' : ''}>
   <div class="fl"><div><label>Categoria</label><select name="categoria" ${missao() ? '' : 'disabled'}>${['Desbravador', 'Direção'].map((c) => `<option ${p.categoria === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
   <div><label>Data de nascimento</label><input name="nascimento" type="date" value="${esc(p.nascimento)}"></div></div>
   <label>Telefone ${p.categoria === 'Direção' ? '' : 'do encarregado'}</label><input name="telefone" inputmode="tel" value="${esc(p.telefone)}">
   <label>Nome do encarregado (pai/mãe)</label><input name="encarregado" value="${esc(p.encarregado)}" placeholder="Usado nas mensagens aos pais">
   ${p.desistiu ? `<div class="alert">🚫 <b>Desistiu</b> · ${esc(p.desist_motivo || 'Outro')}${p.desist_em ? ' · ' + dt(p.desist_em) : ''}${p.desist_por ? ' · por ' + esc(p.desist_por) : ''}</div>` : ''}
   <label>Já pagou</label><div class="fl">${missao() || !p.id ? ck('pago_inscricao', 'Inscrição', p.pago_inscricao) : `<label class="ck"><input type="checkbox" name="pago_inscricao" ${p.pago_inscricao ? 'checked' : ''} disabled> Inscrição (confirmada pela Missão)</label>`}${p.transp_remessa != null && !missao() ? `<label class="ck"><input type="checkbox" name="pago_transporte" checked disabled> Transporte (${ROT_T[estT(p)]})</label>` : ck('pago_transporte', 'Transporte' + (estT(p) > 1 ? ` (${ROT_T[estT(p)]})` : ''), p.pago_transporte)}${ks.map((k) => ck('pagas', k.nome, p.pagas.includes(k.id), k.id)).join('')}</div>
   <label>Documentos</label><div class="fl">${ck('autorizacao', 'Autorização dos pais', p.autorizacao)}${ck('ficha_medica', 'Ficha médica', p.ficha_medica)}</div>
   <label>Material que já tem</label><div class="fl">${its.map((i) => ck('itens', i.nome, p.itens.includes(i.id), i.id)).join('')}</div>
   <label>Observações (alergias, medicação…)</label><textarea name="obs">${esc(p.obs)}</textarea>
   <div class="acts">${p.id && pode() ? (p.desistiu ? '<span class="sub">🔒 Desistência definitiva</span>' : fechou() && !missao() && p.pago_transporte ? '<span class="sub">Transporte pago: já não pode desistir</span>' : '<button type="button" class="btn sec" id="des">🚫 Marcar desistência</button>') : ''}${p.id && missao() ? '<button type="button" class="btn red" id="del">Retirar</button>' : ''}${p.id && papel() === 'director' ? '<button type="button" class="btn sec" id="pr">Pedir para retirar</button>' : ''}<button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Guardar</button></div></form>`, (m) => {
    if ($('#del', m)) $('#del', m).onclick = async () => { if (!confirm(`Retirar ${p.nome}? O total de inscritos do clube desce 1.`)) return; try { await api('DELETE', `/c/${S.clube}/participantes/${p.id}`); fechar(); toast('Retirado'); render(); } catch (er) { toast(er.message, 1); } };
    if ($('#pr', m)) $('#pr', m).onclick = () => mPedido({ tipo: 'retirar', participante_id: p.id, nome: p.nome });
    if ($('#des', m)) $('#des', m).onclick = () => mDesistencia(p);
    if ($('#und', m)) $('#und', m).onclick = async () => { if (!confirm(`Anular a desistência de ${p.nome}? Volta a contar como acampante.`)) return;
      try { await api('PUT', `/c/${S.clube}/participantes/${p.id}`, { desistiu: 0 }); fechar(); toast('Desistência anulada'); render(); } catch (er) { toast(er.message, 1); } };
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const f = e.target;
      const b = { nome: f.nome.value, nascimento: f.nascimento.value, ...(missao() ? { categoria: f.categoria.value } : {}), telefone: f.telefone.value, encarregado: f.encarregado.value, obs: f.obs.value,
        pagas: [...f.querySelectorAll('[name=pagas]:checked')].map((x) => +x.value), itens: [...f.querySelectorAll('[name=itens]:checked')].map((x) => +x.value) };
      ['pago_inscricao', 'pago_transporte', 'autorizacao', 'ficha_medica'].forEach((k) => (b[k] = f[k].checked ? 1 : 0));
      const gravar = async () => { try { await api(p.id ? 'PUT' : 'POST', `/c/${S.clube}/participantes${p.id ? '/' + p.id : ''}`, b); fechar(); toast('Guardado'); render(); } catch (er) { toast(er.message, 1); } };
      gravar(); };
  });
}
function mDesistencia(p) {
  modal(`<h3>Marcar desistência</h3><p class="sub"><b>${esc(p.nome)}</b> deixa de contar como acampante, mas fica no historial do clube. <b>Não há reembolso</b> do que já foi pago. <b>Atenção: a lista está fechada e a desistência é definitiva. A pessoa não poderá voltar a ser incluída.</b></p>
   <form id="f"><label>Motivo</label><div class="chips" id="mt">${MOTIVOS.map((x, i) => `<button type="button" data-m="${esc(x)}" class="${i === 0 ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>
   <label>Detalhe (opcional)</label><input name="nota" maxlength="80" placeholder="Ex.: a família não conseguiu pagar o transporte">
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn red">Confirmar desistência</button></div></form>`, (m) => {
    let mot = MOTIVOS[0];
    m.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mot = b.dataset.m; m.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('on', x === b)); }));
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const nota = e.target.nota.value.trim();
      try { await api('PUT', `/c/${S.clube}/participantes/${p.id}`, { desistiu: 1, desist_motivo: mot + (nota ? ' — ' + nota : '') }); fechar(); toast('Desistência registada'); render(); } catch (er) { toast(er.message, 1); } };
  });
}
function mPedido(x) {
  const inc = x.tipo === 'incluir';
  modal(`<h3>${inc ? 'Pedir inclusão à Missão' : 'Pedir para retirar ' + esc(x.nome)}</h3><p class="sub">${inc ? 'As inscrições estão fechadas. A Missão analisa o pedido e, se aceitar, a pessoa aparece na sua lista.' : 'A Missão analisa o pedido. Até lá, a pessoa continua na lista.'}</p>
   <form id="f">${inc ? `<label>Nome completo</label><input name="nome" required><div class="fl"><div><label>Categoria</label><select name="categoria"><option>Desbravador</option><option>Direção</option></select></div><div><label>Data de nascimento</label><input name="nascimento" type="date"></div></div>` : ''}
   <label>Motivo</label><textarea name="motivo" placeholder="${inc ? 'Ex.: pagou a inscrição a 08/11 mas ficou fora da lista' : 'Ex.: nome repetido, inscrito no clube errado (para desistências use Marcar desistência)'}" required></textarea>
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Enviar pedido</button></div></form>`, (m) => {
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const f = e.target, b = { ...x, motivo: f.motivo.value };
      if (inc) Object.assign(b, { nome: f.nome.value, categoria: f.categoria.value, nascimento: f.nascimento.value });
      try { await api('POST', `/c/${S.clube}/pedidos`, b); fechar(); toast('Pedido enviado à Missão'); render(); } catch (er) { toast(er.message, 1); } };
  });
}
function mImportarLista() {
  modal(`<h3>Importar lista de acampantes</h3><p class="sub">Ficheiro CSV (Excel → Guardar como → CSV) ou linhas coladas, com o cabeçalho:<br><b>Nome;Categoria;Nascimento;Encarregado;Telefone</b><br>
   Categoria: Desbravador ou a função na direcção (Director, Líder, Conselheiro…). Só o nome é obrigatório. Nomes que já existem são ignorados.</p>
   <input type="file" id="fi" accept=".csv,.txt"><label>…ou cole aqui</label><textarea id="tx" placeholder="Nome;Categoria;Encarregado;Telefone"></textarea><p id="pv" class="sub"></p>
   <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="go" disabled>Importar</button></div>`, (m) => {
    let L = [];
    const ler = (t) => { const R = t.replace(/\r/g, '').split('\n').filter((l) => l.trim()); if (!R.length) return [];
      const sep = R[0].includes(';') ? ';' : R[0].includes('\t') ? '\t' : ',', n = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
      const cab = R[0].split(sep).map(n), col = (k) => cab.findIndex((h) => h.startsWith(k));
      const ix = { nome: col('nome'), categoria: Math.max(col('categ'), col('func')), encarregado: col('encarreg'), telefone: Math.max(col('tel'), col('contact')), nascimento: Math.max(col('nasc'), col('data')), obs: col('obs') };
      if (ix.nome < 0) return R.map((l) => ({ nome: l.split(sep)[0] }));
      return R.slice(1).map((l) => { const v = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, '')); return Object.fromEntries(Object.entries(ix).map(([k, i]) => [k, i >= 0 ? v[i] || '' : ''])); }); };
    const ver = (t) => { L = ler(t).filter((l) => l.nome); const d = L.filter((l) => /^(desbravador|aventureiro|dbv)?$/i.test(l.categoria || '')).length;
      $('#pv', m).textContent = L.length ? `${L.length} pessoas: ${d} desbravadores e ${L.length - d} da direcção.` : ''; $('#go', m).disabled = !L.length; };
    $('#fi', m).onchange = async (e) => e.target.files[0] && ver(await e.target.files[0].text()); $('#tx', m).oninput = (e) => ver(e.target.value);
    $('#go', m).onclick = async () => { try { const r = await api('POST', `/c/${S.clube}/importar`, { linhas: L });
      modal(`<h3>Lista importada</h3><p>✅ ${r.criados} acampantes adicionados.</p>${r.repetidos.length ? `<p class="sub">Já existiam (ignorados): ${r.repetidos.map(esc).join(', ')}</p>` : ''}<div class="acts"><button class="btn" onclick="fechar();render()">Ver acampantes</button></div>`); } catch (e) { toast(e.message, 1); } };
  });
}
async function mContrib() {
  const ks = await api('GET', `/c/${S.clube}/contribuicoes`);
  modal(`<h3>Contribuições do clube</h3><p class="sub">Valores que o clube cobra além da inscrição e do transporte da Missão. Ponha 0 numa categoria que não paga.</p>
   <div class="list">${ks.map((k) => `<div class="row" data-k="${k.id}"><div class="t"><b>${esc(k.nome)}</b><small>Desbravador ${kz(k.valor_dbv)} · Direcção ${kz(k.valor_dir)}</small></div><button class="tag no" data-del="${k.id}">Apagar</button></div>`).join('') || '<p class="sub">Ainda sem contribuições.</p>'}</div>
   <h3 style="margin-top:16px" id="tt">Nova contribuição</h3><form id="f"><label>Nome</label><input name="nome" placeholder="Ex.: Alimentação, Camisola" required>
   <div class="fl"><div><label>Desbravador (Kz)</label><input name="valor_dbv" type="number" inputmode="numeric" min="0" required></div><div><label>Direcção (Kz)</label><input name="valor_dir" type="number" inputmode="numeric" min="0" required></div></div>
   <div class="acts"><button type="button" class="btn sec" onclick="fechar();render()">Fechar</button><button class="btn">Guardar</button></div></form>`, (m) => {
    let ed = null; const f = $('#f', m);
    m.querySelectorAll('.row[data-k]').forEach((r) => (r.onclick = (e) => { if (e.target.closest('[data-del]')) return; ed = ks.find((k) => k.id === +r.dataset.k); f.nome.value = ed.nome; f.valor_dbv.value = ed.valor_dbv; f.valor_dir.value = ed.valor_dir; $('#tt', m).textContent = 'Editar ' + ed.nome; }));
    m.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { if (!confirm('Apagar esta contribuição? Os registos de quem já pagou também desaparecem.')) return; await api('DELETE', `/c/${S.clube}/contribuicoes/${b.dataset.del}`); mContrib(); }));
    f.onsubmit = async (e) => { e.preventDefault(); const b = { nome: f.nome.value, valor_dbv: +f.valor_dbv.value, valor_dir: +f.valor_dir.value };
      try { await api(ed ? 'PUT' : 'POST', `/c/${S.clube}/contribuicoes${ed ? '/' + ed.id : ''}`, b); toast('Guardado'); mContrib(); } catch (er) { toast(er.message, 1); } };
  });
}


// ---------- PAIS: canal de comunicação ----------
const CAMPOS = [['encarregado', 'Nome do encarregado'], ['nome', 'Nome do acampante'], ['pago', 'O que já pagou'], ['falta', 'O que falta pagar'], ['total_falta', 'Total em falta'],
  ['docs_falta', 'Documentos em falta'], ['material_falta', 'Material em falta'], ['dias_transporte', 'Dias até ao prazo do transporte'], ['prazo_transporte', 'Data limite do transporte'],
  ['dias_partida', 'Dias até à partida'], ['data_partida', 'Data da partida'], ['director', 'O seu nome'], ['clube', 'Nome do clube']];
const FILTROS = { todos: ['Todos', () => 1], deve: ['Por pagar', (p, x) => x.dv > 0], docs: ['Docs em falta', (p) => (!p.autorizacao && p.categoria === 'Desbravador') || !p.ficha_medica], material: ['Material em falta', (p, x) => x.mat.length > 0] };
const lista = (a, vazio) => (a.length ? a.join(', ') : vazio);
function preencher(txt, p, ctx) {
  const { ks, its, ev, hoje } = ctx, x = info(p, ctx);
  const v = { encarregado: p.encarregado || 'encarregado(a)', nome: p.nome, clube: ctx.clube, director: S.me.user.nome,
    pago: lista(x.pago, 'ainda nada registado'), falta: lista(x.falta.map(([n, k]) => `${n} (${kz(k)})`), 'nada'), total_falta: kz(x.dv),
    docs_falta: lista(x.docs, 'nada'), material_falta: lista(x.mat, 'nada'),
    dias_transporte: Math.max(0, dias(hoje, ev.prazo_transporte)), prazo_transporte: dt(ev.prazo_transporte) + '/' + ev.prazo_transporte.slice(0, 4),
    dias_partida: Math.max(0, dias(hoje, ev.inicio)), data_partida: dt(ev.inicio) + '/' + ev.inicio.slice(0, 4) };
  return txt.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
}
function info(p, { ks, its, ev }) {
  const pago = [], falta = [];
  (p.pago_inscricao ? pago : falta).push(['inscrição', p.taxa]);
  (p.pago_transporte ? pago : falta).push(['transporte', ev.transporte]);
  minhas(ks, p).forEach((k) => (p.pagas.includes(k.id) ? pago : falta).push([k.nome.toLowerCase(), valorK(k, p)]));
  const docs = []; if (p.categoria === 'Desbravador' && !p.autorizacao) docs.push('autorização dos pais'); if (!p.ficha_medica) docs.push('ficha médica');
  return { pago: pago.map((x) => x[0]), falta, dv: falta.reduce((a, x) => a + x[1], 0), docs, mat: its.filter((i) => !p.itens.includes(i.id)).map((i) => i.nome.toLowerCase()) };
}
async function ctxClube() {
  const [ps, ks, its, ms, en] = await Promise.all(['participantes', 'contribuicoes', 'itens', 'modelos', 'envios'].map((t) => api('GET', `/c/${S.clube}/${t}`)));
  return { ps: ps.filter((p) => !p.desistiu), ks, its, ms, en, ev: S.me.evento, hoje: S.me.hoje, clube: S.clubes.find((c) => c.id === S.clube)?.nome || '' };
}
const pessoal = (t) => /\{(encarregado|nome|pago|falta|total_falta|docs_falta|material_falta)\}/.test(t);
V.pais = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const id = +(location.hash.split('/')[2] || 0);
  const ctx = await ctxClube(); const ed = pode();
  const m = ctx.ms.find((x) => x.id === id);
  if (m) return vEnviar(el, m, ctx, ed);
  const comTel = ctx.ps.filter((p) => p.telefone).length;
  el.innerHTML = `<h1>Pais</h1><p class="sub">Escolha uma mensagem. Cada pai recebe-a já com os dados do seu educando, no WhatsApp.</p>${ro()}
  ${comTel < ctx.ps.length ? `<div class="alert">📵 ${ctx.ps.length - comTel} acampante(s) sem telefone. <a href="#/pessoas">Completar</a></div>` : ''}
  <div class="list">${ctx.ms.map((x) => { const alvo = ctx.ps.filter((p) => FILTROS[x.filtro][1](p, info(p, ctx))), env = alvo.filter((p) => ctx.en.some((e) => e.modelo_id === x.id && e.participante_id === p.id)).length;
    return `<a class="row" href="#/pais/${x.id}" style="text-decoration:none"><div class="t"><b>${esc(x.titulo)}</b><small>${esc((x.texto.split('\n').filter((l) => l.trim())[1] || x.texto).replace(/\{(\w+)\}/g, '…').slice(0, 90))}…</small>
     <div><span class="tag b">Para: ${FILTROS[x.filtro][0]} (${alvo.length})</span>${env ? `<span class="tag ok">Enviada a ${env}</span>` : ''}</div></div></a>`; }).join('') || '<div class="empty">Sem mensagens. Toque em + para criar.</div>'}</div>`;
  if (ed) fab(() => mModelo({ titulo: '', texto: 'Saudações, prezado(a) {encarregado}.\n\n\n\n{director}\nClube {clube}', filtro: 'todos' }));
};
function vEnviar(el, m, ctx, ed) {
  let f = st.get('cs_f' + m.id) || m.filtro; const sel = new Set();
  const regista = (pid) => { ctx.en.push({ modelo_id: m.id, participante_id: pid, em: new Date(Date.now() + 3600e3).toISOString().replace('T', ' ').slice(0, 19) }); api('POST', `/c/${S.clube}/envios`, { participante_id: pid, modelo_id: m.id }).catch(() => {}); setTimeout(() => desenhar(), 300); };
  const desenhar = () => {
    if (f !== 'nenviados' && !FILTROS[f]) f = 'todos';
    const quando = (p) => ctx.en.filter((e) => e.modelo_id === m.id && e.participante_id === p.id).map((e) => e.em).sort().pop();
    const lst = f === 'nenviados' ? ctx.ps.filter((p) => !quando(p)) : ctx.ps.filter((p) => FILTROS[f][1](p, info(p, ctx)));
    const grupo = !pessoal(m.texto);
    el.innerHTML = `<p class="sub" style="margin:0"><a href="#/pais">← Mensagens</a></p><h1>${esc(m.titulo)}</h1>${ro()}
    <div class="card" style="white-space:pre-wrap;font-size:14px">${esc(lst[0] ? preencher(m.texto, lst[0], ctx) : m.texto)}</div>
    <p class="sub" style="margin-top:6px">${lst[0] ? 'Pré-visualização para ' + esc(lst[0].nome) + '. ' : ''}${ed ? '<a href="#" id="em">Editar modelo</a>' : ''}</p>
    ${grupo ? `<div class="acts" style="margin:0 0 12px"><a class="btn green" target="_blank" rel="noopener" href="${wa('', preencher(m.texto, ctx.ps[0] || { pagas: [], itens: [] }, ctx))}">${IC.wa} Enviar ao grupo dos pais</a></div>` : ''}
    <div class="chips">${[...Object.entries(FILTROS).map(([k, [n]]) => [k, n]), ['nenviados', 'Ainda não enviados']].map(([k, n]) => `<button data-f="${k}" class="${f === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <p class="sub">${lst.length} destinatário(s) · ${lst.filter(quando).length} já enviados</p>
    ${ed && lst.some((p) => p.telefone) ? `<div class="selbar"><label class="ck" style="margin:0"><input type="checkbox" id="st" ${lst.filter((p) => p.telefone).every((p) => sel.has(p.id)) && sel.size ? 'checked' : ''}> Seleccionar todos</label>
      <button class="btn green sm" id="es" ${sel.size ? '' : 'disabled'}>${IC.wa} Enviar a ${sel.size} seleccionado(s)</button></div>` : ''}
    <div class="list">${lst.map((p) => { const q = quando(p); return `<div class="row" data-p="${p.id}">${ed && p.telefone ? `<input type="checkbox" class="sel" data-s="${p.id}" ${sel.has(p.id) ? 'checked' : ''}>` : ''}<div class="t"><b>${esc(p.encarregado || 'Encarregado de ' + p.nome.split(' ')[0])}</b><small>${esc(p.nome)} · ${p.telefone ? esc(p.telefone) : '<span style="color:var(--red)">sem telefone</span>'}</small>
      ${q ? `<div><span class="tag ok">✓ Enviada ${dt(q.slice(0, 10))} ${q.slice(11, 16)}</span></div>` : ''}</div>
      ${ed && p.telefone ? `<a class="btn green sm" data-wa="${p.id}" target="_blank" rel="noopener" href="${wa(p.telefone, preencher(m.texto, p, ctx))}">${IC.wa} Enviar</a>` : ''}</div>`; }).join('') || '<div class="empty">Ninguém neste filtro 🎉</div>'}</div>`;
    el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { f = b.dataset.f; st.set('cs_f' + m.id, f); desenhar(); }));
    if ($('#em')) $('#em').onclick = (e) => { e.preventDefault(); mModelo(m); };
    el.querySelectorAll('[data-wa]').forEach((a) => (a.onclick = (e) => { e.stopPropagation(); regista(+a.dataset.wa); }));
    el.querySelectorAll('[data-s]').forEach((c) => (c.onclick = (e) => { e.stopPropagation(); c.checked ? sel.add(+c.dataset.s) : sel.delete(+c.dataset.s); desenhar(); }));
    if ($('#st', el)) $('#st', el).onchange = (e) => { lst.filter((p) => p.telefone).forEach((p) => (e.target.checked ? sel.add(p.id) : sel.delete(p.id))); desenhar(); };
    if ($('#es', el)) $('#es', el).onclick = () => serie(lst.filter((p) => sel.has(p.id)));
    if (ed) el.querySelectorAll('.row[data-p]').forEach((r) => (r.onclick = (e) => { if (e.target.closest('a,input')) return; const p = ctx.ps.find((x) => x.id === +r.dataset.p);
      modal(`<h3>Mensagem para ${esc(p.encarregado || 'o encarregado de ' + p.nome)}</h3><p class="sub">Pode alterar o texto só para esta pessoa.</p><textarea id="tx" style="min-height:320px">${esc(preencher(m.texto, p, ctx))}</textarea>
        <label>Telefone</label><input id="tl" inputmode="tel" value="${esc(p.telefone)}">
        <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><a class="btn green" id="go" target="_blank" rel="noopener" href="#">${IC.wa} Abrir no WhatsApp</a></div>`, (mm) => {
          const upd = () => ($('#go', mm).href = wa($('#tl', mm).value, $('#tx', mm).value)); upd(); $('#tx', mm).oninput = upd; $('#tl', mm).oninput = upd;
          $('#go', mm).onclick = () => { if (!$('#tl', mm).value.trim()) { toast('Indique o telefone', 1); return false; } fechar(); regista(p.id); };
        }); }));
  };
  // envio em série: um toque por pai, a app passa sozinha ao seguinte
  const serie = (fila) => {
    let i = 0, feitos = 0;
    const passo = () => {
      if (i >= fila.length) { modal(`<h3>Envio concluído ✅</h3><p>Mensagem aberta para <b>${feitos}</b> de ${fila.length} encarregados.</p><div class="acts"><button class="btn" onclick="fechar()">Fechar</button></div>`); sel.clear(); desenhar(); return; }
      const p = fila[i], txt = preencher(m.texto, p, ctx);
      modal(`<h3>Envio em série · ${i + 1} de ${fila.length}</h3><div class="bar" style="margin:6px 0 12px"><span style="width:${pct(i, fila.length)}%"></span></div>
        <p style="margin:0"><b>${esc(p.encarregado || 'Encarregado de ' + p.nome)}</b><br><small style="color:var(--mut)">${esc(p.nome)} · ${esc(p.telefone)}</small></p>
        <div class="card" style="white-space:pre-wrap;font-size:13px;max-height:38vh;overflow:auto;margin-top:10px">${esc(txt)}</div>
        <p class="sub" style="margin-top:8px">Toque no botão verde, envie no WhatsApp e volte a esta página: aparece logo o encarregado seguinte.</p>
        <div class="acts"><button class="btn sec" id="sp">Parar</button><button class="btn sec" id="sk">Saltar</button><a class="btn green" id="sg" target="_blank" rel="noopener" href="${wa(p.telefone, txt)}">${IC.wa} Enviar e seguir</a></div>`, (mm) => {
        mm.onclick = null;
        $('#sp', mm).onclick = () => { fechar(); sel.clear(); desenhar(); };
        $('#sk', mm).onclick = () => { i++; passo(); };
        $('#sg', mm).onclick = () => { regista(p.id); feitos++; i++; setTimeout(passo, 400); };
      });
    };
    passo();
  };
  desenhar();
}
function mModelo(m) {
  modal(`<h3>${m.id ? 'Editar mensagem' : 'Nova mensagem'}</h3><form id="f"><label>Título</label><input name="titulo" value="${esc(m.titulo)}" placeholder="Ex.: Reunião de pais" required>
   <label>Para quem (filtro inicial)</label><select name="filtro">${Object.entries(FILTROS).map(([k, [n]]) => `<option value="${k}" ${m.filtro === k ? 'selected' : ''}>${n}</option>`).join('')}</select>
   <label>Texto</label><textarea name="texto" style="min-height:260px" required>${esc(m.texto)}</textarea>
   <p class="sub" style="margin:8px 0 4px">Toque para inserir um campo que a app preenche para cada pessoa:</p><div>${CAMPOS.map(([k, n]) => `<button type="button" class="tag b" data-c="${k}" title="${n}">${n}</button>`).join('')}</div>
   <div class="acts">${m.id ? '<button type="button" class="btn red" id="del">Apagar</button>' : ''}<button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Guardar</button></div></form>`, (mm) => {
    const ta = $('[name=texto]', mm);
    mm.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { const i = ta.selectionStart ?? ta.value.length, t = `{${b.dataset.c}}`; ta.value = ta.value.slice(0, i) + t + ta.value.slice(ta.selectionEnd ?? i); ta.focus(); ta.selectionStart = ta.selectionEnd = i + t.length; }));
    if (m.id) $('#del', mm).onclick = async () => { if (!confirm('Apagar esta mensagem?')) return; await api('DELETE', `/c/${S.clube}/modelos/${m.id}`); fechar(); location.hash = '#/pais'; render(); };
    $('#f', mm).onsubmit = async (e) => { e.preventDefault(); const f = e.target, b = { titulo: f.titulo.value, texto: f.texto.value, filtro: f.filtro.value };
      try { const r = await api(m.id ? 'PUT' : 'POST', `/c/${S.clube}/modelos${m.id ? '/' + m.id : ''}`, b); fechar(); toast('Guardado'); if (!m.id) location.hash = '#/pais/' + r.id; else render(); } catch (er) { toast(er.message, 1); } };
  });
}

// ---------- MATERIAL INDIVIDUAL ----------
V.material = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const [its, ps0] = await Promise.all([api('GET', `/c/${S.clube}/itens`), api('GET', `/c/${S.clube}/participantes`)]), ed = pode(), ps = ps0.filter((p) => !p.desistiu), n = ps.length;
  const nome = S.clubes.find((c) => c.id === S.clube)?.nome || '';
  el.innerHTML = `<div class="print-h"><b>Material individual</b> — ${esc(nome)}</div><h1>Material</h1><p class="sub">Quem tem o quê · toque num item para ver e marcar${ed ? ' · + para criar item' : ''}</p>${ro()}
  <div class="list">${its.map((i) => { const pc = pct(i.tem, n); return `<div class="row" data-i="${i.id}"><div class="t"><b>${esc(i.nome)}</b><div class="bar ${pc < 40 ? 'r' : pc < 80 ? 'o' : ''}" style="margin-top:6px"><span style="width:${pc}%"></span></div></div>
    <div class="v"><b>${i.tem}/${n}</b><br><small style="color:${n - i.tem ? 'var(--red)' : 'var(--green)'}">${n - i.tem ? 'faltam ' + (n - i.tem) : 'completo'}</small></div></div>`; }).join('') || '<div class="empty">Sem itens. Toque em + para criar.</div>'}</div>
  <div class="acts noprint"><button class="btn sec" id="ex">${IC.csv} Excel: quem tem o quê</button></div>`;
  $('#ex').onclick = () => baixar(`material_${nome}.csv`, csv(['Nome', 'Categoria', ...its.map((i) => i.nome)], ps.map((p) => [p.nome, p.categoria, ...its.map((i) => (p.itens.includes(i.id) ? 'Sim' : 'Não'))])));
  el.querySelectorAll('[data-i]').forEach((r) => (r.onclick = () => mItem(its.find((i) => i.id === +r.dataset.i), ps, ed)));
  if (ed) fab(() => modal(`<h3>Novo item</h3><form id="f"><label>Nome do item</label><input name="nome" placeholder="Ex.: Bíblia, Cantil, Kit de higiene" required><div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Criar</button></div></form>`, (m) => {
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); try { await api('POST', `/c/${S.clube}/itens`, { nome: e.target.nome.value }); fechar(); render(); } catch (er) { toast(er.message, 1); } }; }));
};
function mItem(i, ps, ed) {
  let soFalta = false;
  const desenhar = (m) => {
    const l = ps.filter((p) => !soFalta || !p.itens.includes(i.id)), tem = ps.filter((p) => p.itens.includes(i.id)).length;
    $('.sheet', document).innerHTML = `<h3>${esc(i.nome)}</h3><p class="sub">${tem} de ${ps.length} têm</p>
     <div class="chips"><button class="${soFalta ? '' : 'on'}" data-v="0">Todos</button><button class="${soFalta ? 'on' : ''}" data-v="1">Quem falta (${ps.length - tem})</button></div>
     <div class="list">${l.map((p) => { const on = p.itens.includes(i.id); return `<div class="row" data-p="${p.id}"><span class="chk ${on ? 'on' : ''}">${on ? IC.ok : ''}</span><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria}</small></div></div>`; }).join('') || '<p class="sub">Todos têm ✅</p>'}</div>
     <div class="acts">${ed ? '<button class="btn red" id="del">Apagar item</button>' : ''}<button class="btn sec" id="fx">Fechar</button></div>`;
    const sh = $('.sheet');
    sh.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { soFalta = b.dataset.v === '1'; desenhar(); }));
    $('#fx', sh).onclick = () => { fechar(); render(); };
    if (!ed) return;
    $('#del', sh).onclick = async () => { if (!confirm(`Apagar o item "${i.nome}" da lista?`)) return; await api('DELETE', `/c/${S.clube}/itens/${i.id}`); fechar(); render(); };
    sh.querySelectorAll('[data-p]').forEach((r) => (r.onclick = async () => { const p = ps.find((x) => x.id === +r.dataset.p), on = p.itens.includes(i.id);
      try { await api('PUT', `/c/${S.clube}/participantes/${p.id}/item/${i.id}`, { sim: on ? 0 : 1 }); p.itens = on ? p.itens.filter((x) => x !== i.id) : [...p.itens, i.id]; desenhar(); } catch (er) { toast(er.message, 1); } }));
  };
  modal('', () => desenhar());
}

// ---------- CHECKLIST ----------
V.tarefas = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const ts = await api('GET', `/c/${S.clube}/tarefas`), h = S.me.hoje, ed = pode();
  el.innerHTML = `<h1>Checklist</h1><p class="sub">${ts.filter((t) => t.feita).length} de ${ts.length} feitas</p>${ro()}
  ${[...new Set(ts.map((t) => t.fase))].map((f) => `<div class="fase">${esc(f)}</div><div class="list">${ts.filter((t) => t.fase === f).map((t) => { const k = dias(h, t.prazo);
    return `<div class="row ${t.feita ? 'done' : ''}" data-o="${t.ordem}"><span class="chk ${t.feita ? 'on' : ''}">${t.feita ? IC.ok : ''}</span><div class="t"><b>${esc(t.titulo)}</b></div><span class="tag ${t.feita ? 'ok' : k < 0 ? 'no' : k <= 7 ? 'w' : 'b'}">${t.feita ? 'Feita' : k < 0 ? 'Atrasada' : dt(t.prazo)}</span></div>`; }).join('')}</div>`).join('')}`;
  if (ed) el.querySelectorAll('[data-o]').forEach((r) => (r.onclick = async () => { const t = ts.find((x) => x.ordem === +r.dataset.o); try { await api('PUT', `/c/${S.clube}/tarefas/${t.ordem}`, { feita: !t.feita }); render(); } catch (e) { toast(e.message, 1); } }));
};

// ---------- CLUBES (Regional / Missão) ----------
let busca = '', reg = '', alertaF = '';
const ALERTAS = [['nomes', 'Com nomes por adicionar', (c) => semNomeDe(c) > 0], ['sem_contacto', 'Sem contacto do director', (c) => !c.ct_tel], ['sem_director', 'Sem director com acesso', (c) => !c.dir_id], ['sem_acampantes', 'Sem acampantes', (c) => !c.n],
  ['sem_adultos', 'Sem adultos inscritos', (c) => c.n && !c.dir], ['racio', 'Poucos adultos para os desbravadores', (c) => c.alertas.some((a) => a.startsWith('Mais de'))],
  ['atrasadas', 'Com tarefas atrasadas', (c) => c.atrasadas > 0], ['pagar', 'Com pagamentos em falta (após o prazo)', (c) => c.alertas.some((a) => a.includes('por pagar'))],
  ['aut', 'Com autorizações em falta (após o prazo)', (c) => c.alertas.some((a) => a.includes('autorização'))], ['pedidos', 'Com pedidos à espera', (c) => c.pedidos > 0]];
// inscritos oficiais (com e sem nome) vs. pessoas com nome na app
// inscritos de um clube = o maior entre o número oficial e os nomes na app (nomes a mais são inscrições novas)
const inscritosDe = (c) => Math.max(c.inscritos_oficial ?? 0, c.n), semNomeDe = (c) => Math.max(0, (c.inscritos_oficial ?? 0) - c.n);
const oficiais = (ls) => ({ of: ls.reduce((a, c) => a + inscritosDe(c), 0), sem: ls.reduce((a, c) => a + semNomeDe(c), 0) });
// contacto do director: botões WhatsApp e Ligar
const botoesContacto = (nome, t, clube) => t ? `<a class="acao wa" target="_blank" rel="noopener" href="${wa(t, `Maranata${nome ? ', ' + nome.split(' ')[0] : ''}! Sobre o Campori do clube ${clube}: `)}">${IC.wa}<span>WhatsApp</span></a><a class="acao ligar" href="tel:+244${String(t).replace(/\D/g, '').slice(-9)}">${IC.tel}<span>Ligar</span></a>` : '';
const verClubes = (r, a) => { reg = r || ''; alertaF = a || ''; busca = ''; location.hash = '#/visao'; };
V.visao = async (el) => {
  if (papel() === 'director') return V.painel(el);
  const ls = await api('GET', '/visao'), ev = S.me.evento, M = papel() === 'missao';
  const nrm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), AF = ALERTAS.find((x) => x[0] === alertaF);
  const f = ls.filter((c) => (!reg || c.regiao === reg) && (!AF || AF[2](c))).sort((a, b) => b.alertas.length - a.alertas.length || a.nome.localeCompare(b.nome));
  const s = (k) => f.reduce((a, c) => a + c[k], 0), npd = ls.reduce((a, c) => a + c.pedidos, 0);
  const agrupa = M && !reg && f.length > 12;
  const linhaClube = (c) => `<div class="row clube" data-id="${c.id}" data-txt="${esc(norm(c.nome + ' ' + c.regiao + ' ' + (c.ct_nome || '') + ' ' + (c.ct_tel || '')))}"><div class="t"><b>${esc(c.nome)}</b><small>${esc(c.regiao)} · ${c.n} com nome${c.desist ? ` · <b style="color:var(--red)">🚫 ${c.desist} desistiram</b>` : ''}${semNomeDe(c) ? ` · <b style="color:var(--red)">faltam ${semNomeDe(c)} nomes</b> (oficial ${c.inscritos_oficial})` : ''} <br>👤 ${c.ct_nome ? esc(c.ct_nome) : '<span style="color:var(--red)">sem nome do director</span>'}${c.ct_tel ? ' · ' + esc(c.ct_tel) : ' · <span style="color:var(--red)">sem telefone</span>'}${c.dir_id ? '' : ' · <span style="color:var(--mut)">sem acesso à app</span>'}</small>
    <div style="display:flex;gap:10px;margin-top:6px"><div style="flex:1"><small style="color:var(--mut)">Pago ${c.pct_pago}%</small><div class="bar ${c.pct_pago < 40 ? 'r' : c.pct_pago < 80 ? 'o' : ''}"><span style="width:${c.pct_pago}%"></span></div></div><div style="flex:1"><small style="color:var(--mut)">Checklist ${pct(c.feitas, c.total)}%</small><div class="bar ${pct(c.feitas, c.total) < 40 ? 'r' : 'o'}"><span style="width:${pct(c.feitas, c.total)}%"></span></div></div></div>
    <div>${c.pedidos ? `<span class="tag w">📨 ${c.pedidos} pedido(s)</span>` : ''}${c.alertas.map((a) => `<span class="tag no">${esc(a)}</span>`).join('')}</div></div>
    ${c.ct_tel || M ? `<div class="acoes">${botoesContacto(c.ct_nome, c.ct_tel, c.nome)}${M ? `<button class="acao gerir" data-dir="${c.id}">${IC.gerir}<span>Gerir</span></button>` : ''}</div>` : ''}</div>`;
  const nrm2 = ls.reduce((a, c) => a + (c.rem_pend || 0), 0);
  el.innerHTML = `${npd ? `<div class="alert" style="cursor:pointer" id="vp">📨 <b>${npd} pedido(s)</b> de inclusão/retirada à espera de resposta. Toque para ver.</div>` : ''}${nrm2 ? `<div class="alert" style="cursor:pointer" id="vr">🚌 <b>${nrm2} reporte(s) de transporte</b> à espera de validação. Toque para ver.</div>` : ''}<h1>Clubes</h1><p class="sub">${M ? 'Toda a Missão' : 'Região ' + esc(S.me.regiao?.nome)} · ${f.length} clubes · faltam ${dias(S.me.hoje, ev.inicio)} dias</p>
  <div class="grid"><div class="card kpi"><small>Inscritos</small><b>${oficiais(f).of}</b><i>${s('n')} com nome na app${oficiais(f).sem ? ` · <b style="font-size:inherit;display:inline;color:var(--red)">${oficiais(f).sem} sem nome</b>` : ''}</i></div><div class="card kpi gold"><small>Pago</small><b>${pct(s('recebido'), s('devido'))}%</b><i>${kz(s('recebido'))}</i></div>
   <div class="card kpi"><small>Checklist</small><b>${pct(s('feitas'), s('total'))}%</b></div><div class="card kpi red"><small>Clubes com alertas</small><b>${f.filter((c) => c.alertas.length).length}</b></div></div>
  <div class="tools" style="margin-top:12px"><input type="search" id="bu" placeholder="Procurar clube ou director…" value="${esc(busca)}">
   ${M ? `<select id="rg"><option value="">Todas as regiões</option>${[...new Set(ls.map((c) => c.regiao))].sort().map((r) => `<option ${r === reg ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>` : ''}
   <select id="fa"><option value="">Todos os clubes</option>${ALERTAS.map(([k, t]) => `<option value="${k}" ${alertaF === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
  <div class="list" id="lst">${!f.length ? `<div class="empty">${reg || alertaF ? 'Nenhum clube com estes filtros.' : 'Sem clubes.'}</div>` : agrupa ? [...new Set(f.map((c) => c.regiao))].sort().map((r) => { const cs = f.filter((c) => c.regiao === r), sr = (k) => cs.reduce((a, c) => a + c[k], 0), na = cs.filter((c) => c.alertas.length).length;
    return `<details class="grp"><summary><div class="t"><b>${esc(r)}</b><small>${cs.length} clube(s) · ${oficiais(cs).of} inscritos · pago ${pct(sr('recebido'), sr('devido'))}%</small></div>${na ? `<span class="tag no">⚠️ ${na}</span>` : '<span class="tag ok">✓</span>'}</summary><div class="list">${cs.map(linhaClube).join('')}</div></details>`; }).join('') : f.map(linhaClube).join('')}</div>
  <div class="acts noprint"><button class="btn sec" id="ex">${IC.csv} Excel (CSV)</button><button class="btn sec" id="exa">${IC.csv} Excel de todos os acampantes</button><button class="btn sec" id="pds">📨 Pedidos</button><button class="btn sec" id="rms">🚌 Transporte</button>${M ? '<button class="btn gold" id="im">Importar clubes</button><button class="btn gold" id="ia">Importar acampantes (todos os clubes)</button><button class="btn gold" id="ic">Importar contactos dos directores</button><button class="btn gold" id="al">🔑 Acessos em lote</button><button class="btn gold" id="dpc">🩺 Documentos por clube</button><button class="btn gold" id="act">🟢 Actividade</button><button class="btn sec" id="rgs">Regionais<span id="rgn"></span></button><button class="btn sec" id="cdn">Coordenação</button>' : ''}</div>`;
  const grp = () => el.querySelectorAll('details.grp').forEach((d) => { d.open = !!busca; d.style.display = busca && !d.querySelector('.row.clube:not([hidden])') ? 'none' : ''; });
  $('#bu').oninput = (e) => { busca = e.target.value; filtraLinhas($('#lst'), busca); grp(); };
  if (busca) { filtraLinhas($('#lst'), busca); grp(); }
  if ($('#rg')) $('#rg').onchange = (e) => { reg = e.target.value; redesenhar(); };
  $('#fa').onchange = (e) => { alertaF = e.target.value; redesenhar(); };
  $('#ex').onclick = () => baixar('clubes_campori.csv', csv(['Região', 'Clube', 'Director (contacto)', 'Telefone', 'Acampantes', 'Desbravadores', 'Direcção', 'Desistiram', 'Vão', 'Tudo pago', '% pago', 'Sem autorização', 'Sem ficha', '% material', 'Checklist', 'Alertas'], f.map((c) => [c.regiao, c.nome, c.ct_nome, c.ct_tel, c.n, c.dbv, c.dir, c.desist, c.vao, c.pagos, c.pct_pago, c.sem_aut, c.sem_ficha, c.pct_material, `${c.feitas}/${c.total}`, c.alertas.join(' | ')])));
  el.querySelectorAll('.row[data-id]').forEach((r) => (r.onclick = (e) => { if (e.target.closest('a,button')) return; S.clube = +r.dataset.id; st.set('cs_clube', S.clube); location.hash = '#/clube/painel'; }));
  el.querySelectorAll('[data-dir]').forEach((b) => (b.onclick = () => mAcesso(ls.find((c) => c.id === +b.dataset.dir))));
  if (M) { api('GET', '/registos').then((r) => { if (r.pedidos.length && $('#rgn')) { $('#rgn').innerHTML = ` · <b style="color:var(--red)">📝 ${r.pedidos.length} pedido(s)</b>`; } }).catch(() => {}); $('#act').onclick = () => (location.hash = '#/actividade'); $('#dpc').onclick = () => mDocsPorClube(ls); $('#al').onclick = () => mAcessosLote(ls); $('#im').onclick = mImportar; $('#rgs').onclick = mRegionais; $('#cdn').onclick = mCoordenacao; $('#ic').onclick = mImportarContactos; $('#ia').onclick = mImportarTodos; }
  $('#exa').onclick = async () => { try { const L = await api('GET', '/acampantes');
    const tr = (x) => (x.transp_validado ? 'Validado pela Missão' : x.transp_remessa ? 'Reportado à Missão' : x.pago_transporte ? 'Recolhido no clube' : 'Não pago');
    baixar('acampantes_todos_campori.csv', csv(['Nº', 'Região', 'Clube', 'Nome', 'Categoria', 'Data de nascimento', 'Idade', 'Situação', 'Motivo da desistência', 'Inscrição', 'Transporte'],
      L.map((x, i) => [i + 1, x.regiao, x.clube, x.nome, x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção', x.nascimento || '', idade(x.nascimento) ?? '', x.desistiu ? 'Desistiu' : 'Vai ao Campori', x.desistiu ? (x.desist_motivo || '') : '', x.pago_inscricao ? 'Paga' : 'Não paga', tr(x)])));
    toast(`${L.length} acampantes exportados`); } catch (e) { toast(e.message, 1); } };
  $('#pds').onclick = mPedidos; if ($('#vp')) $('#vp').onclick = mPedidos; $('#rms').onclick = mRemessas; if ($('#vr')) $('#vr').onclick = mRemessas;
  el.insertAdjacentHTML('beforeend', `<p class="sub noprint" style="text-align:center;margin-top:18px">${instalada() ? '' : '<a href="#" onclick="event.preventDefault();mInstalar()">📲 Instalar a app</a> · '}<a href="#" id="cs">Trocar a minha senha</a></p>`);
  $('#cs', el).onclick = (e) => { e.preventDefault(); mSenha(false); };
};



// ===================== PAGAMENTOS (filtro por contribuição + transporte em 3 etapas) =====================
let pgF = { k: 'transporte', s: '' }, buscaPg = '';
const resumoT = (ps) => { const t = S.me.evento.transporte, c = (e) => ps.filter((p) => estT(p) === e).length;
  return { rec: c(1), rep: c(2), val: c(3), tot: ps.length, t }; };
V.pagamentos = async (el) => {
  if (!S.clube) return (el.innerHTML = '<div class="empty">Ainda não há clubes.</div>');
  const [ps, ks, rs] = await Promise.all([api('GET', `/c/${S.clube}/participantes`), api('GET', `/c/${S.clube}/contribuicoes`), api('GET', `/c/${S.clube}/remessas`)]), ed = pode(), ev = S.me.evento;
  const nomeC = S.clubes.find((c) => c.id === S.clube)?.nome || S.me.clube?.nome || '';
  const CT = [['inscricao', 'Inscrição'], ['transporte', 'Transporte'], ...ks.map((k) => ['c' + k.id, k.nome])];
  if (!CT.some((x) => x[0] === pgF.k)) pgF.k = 'transporte';
  const K = pgF.k, kc = ks.find((k) => 'c' + k.id === K), nomeK = CT.find((x) => x[0] === K)[1];
  const val = (p) => (K === 'inscricao' ? p.taxa : K === 'transporte' ? ev.transporte : valorK(kc, p));
  const pagou = (p) => (K === 'inscricao' ? !!p.pago_inscricao : K === 'transporte' ? !!p.pago_transporte : p.pagas.includes(kc.id));
  const SIT = { '': ['Todos', () => true], sim: [K === 'transporte' ? 'Pagou (recolhido)' : 'Pagou', pagou], nao: ['Não pagou', (p) => !pagou(p)],
    ...(K === 'transporte' ? { rec: ['Por reportar', (p) => estT(p) === 1], rep: ['Reportado', (p) => estT(p) === 2], val: ['Validado pela Missão', (p) => estT(p) === 3] } : {}) };
  if (!SIT[pgF.s]) pgF.s = '';
  const base = ps.filter((p) => val(p) > 0 && (!p.desistiu || pagou(p))), l = base.filter(SIT[pgF.s][1]), tot = (x) => x.reduce((a, p) => a + val(p), 0);
  const T = resumoT(ps), dirOuMissao = ed;
  const estado = (p) => (K === 'transporte' ? ['Por pagar', 'Recolhido', 'Reportado à Missão', 'Validado pela Missão'][estT(p)] : pagou(p) ? 'Pago' : 'Por pagar');
  const botao = (p) => K === 'inscricao' ? `<button class="tag ${p.pago_inscricao ? 'ok' : 'no'}" data-k="pago_inscricao">${p.pago_inscricao ? '✓ Pago' : '✗ Por pagar'}</button>`
    : K === 'transporte' ? tagT(p, 'data-k="pago_transporte"') : `<button class="tag ${pagou(p) ? 'ok' : 'no'}" data-c="${kc.id}">${pagou(p) ? '✓ Pago' : '✗ Por pagar'}</button>`;
  const linha = (p) => `<div class="row" data-id="${p.id}" data-txt="${esc(norm(p.nome + ' ' + (p.encarregado || '')))}"><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria} · ${kz(val(p))}${p.desistiu ? ' · <span style="color:var(--red)">🚫 desistiu</span>' : ''}</small></div><div class="v">${botao(p)}</div></div>`;
  const ER = { pendente: ['w', 'À espera da Missão'], validada: ['ok', 'Validada'], recusada: ['no', 'Recusada'] };
  el.innerHTML = `<h1>Pagamentos</h1><p class="sub">${esc(nomeC)} · toque na etiqueta para marcar quem pagou</p>
  <div class="card"><b>🚌 Transporte (${kz(ev.transporte)} por pessoa)</b>
   <div class="grid" style="margin-top:8px"><div class="card kpi"><small>Recolhido</small><b>${T.rec + T.rep + T.val}</b><i>${kz((T.rec + T.rep + T.val) * T.t)}</i></div>
    <div class="card kpi gold"><small>Reportado, à espera</small><b>${T.rep}</b><i>${kz(T.rep * T.t)}</i></div>
    <div class="card kpi green"><small>Validado pela Missão</small><b>${T.val}</b><i>${kz(T.val * T.t)}</i></div>
    <div class="card kpi red"><small>Por reportar</small><b>${T.rec}</b><i>${kz(T.rec * T.t)}</i></div></div>
   ${T.rec && dirOuMissao && (missao() || !fechou()) ? `<div class="acts" style="margin-top:8px"><button class="btn gold" id="rp">📤 Reportar à Missão: ${T.rec} pessoa(s) · ${kz(T.rec * T.t)}</button></div>` : ''}
   ${rs.length ? `<div class="list" style="margin-top:8px">${rs.slice(0, 5).map((x) => `<div class="row" style="cursor:default"><div class="t"><b>${x.n} pessoa(s) · ${kz(x.valor)}</b><small>Reportado a ${dt(x.criado_em.slice(0, 10))}${x.estado === 'validada' ? ` · validadas ${x.n_validados}` : ''}${x.nota ? ' · ' + esc(x.nota) : ''}</small></div><span class="tag ${ER[x.estado][0]}">${ER[x.estado][1]}</span></div>`).join('')}</div>` : ''}
   <p class="sub" style="margin:8px 0 0">Depois de reportar, a Missão pede o comprovativo pelo WhatsApp e valida. Só o que for validado conta como pago na Missão.</p></div>
  <h2>Quem pagou o quê</h2>
  <div class="tools"><select id="pk">${CT.map(([k, n]) => `<option value="${k}" ${k === K ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
   <input type="search" id="bpg" placeholder="Procurar nome…" value="${esc(buscaPg)}" autocomplete="off"></div>
  <div class="chips">${Object.entries(SIT).map(([k, [n, f]]) => `<button data-s="${k}" class="${pgF.s === k ? 'on' : ''}">${n} (${base.filter(f).length})</button>`).join('')}</div>
  <p class="sub"><b>${l.length}</b> pessoa(s) · <b>${kz(tot(l))}</b></p>
  <div class="list" id="lpg">${l.map(linha).join('') || '<div class="empty">Ninguém nesta situação.</div>'}</div>
  <div class="acts noprint"><button class="btn" id="pdf">${IC.print} Baixar PDF</button><button class="btn sec" id="ex">${IC.csv} Excel (CSV)</button></div>`;
  const lst = $('#lpg', el);
  $('#pk', el).onchange = (e) => { pgF = { k: e.target.value, s: '' }; redesenhar(); };
  el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { pgF.s = b.dataset.s; redesenhar(); }));
  $('#bpg', el).oninput = (e) => { buscaPg = e.target.value; filtraLinhas(lst, buscaPg); }; if (buscaPg) filtraLinhas(lst, buscaPg);
  lst.onclick = (e) => { const b = e.target.closest('[data-k],[data-c]'), r = e.target.closest('.row[data-id]'); if (!b || !r) return;
    alterna(ps.find((x) => x.id === +r.dataset.id), b, (q) => { const o = lst.querySelector(`.row[data-id="${q.id}"]`); if (o) o.outerHTML = linha(q); }); };
  const filtroTxt = `${nomeK} · ${SIT[pgF.s][0]}`;
  $('#pdf', el).onclick = () => janelaImpressao(`Pagamentos — ${filtroTxt}`, `<p><b>${l.length}</b> pessoa(s) · total <b>${kz(tot(l))}</b> · ${dt(S.me.hoje)}</p>
    <table><tr><th>#</th><th>Nome</th><th>Categoria</th><th>Situação</th><th style="text-align:right">Valor</th></tr>${l.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.nome)}</td><td>${p.categoria}</td><td>${estado(p)}</td><td style="text-align:right">${kz(val(p))}</td></tr>`).join('')}
    <tr><th colspan="4">Total</th><th style="text-align:right">${kz(tot(l))}</th></tr></table>
    ${K === 'transporte' ? `<p style="margin-top:14px">Transporte: recolhido ${T.rec + T.rep + T.val} (${kz((T.rec + T.rep + T.val) * T.t)}) · reportado à espera ${T.rep} (${kz(T.rep * T.t)}) · validado pela Missão ${T.val} (${kz(T.val * T.t)})</p>` : ''}`,
    'table{width:100%;border-collapse:collapse;margin-top:10px}th,td{border:1px solid #bbb;padding:5px 7px;text-align:left}th{background:#eee}');
  $('#ex', el).onclick = () => baixar(`pagamentos_${nomeK}_${nomeC}.csv`, csv(['Nome', 'Categoria', 'Contribuição', 'Situação', 'Valor (Kz)'], l.map((p) => [p.nome, p.categoria, nomeK, estado(p), val(p)])));
  if ($('#rp', el)) $('#rp', el).onclick = async () => {
    if (!confirm(`Reportar à Missão o transporte de ${T.rec} pessoa(s), ${kz(T.rec * T.t)}?\n\nDepois de reportado, só a Missão pode alterar estes pagamentos.`)) return;
    try { const r = await api('POST', `/c/${S.clube}/remessas`); toast(`Reportado: ${r.n} pessoa(s) · ${kz(r.valor)}. A Missão vai pedir o comprovativo.`); refrescar(true); } catch (er) { toast(er.message, 1); } };
};
// Missão: validar o transporte reportado pelos clubes
async function mRemessas() {
  const rs = await api('GET', '/remessas'), M = missao(), pend = rs.filter((x) => x.estado === 'pendente'), feitas = rs.filter((x) => x.estado !== 'pendente');
  const ER = { validada: ['ok', 'Validada'], recusada: ['no', 'Recusada'] };
  modal(`<h3>Transporte reportado pelos clubes</h3>${fechou() ? `<div class="alert">🔒 <b>Prazo terminado (16/12, 17h30).</b> Os reportes por validar foram recusados automaticamente e voltaram aos clubes. Excepções: a Missão valida à mão, na lista do clube, tocando no transporte da pessoa.</div>` : `<p class="sub">Peça o comprovativo pelo WhatsApp e valide. Desmarque quem não estiver no comprovativo: essas pessoas voltam para o clube como "recolhido".</p>`}
   ${pend.map((x) => `<div class="card" style="margin-top:10px" data-r="${x.id}"><b>${esc(x.clube)}</b><br><small class="sub">${esc(x.regiao)} · reportado a ${dt(x.criado_em.slice(0, 10))} por ${esc(x.criado_por || '')}</small>
     <p style="margin:6px 0"><b>${x.n} pessoa(s) · ${kz(x.valor)}</b></p>
     <details><summary>Ver nomes</summary>${x.pessoas.map((p) => `<label class="ck"><input type="checkbox" value="${p.id}" checked ${M ? '' : 'disabled'}> ${esc(p.nome)} <small>(${p.categoria})</small></label>`).join('')}</details>
     <div class="acts">${x.dir_tel ? `<a class="btn green sm" target="_blank" rel="noopener" href="${wa(x.dir_tel, `Maranata${x.dir_nome ? ', ' + x.dir_nome.split(' ')[0] : ''}! Recebemos na app o reporte do transporte do clube ${x.clube}: ${x.n} pessoa(s), ${kz(x.valor)}. Por favor envie-nos o comprovativo do pagamento.`)}">${IC.wa} Pedir comprovativo</a>` : '<span class="sub">Sem contacto do director</span>'}
      ${M && !fechou() ? `<button class="btn red sm" data-rec="${x.id}">Recusar</button><button class="btn sm" data-val="${x.id}">Validar</button>` : ''}</div></div>`).join('') || '<div class="alert ok">✅ Nada à espera de validação.</div>'}
   ${feitas.length ? `<h3 style="margin-top:16px">Tratadas nos últimos 30 dias</h3><div class="list">${feitas.map((x) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(x.clube)}</b><small>${x.estado === 'validada' ? `${x.n_validados} de ${x.n} validadas` : `${x.n} pessoa(s)`} · ${dt(x.validado_em.slice(0, 10))} · ${esc(x.validado_por || '')}${x.nota ? ' · ' + esc(x.nota) : ''}</small></div><span class="tag ${ER[x.estado][0]}">${ER[x.estado][1]}</span></div>`).join('')}</div>` : ''}
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    m.querySelectorAll('[data-val]').forEach((b) => (b.onclick = async () => { const c = m.querySelector(`[data-r="${b.dataset.val}"]`), fora = [...c.querySelectorAll('input[type=checkbox]:not(:checked)')].map((x) => +x.value);
      const x = pend.find((y) => y.id === +b.dataset.val), n = x.n - fora.length;
      if (!confirm(`Validar ${n} de ${x.n} pessoa(s) do clube ${x.clube} (${kz(n * S.me.evento.transporte)})?`)) return;
      try { const r = await api('PUT', '/remessas/' + x.id, { acao: 'validar', excluir: fora }); toast(`Validado: ${r.validados} pessoa(s) · ${kz(r.valor)}`); mRemessas(); renderTudo(); } catch (er) { toast(er.message, 1); } }));
    m.querySelectorAll('[data-rec]').forEach((b) => (b.onclick = async () => { const nota = prompt('Motivo da recusa (o director vai ver):'); if (nota === null) return;
      try { await api('PUT', '/remessas/' + b.dataset.rec, { acao: 'recusar', nota }); toast('Recusado'); mRemessas(); renderTudo(); } catch (er) { toast(er.message, 1); } }));
  });
}

// ===================== ASSISTENTE IA =====================
let iaHist = [];
const mdIA = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>').replace(/^\s*[-*•]\s+/gm, '• ').replace(/\n/g, '<br>');
function mAssistente() {
  const P = { director: ['Quem ainda não pagou a inscrição?', 'Quantos já pagaram o transporte e quanto falta?', 'Quem não tem autorização dos pais?', 'Resumo do meu clube'],
    regional: ['Que clubes da minha região têm nomes em falta?', 'Quanto já foi recebido na minha região?', 'Que clubes ainda não reportaram o transporte?', 'Resumo da minha região'],
    missao: ['Resumo geral da Missão', 'Que regiões têm mais nomes em falta?', 'Que clubes têm transporte à espera de validação?', 'Quais os 10 clubes com menos pagamentos?'] }[S.me.user.papel] || [];
  modal(`<h3>💬 Assistente do Campori</h3><p class="sub" style="margin:0">Responde só com os dados da app que pode ver. É uma IA: confirme os números importantes.</p>
   <div id="chat" class="chat"></div>
   <div class="chips" id="sug">${P.map((x) => `<button type="button">${esc(x)}</button>`).join('')}</div>
   <form id="fq" class="chatf"><input id="q" placeholder="Escreva a sua pergunta…" autocomplete="off" maxlength="500"><button class="btn" id="env">Enviar</button></form>
   <div class="acts"><button type="button" class="btn sec sm" id="lim">Limpar conversa</button><button type="button" class="btn sec sm" onclick="fechar()">Fechar</button></div>`, (m) => {
    const chat = $('#chat', m), pinta = () => { chat.innerHTML = iaHist.map((x) => `<div class="msg ${x.role === 'user' ? 'eu' : 'ia'}">${x.role === 'user' ? esc(x.content) : mdIA(x.content)}</div>`).join('') || '<p class="sub">Faça uma pergunta ou toque numa sugestão.</p>'; chat.scrollTop = chat.scrollHeight; };
    pinta();
    const pergunta = async (q) => {
      q = q.trim(); if (!q) return; $('#q', m).value = ''; $('#env', m).disabled = true; $('#sug', m).hidden = true;
      const hist = iaHist.slice(-6); iaHist.push({ role: 'user', content: q }); pinta();
      chat.insertAdjacentHTML('beforeend', '<div class="msg ia pensa">A pensar…</div>'); chat.scrollTop = chat.scrollHeight;
      try { const r = await api('POST', '/ia', { pergunta: q, historico: hist }); iaHist.push({ role: 'assistant', content: r.resposta }); }
      catch (e) { iaHist.push({ role: 'assistant', content: '⚠️ ' + e.message }); }
      pinta(); $('#env', m).disabled = false; $('#q', m).focus();
    };
    $('#fq', m).onsubmit = (e) => { e.preventDefault(); pergunta($('#q', m).value); };
    $('#sug', m).querySelectorAll('button').forEach((b) => (b.onclick = () => pergunta(b.textContent)));
    $('#lim', m).onclick = () => { iaHist = []; $('#sug', m).hidden = false; pinta(); };
  });
}

// ===================== MAIS (director) =====================
V.mais = async (el) => {
  const L = [['desafio', 'Desafio entre Missões', 'Provas do Campori · inscrições'], ['pagamentos', 'Pagamentos', 'Quem pagou o quê · transporte'], ['material', 'Material', 'Quem tem o quê'], ['tarefas', 'Checklist', 'Preparação do clube'], ['avisos', 'Avisos', 'Da Missão e da Região'], ['documentos', 'Documentos', 'Regulamento e outros']];
  if (S.me.user.papel === 'missao') L.unshift(['actividade', 'Actividade', 'Quem está a usar a app']);
  el.innerHTML = `<h1>Mais</h1><div class="mais">${L.map(([k, n, d]) => `<a href="#/${k}">${IC[k] || '<span style="font-size:22px;display:block;line-height:24px">🟢</span>'}${n}<br><small style="color:var(--mut);font-weight:400">${d}</small></a>`).join('')}
   <a href="#" id="cs">${IC.sair}Trocar senha<br><small style="color:var(--mut);font-weight:400">${esc(S.me.user.login)}</small></a>
   ${instalada() ? '' : `<a href="#" class="inst" onclick="event.preventDefault();mInstalar()"><span style="font-size:22px;display:block;line-height:24px">📲</span>Instalar a app<br><small style="color:var(--mut);font-weight:400">Ícone no ecrã do telemóvel</small></a>`}</div>`;
  $('#cs').onclick = (e) => { e.preventDefault(); mSenha(false); };
};

// ===================== DESAFIO ENTRE MISSÕES: cada região indica os seus participantes =====================
V.desafio = async (el) => {
  const M = missao(), dir = papel() === 'director', conv = S.me.user.convidada;
  const d = await api('GET', '/desafio' + (M ? '?m=' + (S.dsfM || 'msc') : '')), msc = d.m === 'msc';
  const fimTxt = new Date(d.fim).toLocaleString('pt-PT', { weekday: 'long', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Luanda' });
  const meus = dir ? d.provas.flatMap((x) => x.inscritos.filter((i) => i.clube_id === S.me.user.clube_id).map((i) => ({ ...i, provaNome: x.nome }))) : [];
  const anos = (i) => i.idade ?? idade(i.nascimento);
  const podeTirar = (x, i) => x.pode && (!dir || i.por_id === S.me.user.id) && (!x.clube || M || conv || i.regiao === S.me.regiao?.nome);
  const card = (x) => {
    const n = x.inscritos.length, cheio = n >= x.vagas;
    const quem = x.clube ? (msc ? 'Clubes · vagas para a MSC toda, por ordem de chegada' : 'Clubes') : x.lider ? 'Membros da direcção com conhecimentos de saúde' : x.sexo ? (x.sexo === 'M' ? 'Só meninos' : 'Só meninas') : 'Desbravadores';
    return `<div class="card dsc" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;flex-wrap:wrap">
      <div><b style="font-size:16px">${esc(x.nome)}</b><div class="sub" style="margin:2px 0 0">${M && msc && x.regiao ? `Região ${esc(x.regiao)} · ` : ''}${quem}${x.foto ? ' · 📷 com foto' : ''}</div></div>
      <span class="tag ${cheio ? 'ok' : n ? 'w' : ''}" style="font-size:13px">${n} de ${x.vagas} ${x.clube ? 'clube(s)' : 'vagas'}</span></div>
      <div class="bar" style="margin:8px 0"><span style="width:${Math.min(100, (100 * n) / x.vagas)}%"></span></div>
      ${x.titulo ? `<div class="sub" style="margin:4px 0">${x.grupo ? `<b>Grupo:</b> ${esc(x.info.grupo || '—')} · ` : ''}<b>${esc(x.titulo)}:</b> ${esc(x.info.titulo || '—')} ${x.pode ? `<a href="#" data-tit="${x.id}">✏️ editar</a>` : ''}</div>` : ''}
      ${n ? `<table><tbody>${x.inscritos.map((i, k) => `<tr><td style="width:28px">${k + 1}</td>
        ${x.foto ? `<td style="width:52px">${i.foto ? `<img data-foto="${i.id}" class="dft" alt="">` : x.pode ? `<button class="btn sec sm" data-fup="${i.id}" title="Pôr foto">📷</button>` : '<span class="dft vazio">—</span>'}</td>` : ''}
        <td><b>${esc(i.nome)}</b><br><small style="color:var(--mut)">${x.clube ? esc(i.regiao || '') : `${esc(i.clube || '')}${i.sexo ? ` · ${i.sexo === 'M' ? 'Masc.' : 'Fem.'}` : ''}${anos(i) != null ? ` · ${anos(i)} anos` : ''}`}${i.obs ? ` · ${esc(i.obs)}` : ''}</small></td>
        <td style="text-align:right;white-space:nowrap">${x.foto && i.foto && x.pode ? `<button class="btn sec sm" data-fup="${i.id}" title="Trocar foto">📷</button> ` : ''}${podeTirar(x, i) ? `<button class="btn red sm" data-rm="${i.id}" data-nm="${esc(i.nome)}">Tirar</button>` : ''}</td></tr>`).join('')}</tbody></table>` : `<p class="sub" style="margin:6px 0">Ainda ${x.clube ? 'nenhum clube indicado' : 'ninguém indicado'}.</p>`}
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">${x.pode && !cheio ? `<button class="btn sm" data-add="${x.id}">+ ${msc ? 'Indicar' : 'Inscrever'} ${x.clube ? 'clube' : x.lider ? 'líder' : 'desbravador'}</button>` : ''}${coord() ? `<button class="btn sec sm" data-pdf="${x.id}">🖨️ Lista (PDF)</button>` : ''}</div></div>`;
  };
  const regs = {}; for (const x of d.provas) (regs[x.clube ? 'Provas de clubes (toda a MSC)' : x.regiao] ||= []).push(x);
  const tot = d.provas.reduce((a, x) => a + x.vagas, 0), ins = d.provas.reduce((a, x) => a + x.inscritos.length, 0);
  el.innerHTML = `<h1>🏆 Desafio entre Missões</h1>
   ${M ? `<div class="seg" style="margin:4px 0 10px">${Object.entries(d.missoes).map(([k, n]) => `<button class="${k === d.m ? 'on' : ''}" data-m="${k}">${esc(k === 'msc' ? 'MSC' : n.replace('Missão ', ''))}</button>`).join('')}</div>` : ''}
   <p class="sub">${M || conv ? `${esc(d.missao_nome)} · <b>${ins} de ${tot}</b> vagas preenchidas.` : `Região ${esc(S.me.regiao?.nome || '')}`}</p>
   ${msc ? `<div class="alert ${d.fechou ? '' : 'info'}">${d.fechou
     ? `⏰ <b>O prazo dos regionais terminou</b> (${esc(fimTxt)}). ${dir ? 'Se a sua região ainda tiver vagas, <b>pode indicar desbravadores do seu clube</b> com transporte confirmado, por ordem de chegada.' : 'Os directores da região podem agora preencher as vagas que sobraram.'}`
     : `📅 <b>Prazo: ${esc(fimTxt)}.</b> ${dir ? 'Até lá quem indica é o regional. Se sobrarem vagas, os directores poderão preencher depois do prazo.' : 'Só aparecem desbravadores com transporte confirmado pela Missão (em Cabinda, todos os inscritos). Se não preencher as vagas até ao prazo, os directores da região são avisados e podem preenchê-las.'}`}</div>`
     : `<div class="alert info">✍️ ${conv ? 'Inscreva os participantes da sua Missão em cada prova: escreva o nome, o género, a idade e o clube.' : 'Missão convidada: os dados são escritos pelo coordenador dessa Missão.'} Na Oratória, na Música e na Poesia, ponha também a <b>foto</b> de cada participante (📷).</div>`}
   ${dir && meus.length ? `<div class="card" style="margin-bottom:12px"><b>Do seu clube (${meus.length})</b>${meus.map((i) => `<div style="margin-top:4px">✓ ${esc(i.nome)} <small style="color:var(--mut)">· ${esc(i.provaNome)}</small></div>`).join('')}</div>` : ''}
   ${d.provas.length ? (M && msc ? Object.entries(regs).sort((a, b) => (a[0].startsWith('Provas') - b[0].startsWith('Provas')) || a[0].localeCompare(b[0])).map(([r, L]) => `<h2 style="margin:18px 0 8px">${esc(r)}</h2>${L.map(card).join('')}`).join('') : d.provas.map(card).join('')) : '<div class="empty">Não há provas para a sua região.</div>'}`;
  const P = (id) => d.provas.find((x) => x.id === id);
  el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { S.dsfM = b.dataset.m; refrescar(); }));
  el.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => { const x = P(b.dataset.add); !msc ? mInscreverLivre(x, d.m) : x.clube ? mIndicarClube(x) : mIndicar(x); }));
  el.querySelectorAll('[data-rm]').forEach((b) => (b.onclick = async () => { if (!confirm(`Tirar ${b.dataset.nm} desta prova?`)) return; try { await api('DELETE', '/desafio/' + b.dataset.rm); toast('Retirado'); refrescar(); } catch (e) { toast(e.message, 1); } }));
  el.querySelectorAll('[data-tit]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); mDesafioTitulo(P(a.dataset.tit), d.m); }));
  el.querySelectorAll('[data-pdf]').forEach((b) => (b.onclick = () => pdfDesafio(P(b.dataset.pdf), d.missao_nome)));
  el.querySelectorAll('[data-fup]').forEach((b) => (b.onclick = () => escolherFoto(async (img) => { await api('POST', `/desafio/${b.dataset.fup}/foto`, { img }); toast('Foto guardada ✓'); refrescar(); })));
  el.querySelectorAll('img[data-foto]').forEach((im) => fotoDesafio(im.dataset.foto).then((u) => u && (im.src = u)));
};
// fotos do Desafio: reduzidas no telemóvel (máx. 480 px, JPEG) para gastar poucos dados
const FOTOS = {};
const fotoDesafio = (id) => (FOTOS[id] ||= api('GET', `/desafio/${id}/foto`).then((r) => r.img).catch(() => null));
function escolherFoto(fn) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = async () => { const f = inp.files[0]; if (!f) return; try { const img = await reduzirFoto(f); await fn(img); Object.keys(FOTOS).forEach((k) => delete FOTOS[k]); } catch (e) { toast(e.message || 'Não foi possível usar esta foto', 1); } };
  inp.click();
}
function reduzirFoto(f) {
  return new Promise((ok, no) => {
    const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.75)); };
    im.onerror = () => no(new Error('Ficheiro de imagem inválido')); im.src = u;
  });
}
const campoFoto = (x) => (x.foto ? `<label>Foto (opcional, pode pôr depois)</label><div style="display:flex;gap:10px;align-items:center"><button type="button" class="btn sec sm" id="dfb">📷 Escolher foto</button><img id="dfp" class="dft" hidden alt=""></div>` : '');
function ligarFoto(m, st) { const b = $('#dfb', m); if (b) b.onclick = () => escolherFoto(async (img) => { st.img = img; $('#dfp', m).src = img; $('#dfp', m).hidden = false; }); }
async function enviarFoto(id, st) { if (st.img && id) await api('POST', `/desafio/${id}/foto`, { img: st.img }).catch((e) => toast('Inscrito, mas a foto falhou: ' + e.message, 1)); }
async function mIndicar(x) {
  modal('<div class="empty">A carregar…</div>');
  let ls; try { ls = await api('GET', '/desafio/elegiveis?prova=' + x.id); } catch (e) { fechar(); return toast(e.message, 1); }
  const nrm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), st = {};
  modal(`<h3>Indicar para: ${esc(x.nome)}</h3><p class="sub">${x.lider ? 'Membros da direcção' : 'Desbravadores'} ${x.regiao === 'Cabinda' ? 'inscritos' : 'com transporte confirmado'}${papel() === 'director' ? ' do seu clube' : ' da região'} · ${ls.length} disponíveis · faltam ${x.vagas - x.inscritos.length} vaga(s)</p>
    <input id="dq" placeholder="Procurar nome ou clube…" style="margin-bottom:8px">
    <div id="dl" style="max-height:40vh;overflow:auto;border:1px solid var(--line);border-radius:10px"></div>
    <div id="dsel" hidden style="margin-top:10px"><p style="margin:4px 0"><b id="dnm"></b></p>
     ${x.sexo || x.lider ? '' : '<label>Género</label><select id="dsx"><option value="">— escolha —</option><option value="M">Masculino</option><option value="F">Feminino</option></select>'}
     ${x.obs ? `<label>${esc(x.obs)}</label><input id="dob" placeholder="Ex.: enfermeira, curso de primeiros socorros">` : ''}${campoFoto(x)}</div>
    <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="dok" disabled>Indicar</button></div>`, (m) => ligarFoto(m, st));
  let sel = null;
  const pinta = () => { const q = nrm($('#dq').value); const L = ls.filter((p) => !q || nrm(p.nome + ' ' + p.clube).includes(q)).filter((p) => !x.sexo || !p.sexo || p.sexo === x.sexo);
    $('#dl').innerHTML = L.length ? L.map((p) => `<label class="dli" style="display:flex;gap:10px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line);cursor:pointer"><input type="radio" name="dp" value="${p.id}" style="width:auto" ${sel?.id === p.id ? 'checked' : ''}><span><b>${esc(p.nome)}</b><br><small style="color:var(--mut)">${esc(p.clube)}${idade(p.nascimento) != null ? ` · ${idade(p.nascimento)} anos` : ''}${p.sexo ? ` · ${p.sexo === 'M' ? 'Masc.' : 'Fem.'}` : ''}</small></span></label>`).join('') : '<div class="empty">Ninguém disponível.</div>';
    $('#dl').querySelectorAll('input').forEach((r) => (r.onchange = () => { sel = ls.find((p) => p.id === +r.value); $('#dsel').hidden = false; $('#dnm').textContent = sel.nome; if ($('#dsx')) $('#dsx').value = sel.sexo || ''; $('#dok').disabled = false; })); };
  $('#dq').oninput = pinta; pinta();
  $('#dok').onclick = async () => {
    if (!sel) return; const sexo = x.sexo || ($('#dsx') ? $('#dsx').value : '');
    if (!x.sexo && !x.lider && !sexo) return toast('Escolha o género', 1);
    $('#dok').disabled = true;
    try { const r = await api('POST', '/desafio', { prova: x.id, participante_id: sel.id, sexo, obs: $('#dob') ? $('#dob').value : '' }); await enviarFoto(r.id, st); fechar(); toast(`${sel.nome} indicado(a) ✓`); refrescar(); }
    catch (e) { $('#dok').disabled = false; toast(e.message, 1); }
  };
}
async function mIndicarClube(x) {
  modal('<div class="empty">A carregar…</div>');
  let ls; try { ls = await api('GET', '/desafio/elegiveis?prova=' + x.id); } catch (e) { fechar(); return toast(e.message, 1); }
  modal(`<h3>Indicar clube: ${esc(x.nome)}</h3><p class="sub">${x.vagas} vaga(s) para a MSC toda · faltam ${x.vagas - x.inscritos.length}. ${missao() ? '' : 'Só aparecem os clubes da sua região.'}</p>
    <select id="dcl"><option value="">— escolha o clube —</option>${ls.map((c) => `<option value="${c.id}">${esc(c.nome)}${missao() ? ` (${esc(c.regiao)})` : ''}</option>`).join('')}</select>
    <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="dok">Indicar</button></div>`);
  $('#dok').onclick = async () => { const id = +$('#dcl').value; if (!id) return toast('Escolha o clube', 1); $('#dok').disabled = true;
    try { await api('POST', '/desafio', { prova: x.id, clube_id: id }); fechar(); toast('Clube indicado ✓'); refrescar(); } catch (e) { $('#dok').disabled = false; toast(e.message, 1); } };
}
function mInscreverLivre(x, m) {
  const st = {};
  modal(`<h3>Inscrever: ${esc(x.nome)}</h3><p class="sub">Faltam ${x.vagas - x.inscritos.length} vaga(s).</p>
    ${x.clube ? '<label>Nome do clube</label><input id="lcl" placeholder="Ex.: Águias do Norte">' : `<label>Nome completo</label><input id="lnm" autocomplete="off">
    <div class="fl"><div>${x.sexo ? `<label>Género</label><input value="${x.sexo === 'M' ? 'Masculino' : 'Feminino'}" disabled>` : x.lider ? '' : '<label>Género</label><select id="lsx"><option value="">— escolha —</option><option value="M">Masculino</option><option value="F">Feminino</option></select>'}</div>
     <div><label>Idade</label><input id="lid" type="number" min="5" max="99" inputmode="numeric"></div></div>
    <label>Clube</label><input id="lcl">${x.obs ? `<label>${esc(x.obs)}</label><input id="lob">` : ''}${campoFoto(x)}`}
    <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="lok">Inscrever</button></div>`, (mm) => ligarFoto(mm, st));
  $('#lok').onclick = async () => {
    const v = (k) => ($(k) ? $(k).value : '');
    if (!x.clube && !x.sexo && !x.lider && !v('#lsx')) return toast('Escolha o género', 1);
    $('#lok').disabled = true;
    try { const r = await api('POST', '/desafio', { m, prova: x.id, nome: v('#lnm'), sexo: x.sexo || v('#lsx'), idade: v('#lid'), clube_nome: v('#lcl'), obs: v('#lob') }); await enviarFoto(r.id, st); fechar(); toast('Inscrito ✓'); refrescar(); }
    catch (e) { $('#lok').disabled = false; toast(e.message, 1); }
  };
}
function mDesafioTitulo(x, m) {
  modal(`<h3>${esc(x.nome)}</h3>${x.grupo ? `<label>Nome do grupo</label><input id="tg" value="${esc(x.info.grupo || '')}">` : ''}<label>${esc(x.titulo)}</label><input id="tt" value="${esc(x.info.titulo || '')}">
    <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="tok">Guardar</button></div>`);
  $('#tok').onclick = async () => { try { await api('POST', '/desafio/info', { m, prova: x.id, titulo: $('#tt').value, grupo: $('#tg') ? $('#tg').value : '' }); fechar(); toast('Guardado'); refrescar(); } catch (e) { toast(e.message, 1); } };
}
async function pdfDesafio(x, mn) {
  const fotos = x.foto ? await Promise.all(x.inscritos.map((i) => (i.foto ? fotoDesafio(i.id) : null))) : [];
  const linhas = Array.from({ length: x.vagas }, (_, k) => x.inscritos[k]);
  const anos = (i) => (i ? i.idade ?? idade(i.nascimento) ?? '' : '');
  const cab = x.clube ? '<th>Clube</th><th style="width:34%">Região</th>'
    : `${x.foto ? '<th style="width:16%">Foto</th>' : ''}<th>Nome completo</th>${x.lider ? `<th style="width:26%">${esc(x.obs)}</th>` : '<th style="width:9%">Género</th><th style="width:8%">Idade</th>'}<th style="width:24%">Clube</th>`;
  const lin = (i, k) => x.clube ? `<td class="f">${esc(i?.nome || '')}</td><td class="f">${esc(i?.regiao || '')}</td>`
    : `${x.foto ? `<td style="height:${fotos[k] ? 70 : 24}px;text-align:center">${fotos[k] ? `<img src="${fotos[k]}" style="max-height:66px;max-width:60px">` : ''}</td>` : ''}<td class="f">${esc(i?.nome || '')}</td>${x.lider ? `<td class="f">${esc(i?.obs || '')}</td>` : `<td class="f">${esc(i?.sexo || '')}</td><td class="f">${anos(i)}</td>`}<td class="f">${esc(i?.clube || '')}</td>`;
  const pg = `<div class="pg">${docTopo('DESAFIO ENTRE MISSÕES – LISTA DE INSCRIÇÃO')}
    <div class="l"><b>Missão:</b>${vv(mn)}</div><div class="l">${x.regiao ? `<b>Região:</b>${vv(x.regiao)}` : ''}<b>Prova:</b>${vv(x.nome)}</div><div class="l"><b>Vagas:</b>${vv(x.vagas, 's')}<b>Inscritos:</b>${vv(x.inscritos.length, 's')}</div>
    ${x.grupo ? `<div class="l"><b>Nome do grupo:</b>${vv(x.info.grupo || '')}</div>` : ''}${x.titulo ? `<div class="l"><b>${esc(x.titulo)}:</b>${vv(x.info.titulo || '')}</div>` : ''}
    <table style="margin-top:8px"><tr><th style="width:6%">Nº</th>${cab}</tr>${linhas.map((i, k) => `<tr><td>${k + 1}</td>${lin(i, k)}</tr>`).join('')}</table>
    <div class="rod">Preenchido pela app Campori 2026 · ${new Date().toLocaleDateString('pt-PT')}</div></div>`;
  janelaDoc('Desafio – ' + x.nome, [pg]);
}

// ===================== ACTIVIDADE (só Missão): quem está a usar a app e o que faz =====================
// ===== Investidura · Dupla Liderança (candidatos registados pelos regionais, aprovados pela Missão)
const INV_PAG = { pago: ['Taxa paga', 'ok'], nao: ['Taxa não paga', 'no'] };
const INV_NIV = ['Júnior · Desbravador', 'Júnior · Aventureiro', 'Sénior'];
const INV_EST = { indicado: ['Por aprovar', 'w'], aprovado: ['Aprovado', 'ok'], recusado: ['Recusado', 'no'] };
let invF = { estado: '', reg: '', q: '' };
V.investidura = async (el) => {
  const M = missao(), d = await api('GET', '/investidura'), F = invF;
  const L = d.lista.filter((x) => (!F.estado || x.estado === F.estado) && (!F.reg || x.regiao === F.reg));
  const n = (k, v) => d.lista.filter((x) => x[k] === v).length;
  const grp = {}; for (const x of L) (grp[x.regiao] ||= []).push(x);
  const regs = [...new Set(d.lista.map((x) => x.regiao))].sort();
  const linha = (x) => `<div class="row" style="cursor:default" data-txt="${esc(norm(x.nome + ' ' + (x.clube || '') + ' ' + (x.cargo || '')))}"><div class="t"><b>${esc(x.nome)}</b>
    <small>${esc(x.clube || 'Sem clube indicado')}${x.cargo ? ' · ' + esc(x.cargo) : ''}<br>🎖️ Tem: ${esc(x.nivel_atual || '—')} → Deseja: ${esc(x.nivel_desejado || '—')}${x.obs ? ' · 📝 ' + esc(x.obs) : ''}</small>
    <div><span class="tag ${INV_EST[x.estado][1]}">${INV_EST[x.estado][0]}</span><span class="tag ${(INV_PAG[x.pagamento] || INV_PAG.nao)[1]}">${(INV_PAG[x.pagamento] || INV_PAG.nao)[0].replace('Taxa', 'Investidura')}</span>${invSit(x)}${x.nota ? `<small style="display:block;color:var(--mut)">Missão: ${esc(x.nota)}</small>` : ''}</div></div>
    <div class="v" style="white-space:nowrap">${M && x.estado !== 'aprovado' ? `<button class="btn sm" data-ap="${x.id}">Aprovar</button> ` : ''}${M && x.estado === 'indicado' ? `<button class="btn red sm" data-rc="${x.id}">Recusar</button> ` : ''}${M || x.estado !== 'aprovado' ? `<button class="btn sec sm" data-ed="${x.id}">✏️</button>` : ''}</div></div>`;
  el.innerHTML = `<div class="print-h"><b>Candidatos à investidura · Dupla Liderança</b> — ${dt(S.me.hoje)}</div><h1>🎖️ Investidura · Dupla Liderança</h1>
  <p class="sub">${M ? 'Candidatos registados pelos regionais. A Missão aprova.' : 'Registe os candidatos da sua região. A Missão aprova.'}</p>
  <div class="grid"><div class="card kpi"><small>Candidatos</small><b>${d.lista.length}</b><i>${M ? regs.length + ' região(ões)' : 'na sua região'}</i></div>
   <div class="card kpi gold"><small>Por aprovar</small><b>${n('estado', 'indicado')}</b><i>à espera da Missão</i></div>
   <div class="card kpi green"><small>Aprovados</small><b>${n('estado', 'aprovado')}</b><i>${n('estado', 'recusado')} recusado(s)</i></div>
   <div class="card kpi"><small>Taxa de investidura paga</small><b>${n('pagamento', 'pago')}</b><i>${n('pagamento', 'nao')} por pagar</i></div></div>
  <div class="tools noprint" style="margin-top:12px"><input type="search" id="iq" placeholder="Procurar nome, clube ou cargo…" value="${esc(F.q)}">
   ${M ? `<select id="ir"><option value="">Todas as regiões</option>${regs.map((r) => `<option ${F.reg === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>` : ''}</div>
  <div class="chips noprint">${[['', 'Todos'], ['indicado', 'Por aprovar'], ['aprovado', 'Aprovados'], ['recusado', 'Recusados']].map(([k, t]) => `<button data-e="${k}" class="${F.estado === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="acts noprint" style="justify-content:flex-start"><button class="btn" id="iadd">+ Registar candidato</button></div>
  <div id="il">${Object.keys(grp).sort().map((r) => `${M ? `<h2>${esc(r)} <small style="color:var(--mut);font-weight:400">(${grp[r].length})</small></h2>` : ''}<div class="list">${grp[r].map(linha).join('')}</div>`).join('') || '<div class="empty">Ainda não há candidatos registados.</div>'}</div>
  <div class="acts noprint"><button class="btn sec" id="iex">${IC.csv} Excel (CSV)</button><button class="btn sec" onclick="imprimirPagina()">🖨️ Imprimir / PDF</button></div>`;
  const aplica = () => $('#il').querySelectorAll('.list').forEach((b) => filtraLinhas(b, F.q));
  $('#iq').oninput = (e) => { F.q = e.target.value; aplica(); }; if (F.q) aplica();
  if ($('#ir')) $('#ir').onchange = (e) => { F.reg = e.target.value; render(); };
  el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => { F.estado = b.dataset.e; render(); }));
  $('#iadd').onclick = () => mInvRegistar(d);
  const byId = (id) => d.lista.find((x) => x.id === +id);
  el.querySelectorAll('[data-ed]').forEach((b) => (b.onclick = () => mInvEditar(byId(b.dataset.ed))));
  el.querySelectorAll('[data-ap]').forEach((b) => (b.onclick = () => api('PUT', `/investidura/${b.dataset.ap}/decidir`, { estado: 'aprovado' }).then(() => { toast('Aprovado ✓'); render(); }).catch((e) => toast(e.message, 1))));
  el.querySelectorAll('[data-rc]').forEach((b) => (b.onclick = () => { const x = byId(b.dataset.rc);
    modal(`<h3>Recusar ${esc(x.nome)}?</h3><label>Motivo (o regional vai ver)</label><input id="nt" placeholder="Ex.: não cumpre os requisitos"><div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn red" id="ok">Recusar</button></div>`, (m) => {
      $('#ok', m).onclick = () => api('PUT', `/investidura/${x.id}/decidir`, { estado: 'recusado', nota: $('#nt', m).value }).then(() => { fechar(); toast('Recusado'); render(); }).catch((e) => toast(e.message, 1)); }); }));
  $('#iex').onclick = () => baixar('candidatos_investidura_dupla_lideranca.csv', csv(['Nº', 'Região', 'Clube', 'Nome', 'Cargo', 'Nível que tem', 'Nível que deseja', 'Taxa de investidura', 'Inscrição no Campori', 'Transporte', 'Estado', 'Observações', 'Nota da Missão', 'Registado por'],
    d.lista.map((x, i) => [i + 1, x.regiao, x.clube || '', x.nome, x.cargo || '', x.nivel_atual || '', x.nivel_desejado || '', INV_PAG[x.pagamento]?.[1] === 'ok' ? 'Paga' : 'Não paga', !x.participante_id ? 'Não inscrito' : x.desistiu ? 'Desistiu' : x.pago_inscricao ? 'Paga' : 'Não paga', !x.participante_id ? '' : x.transp_validado ? 'Validado' : x.pago_transporte ? 'Pago no clube' : 'Não pago', INV_EST[x.estado][0], x.obs || '', x.nota || '', x.por_nome || ''])));
};
const invNivel = (k, t, v) => { const jr = (v || '').startsWith('Júnior'), esp = jr ? v.split(' · ')[1] : '';
  return `<label>${t}</label><div class="seg" data-nv="${k}">${['Júnior', 'Sénior'].map((n) => `<button type="button" data-n="${n}" class="${(v || '').startsWith(n) ? 'on' : ''}">${n}</button>`).join('')}</div>
  <div data-esp="${k}" ${jr ? '' : 'hidden'} style="margin-top:6px"><small class="sub">Especialidade</small><div class="seg">${['Desbravador', 'Aventureiro'].map((n) => `<button type="button" data-e2="${n}" class="${esp === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>`; };
const invCampos = (x = {}) => `${invNivel('na', 'Que nível de liderança já tem?', x.nivel_atual)}${invNivel('nd', 'Que nível deseja?', x.nivel_desejado)}
  <label>Taxa de investidura</label><div class="seg" id="tx">${Object.entries({ pago: 'Pago', nao: 'Não pago' }).map(([k, t]) => `<button type="button" data-tx="${k}" class="${k === (x.pagamento === 'pago' ? 'pago' : 'nao') ? 'on' : ''}">${t}</button>`).join('')}</div>
  <label>Cargo / função na região (opcional)</label><input name="cargo" value="${esc(x.cargo || '')}" placeholder="Ex.: Secretária Regional">
  <label>Observações</label><input name="obs" value="${esc(x.obs || '')}" placeholder="Opcional">`;
const invTx = (m) => {
  const grupo = (bs, cb) => bs.forEach((b) => (b.onclick = () => { bs.forEach((c) => c.classList.toggle('on', c === b)); cb && cb(b); }));
  grupo([...m.querySelectorAll('[data-tx]')]);
  for (const k of ['na', 'nd']) { grupo([...m.querySelectorAll(`[data-nv="${k}"] button`)], (b) => (m.querySelector(`[data-esp="${k}"]`).hidden = b.dataset.n !== 'Júnior')); grupo([...m.querySelectorAll(`[data-esp="${k}"] button`)]); }
};
const invNv = (f, k) => { const n = f.querySelector(`[data-nv="${k}"] .on`)?.dataset.n; if (n !== 'Júnior') return n || ''; const e = f.querySelector(`[data-esp="${k}"] .on`)?.dataset.e2; return e ? 'Júnior · ' + e : 'Júnior'; };
const invLer = (f) => ({ cargo: f.cargo.value, pagamento: f.querySelector('[data-tx].on')?.dataset.tx || 'nao', obs: f.obs.value, nivel_atual: invNv(f, 'na'), nivel_desejado: invNv(f, 'nd') });
const invSit = (x) => x.participante_id
  ? (x.desistiu ? '<span class="tag no">Campori: desistiu</span>' : `<span class="tag ${x.pago_inscricao ? 'ok' : 'no'}">Campori: inscrição ${x.pago_inscricao ? 'paga' : 'não paga'}</span><span class="tag ${x.transp_validado ? 'ok' : x.pago_transporte ? 'w' : 'no'}">Transporte ${x.transp_validado ? 'validado' : x.pago_transporte ? 'pago no clube' : 'não pago'}</span>`)
  : '<span class="tag">Não inscrito no Campori</span>';
const invClubes = (rg) => S.clubes.filter((c) => !rg || c.regiao === rg);
function mInvRegistar(d) {
  const M = missao(), regs = [...new Set(S.clubes.map((c) => c.regiao))].sort(), minha = M ? '' : (S.me.regiao?.nome || regs[0] || '');
  modal(`<h3>🎖️ Registar candidato</h3>
   <label>Região</label>${M ? `<select id="ireg"><option value="">Escolha a região…</option>${regs.map((r) => `<option>${esc(r)}</option>`).join('')}</select>` : `<input value="${esc(minha)}" disabled>`}
   <label>Clube</label><select id="iclu" ${M ? 'disabled' : ''}><option value="">Escolha o clube…</option>${M ? '' : invClubes(minha).map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}</select>
   <div id="ipes" hidden><label>Nome do candidato</label><input id="pq" placeholder="Escreva o nome (a app procura nos inscritos do clube)" autocomplete="off">
   <div id="pr" style="margin-top:8px;max-height:46vh;overflow:auto"></div><div id="plv" style="margin-top:8px"></div></div>
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    let L = [], clube = null;
    const toks = (s) => norm(s).split(/\s+/).filter((t) => t.length >= 3);
    const mostra = () => {
      const q = $('#pq', m).value.trim(), tk = toks(q);
      const R = tk.length ? L.filter((x) => norm(x.nome).split(/\s+/).some((w) => tk.some((t) => w.startsWith(t)))) : L;
      $('#pr', m).innerHTML = R.length ? `<small class="sub">${tk.length ? 'Inscritos do clube com nome parecido. É algum destes?' : `Inscritos no clube (${L.length})`}</small>` + R.map((x) => `<div class="row" data-i="${L.indexOf(x)}"><div class="t"><b>${esc(x.nome)}</b><small>${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'}</small><div>${invSit({ ...x, participante_id: x.id })}</div></div><div class="v">${x.ja ? '<span class="tag ok">Já registado</span>' : '<span class="tag b">Escolher</span>'}</div></div>`).join('')
        : `<div class="alert">Ninguém com este nome está inscrito no Campori por este clube.</div>`;
      $('#plv', m).innerHTML = q.length >= 5 ? `<button class="btn sec" id="lv" style="width:100%">Não é nenhum destes: registar «${esc(q)}»</button>` : '';
      $('#pr', m).querySelectorAll('[data-i]').forEach((r) => (r.onclick = () => { const x = L[+r.dataset.i]; if (x.ja) return toast('Já está na lista de candidatos', 1); mInvForm(d, { ...x, clube: clube.nome, regiao: clube.regiao }); }));
      if ($('#lv', m)) $('#lv', m).onclick = () => mInvForm(d, null, { nome: q, clube_id: clube.id, clube: clube.nome, regiao: clube.regiao });
    };
    const escolheClube = async () => {
      clube = S.clubes.find((c) => c.id === +$('#iclu', m).value) || null; $('#ipes', m).hidden = !clube; if (!clube) return;
      $('#pr', m).innerHTML = '<div class="empty">A carregar…</div>';
      try { L = await api('GET', '/investidura/clube/' + clube.id); mostra(); $('#pq', m).focus(); } catch (e) { toast(e.message, 1); }
    };
    if (M) $('#ireg', m).onchange = (e) => { const s = $('#iclu', m); s.disabled = !e.target.value; s.innerHTML = '<option value="">Escolha o clube…</option>' + invClubes(e.target.value).map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join(''); escolheClube(); };
    $('#iclu', m).onchange = escolheClube;
    let t; $('#pq', m).oninput = () => { clearTimeout(t); t = setTimeout(mostra, 250); };
  });
}
function mInvForm(d, p, lv) {
  modal(`<h3>🎖️ ${p ? esc(p.nome) : 'Novo candidato'}</h3><p class="sub">${esc((p || lv).clube)} · ${esc((p || lv).regiao)}</p>
   ${p ? `<div style="margin-bottom:6px">${invSit({ ...p, participante_id: p.id })}</div>` : '<div style="margin-bottom:6px"><span class="tag">Não inscrito no Campori</span></div>'}<form id="fi">
   ${p ? '' : `<label>Nome completo</label><input name="nome" value="${esc(lv.nome)}" required>`}
   ${invCampos()}<div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Registar</button></div></form>`, (m) => {
    const f = $('#fi', m); invTx(m);
    f.onsubmit = (e) => { e.preventDefault();
      const b = { ...invLer(f), ...(p ? { participante_id: p.id } : { nome: f.nome.value, clube_id: lv.clube_id }) };
      api('POST', '/investidura', b).then(() => { fechar(); toast('Registado ✓'); render(); }).catch((er) => toast(er.message, 1)); };
  });
}
function mInvEditar(x) {
  const M = missao(), livre = !x.participante_id;
  modal(`<h3>✏️ ${esc(x.nome)}</h3><p class="sub">${esc(x.clube || '')} · ${esc(x.regiao)} · <span class="tag ${INV_EST[x.estado][1]}">${INV_EST[x.estado][0]}</span></p><form id="fi">
   ${livre ? `<label>Nome completo</label><input name="nome" value="${esc(x.nome)}"><label>Clube</label><select name="clube_id">${invClubes(x.regiao).map((c) => `<option value="${c.id}" ${c.id === x.clube_id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>` : ''}
   ${invCampos(x)}<div class="acts"><button type="button" class="btn red" id="del">Tirar da lista</button>${M && x.estado !== 'indicado' ? '<button type="button" class="btn sec" id="rea">Voltar a «Por aprovar»</button>' : ''}<button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Guardar</button></div></form>`, (m) => {
    invTx(m); const f = $('#fi', m), feito = (t) => () => { fechar(); toast(t); render(); }, erro = (e) => toast(e.message, 1);
    f.onsubmit = (e) => { e.preventDefault(); api('PUT', '/investidura/' + x.id, { ...invLer(f), ...(livre ? { nome: f.nome.value, clube_id: f.clube_id.value } : {}) }).then(feito('Guardado ✓')).catch(erro); };
    $('#del', m).onclick = () => { if (confirm(`Tirar ${x.nome} da lista de candidatos?`)) api('DELETE', '/investidura/' + x.id).then(feito('Retirado')).catch(erro); };
    if ($('#rea', m)) $('#rea', m).onclick = () => api('PUT', `/investidura/${x.id}/decidir`, { estado: 'indicado' }).then(feito('Reaberto')).catch(erro);
  });
}
V.actividade = async (el) => {
  if (S.me.user.papel !== 'missao') { el.innerHTML = '<div class="empty">Só a Missão.</div>'; return; }
  const nrm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const D = await api('GET', '/actividade?n=300'), ag = Date.parse(D.agora.replace(' ', 'T') + 'Z');
  const ms = (t) => (t ? Date.parse(t.replace(' ', 'T') + 'Z') : 0), hj = D.agora.slice(0, 10);
  const loc = (t) => { const d = new Date(ms(t) + 3600e3).toISOString(); return `${d.slice(8, 10)}/${d.slice(5, 7)} ${d.slice(11, 16)}`; };
  const rel = (t) => { if (!t) return ''; const m = Math.round((ag - ms(t)) / 60000); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 && t.slice(0, 10) === hj ? `hoje às ${loc(t).slice(6)}` : loc(t); };
  const est = (x) => (x.visto_em && ag - ms(x.visto_em) < 6 * 60000 ? 'on' : x.visto_em && x.visto_em.slice(0, 10) === hj ? 'hoje' : !x.visto_em && x.trocar_senha ? 'nunca' : 'antes');
  const U = D.utilizadores.map((x) => ({ ...x, e: est(x) })), cnt = (k) => U.filter((x) => x.e === k).length;
  const acHoje = D.accoes.filter((a) => a.em.slice(0, 10) === hj).length;
  let f = 'todos', q = '', sel = null;
  const TAG = { on: '<span class="tag ok">🟢 Online</span>', hoje: '<span class="tag">Entrou hoje</span>', nunca: '<span class="tag no">Nunca entrou</span>', antes: '' };
  const desenha = () => {
    const L = U.filter((x) => (f === 'todos' || (f === 'reg' ? x.papel === 'regional' : x.e === f)) && (!q || nrm(`${x.nome} ${x.clube || ''} ${x.regiao || ''} ${x.telefone || ''}`).includes(nrm(q))));
    const A = D.accoes.filter((a) => !sel || a.user_id === sel.id);
    $('#ul', el).innerHTML = L.map((x) => `<div class="row" data-u="${x.id}" style="${sel && sel.id === x.id ? 'outline:2px solid var(--navy)' : ''}"><div class="t"><b>${esc(x.nome)}</b><small>${x.papel === 'regional' ? 'Regional · ' + esc(x.regiao || '') : esc(x.clube || '') + ' · ' + esc(x.regiao || '')}${x.visto_em ? ' · visto ' + rel(x.visto_em) : ''}${x.hoje ? ` · ${x.hoje} acção(ões) hoje` : ''}</small></div>${TAG[x.e]}</div>`).join('') || '<div class="empty">Ninguém com este filtro.</div>';
    $('#al2', el).innerHTML = `<h3 style="margin:0 0 8px">${sel ? 'Acções de ' + esc(sel.nome) + ' <a href="#" id="tod" style="font-size:13px">(ver todas)</a>' : 'Últimas acções'}</h3>` + (A.map((a) => `<div class="row" style="cursor:default"><div class="t"><b style="font-weight:600">${esc(a.user_nome)}</b><small>${loc(a.em)} · ${esc(a.clube_nome || (a.papel === 'missao' ? 'Missão' : ''))}</small><span style="display:block;font-size:13.5px;margin-top:2px">${esc(a.accao)}</span></div></div>`).join('') || '<div class="empty">Ainda sem acções registadas.</div>');
    el.querySelectorAll('[data-u]').forEach((r) => (r.onclick = () => { sel = U.find((x) => x.id === +r.dataset.u); desenha(); $('#al2', el).scrollIntoView({ behavior: 'smooth' }); }));
    if ($('#tod', el)) $('#tod', el).onclick = (e) => { e.preventDefault(); sel = null; desenha(); };
    el.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === f));
  };
  el.innerHTML = `<h1>Actividade</h1><p class="sub">Quem está a usar a app e o que faz. Actualizado às ${loc(D.agora).slice(6)}.</p>
   <div class="kpis"><div class="kpi"><small>Online agora</small><b>${cnt('on')}</b></div><div class="kpi"><small>Entraram hoje</small><b>${cnt('on') + cnt('hoje')}</b></div><div class="kpi"><small>Nunca entraram</small><b>${cnt('nunca')}</b></div><div class="kpi"><small>Acções hoje</small><b>${acHoje}</b></div></div>
   <div class="chips" style="margin-top:12px">${[['todos', 'Todos (' + U.length + ')'], ['on', '🟢 Online'], ['hoje', 'Entraram hoje'], ['nunca', 'Nunca entraram'], ['reg', 'Regionais']].map(([k, n]) => `<button data-f="${k}">${n}</button>`).join('')}</div>
   <input id="aq" placeholder="Procurar director, clube ou região" style="margin:10px 0">
   <div class="list" id="ul"></div><div class="card" id="al2" style="margin-top:14px"></div>
   <div class="acts noprint"><button class="btn sec" id="rf">↻ Actualizar</button><button class="btn sec" id="x1">${IC.csv} Excel: acessos</button><button class="btn sec" id="x2">${IC.csv} Excel: acções</button></div>`;
  el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { f = b.dataset.f; desenha(); }));
  $('#aq', el).oninput = (e) => { q = e.target.value; desenha(); };
  $('#rf', el).onclick = () => render();
  const ES = { on: 'Online', hoje: 'Entrou hoje', nunca: 'Nunca entrou', antes: 'Entrou antes' };
  $('#x1', el).onclick = () => baixar('actividade_acessos.csv', csv(['Nome', 'Papel', 'Clube', 'Região', 'Telefone', 'Situação', 'Último acesso', 'Acções hoje'], U.map((x) => [x.nome, x.papel === 'regional' ? 'Regional' : 'Director', x.clube || '', x.regiao || '', x.telefone || '', ES[x.e], x.visto_em ? loc(x.visto_em) : '', x.hoje || 0])));
  $('#x2', el).onclick = () => baixar('actividade_accoes.csv', csv(['Data e hora', 'Quem', 'Clube', 'Acção'], D.accoes.map((a) => [loc(a.em), a.user_nome, a.clube_nome || '', a.accao])));
  desenha();
};

// ===================== SECRETARIA DO CLUBE (director / secretário) =====================
V.secClube = async (el) => {
  const sub = location.hash.split('/')[2] || 'fichas', T = [['fichas', 'Fichas'], ['documentos', 'Documentos']];
  el.innerHTML = `<h1>Secretaria</h1><p class="sub">${esc(S.me.clube?.nome || '')}</p>
   <div class="chips">${T.map(([k, n]) => `<button data-s="${k}" class="${sub === k ? 'on' : ''}">${n}</button>`).join('')}</div><div id="sv"></div>`;
  el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => (location.hash = '#/secretaria/' + b.dataset.s)));
  const sv = $('#sv', el);
  await ({ fichas: V.fichas, documentos: V.documentos }[sub] || V.fichas)(sv);
  const fb = sv.querySelector('.fab'); if (fb) el.append(fb);
  sv.querySelectorAll('h1').forEach((h) => h.remove());
};

// ---------- FICHAS individuais ----------
const SIM_NAO = ['', 'Sim', 'Não'];
const FICHA = [
  ['Dados pessoais', [['nascimento', 'Data de nascimento', 'date'], ['sexo', 'Género', ['', 'M', 'F']], ['bi', 'Nº do BI / Cédula / Passaporte'], ['provincia', 'Província de origem'], ['morada', 'Morada / bairro'], ['escola_classe', 'Escola e classe']]],
  ['Encarregado de educação', [['enc_nome', 'Nome do encarregado'], ['enc_parentesco', 'Parentesco', ['', 'Pai', 'Mãe', 'Avô/Avó', 'Tio/Tia', 'Irmão/Irmã', 'Outro']], ['enc_tel', 'Telefone', 'tel'], ['enc_tel2', 'Telefone alternativo', 'tel'], ['enc_bi', 'Nº do BI do encarregado']]],
  ['Contacto de emergência', [['emerg_nome', 'Nome (se diferente do encarregado)'], ['emerg_tel', 'Telefone', 'tel']]],
  ['Saúde', [['tipo_sangue', 'Tipo sanguíneo', ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Não sabe']], ['sabe_nadar', 'Sabe nadar', SIM_NAO],
    ['alerg_med', 'Alergia a medicamentos (quais)', 'nada'], ['alerg_alim', 'Alergia a alimentos (quais)', 'nada'], ['alerg_insect', 'Alergia a picadas de insectos (reacção)', 'nada'],
    ['medicacao', 'Medicamento de uso diário (nome e dosagem)', 'nada'], ['med_horario', 'Horário da medicação'], ['condicoes', 'Doenças ou condições (asma, epilepsia, diabetes, cardíacas, hipertensão, desmaios, drepanocitose…)', 'nada'],
    ['restricoes_alim', 'Restrições alimentares'], ['obs_saude', 'Outras informações para a equipa de saúde', 'area']]],
  ['Vacinas', [['vac_tetano', 'Vacina do tétano em dia', SIM_NAO], ['vac_tetano_data', 'Última dose do tétano', 'date'], ['vac_febre', 'Vacina da febre amarela', SIM_NAO], ['vac_febre_data', 'Última dose da febre amarela', 'date']]],
  ['Autorizações', [['autoriza_tratamento', 'O encarregado autoriza tratamento médico de urgência', SIM_NAO], ['autoriza_imagem', 'Autoriza fotografias e vídeos', SIM_NAO],
    ['autorizacao_entregue', 'Autorização de participação assinada e entregue', SIM_NAO], ['ficha_entregue', 'Ficha médica assinada e entregue', SIM_NAO], ['data_entrega', 'Data de entrega', 'date'], ['recebido_por', 'Recebido por']]],
];
const OBRIG = { Desbravador: ['nascimento', 'enc_nome', 'enc_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes', 'autoriza_tratamento', 'autorizacao_entregue'], Direção: ['emerg_nome', 'emerg_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes'] };
const ROT = { ...Object.fromEntries(FICHA.flatMap(([, cs]) => cs.map(([k, l]) => [k, l]))), alergias: 'Alergias (medicamentos, alimentos e picadas)' };
const nenhum = (v) => /^nenhum/i.test(String(v || '').trim());
// junta as 3 alergias no campo geral (o que a app já usava); sem as 3 preenchidas, mantém o registo antigo
function alergiasDe(d) {
  const a = [['Medicamentos', d.alerg_med], ['Alimentos', d.alerg_alim], ['Picadas', d.alerg_insect]];
  if (!a.some(([, v]) => v)) return d.alergias || '';
  if (!a.every(([, v]) => v)) return '';
  return a.every(([, v]) => nenhum(v)) ? 'Nenhuma' : a.filter(([, v]) => !nenhum(v)).map(([k, v]) => k + ': ' + v).join('; ');
}
const emFalta = (d, cat) => OBRIG[cat === 'Desbravador' ? 'Desbravador' : 'Direção'].filter((k) => !d[k] || ((k === 'autorizacao_entregue' || k === 'ficha_entregue') && d[k] !== 'Sim'));
let filtroF = '';
V.fichas = async (el) => {
  const [ps0, fs] = await Promise.all([api('GET', `/c/${S.clube}/participantes`), api('GET', `/c/${S.clube}/fichas`)]), ed = pode(), ps = ps0.filter((p) => !p.desistiu);
  const F = Object.fromEntries(fs.map((f) => [f.participante_id, f]));
  const est = (p) => (!F[p.id] ? 'vazia' : F[p.id].completa ? 'completa' : 'incompleta');
  const E = { completa: ['ok', 'Completa'], incompleta: ['w', 'Incompleta'], vazia: ['no', 'Por preencher'] };
  const l = ps.filter((p) => !filtroF || est(p) === filtroF), nC = ps.filter((p) => est(p) === 'completa').length;
  el.innerHTML = `<h1>Fichas</h1><p class="sub">Ficha individual de cada acampante: dados, encarregado, saúde e autorizações. Só a direcção do clube e a Missão a vêem.</p>
   <div class="card">${barra(`Fichas completas: ${nC} de ${ps.length}`, pct(nC, ps.length))}</div>
   <div class="acts noprint" style="margin-top:10px"><button class="btn" id="dcp">🖨️ Documentos do Campori</button><button class="btn" id="tfi">🖨️ Ver/imprimir estas fichas (${l.length})</button><button class="btn green" id="tfp">${IC.wa} Partilhar estas fichas num PDF</button></div>
   <div class="chips" style="margin-top:12px">${[['', 'Todas'], ['vazia', 'Por preencher'], ['incompleta', 'Incompletas'], ['completa', 'Completas']].map(([k, n]) => `<button data-f="${k}" class="${filtroF === k ? 'on' : ''}">${n} (${k ? ps.filter((p) => est(p) === k).length : ps.length})</button>`).join('')}</div>
   <div class="list">${l.map((p) => `<div class="row" data-p="${p.id}"><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria}${F[p.id] ? ' · actualizada ' + dt(F[p.id].atualizado_em.slice(0, 10)) + (F[p.id].atualizado_por ? ' por ' + esc(F[p.id].atualizado_por.split(' ')[0]) : '') : ''}</small></div><span class="tag ${E[est(p)][0]}">${E[est(p)][1]}</span></div>`).join('') || '<div class="empty">Ninguém neste filtro.</div>'}</div>
   <div class="acts noprint"><button class="btn gold" id="rs">🩺 Resumo de saúde</button><button class="btn sec" id="ex">${IC.csv} Excel (CSV)</button></div>`;
  el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { filtroF = b.dataset.f; render(); }));
  el.querySelectorAll('[data-p]').forEach((r) => (r.onclick = () => mFicha(+r.dataset.p, ed)));
  $('#rs', el).onclick = resumoSaude;
  $('#dcp', el).onclick = mDocsCampori;
  $('#tfi', el).onclick = () => imprimirFichas(l);
  $('#tfp', el).onclick = () => imprimirFichas(l, true);
  $('#ex', el).onclick = async () => { const sd = await api('GET', `/c/${S.clube}/saude`);
    baixar(`saude_${S.clubes.find((c) => c.id === S.clube)?.nome || S.me.clube?.nome}.csv`, csv(['Nome', 'Categoria', 'Nascimento', 'Tipo sanguíneo', 'Alergias', 'Medicação', 'Condições', 'Restrições alimentares', 'Sabe nadar', 'Contacto de emergência', 'Telefone'], sd.map((x) => [x.nome, x.categoria, dt(x.nascimento) + (x.nascimento ? '/' + x.nascimento.slice(0, 4) : ''), x.tipo_sangue, x.alergias, x.medicacao, x.condicoes, x.restricoes_alim, x.sabe_nadar, x.emerg_nome, x.emerg_tel]))); };
};
async function mFicha(pid, ed) {
  const f = await api('GET', `/c/${S.clube}/fichas/${pid}`), p = f.participante, d = { nascimento: p.nascimento, enc_nome: p.encarregado, enc_tel: p.categoria === 'Desbravador' ? p.telefone : '', ...f.dados };
  if (!d.recebido_por && ed) d.recebido_por = '';
  if (nenhum(d.alergias) && !d.alerg_med && !d.alerg_alim && !d.alerg_insect) d.alerg_med = d.alerg_alim = d.alerg_insect = 'Nenhuma';
  const antigas = d.alergias && !nenhum(d.alergias) && !d.alerg_med && !d.alerg_alim && !d.alerg_insect ? d.alergias : '';
  const campo = ([k, l, t]) => {
    const v = d[k] ?? '', dis = ed ? '' : 'disabled', ob = emFalta({}, p.categoria).includes(k) || k.startsWith('alerg_') ? ' *' : '';
    if (Array.isArray(t)) return `<div><label>${esc(l)}${ob}</label><select name="${k}" ${dis}>${t.map((o) => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
    if (t === 'nada') return `<div class="full"><label>${esc(l)}${ob}</label><div style="display:flex;gap:6px"><input name="${k}" value="${esc(v)}" ${dis}>${ed ? `<button type="button" class="btn sm sec" data-nada="${k}">Nenhuma</button>` : ''}</div></div>`;
    if (t === 'area') return `<div class="full"><label>${esc(l)}</label><textarea name="${k}" ${dis}>${esc(v)}</textarea></div>`;
    return `<div><label>${esc(l)}${ob}</label><input name="${k}" type="${t || 'text'}" value="${esc(v)}" ${t === 'tel' ? 'inputmode="tel"' : ''} ${dis}></div>`;
  };
  const secs = FICHA.filter(([n]) => !(p.categoria !== 'Desbravador' && n === 'Encarregado de educação'));
  modal(`<h3>Ficha de ${esc(p.nome)}</h3><p class="sub">${p.categoria}${f.atualizado_em ? ` · actualizada a ${dt(f.atualizado_em.slice(0, 10))}${f.atualizado_por ? ' por ' + esc(f.atualizado_por) : ''}` : ' · ainda não preenchida'}</p>
   ${antigas ? `<div class="alert">Alergias registadas antes: <b>${esc(antigas)}</b>. Distribua-as pelos 3 campos de alergias.</div>` : ''}<div id="ff" class="falta"></div><form id="f">${secs.map(([n, cs]) => `<div class="secc">${n}</div><div class="fl">${cs.map(campo).join('')}</div>`).join('')}
   <p class="sub" style="margin-top:10px">* Obrigatório para a ficha ficar completa. Ao guardar, a app actualiza também a data de nascimento, o encarregado e as etiquetas Autorização e Ficha do acampante.</p>
   <div class="acts"><button type="button" class="btn sec" id="pf">${IC.print} Imprimir</button><button type="button" class="btn sec" onclick="fechar()">Fechar</button>${ed ? '<button class="btn">Guardar ficha</button>' : ''}</div></form>`, (m) => {
    const form = $('#f', m), ler = () => { const x = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()])); x.alergias = alergiasDe({ ...x, alergias: d.alergias }); return x; };
    const mostra = () => { const x = emFalta(ler(), p.categoria); $('#ff', m).innerHTML = x.length ? `Falta para ficar completa: ${x.map((k) => esc(ROT[k])).join(' · ')}` : '<span style="color:var(--green)">✅ Ficha completa</span>'; };
    mostra(); form.oninput = mostra; form.onchange = mostra;
    m.querySelectorAll('[data-nada]').forEach((b) => (b.onclick = () => { form[b.dataset.nada].value = 'Nenhuma'; mostra(); }));
    $('#pf', m).onclick = () => imprimirFicha(p, ed ? ler() : d);
    if (ed) form.onsubmit = async (e) => { e.preventDefault(); const dados = ler(); if (!dados.recebido_por && (dados.autorizacao_entregue === 'Sim' || dados.ficha_entregue === 'Sim')) dados.recebido_por = S.me.user.nome;
      try { const r = await api('PUT', `/c/${S.clube}/fichas/${pid}`, { dados }); fechar(); toast(r.completa ? 'Ficha completa ✅' : 'Ficha guardada (ainda incompleta)'); render(); } catch (er) { toast(er.message, 1); } };
  });
}
// mostra o documento dentro da app (no iPhone, uma janela nova ficava sem botão para voltar)
// v5.15: no telemóvel (sobretudo com a app instalada) o print() não funciona → gera-se um PDF para partilhar/guardar/imprimir
const usarPDF = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const nomeFicheiro = (t) => String(t || 'documento').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '_').replace(/^_|_$/g, '').slice(0, 60) + '.pdf';
async function gerarPDF(html, titulo) { // desenha o documento numa folha A4 escondida e corta as páginas sem partir linhas/cartões
  toast('A preparar o PDF…');
  const fr = document.createElement('iframe'), W = 794, A4 = 1123, MG = 38, PH = A4 - 2 * MG, MM = 210 / W;
  fr.style.cssText = 'position:fixed;left:0;top:0;width:' + W + 'px;height:' + A4 + 'px;border:0;background:#fff;opacity:0.01;z-index:-1;pointer-events:none';
  try {
    await Promise.all([carregaJS('/html2canvas.min.js', 'html2canvas'), carregaJS('/jspdf.min.js', 'jspdf')]);
    await new Promise((ok) => { fr.onload = ok; fr.srcdoc = html; document.body.append(fr); });
    const doc = fr.contentDocument, win = fr.contentWindow, st = doc.createElement('style');
    st.textContent = `html,body{background:#fff!important}html{height:auto!important}body{box-sizing:border-box!important;margin:0!important;padding:0 34px!important;max-width:none!important;width:${W}px!important;min-height:0!important}.pg{border:0!important;margin:0!important;padding-bottom:0!important}.noprint{display:none!important}`;
    doc.head.append(st);
    await Promise.all([...doc.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
    if (doc.fonts) await doc.fonts.ready;
    const H = Math.ceil(Math.max(doc.body.getBoundingClientRect().bottom, ...[...doc.body.children].map((e) => e.getBoundingClientRect().bottom)) + 4); fr.style.height = H + 'px';
    await new Promise((r) => setTimeout(r, 60));
    const forc = [], evitar = [];
    doc.body.querySelectorAll('*').forEach((e) => { const r = e.getBoundingClientRect(); if (!r.height) return; const cs = win.getComputedStyle(e);
      if (cs.pageBreakBefore === 'always' || cs.breakBefore === 'page') forc.push(r.top);
      if ((cs.pageBreakAfter === 'always' || cs.breakAfter === 'page') && e.nextElementSibling) forc.push(r.bottom);
      if (e.matches('tr,li,p,h1,h2,h3,h4,img,svg,.c,.l,.row,.ass,.tt,.rod,.nm,.cl,.bh')) evitar.push([r.top, r.bottom]); });
    forc.sort((a, b) => a - b);
    const cortes = [0]; let y = 0;
    while (y < H - 12) {
      const lim = y + PH, f = forc.find((v) => v > y + 5 && v <= lim); let c = lim;
      if (f) c = f; else if (lim >= H) c = H; else for (let t = Math.floor(lim); t > y + PH * 0.4; t--) if (!evitar.some(([a, b]) => a < t - 0.5 && b > t + 0.5)) { c = t; break; }
      cortes.push(c); y = c;
    }
    // uma página de cada vez: o telemóvel tem um limite de tamanho de imagem e uma imagem gigante sai em branco
    const pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), K = 1.6, tot = cortes.length - 1;
    for (let i = 1; i < cortes.length; i++) {
      const a = cortes[i - 1], h = cortes[i] - a; if (h < 2) continue;
      if (tot > 3) toast(`A preparar o PDF… página ${i} de ${tot}`);
      const pc = await html2canvas(doc.body, { scale: K, backgroundColor: '#ffffff', width: W, windowWidth: W, windowHeight: H, x: 0, y: Math.floor(a), height: Math.ceil(h), useCORS: true, logging: false });
      if (i > 1) pdf.addPage();
      pdf.addImage(pc.toDataURL('image/jpeg', 0.8), 'JPEG', 0, MG * MM, 210, h * MM, undefined, 'FAST');
      pc.width = pc.height = 0;
    }
    const blob = pdf.output('blob'), f = new File([blob], nomeFicheiro(titulo), { type: 'application/pdf' }), url = URL.createObjectURL(blob);
    const podePartilhar = navigator.canShare && navigator.canShare({ files: [f] });
    modal(`<h2>📄 PDF pronto</h2><p class="sub">${esc(f.name)} · ${cortes.length - 1} página(s)</p><p>Partilhe por WhatsApp ou guarde o PDF e abra-o para imprimir.</p>
     <div class="acts">${podePartilhar ? `<button class="btn green" id="pp">${IC.wa} Partilhar (WhatsApp…)</button>` : ''}<a class="btn" id="pg" href="${url}" download="${esc(f.name)}">⬇️ Guardar PDF</a><button class="btn sec" id="px">Fechar</button></div>`, (m) => {
      $('#px', m).onclick = fechar;
      if ($('#pp', m)) $('#pp', m).onclick = () => navigator.share({ files: [f], title: titulo }).catch((e) => { if (e.name !== 'AbortError') toast('Não foi possível partilhar: use Guardar PDF', 1); });
    });
  } catch (e) { toast('Não foi possível criar o PDF: ' + e.message, 1); }
  finally { fr.remove(); }
}
function imprimirPagina(titulo) { // botões "Imprimir" das páginas da app
  if (!usarPDF()) return print();
  const c = document.createElement('div'); c.innerHTML = $('#main').innerHTML; c.querySelectorAll('.noprint,.acts,button,input,select').forEach((x) => x.remove());
  gerarPDF(`<!doctype html><html lang="pt"><head><meta charset="utf-8"><link rel="stylesheet" href="${location.origin}/style.css?v=${VERSAO}"><style>body{background:#fff;color:#111}.print-h{display:block!important}</style></head><body>${c.innerHTML}</body></html>`, titulo || document.title);
}
function verDoc(titulo, html) {
  fechaDoc();
  const v = document.createElement('div'); v.id = 'docv';
  v.innerHTML = `<div class="dvb"><button class="btn sec" id="dvx">← Voltar</button><b>${esc(titulo)}</b><button class="btn green" id="dvs">${IC.wa} Partilhar</button><button class="btn" id="dvp">${IC.print} ${usarPDF() ? 'PDF / Imprimir' : 'Imprimir / PDF'}</button></div><iframe title="${esc(titulo)}"></iframe>`;
  document.body.append(v); document.body.style.overflow = 'hidden';
  const fr = v.querySelector('iframe'); fr.srcdoc = html;
  $('#dvx', v).onclick = () => history.back();
  const pdf = () => gerarPDF(html, titulo);
  $('#dvs', v).onclick = pdf;
  $('#dvp', v).onclick = () => { if (usarPDF()) return pdf(); try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { pdf(); } };
  history.pushState({ doc: 1 }, '');
}
function fechaDoc() { const v = document.getElementById('docv'); if (v) { v.remove(); document.body.style.overflow = ''; } }
window.addEventListener('popstate', fechaDoc);
function janelaImpressao(titulo, corpo, css = '') {
  verDoc(titulo, `<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${esc(titulo)}</title><style>body{font:13px/1.45 system-ui,Arial,sans-serif;color:#111;margin:24px}h1{font-size:18px;margin:0}h2{font-size:13px;text-transform:uppercase;border-bottom:1px solid #999;margin:16px 0 6px;padding-bottom:3px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:5px 6px;text-align:left;vertical-align:top}th{background:#eef2f8;font-size:11px}.cab{display:flex;gap:14px;align-items:center;border-bottom:3px solid #0B2A4A;padding-bottom:8px;margin-bottom:8px}.cab img{height:64px}.ass{margin-top:40px;display:flex;gap:40px}.ass div{flex:1;border-top:1px solid #333;text-align:center;padding-top:4px;font-size:12px}@media print{body{margin:10mm}}${css}</style></head><body>
   <div class="cab"><img src="${location.origin}/logo.png"><div><h1>${esc(titulo)}</h1><div>${esc(S.me.evento.nome)} · ${esc(S.clubes.find((c) => c.id === S.clube)?.nome || S.me.clube?.nome || '')}</div></div></div>${corpo}</body></html>`);
}
const FICHA_CSS = `@page{size:A4;margin:10mm}body{font-size:12.5px;line-height:1.35;margin:12px}@media print{body{margin:0}}.cab{padding-bottom:5px;margin-bottom:5px}.cab img{height:46px}h1{font-size:15px}.nome{margin:4px 0 2px;font-size:13px}
    h2{font-size:12px;margin:12px 0 4px}td,th{padding:5px 6px}th{font-size:11px;width:45%!important}.cols{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.cols>div{min-width:0}td{word-break:break-word}
    .ass{margin-top:48px;gap:30px;break-inside:avoid}body *{break-inside:avoid}.fp{page-break-after:always}.fp:last-child{page-break-after:auto}`;
function fichaCorpo(p, d) {
  const linha = ([k, l]) => `<tr><th style="width:42%">${esc(l)}</th><td>${esc(d[k] && /^\d{4}-\d{2}-\d{2}$/.test(d[k]) ? dt(d[k]) + '/' + d[k].slice(0, 4) : d[k] || '')}</td></tr>`;
  // uma só folha A4: secções em duas colunas e letra compacta
  const sec = ([n, cs]) => `<h2>${n}</h2><table>${cs.map(linha).join('')}</table>`;
  const S2 = FICHA.filter(([n]) => !(p.categoria !== 'Desbravador' && n === 'Encarregado de educação'));
  const esq = S2.filter(([n]) => n !== 'Saúde' && n !== 'Autorizações'), dir = S2.filter(([n]) => n === 'Saúde' || n === 'Autorizações');
  return `<p class="nome"><b>${esc(p.nome)}</b> · ${p.categoria}</p><div class="cols"><div>${esq.map(sec).join('')}</div><div>${dir.map(sec).join('')}</div></div>
   <div class="ass"><div>Assinatura do encarregado</div><div>Assinatura do director do clube</div></div>`;
}
function imprimirFicha(p, d) { janelaImpressao('Ficha individual — ' + p.nome, fichaCorpo(p, d), FICHA_CSS); }
async function imprimirFichas(ps, soPDF) { // v5.15: todas as fichas do clube num só documento, uma por página
  if (!ps.length) return toast('Não há fichas para imprimir.', 1);
  toast(`A carregar ${ps.length} ficha(s)…`);
  const fs = []; for (let i = 0; i < ps.length; i += 8) fs.push(...(await Promise.all(ps.slice(i, i + 8).map((x) => api('GET', `/c/${S.clube}/fichas/${x.id}`)))));
  const clube = S.clubes.find((c) => c.id === S.clube)?.nome || S.me.clube?.nome || '';
  const pags = fs.map((f) => { const p = f.participante, d = { nascimento: p.nascimento, enc_nome: p.encarregado, enc_tel: p.categoria === 'Desbravador' ? p.telefone : '', ...f.dados };
    return `<div class="fp"><div class="cab"><img src="${location.origin}/logo.png"><div><h1>Ficha individual — ${esc(p.nome)}</h1><div>${esc(S.me.evento.nome)} · ${esc(clube)}</div></div></div>${fichaCorpo(p, d)}</div>`; });
  const html = `<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>Fichas individuais — ${esc(clube)}</title><style>body{font:13px/1.45 system-ui,Arial,sans-serif;color:#111;margin:24px}h1{font-size:18px;margin:0}h2{font-size:13px;text-transform:uppercase;border-bottom:1px solid #999;margin:16px 0 6px;padding-bottom:3px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:5px 6px;text-align:left;vertical-align:top}th{background:#eef2f8;font-size:11px}.cab{display:flex;gap:12px;align-items:center;border-bottom:3px solid #0B2A4A;padding-bottom:8px;margin-bottom:10px}.cab img{height:52px}.ass{display:flex}.ass div{flex:1;border-top:1px solid #111;text-align:center;padding-top:3px;font-size:11px}${FICHA_CSS}@media screen{.fp{border-bottom:2px dashed #bbb;margin-bottom:18px;padding-bottom:18px}}</style></head><body>${pags.join('')}</body></html>`;
  if (soPDF) return gerarPDF(html, 'Fichas individuais — ' + clube);
  verDoc('Fichas individuais — ' + clube, html);
}

// ===================== DOCUMENTOS OFICIAIS DO CAMPORI (preenchidos pela app) =====================
const DOC_CSS = `@page{size:A4;margin:12mm}*{box-sizing:border-box}body{font:12px/1.45 Arial,Helvetica,sans-serif;color:#111;margin:0}
 .pg{page-break-after:always;padding:2mm 0}.pg:last-child{page-break-after:auto}
 .tt{text-align:center;border-bottom:3px solid #0B2A4A;padding-bottom:6px;margin-bottom:10px;display:flex;align-items:center;gap:12px}.tt img{height:54px}.tt div{flex:1}
 .tt h1{font-size:16px;margin:0;letter-spacing:.3px}.tt small{font-size:12px;font-weight:bold;color:#0B2A4A}
 h2{background:#0B2A4A;color:#fff;font-size:11.5px;margin:10px 0 6px;padding:4px 8px;text-transform:uppercase;-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .l{margin:5px 0;display:flex;gap:6px;align-items:baseline;flex-wrap:wrap}.l b{white-space:nowrap}.v{flex:1;min-width:80px;border-bottom:1px solid #555;padding:0 4px;min-height:17px;font-family:'Courier New',monospace;font-size:12.5px}
 .v.s{flex:0 0 auto;min-width:110px}.ck{white-space:nowrap;margin-right:10px}.nota{font-size:10.5px;color:#333;font-style:italic}
 table{border-collapse:collapse;width:100%}td,th{border:1px solid #555;padding:4px 5px;text-align:left;font-size:11px}th{background:#e6ebf2;-webkit-print-color-adjust:exact;print-color-adjust:exact}
 td.f{font-family:'Courier New',monospace;font-size:11.5px}.ass{display:flex;gap:40px;margin-top:38px}.ass div{flex:1;border-top:1px solid #111;text-align:center;padding-top:3px;font-size:11px}
 .tx p{margin:4px 0 8px;text-align:justify}.tx b{display:block;margin-top:8px}.rod{font-size:9.5px;color:#666;text-align:right;margin-top:6px}`;
function janelaDoc(titulo, paginas) {
  verDoc(titulo, `<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title><style>${DOC_CSS}@media screen{body{padding:14px;max-width:820px;margin:auto}.pg{border-bottom:2px dashed #bbb;margin-bottom:18px;padding-bottom:18px}}</style></head><body>${paginas.join('')}</body></html>`);
}
const docTopo = (t) => `<div class="tt"><img src="${location.origin}/logo.png"><div><h1>${t}</h1><small>CAMPORI 2026</small></div><span style="width:54px"></span></div>`;
const vv = (x, cls = '') => `<span class="v ${cls}">${esc(x ?? '')}</span>`;
const ck = (on, l) => `<span class="ck">${l} ${on ? '☒' : '☐'}</span>`;
const dd = (x) => (x && /^\d{4}-\d{2}-\d{2}$/.test(x) ? `${x.slice(8)} / ${x.slice(5, 7)} / ${x.slice(0, 4)}` : '____ / ____ / ________');
const rodape = (c) => `<div class="rod">Preenchido pela app Campori 2026 · ${esc(c.nome)} · ${new Date().toLocaleDateString('pt-PT')}</div>`;

function pgTermo(c, bi) {
  return `<div class="pg">${docTopo('TERMO DE RESPONSABILIDADE E COMPROMISSO DISCIPLINAR')}
  <div class="l"><b>CLUBE DE DESBRAVADORES:</b>${vv(c.nome)}</div>
  <div class="l"><b>ZONA / DISTRITO:</b>${vv(c.regiao)}<b>MISSÃO:</b>${vv('Missão Sul de Luanda e Cabinda')}</div>
  <div class="l"><b>DIRECTOR(A) DO CLUBE:</b>${vv(c.contacto_nome)}</div>
  <div class="l"><b>DOCUMENTO DE IDENTIDADE (BI / CÉDULA / PASSP) N.º:</b>${vv(bi)}</div>
  <div class="l"><b>TELEMÓVEL / WHATSAPP:</b>${vv(c.contacto_tel)}</div>
  <div class="tx"><p style="margin-top:14px"><b style="display:inline">NA QUALIDADE DE DIRECTOR(A) E REPRESENTANTE LEGAL DO CLUBE ACIMA:</b></p>
  <b>• DA TUTELA E SUPERVISÃO DOS MENORES.</b><p>Assumo a total responsabilidade pela integridade física, moral e espiritual dos membros do Clube.</p>
  <b>• DO CONHECIMENTO DO REGULAMENTO.</b><p>Declaro que li, compreendi e transmiti a toda a minha delegação o regulamento do Campori.</p>
  <b>• DA SUBMISSÃO AO TRIBUNAL DE DISCIPLINA.</b><p>Reconheço o T.D. (Tribunal de Disciplina) do Campori como a autoridade máxima e legítima.</p>
  <b>• DA COOPERAÇÃO EM CASOS DE EXCLUSÃO (EXPULSÃO).</b><p>Caso algum membro do meu Clube seja excluído do Campori pelo T.D., deverei cooperar.</p>
  <b>• DANOS AO PATRIMÓNIO.</b><p>Responsabilizo-me financeiramente por qualquer dano material causado por membro do meu Clube.</p>
  <p>Por ser a expressão da verdade e por partilhar dos princípios bíblicos de ordem e disciplina.</p></div>
  <p style="margin-top:14px">Pungo-a-Ndongo, aos ______ de Dezembro de 2026.</p>
  <div class="ass" style="margin-top:50px"><div>Assinatura do Director(a) do Clube</div></div><div class="ass" style="margin-top:44px"><div>Assinatura do Chefe-de-Campo</div></div>${rodape(c)}</div>`;
}

function pgMedica(x, c) {
  const d = x.d || {}, dbv = x.categoria === 'Desbravador', sg = String(d.tipo_sangue || ''), cond = String(d.condicoes || '');
  const tem = (re) => re.test(cond), alg = (v) => `${ck(nenhum(v), 'N')}${ck(v && !nenhum(v), 'S')}`;
  const outra = cond && !nenhum(cond) ? cond : '';
  const med = d.medicacao || '', ida = idade(x.nascimento);
  const enc = dbv ? d.enc_nome : x.nome, encBi = dbv ? d.enc_bi : d.bi;
  return `<div class="pg">${docTopo('FICHA MÉDICA INDIVIDUAL DO ACAMPANTE')}
  <h2>1. Dados de identificação</h2>
  <div class="l"><b>Nome Completo:</b>${vv(x.nome)}</div>
  <div class="l"><b>Data de Nascimento:</b>${vv(x.nascimento ? dd(x.nascimento) : '', 's')}<b>Idade:</b>${vv(ida ?? '', 's')}<b>Género:</b>${ck(d.sexo === 'M', 'M')}${ck(d.sexo === 'F', 'F')}</div>
  <div class="l"><b>Nome do Clube de Desbravadores:</b>${vv(c.nome)}</div>
  <div class="l"><b>Província de Origem:</b>${vv(d.provincia)}<b>Distrito / Região:</b>${vv(c.regiao)}</div>
  <div class="l"><b>Nome do Encarregado:</b>${vv(dbv ? d.enc_nome : '')}</div>
  <div class="l"><b>Contacto de Emergência: 1.</b>${vv(dbv ? d.enc_tel : d.emerg_tel)}<b>2.</b>${vv(dbv ? d.enc_tel2 || d.emerg_tel : d.emerg_nome)}</div>
  <h2>2. Histórico de saúde e antecedentes clínicos</h2>
  <div class="l"><b>Tipo Sanguíneo:</b>${['A', 'B', 'AB', 'O'].map((t) => ck(sg.replace(/[+-]/, '') === t, t)).join('')}<b style="margin-left:12px">Factor Rh:</b>${ck(sg.endsWith('+'), '⊕')}${ck(sg.endsWith('-'), '⊖')}</div>
  <div class="l"><b>Sofre de alguma das condições abaixo?</b></div>
  <div class="l">${ck(tem(/asma|bronquit/i), 'Asma / Bronquite')}${ck(tem(/diabet/i), 'Diabetes')}${ck(tem(/epilep|convuls/i), 'Epilepsia / Convulsões')}${ck(tem(/card|cora[cç]/i), 'Problemas Cardíacos')}</div>
  <div class="l">${ck(tem(/hipertens|tens[aã]o alta/i), 'Hipertensão Arterial')}${ck(tem(/desmai|vertig/i), 'Desmaio / Vertigens')}<b>Outra / detalhe:</b>${vv(outra)}</div>
  <h2>3. Alergias e restrições</h2>
  <div class="l"><b>Alergia a medicação?</b>${alg(d.alerg_med)}<b>Quais:</b>${vv(nenhum(d.alerg_med) ? '' : d.alerg_med)}</div>
  <div class="l"><b>Alergia a alimentos?</b>${alg(d.alerg_alim)}<b>Quais:</b>${vv(nenhum(d.alerg_alim) ? '' : d.alerg_alim)}</div>
  <div class="l"><b>Alergia a picadas de insectos?</b>${alg(d.alerg_insect)}<b>Reacções:</b>${vv(nenhum(d.alerg_insect) ? '' : d.alerg_insect)}</div>
  ${!d.alerg_med && d.alergias && !nenhum(d.alergias) ? `<div class="l"><b>Alergias (registo geral):</b>${vv(d.alergias)}</div>` : ''}
  ${d.restricoes_alim ? `<div class="l"><b>Restrições alimentares:</b>${vv(d.restricoes_alim)}</div>` : ''}
  <h2>4. Medicamentos de uso contínuo</h2>
  <div class="l"><b>Toma algum medicamento diariamente?</b>${alg(med)}</div>
  <div class="l"><b>Nome do medicamento e dosagem:</b>${vv(nenhum(med) ? '' : med)}</div>
  <div class="l"><b>Horário de administração:</b>${vv(d.med_horario)}</div>
  <p class="nota">NOTA: O medicamento deve ser entregue ao Padioleiro do Clube.</p>
  <h2>5. Situação vacinal (obrigatório anexar cópia do Cartão de Vacinas)</h2>
  <div class="l"><b>Vacina contra o Tétano em dia?</b>${ck(d.vac_tetano === 'Não', 'N')}${ck(d.vac_tetano === 'Sim', 'S')}<b>Última dose:</b>${vv(d.vac_tetano_data ? dd(d.vac_tetano_data) : '', 's')}</div>
  <div class="l"><b>Vacina contra a Febre Amarela?</b>${ck(d.vac_febre === 'Não', 'N')}${ck(d.vac_febre === 'Sim', 'S')}<b>Última dose:</b>${vv(d.vac_febre_data ? dd(d.vac_febre_data) : '', 's')}</div>
  <h2>6. Autorização médica e legal (o Encarregado deve assinar aqui)</h2>
  <div class="l"><b>Eu,</b>${vv(enc)}<b>portador do B.I. n.º</b>${vv(encBi, 's')}</div>
  <p style="text-align:justify;margin:6px 0">${dbv ? 'na qualidade de encarregado de educação do menor acima identificado, declaro' : 'acampante acima identificado, declaro'} que as informações prestadas nesta ficha são verdadeiras. Autorizo a equipa médica do Campori a realizar os procedimentos de primeiros socorros, administração medicamentosa de urgência e, em caso de extrema gravidade, autorizo a transferência ${dbv ? 'do meu educando' : ''} para o Hospital Municipal de Cacuso ou Hospital Regional de Malanje.</p>
  <div class="l">${vv(d.provincia)}<b>, aos ______ de _____________________ de 2026.</b></div>
  <div class="ass" style="margin-top:34px"><div>Assinatura do ${dbv ? 'Encarregado de Educação' : 'Acampante'}</div></div>${rodape(c)}</div>`;
}

function pgManifesto(c, lote, k, n, ini) {
  const lin = (i) => { const x = lote[i]; if (!x) return `<tr><td>${ini + i + 1}</td><td></td><td></td><td></td><td></td><td></td></tr>`;
    const d = x.d || {}, dbv = x.categoria === 'Desbravador';
    return `<tr><td>${ini + i + 1}</td><td class="f">${esc(x.nome)}</td><td class="f">${idade(x.nascimento) ?? ''}</td><td class="f">${esc(d.bi || '')}</td><td class="f">${esc(dbv ? d.enc_tel || d.emerg_tel || '' : d.emerg_tel || '')}</td><td class="f">${esc(d.tipo_sangue || '')}</td></tr>`; };
  const chk = ['Seguro obrigatório do veículo em dia.', 'Inspecção Técnica Periódica válida.', 'Taxa de Circulação paga.', 'Pneu de socorro e ferramentas de manutenção.', 'Triângulo de sinalização e colete reflector.', 'Extintor de incêndio carregado e válido.', 'Caixa de 1.ºs socorros a bordo.'];
  return `<div class="pg">${docTopo('FICHA DE CADASTRO DE TRANSPORTE')}<div style="text-align:right;font-size:11px">Folha ${k} de ${n}</div>
  <h2>1. Identificação do veículo e condutor</h2>
  <div class="l"><b>Nome do Motorista:</b>${vv('')}</div><div class="l"><b>Contacto Telefónico:</b>${vv('')}<b>Alternativo:</b>${vv('')}</div>
  <div class="l"><b>N.º da Carta de Condução:</b>${vv('')}<b>Validade:</b>${vv(dd(''), 's')}</div>
  <div class="l"><b>Modelo do Veículo:</b>${vv('')}<b>Marca:</b>${vv('')}</div><div class="l"><b>Matrícula:</b>${vv('')}<b>Cor:</b>${vv('')}</div>
  <div class="l"><b>Capacidade Máxima de Passageiros:</b>${vv('', 's')}<b>Lugares · Carga:</b>${vv('', 's')}<b>T.</b></div>
  <h2>2. Informação da viagem</h2>
  <div class="l"><b>Clube de Desbravadores:</b>${vv(c.nome)}</div>
  <div class="l"><b>Região / Missão:</b>${vv(c.regiao + ' / MSC')}<b>Distrito:</b>${vv(c.igreja)}</div>
  <div class="l"><b>Responsável pelo Transporte no Clube:</b>${vv(c.contacto_nome)}<b>Contacto:</b>${vv(c.contacto_tel, 's')}</div>
  <div class="l"><b>Data de Partida:</b>${vv(dd(''), 's')}<b>Hora:</b>${vv('____ : ____', 's')}<b>Local de Partida:</b>${vv('')}</div>
  <div class="l"><b>Destino Final:</b> Pungo-a-Ndongo – Malanje.</div>
  <h2>3. Checklist de segurança e documentação</h2><div style="columns:2;font-size:11px">${chk.map((t) => `<div>☐ ${t}</div>`).join('')}</div>
  <h2>4. Lista de passageiros (manifesto de viagem)</h2>
  <table><tr><th style="width:5%">N.º</th><th>Nome Completo</th><th style="width:7%">Idade</th><th style="width:17%">B.I. / Cédula</th><th style="width:17%">Contacto de Emerg.</th><th style="width:8%">Grupo Sang.</th></tr>${Array.from({ length: 15 }, (_, i) => lin(i)).join('')}</table>
  <h2>5. Termo de responsabilidade e assinatura</h2>
  <p style="margin:4px 0">Declaro que as informações acima são verdadeiras e que o veículo cumpre os requisitos de segurança exigidos para o transporte de passageiros / carga.</p>
  <p>_________________________, aos ______ de _____________________ de 2026.</p>
  <div class="ass"><div>Assinatura do Motorista</div><div>Assinatura do Director do Clube</div></div>${rodape(c)}</div>`;
}

function pgListaTransporte(c, pax, ev) {
  const sit = (x) => (x.transp_validado ? 'Validado pela Missão' : x.transp_remessa ? 'Reportado à Missão' : 'Recolhido no clube');
  return `<div class="pg">${docTopo('LISTA DOS MEMBROS QUE PAGARAM O TRANSPORTE')}
  <div class="l"><b>Clube:</b>${vv(c.nome)}<b>Região:</b>${vv(c.regiao)}</div><div class="l"><b>Director:</b>${vv(c.contacto_nome)}<b>Telefone:</b>${vv(c.contacto_tel, 's')}</div>
  <table style="margin-top:10px"><tr><th style="width:6%">N.º</th><th>Nome completo</th><th style="width:16%">Categoria</th><th style="width:14%">Valor</th><th style="width:22%">Situação</th></tr>
  ${pax.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.nome)}</td><td>${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'}</td><td>${kz(ev.transporte)}</td><td>${sit(x)}</td></tr>`).join('') || '<tr><td colspan="5">Ninguém com transporte pago.</td></tr>'}
  <tr><th colspan="3">TOTAL: ${pax.length} pessoa(s)</th><th colspan="2">${kz(pax.length * ev.transporte)}</th></tr></table>
  <p style="margin-top:10px">Anexar o comprovativo da transferência única feita para a conta da Missão.</p>
  <div class="ass" style="margin-top:44px"><div>Assinatura do Director do Clube</div><div>Recebido pela Tesouraria</div></div>${rodape(c)}</div>`;
}

function mDocsPorClube(ls) {
  const L = ls.map((c) => ({ c, v: c.vao || 0, f: Math.min(c.fichas || 0, c.vao || 0), t: c.transp_rec || 0 })).filter((x) => x.v).sort((a, b) => pct(a.f, a.v) - pct(b.f, b.v) || a.c.nome.localeCompare(b.c.nome));
  const tv = L.reduce((a, x) => a + x.v, 0), tf = L.reduce((a, x) => a + x.f, 0);
  modal(`<h3>🩺 Documentos por clube</h3><p class="sub">Fichas médicas completas e passageiros com transporte pago. As fichas de saúde devem estar prontas até <b>12/12</b>. Os mais atrasados aparecem primeiro.</p>
   <div class="card">${barra(`Fichas completas: ${tf} de ${tv}`, pct(tf, tv))}</div>
   <div class="list">${L.map((x) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(x.c.nome)}</b><small>${esc(x.c.regiao)} · 🚌 ${x.t} com transporte</small></div><span class="tag ${x.f >= x.v ? 'ok' : x.f ? 'w' : 'no'}">🩺 ${x.f}/${x.v}</span></div>`).join('') || '<div class="empty">Sem clubes.</div>'}</div>
   <div class="acts"><button class="btn sec" id="cv">${IC.csv} Excel (CSV)</button><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    $('#cv', m).onclick = () => baixar('documentos_por_clube.csv', csv(['Região', 'Clube', 'Vão ao Campori', 'Fichas completas', '% fichas', 'Com transporte pago'], L.map((x) => [x.c.regiao, x.c.nome, x.v, x.f, pct(x.f, x.v) + '%', x.t])));
  });
}
async function mDocsCampori() {
  const [sd, info] = await Promise.all([api('GET', `/c/${S.clube}/saude`), api("GET", `/c/${S.clube}/painel`)]);
  const c = info.clube, ev = S.me.evento, vao = sd.filter((x) => !x.desistiu), pax = vao.filter((x) => x.pago_transporte);
  const inc = vao.filter((x) => !x.completa), semBi = pax.filter((x) => !(x.d || {}).bi).length, kb = 'bi_dir_' + c.id;
  let biGuardado = ''; try { biGuardado = localStorage.getItem(kb) || ''; } catch (e) {}
  modal(`<h3>🖨️ Documentos do Campori</h3><p class="sub">A app preenche os documentos com os dados do clube e das fichas. Imprima, assine e entregue. O que faltar na app sai em branco para preencher à mão.</p>
   <div class="list">
    <div class="row" data-doc="termo"><span style="font-size:24px">📜</span><div class="t"><b>Termo de Responsabilidade</b><small>1 por clube · assinam o director e o chefe de campo</small></div><span class="tag">Imprimir</span></div>
    <div class="row" data-doc="medica"><span style="font-size:24px">🩺</span><div class="t"><b>Fichas médicas</b><small>${vao.length} acampante(s), uma página cada · assina o encarregado${inc.length ? ` · <span style="color:var(--red)">${inc.length} ficha(s) incompleta(s)</span>` : ' · todas completas'}</small></div><span class="tag">Imprimir</span></div>
    <div class="row" data-doc="manif"><span style="font-size:24px">🚌</span><div class="t"><b>Ficha de transporte (manifesto)</b><small>${pax.length} passageiro(s) com transporte pago · ${Math.max(1, Math.ceil(pax.length / 15))} folha(s) de 15${semBi ? ` · ${semBi} sem nº de BI` : ''}</small></div><span class="tag">Imprimir</span></div>
    <div class="row" data-doc="lista"><span style="font-size:24px">💳</span><div class="t"><b>Lista de quem pagou o transporte</b><small>${pax.length} pessoa(s) · ${kz(pax.length * ev.transporte)}</small></div><span class="tag">Imprimir</span></div>
   </div>
   <label style="margin-top:12px">Nº do BI do director (só para o Termo; fica guardado neste aparelho)</label><input id="bi" value="${esc(biGuardado)}" placeholder="Opcional: se ficar vazio, escreve-se à mão">
   ${inc.length ? `<details style="margin-top:10px"><summary class="sub">Ver fichas incompletas (${inc.length})</summary><p class="sub">${inc.map((x) => esc(x.nome)).join(', ')}</p></details>` : ''}
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    m.querySelectorAll('[data-doc]').forEach((r) => (r.onclick = () => {
      const k = r.dataset.doc, nm = c.nome;
      if (k === 'termo') { const bi = $('#bi', m).value.trim(); try { localStorage.setItem(kb, bi); } catch (e) {} janelaDoc('Termo de Responsabilidade — ' + nm, [pgTermo(c, bi)]); }
      if (k === 'medica') janelaDoc('Fichas médicas — ' + nm, vao.map((x) => pgMedica(x, c)));
      if (k === 'manif') { const n = Math.max(1, Math.ceil(pax.length / 15)); janelaDoc('Ficha de transporte — ' + nm, Array.from({ length: n }, (_, i) => pgManifesto(c, pax.slice(i * 15, i * 15 + 15), i + 1, n, i * 15))); }
      if (k === 'lista') janelaDoc('Lista do transporte — ' + nm, [pgListaTransporte(c, pax, ev)]);
    }));
  });
}
async function resumoSaude() {
  const sd = await api('GET', `/c/${S.clube}/saude`), com = sd.filter((x) => [x.alergias, x.medicacao, x.condicoes, x.restricoes_alim].some((v) => v && !/^nenhum/i.test(v)));
  janelaImpressao('Resumo de saúde', `<p>Acampantes com alergias, medicação, condições de saúde ou restrições alimentares: <b>${com.length}</b> de ${sd.length}. Fichas por preencher: <b>${sd.filter((x) => !x.tem_ficha).length}</b>.</p>
   <table><tr><th>Nome</th><th>Sangue</th><th>Alergias</th><th>Medicação</th><th>Condições</th><th>Restrições</th><th>Emergência</th></tr>${com.map((x) => `<tr><td><b>${esc(x.nome)}</b><br>${x.categoria}</td><td>${esc(x.tipo_sangue)}</td><td>${esc(x.alergias)}</td><td>${esc(x.medicacao)}</td><td>${esc(x.condicoes)}</td><td>${esc(x.restricoes_alim)}</td><td>${esc(x.emerg_nome)}<br>${esc(x.emerg_tel)}</td></tr>`).join('') || '<tr><td colspan="7">Nenhum registo.</td></tr>'}</table>
   <h2>Não sabem nadar</h2><p>${sd.filter((x) => x.sabe_nadar === 'Não').map((x) => esc(x.nome)).join(', ') || '—'}</p>`);
}

// ===================== DOCUMENTOS =====================
const tamanho = (n) => (n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.ceil(n / 1024) + ' KB');
const iconeDoc = (t, f) => (/pdf/.test(t) || /\.pdf$/i.test(f) ? '📕' : /word|\.docx?$/i.test(t + f) ? '📘' : /sheet|excel|\.xlsx?$|csv/i.test(t + f) ? '📗' : /image/.test(t) ? '🖼️' : /presentation|\.pptx?$/i.test(t + f) ? '📙' : '📄');
V.documentos = async (el) => {
  const ds = await api('GET', '/documentos'), pub = coord();
  el.innerHTML = `<h1>Documentos</h1><p class="sub">${pub ? 'Publique documentos para todos os clubes ou para uma região.' : 'Documentos da Missão e da sua Região. Toque para abrir ou guardar.'}</p>
   <div class="list">${ds.map((d) => `<div class="row" data-d="${d.id}"><span style="font-size:26px">${iconeDoc(d.tipo, d.ficheiro)}</span><div class="t"><b>${esc(d.titulo)}</b><small>${d.descricao ? esc(d.descricao) + ' · ' : ''}${tamanho(d.tamanho)} · ${dt(d.criado_em.slice(0, 10))}${pub ? ' · Para: ' + (d.alvo === 'todos' ? 'todos os clubes' : 'Região ' + esc(d.regiao || '')) : ''}</small></div>
     <div class="v"><button class="btn sm" data-b="${d.id}">Abrir</button>${pub && (missao() || d.autor_id === S.me.user.id) ? `<br><button class="tag no" data-x="${d.id}">Apagar</button>` : ''}</div></div>`).join('') || '<div class="empty">Ainda não há documentos.</div>'}</div>`;
  el.querySelectorAll('[data-b]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); baixarDoc(ds.find((d) => d.id === +b.dataset.b), b); }));
  el.querySelectorAll('.row[data-d]').forEach((r) => (r.onclick = () => baixarDoc(ds.find((d) => d.id === +r.dataset.d), r.querySelector('[data-b]'))));
  el.querySelectorAll('[data-x]').forEach((b) => (b.onclick = async (e) => { e.stopPropagation(); if (!confirm('Apagar este documento para todos?')) return; await api('DELETE', '/documentos/' + b.dataset.x); render(); }));
  if (pub) fab(mDocumento);
};
async function baixarDoc(d, btn) {
  const t0 = btn?.textContent; const partes = [];
  try {
    for (let n = 0; n < d.partes; n++) {
      if (btn) btn.textContent = d.partes > 1 ? `${Math.round((n / d.partes) * 100)}%` : '…';
      const r = await fetch(`/api/documentos/${d.id}/parte/${n}`, { headers: { authorization: 'Bearer ' + S.token } });
      if (!r.ok) throw new Error('Não foi possível descarregar');
      partes.push(await r.arrayBuffer());
    }
    const url = URL.createObjectURL(new Blob(partes, { type: d.tipo || 'application/octet-stream' }));
    const a = document.createElement('a'); a.href = url; a.download = d.ficheiro; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (e) { toast(e.message, 1); } finally { if (btn) btn.textContent = t0; }
}
function mDocumento() {
  const M = missao(), regs = [...new Set(S.clubes.map((c) => c.regiao))].sort();
  modal(`<h3>Publicar documento</h3><form id="f"><label>Ficheiro (até 20 MB)</label><input type="file" name="fi" required>
   <label>Título</label><input name="titulo" required placeholder="Ex.: Regulamento do II Campori"><label>Descrição (opcional)</label><input name="descricao">
   ${M ? `<label>Para</label><select name="alvo"><option value="todos">Todos os clubes</option>${regs.map((r) => `<option value="${esc(r)}">Região ${esc(r)}</option>`).join('')}</select>` : '<p class="sub">Fica disponível para os clubes da sua região.</p>'}
   <p id="pg" class="sub"></p><div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Publicar</button></div></form>`, (m) => {
    const f = $('#f', m);
    f.fi.onchange = () => { const x = f.fi.files[0]; if (x && !f.titulo.value) f.titulo.value = x.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); };
    f.onsubmit = async (e) => { e.preventDefault(); const x = f.fi.files[0], bt = $('button.btn:not(.sec)', f); if (!x) return;
      if (x.size > 20 * 1048576) return toast('O ficheiro tem mais de 20 MB', 1);
      bt.disabled = true;
      try {
        let alvo = 'todos', regiao_id = null;
        if (M && f.alvo.value !== 'todos') { alvo = 'regiao'; regiao_id = (await api('GET', '/regioes')).find((r) => r.nome === f.alvo.value)?.id; }
        const r = await api('POST', '/documentos', { titulo: f.titulo.value, descricao: f.descricao.value, ficheiro: x.name, tipo: x.type, tamanho: x.size, alvo, regiao_id });
        const n = Math.ceil(x.size / r.parte);
        for (let i = 0; i < n; i++) {
          $('#pg', m).textContent = `A enviar… ${Math.round((i / n) * 100)}%`;
          const res = await fetch(`/api/documentos/${r.id}/parte/${i}`, { method: 'PUT', headers: { authorization: 'Bearer ' + S.token }, body: x.slice(i * r.parte, (i + 1) * r.parte) });
          if (!res.ok) throw new Error((await res.json().catch(() => ({}))).erro || 'Falhou o envio');
        }
        fechar(); toast('Documento publicado'); render();
      } catch (er) { toast(er.message, 1); bt.disabled = false; $('#pg', m).textContent = ''; } };
  });
}

// ===================== AVISOS =====================
const paraQuem = (a) => (a.alvo === 'todos' ? 'Todos os directores' : a.alvo === 'regiao' ? 'Região ' + (a.regiao || '') : 'Clube ' + (a.clube || ''));
V.avisos = async (el) => {
  const av = await api('GET', '/avisos');
  if (papel() === 'director') {
    el.innerHTML = `<h1>Avisos</h1><p class="sub">Comunicados da Missão e da sua Região</p><div class="list">${av.map((a) => `<div class="card" style="${a.lido_em ? '' : 'border-color:var(--gold);border-width:2px'}">
      <div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(a.titulo)}</b>${a.lido_em ? '' : '<span class="tag w">Novo</span>'}</div>
      <p style="white-space:pre-wrap;margin:6px 0">${esc(a.texto)}</p><small style="color:var(--mut)">${esc(a.autor_nome || '')} · ${dt(a.criado_em.slice(0, 10))} ${a.criado_em.slice(11, 16)}</small></div>`).join('') || '<div class="empty">Ainda não há avisos.</div>'}</div>`;
    const nl = av.filter((a) => !a.lido_em); for (const a of nl) api('POST', `/avisos/${a.id}/lido`).catch(() => {});
    if (nl.length) { S.naoLidos = 0; const d = $('#sn .dot'); if (d) d.remove(); }
    return;
  }
  const agoraL = new Date(Date.now() + 3600e3).toISOString().slice(0, 19).replace('T', ' ');
  el.innerHTML = `<h1>Avisos</h1><p class="sub">Informações para os directores. Cada director vê-as no sino 🔔 da app; aqui sabe quem já leu.</p>
  ${missao() ? '<div class="acts" style="margin-bottom:12px"><button class="btn gold" id="dsq">🔥 Anúncios em destaque</button></div>' : ''}
  <div class="list">${av.map((a) => { const pc = pct(a.lidos, a.destinatarios), fut = a.publicar_em && a.publicar_em > agoraL; return `<div class="card" style="${fut ? 'border-style:dashed;opacity:.85' : ''}">${fut ? `<div class="tag w" style="margin-bottom:6px">🕒 Agendado para ${dt(a.publicar_em.slice(0, 10))} às ${a.publicar_em.slice(11, 16)}${a.grupo ? ' · lembrete diário' : ''}</div>` : ''}<div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(a.titulo)}</b><small style="color:var(--mut);white-space:nowrap">${dt(a.criado_em.slice(0, 10))}</small></div>
    <p style="white-space:pre-wrap;margin:6px 0;font-size:14px">${esc(a.texto)}</p><small style="color:var(--mut)">Para: ${esc(paraQuem(a))} · ${esc(a.autor_nome || '')}</small>
    <div style="margin-top:8px"><small>Lido por <b>${a.lidos}</b> de ${a.destinatarios} directores com acesso</small><div class="bar ${pc < 40 ? 'r' : pc < 80 ? 'o' : ''}"><span style="width:${pc}%"></span></div></div>
    <div class="acts" style="margin-top:8px">${a.por_ler.length ? `<button class="btn sm gold" data-pl="${a.id}">Quem não leu (${a.por_ler.length})</button>` : ''}<a class="btn sm green" target="_blank" rel="noopener" href="${wa('', `*${a.titulo}*\n\n${a.texto}\n\n— ${a.autor_nome}`)}">${IC.wa} Grupo</a>${missao() || a.autor_id === S.me.user.id ? `<button class="btn sm sec" data-del="${a.id}">Apagar</button>` : ''}</div></div>`; }).join('') || '<div class="empty">Ainda não enviou avisos. Toque em + para criar.</div>'}</div>`;
  el.querySelectorAll('[data-pl]').forEach((b) => (b.onclick = () => { const a = av.find((x) => x.id === +b.dataset.pl);
    modal(`<h3>Ainda não leram: ${esc(a.titulo)}</h3><p class="sub">Toque em WhatsApp para lembrar o director.</p><div class="list">${a.por_ler.map((d) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(d.nome)}</b><small>${esc(d.clube)}</small></div>${d.telefone ? `<a class="btn sm green" target="_blank" rel="noopener" href="${wa(d.telefone, `Maranata, ${d.nome.split(' ')[0]}! Há um aviso novo na app do Campori: *${a.titulo}*. Abra a app e veja no sino 🔔: ${location.origin}`)}">${IC.wa}</a>` : ''}</div>`).join('')}</div><div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`); }));
  el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { const a = av.find((x) => x.id === +b.dataset.del);
    if (a && a.grupo) { if (!confirm('Apagar este lembrete e também os próximos que ainda não saíram?')) return; await api('DELETE', '/avisos/' + a.id + '?grupo=1'); }
    else { if (!confirm('Apagar este aviso?')) return; await api('DELETE', '/avisos/' + b.dataset.del); } render(); }));
  if ($('#dsq', el)) $('#dsq', el).onclick = mDestaques;
  fab(mAviso);
};
function campoClube(id, valor = '') {
  return `<input id="${id}" list="${id}l" placeholder="Escreva o nome do clube…" value="${esc(valor)}" autocomplete="off"><datalist id="${id}l">${S.clubes.map((c) => `<option value="${esc(c.nome + ' · ' + c.regiao)}">`).join('')}</datalist>`;
}
const clubeDe = (txt) => S.clubes.find((c) => c.nome + ' · ' + c.regiao === txt);
function mAviso() {
  const M = missao(), regs = [...new Set(S.clubes.map((c) => c.regiao))].sort();
  modal(`<h3>Novo aviso aos directores</h3><form id="f"><label>Título</label><input name="titulo" required placeholder="Ex.: Pagamento do transporte até 06/12">
   <label>Mensagem</label><textarea name="texto" style="min-height:160px"></textarea>
   <label>Para</label><select name="alvo">${M ? '<option value="todos">Todos os directores</option><option value="regiao">Uma região</option>' : '<option value="todos">Todos os directores da região</option>'}<option value="clube">Um clube</option></select>
   <div id="pr" hidden><label>Região</label><select name="regiao">${regs.map((r) => `<option>${esc(r)}</option>`).join('')}</select></div>
   <div id="pc" hidden><label>Clube</label>${campoClube('qcl')}</div>
   <label>Quando publicar</label><select name="quando_t"><option value="agora">Agora</option><option value="agendar">Agendar para um dia e hora</option></select>
   <div id="pq" hidden><label>Dia e hora (Luanda)</label><input type="datetime-local" name="quando">
</div>
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="ok">Enviar aviso</button></div></form>`, (m) => {
    const f = $('#f', m); f.alvo.onchange = () => { $('#pr', m).hidden = f.alvo.value !== 'regiao'; $('#pc', m).hidden = f.alvo.value !== 'clube'; };
    const upd = () => { const ag = f.quando_t.value === 'agendar'; $('#pq', m).hidden = !ag; $('#ok', m).textContent = ag ? 'Agendar aviso' : 'Enviar aviso'; };
    f.quando_t.onchange = upd;
    f.onsubmit = async (e) => { e.preventDefault(); const b = { titulo: f.titulo.value, texto: f.texto.value, alvo: f.alvo.value };
      if (f.quando_t.value === 'agendar') { if (!f.quando.value) return toast('Escolha o dia e a hora', 1); b.quando = f.quando.value; }
      if (b.alvo === 'regiao') { const r = (await api('GET', '/regioes')).find((x) => x.nome === f.regiao.value); b.regiao_id = r?.id; }
      if (b.alvo === 'clube') { const c = clubeDe($('#qcl', m).value); if (!c) return toast('Escolha um clube da lista', 1); b.clube_id = c.id; }
      try { const r = await api('POST', '/avisos', b); fechar(); toast(b.quando ? `${r.n} aviso(s) agendado(s) 🕒` : 'Aviso enviado'); render(); } catch (er) { toast(er.message, 1); } };
  });
}

// ===================== ANÚNCIOS EM DESTAQUE (tipo campanha: aparecem sempre que se abre a app) =====================
const CORES = { laranja: ['#FF8A00', '#E52E71'], vermelho: ['#E53935', '#8E0E00'], azul: ['#1E5BB8', '#0B2A4A'], verde: ['#11998E', '#2E7D32'], roxo: ['#7F00FF', '#3A0CA3'], dourado: ['#F2C14E', '#B8860B'] };
const ROTAS = [['', 'Sem botão'], ['pagamentos', 'Pagamentos'], ['pessoas', 'Acampantes'], ['secretaria/fichas', 'Fichas'], ['documentos', 'Documentos'], ['painel', 'Painel'], ['avisos', 'Avisos'], ['desafio', 'Desafio entre Missões']];
function htmlDestaque(d) {
  const [c1, c2] = CORES[d.cor] || CORES.laranja;
  return `<div class="dq-box" style="background:linear-gradient(135deg,${c1},${c2})"><button class="dq-x-top" aria-label="Fechar">✕</button><div class="dq-sh"></div><div class="dq-em">${esc(d.emoji || '📢')}</div>
   <div class="dq-t">${esc(d.titulo)}</div>${d.texto ? `<div class="dq-x">${esc(d.texto)}</div>` : ''}${d.vagas ? `<div class="dq-v">${htmlVagas(d.vagas)}</div>` : ''}${d.contagem_ate ? `<div class="dq-cd" data-ate="${esc(d.contagem_ate)}"></div>` : ''}
   ${d.botao && d.rota ? `<button class="dq-b" data-r="${esc(d.rota)}">${esc(d.botao)} →</button>` : ''}<button class="dq-f">Fechar</button></div>`;
}
// lista de vagas do Desafio dentro do popup (actualizada enquanto está aberto)
const htmlVagas = (L) => L.map((x) => { const f = Math.max(0, x.vagas - x.n); return `<div class="dq-vr ${f ? '' : 'ok'}"><span>${esc(x.nome)}${x.clube ? ' <small>(clubes · toda a MSC)</small>' : ''}</span><b>${f ? `${f} livre${f > 1 ? 's' : ''}` : '✓ completa'}</b><i style="width:${Math.min(100, (100 * x.n) / x.vagas)}%"></i></div>`; }).join('');
function tickCD(root) {
  const go = () => root.querySelectorAll('.dq-cd').forEach((e) => { const t = Math.floor((Date.parse(e.dataset.ate) - Date.now()) / 1000);
    if (t <= 0) { e.innerHTML = '<span>Terminou</span>'; return; }
    const u = [[Math.floor(t / 86400), 'dias'], [Math.floor((t % 86400) / 3600), 'horas'], [Math.floor((t % 3600) / 60), 'min'], [t % 60, 'seg']];
    e.innerHTML = u.map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${l}</small></div>`).join(''); });
  go(); const i = setInterval(() => (document.body.contains(root) ? go() : clearInterval(i)), 1000);
}
async function mostrarDestaques() {
  let L = []; try { L = await api('GET', '/destaques/ativos'); } catch (e) { return; }
  if (!L.length) return;
  let i = 0; const ov = document.createElement('div'); ov.className = 'dq-ov'; document.body.append(ov);
  let vivo = null;
  const show = () => { clearInterval(vivo); ov.innerHTML = htmlDestaque(L[i]) + (L.length > 1 ? `<div class="dq-n">${i + 1} / ${L.length}</div>` : ''); tickCD(ov);
    if (L[i].vivo) vivo = setInterval(async () => { if (!document.body.contains(ov)) return clearInterval(vivo); try { const v = await api('GET', '/desafio/vagas'); const el = ov.querySelector('.dq-v'); if (el) el.innerHTML = htmlVagas(v.provas); } catch (e) {} }, 15000);
    const b = ov.querySelector('.dq-b'); if (b) b.onclick = () => { ov.remove(); location.hash = '#/' + b.dataset.r; };
    const prox = () => { i++; if (i < L.length) show(); else ov.remove(); };
    ov.querySelector('.dq-f').onclick = prox; ov.querySelector('.dq-x-top').onclick = prox; };
  ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
  show();
}
async function mDestaques() {
  const L = await api('GET', '/destaques'), regs = await api('GET', '/regioes'), agoraL = new Date(Date.now() + 3600e3).toISOString().slice(0, 16).replace('T', ' ');
  const est = (d) => (!d.ativo ? '<span class="tag">Pausado</span>' : d.fim && d.fim.slice(0, 16) < agoraL ? '<span class="tag">Terminou</span>' : d.inicio && d.inicio.slice(0, 16) > agoraL ? '<span class="tag w">Agendado</span>' : '<span class="tag ok">🔥 No ar</span>');
  modal(`<h3>🔥 Anúncios em destaque</h3><p class="sub">Aparecem em grande, por cima da app, <b>sempre que alguém a abre</b>, entre a data de início e a de fim.</p>
   <div class="list">${L.map((d) => `<div class="row" style="cursor:default"><span style="font-size:26px">${esc(d.emoji)}</span><div class="t"><b>${esc(d.titulo)}</b><small>${d.inicio ? dt(d.inicio.slice(0, 10)) + ' ' + d.inicio.slice(11, 16) : 'já'} → ${d.fim ? dt(d.fim.slice(0, 10)) + ' ' + d.fim.slice(11, 16) : 'sem fim'} · ${esc(d.alvo === 'regiao' ? d.regiao || 'região' : d.alvo)}</small></div>${est(d)}
    <button class="tag" data-ve="${d.id}">👁</button><button class="tag" data-ed="${d.id}">✏️</button><button class="tag" data-pa="${d.id}">${d.ativo ? '⏸' : '▶'}</button><button class="tag no" data-ap="${d.id}">🗑</button></div>`).join('') || '<p class="sub">Ainda não há anúncios.</p>'}</div>
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button><button class="btn gold" id="nv">+ Novo anúncio</button></div>`, (m) => {
    $('#nv', m).onclick = () => mDestaqueForm(null, regs);
    m.querySelectorAll('[data-ve]').forEach((b) => (b.onclick = () => { const ov = document.createElement('div'); ov.className = 'dq-ov'; ov.innerHTML = htmlDestaque(L.find((d) => d.id === +b.dataset.ve)); document.body.append(ov); tickCD(ov); ov.querySelectorAll('button').forEach((x) => (x.onclick = () => ov.remove())); }));
    m.querySelectorAll('[data-ed]').forEach((b) => (b.onclick = () => mDestaqueForm(L.find((d) => d.id === +b.dataset.ed), regs)));
    m.querySelectorAll('[data-pa]').forEach((b) => (b.onclick = async () => { const d = L.find((x) => x.id === +b.dataset.pa); await api('POST', '/destaques/' + d.id, { so_ativo: !d.ativo }); mDestaques(); }));
    m.querySelectorAll('[data-ap]').forEach((b) => (b.onclick = async () => { if (!confirm('Apagar este anúncio?')) return; await api('DELETE', '/destaques/' + b.dataset.ap); mDestaques(); }));
  });
}
function mDestaqueForm(d, regs) {
  d = d || { emoji: '🚌', cor: 'laranja', alvo: 'todos', rota: 'pagamentos', botao: 'Reportar agora', contagem_ate: S.me.fecho || '' };
  const loc = (x) => (x ? x.slice(0, 16).replace(' ', 'T') : ''), cdl = d.contagem_ate ? new Date(Date.parse(d.contagem_ate) + 3600e3).toISOString().slice(0, 16) : '';
  modal(`<h3>${d.id ? 'Editar' : 'Novo'} anúncio em destaque</h3><form id="f">
   <div class="fl"><div style="flex:0 0 90px"><label>Emoji</label><input name="emoji" value="${esc(d.emoji)}" maxlength="8"></div><div><label>Cor</label><select name="cor">${Object.keys(CORES).map((k) => `<option ${k === d.cor ? 'selected' : ''}>${k}</option>`).join('')}</select></div></div>
   <label>Título (curto e forte)</label><input name="titulo" required maxlength="90" value="${esc(d.titulo || '')}" placeholder="ÚLTIMAS HORAS! Reporte o transporte">
   <label>Texto</label><textarea name="texto" maxlength="400" placeholder="Os reportes fecham na quarta-feira, 16/12, às 17h30.">${esc(d.texto || '')}</textarea>
   <label>Contagem decrescente até (hora de Luanda; vazio = sem contagem)</label><input type="datetime-local" name="cd" value="${cdl}">
   <div class="fl"><div><label>Botão</label><input name="botao" value="${esc(d.botao || '')}" placeholder="Reportar agora"></div><div><label>Leva para</label><select name="rota">${ROTAS.map(([k, n]) => `<option value="${k}" ${k === d.rota ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
   <div class="fl"><div><label>Começa</label><input type="datetime-local" name="inicio" value="${loc(d.inicio)}"></div><div><label>Termina</label><input type="datetime-local" name="fim" value="${loc(d.fim)}"></div></div>
   <label>Para quem</label><select name="alvo"><option value="todos">Todos</option><option value="directores">Só directores</option><option value="regionais">Só regionais</option><option value="regiao">Uma região</option></select>
   <div id="rg" hidden><label>Região</label><select name="regiao_id">${regs.map((r) => `<option value="${r.id}" ${r.id === d.regiao_id ? 'selected' : ''}>${esc(r.nome)}</option>`).join('')}</select></div>
   <div class="acts"><button type="button" class="btn sec" id="pv">👁 Pré-visualizar</button><button class="btn">${d.id ? 'Guardar' : 'Publicar anúncio'}</button></div></form>`, (m) => {
    const f = $('#f', m); f.alvo.value = d.alvo || 'todos'; const ar = () => ($('#rg', m).hidden = f.alvo.value !== 'regiao'); f.alvo.onchange = ar; ar();
    const ler = () => ({ titulo: f.titulo.value, texto: f.texto.value, emoji: f.emoji.value, cor: f.cor.value, botao: f.botao.value, rota: f.rota.value, contagem_ate: f.cd.value ? new Date(f.cd.value + ':00+01:00').toISOString() : '', inicio: f.inicio.value, fim: f.fim.value, alvo: f.alvo.value, regiao_id: f.regiao_id.value });
    $('#pv', m).onclick = () => { const ov = document.createElement('div'); ov.className = 'dq-ov'; ov.innerHTML = htmlDestaque(ler()); document.body.append(ov); tickCD(ov); ov.querySelectorAll('button').forEach((x) => (x.onclick = () => ov.remove())); };
    f.onsubmit = async (e) => { e.preventDefault(); try { await api('POST', '/destaques' + (d.id ? '/' + d.id : ''), ler()); toast('Anúncio guardado 🔥'); mDestaques(); } catch (er) { toast(er.message, 1); } };
  });
}

// ===================== SECRETARIA =====================
const TIPOS = { lista: 'Lista nominal', adultos: 'Adultos / supervisão', acesso: 'Acesso do director', pagamentos: 'Pagamentos', aventureiros: 'Aventureiros', pedidos: 'Pedidos', documentos: 'Documentos', outro: 'Outro' };
let secF = { estado: 'abertos', tipo: '', reg: '', q: '' }, verTodasSug = false;
V.secretaria = async (el) => {
  const d = await api('GET', '/secretaria'), M = missao(), F = secF;
  const nrm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ok = (x) => (!F.tipo || x.tipo === F.tipo) && (!F.reg || x.regiao === F.reg);
  const txt = (x) => esc(norm(x.titulo + ' ' + (x.clube || '') + ' ' + (x.regiao || '') + ' ' + (x.responsavel || '') + ' ' + (x.dir_nome || '')));
  const ab = d.casos.filter((k) => k.estado !== 'Resolvido'), sug = d.sugestoes.filter(ok);
  const cs = d.casos.filter((k) => (F.estado === 'abertos' ? k.estado !== 'Resolvido' : F.estado === 'resolvidos' ? k.estado === 'Resolvido' : true) && ok(k));
  const regs = [...new Set(S.clubes.map((c) => c.regiao))].sort(), cor = { Aberto: 'no', 'Em curso': 'w', Resolvido: 'ok' };
  el.innerHTML = `<h1>Secretaria</h1><p class="sub">${M ? 'Seguimento caso a caso de tudo o que falta resolver' : 'Casos da sua região (consulta)'}</p>
  <div class="grid"><div class="card kpi red"><small>Casos em aberto</small><b>${ab.length}</b><i>${ab.filter((k) => k.prioridade === 'Alta').length} de prioridade alta</i></div>
   <div class="card kpi gold"><small>Por analisar</small><b>${d.sugestoes.length}</b><i>detectados pela app</i></div>
   <div class="card kpi green"><small>Resolvidos</small><b>${d.casos.filter((k) => k.estado === 'Resolvido').length}</b><i>últimos 14 dias</i></div>
   <div class="card kpi"><small>Inscritos oficiais</small><b>${d.oficiais}/${d.clubes}</b><i>clubes com o número oficial</i></div></div>
  ${M ? `<div class="card" style="margin-top:12px;border:2px solid var(--gold,#D4920F)"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
    <div><b style="font-size:17px">🚌 Casos de transporte</b><div class="sub" style="margin:2px 0 0">${d.transp_pend ? `<b>${d.transp_pend}</b> pessoa(s) pagas no clube à espera de decisão` : 'Nenhum pagamento pendente'}</div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" id="tp1">Pendentes${d.transp_pend ? ` (${d.transp_pend})` : ''}</button><button class="btn sec sm" id="tp2">🔎 Procurar pessoa</button><button class="btn sec sm" id="tp3">✏️ Nome de clube</button></div></div></div>` : ''}
  ${d.oficiais < d.clubes && M ? `<div class="ro" style="margin-top:12px">Para a app detectar listas incompletas e clubes sem lista, carregue os <b>inscritos oficiais</b> de cada clube (botão em baixo).</div>` : ''}
  <div class="tools" style="margin-top:12px"><input type="search" id="sq" placeholder="Procurar clube, assunto ou responsável…" value="${esc(F.q)}">
   ${M ? `<select id="sr"><option value="">Todas as regiões</option>${regs.map((r) => `<option ${F.reg === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>` : ''}
   <select id="st"><option value="">Todos os assuntos</option>${Object.entries(TIPOS).map(([k, n]) => `<option value="${k}" ${F.tipo === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
  <h2 style="display:flex;justify-content:space-between;align-items:center;gap:8px">Por analisar <small style="color:var(--mut);font-weight:400;margin-right:auto">(${sug.length})</small>${M && sug.length ? `<button class="btn sec sm" id="lsx">🧹 Limpar ${F.tipo || F.reg ? 'os filtrados' : 'todos'}</button>` : ''}</h2>
  <div class="list" id="lsg">${sug.map((x, i) => `<div class="row" style="cursor:default" data-i="${i}" data-txt="${txt(x)}"><div class="t"><b>${esc(x.titulo)}</b><small>${esc(x.clube)} · ${esc(x.regiao)}</small>
    <div><span class="tag b">${TIPOS[x.tipo]}</span>${x.prioridade === 'Alta' ? '<span class="tag no">Alta</span>' : ''}</div></div>
    <div class="v">${M ? `<button class="btn sm" data-sg="${d.sugestoes.indexOf(x)}">Abrir caso</button> <button class="btn sec sm" data-dp="${d.sugestoes.indexOf(x)}" title="Dispensar: não volta a aparecer">✕</button>` : ''}${x.dir_tel ? `<br><a class="tag ok" target="_blank" rel="noopener" href="${wa(x.dir_tel, `Maranata, ${x.dir_nome.split(' ')[0]}! Sobre o clube ${x.clube} (Campori): ${x.titulo}.`)}">WhatsApp</a>` : ''}</div></div>`).join('') || '<div class="alert ok">✅ Nada por analisar.</div>'}</div>
  ${sug.length > 15 ? `<div class="acts"><button class="btn sec" id="vt">${verTodasSug ? 'Mostrar menos' : `Ver todos (${sug.length})`}</button></div>` : ''}
  <h2>Casos</h2><div class="chips">${[['abertos', 'Em aberto'], ['resolvidos', 'Resolvidos'], ['todos', 'Todos']].map(([k, n]) => `<button data-e="${k}" class="${F.estado === k ? 'on' : ''}">${n}</button>`).join('')}</div>
  <div class="list" id="lcs">${cs.map((k) => `<div class="row" data-k="${k.id}" data-txt="${txt(k)}"><div class="t"><b>${esc(k.titulo)}</b><small>${esc(k.clube || 'Geral')}${k.regiao ? ' · ' + esc(k.regiao) : ''}${k.responsavel ? ' · 👤 ' + esc(k.responsavel) : ''} · ${dt(k.atualizado_em.slice(0, 10))}${k.notas ? ' · 📝 ' + k.notas : ''}</small>
    <div><span class="tag ${cor[k.estado]}">${k.estado}</span><span class="tag b">${TIPOS[k.tipo] || k.tipo}</span>${k.prioridade === 'Alta' ? '<span class="tag no">Alta</span>' : ''}</div></div></div>`).join('') || '<div class="empty">Sem casos neste filtro.</div>'}</div>
  <div class="acts noprint"><button class="btn sec" id="ex">${IC.csv} Excel (CSV)</button>${M ? `<button class="btn gold" id="io">Importar inscritos oficiais</button>` : ''}</div>`;
  const re = () => render();
  // busca no próprio telemóvel: só esconde/mostra linhas (as sugestões mostram 15 até se procurar ou tocar em "Ver todos")
  const aplica = () => { filtraLinhas($('#lsg'), F.q, (r, q) => q || verTodasSug || +r.dataset.i < 15); filtraLinhas($('#lcs'), F.q); };
  aplica();
  $('#sq').oninput = (e) => { F.q = e.target.value; aplica(); };
  if ($('#sr')) $('#sr').onchange = (e) => { F.reg = e.target.value; redesenhar(); };
  $('#st').onchange = (e) => { F.tipo = e.target.value; redesenhar(); };
  el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => { F.estado = b.dataset.e; redesenhar(); }));
  if ($('#vt')) $('#vt').onclick = () => { verTodasSug = !verTodasSug; $('#vt').textContent = verTodasSug ? 'Mostrar menos' : `Ver todos (${sug.length})`; aplica(); };
  el.querySelectorAll('[data-sg]').forEach((b) => (b.onclick = () => mNovoCaso(d.sugestoes[+b.dataset.sg])));
  const dispensa = async (L) => { try { await api('POST', '/casos/dispensar', { itens: L.map((x) => ({ clube_id: x.clube_id, tipo: x.tipo })) }); toast(`${L.length} dispensado(s)`); render(); } catch (e) { toast(e.message, 1); } };
  el.querySelectorAll('[data-dp]').forEach((b) => (b.onclick = () => dispensa([d.sugestoes[+b.dataset.dp]])));
  if ($('#lsx')) $('#lsx').onclick = () => { if (confirm(`Dispensar ${sug.length} assunto(s) de "Por analisar"? Não voltam a aparecer (os casos já abertos não mudam).`)) dispensa(sug); };
  if ($('#tp1')) { $('#tp1').onclick = mTranspPendentes; $('#tp2').onclick = mProcurarPessoa; $('#tp3').onclick = mNomeClube; }
  el.querySelectorAll('[data-k]').forEach((r) => (r.onclick = () => mCaso(+r.dataset.k)));
  $('#ex').onclick = () => baixar('secretaria_casos.csv', csv(['Assunto', 'Tipo', 'Clube', 'Região', 'Estado', 'Prioridade', 'Responsável', 'Criado', 'Actualizado'], d.casos.map((k) => [k.titulo, TIPOS[k.tipo] || k.tipo, k.clube, k.regiao, k.estado, k.prioridade, k.responsavel, k.criado_em, k.atualizado_em])));
  if ($('#io')) $('#io').onclick = mImportarOficiais;
  if (M) fab(() => mNovoCaso({}));
};
// ---- Casos de transporte (Missão): resolver sem SQL ----
async function mTranspPendentes() {
  modal('<div class="empty">A carregar…</div>');
  let L; try { L = await api('GET', '/tcasos/pendentes'); } catch (e) { fechar(); return toast(e.message, 1); }
  const G = {}; for (const x of L) ((G[x.regiao] ||= {})[x.clube] ||= []).push(x);
  const acao = async (ids, a, msg) => { try { await api('POST', '/tcasos/acao', { ids, acao: a }); toast(msg); mTranspPendentes(); render(); } catch (e) { toast(e.message, 1); } };
  modal(`<h3>🚌 Transporte pendente</h3><p class="sub">Pagos no clube e ainda não validados. ✅ Validar = conta como pago · ❌ Não pago = tira a marca de pago.</p>
   ${L.length ? Object.entries(G).map(([r, C]) => `<h4 style="margin:14px 0 6px">${esc(r)}</h4>${Object.entries(C).map(([c, P]) => `<div class="card" style="padding:10px 12px;margin-bottom:8px">
     <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><b>${esc(c)} <small style="color:var(--mut)">(${P.length})</small></b>
      <span><button class="btn sm" data-vc="${P.map((x) => x.id).join(',')}" data-n="${esc(c)}">✅ Validar todos</button> <button class="btn red sm" data-nc="${P.map((x) => x.id).join(',')}" data-n="${esc(c)}">❌ Todos não pago</button></span></div>
     ${P.map((x) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--line)"><span>${esc(x.nome)} <small style="color:var(--mut)">· ${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'}</small></span>
       <span style="white-space:nowrap"><button class="btn sm" data-v="${x.id}" title="Validar">✅</button> <button class="btn red sm" data-np="${x.id}" title="Não pago">❌</button></span></div>`).join('')}</div>`).join('')}`).join('')
     : '<div class="empty">🎉 Não há pagamentos pendentes.</div>'}
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    m.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => acao([+b.dataset.v], 'validar', 'Validado ✓')));
    m.querySelectorAll('[data-np]').forEach((b) => (b.onclick = () => acao([+b.dataset.np], 'naopago', 'Marcado como não pago')));
    m.querySelectorAll('[data-vc]').forEach((b) => (b.onclick = () => { const ids = b.dataset.vc.split(',').map(Number); if (confirm(`Validar o transporte das ${ids.length} pessoa(s) do ${b.dataset.n}?`)) acao(ids, 'validar', `${ids.length} validado(s) ✓`); }));
    m.querySelectorAll('[data-nc]').forEach((b) => (b.onclick = () => { const ids = b.dataset.nc.split(',').map(Number); if (confirm(`Marcar as ${ids.length} pessoa(s) do ${b.dataset.n} como NÃO pagas?`)) acao(ids, 'naopago', `${ids.length} marcado(s) como não pago`); }));
  });
}
function mProcurarPessoa(q0 = '') {
  modal(`<h3>🔎 Procurar pessoa</h3><p class="sub">Escreva pelo menos 3 letras do nome ou do clube.</p><input id="pq" value="${esc(q0)}" placeholder="Ex.: Analtina, Eliseu, Teofania…" autocomplete="off"><div id="pr" style="margin-top:8px"></div>
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    let t; const est = (x) => (x.desistiu ? '<span class="tag no">Desistiu</span>' : x.transp_validado ? '<span class="tag ok">Validado</span>' : x.pago_transporte ? '<span class="tag w">Pago no clube</span>' : '<span class="tag">Não pago</span>');
    const busca = async () => { const q = $('#pq', m).value.trim(); if (q.length < 3) { $('#pr', m).innerHTML = ''; return; }
      try { const L = await api('GET', '/tcasos/procurar?q=' + encodeURIComponent(q));
        $('#pr', m).innerHTML = L.length ? L.map((x, i) => `<div class="row" data-i="${i}"><div class="t"><b>${esc(x.nome)}</b><small>${esc(x.clube)} · ${esc(x.regiao)} · ${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'}</small></div><div class="v">${est(x)}</div></div>`).join('') : '<div class="empty">Ninguém encontrado.</div>';
        $('#pr', m).querySelectorAll('[data-i]').forEach((r) => (r.onclick = () => mFichaPessoa(L[+r.dataset.i], q)));
      } catch (e) { toast(e.message, 1); } };
    $('#pq', m).oninput = () => { clearTimeout(t); t = setTimeout(busca, 350); }; $('#pq', m).focus(); if (q0) busca();
  });
}
function mFichaPessoa(x, q) {
  const vai = (b) => api('PUT', '/tcasos/pessoa/' + x.id, b).then(() => { toast('Guardado ✓'); render(); mProcurarPessoa(q); }).catch((e) => toast(e.message, 1));
  modal(`<h3>${esc(x.nome)}</h3><p class="sub">${esc(x.clube)} · ${esc(x.regiao)}</p>
   <div class="card" style="padding:10px 12px"><b>Transporte:</b> ${x.desistiu ? 'desistiu' : x.transp_validado ? '✅ validado' : x.pago_transporte ? '🟡 pago no clube, não validado' : '❌ não pago'}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${!x.transp_validado ? '<button class="btn sm" id="fv">✅ Validar transporte</button>' : ''}${x.transp_validado || x.pago_transporte ? '<button class="btn red sm" id="fn">❌ Passar a não pago</button>' : ''}${x.desistiu ? '<button class="btn gold sm" id="fd">↩️ Anular desistência</button>' : ''}</div></div>
   <label>Nome</label><input id="fnm" value="${esc(x.nome)}"><label>Categoria</label><select id="fct"><option value="Desbravador" ${x.categoria === 'Desbravador' ? 'selected' : ''}>Desbravador</option><option value="Direção" ${x.categoria !== 'Desbravador' ? 'selected' : ''}>Direcção</option></select>
   <div class="acts"><button class="btn sec" id="fb">← Voltar</button><button class="btn" id="fs">Guardar nome e categoria</button></div>`, (m) => {
    $('#fb', m).onclick = () => mProcurarPessoa(q);
    $('#fs', m).onclick = () => vai({ nome: $('#fnm', m).value, categoria: $('#fct', m).value });
    if ($('#fv', m)) $('#fv', m).onclick = () => vai({ transp: 'validar', desistiu: x.desistiu ? 0 : undefined });
    if ($('#fn', m)) $('#fn', m).onclick = () => { if (confirm(`Passar ${x.nome} a NÃO pago?`)) vai({ transp: 'naopago' }); };
    if ($('#fd', m)) $('#fd', m).onclick = () => { if (confirm(`Anular a desistência de ${x.nome}? Volta à lista de quem vai ao Campori.`)) vai({ desistiu: 0 }); };
  });
}
function mNomeClube() {
  modal(`<h3>✏️ Corrigir o nome de um clube</h3><label>Clube</label>${campoClube('ncl')}<label>Nome correcto</label><input id="nnm" placeholder="Ex.: Tribo de José">
   <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="nok">Guardar</button></div>`, (m) => {
    $('#nok', m).onclick = async () => { const c = clubeDe($('#ncl', m).value.trim()); if (!c) return toast('Escolha o clube da lista', 1);
      try { await api('PUT', '/tcasos/clube/' + c.id, { nome: $('#nnm', m).value }); toast('Nome do clube corrigido ✓'); fechar(); location.reload(); } catch (e) { toast(e.message, 1); } };
  });
}
function mNovoCaso(x) {
  const c = S.clubes.find((y) => y.id === x.clube_id);
  modal(`<h3>${x.titulo ? 'Abrir caso' : 'Novo caso'}</h3><form id="f"><label>Clube</label>${campoClube('qcl', c ? c.nome + ' · ' + c.regiao : '')}<p class="sub" style="margin:4px 0 0">Deixe vazio para um assunto geral.</p>
   <div class="fl"><div><label>Assunto</label><select name="tipo">${Object.entries(TIPOS).map(([k, n]) => `<option value="${k}" ${x.tipo === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
   <div><label>Prioridade</label><select name="prioridade"><option ${x.prioridade !== 'Alta' ? 'selected' : ''}>Normal</option><option ${x.prioridade === 'Alta' ? 'selected' : ''}>Alta</option></select></div></div>
   <label>Descrição curta</label><input name="titulo" value="${esc(x.titulo || '')}" required><label>Detalhes</label><textarea name="descricao"></textarea>
   <label>Responsável</label><input name="responsavel" placeholder="Quem vai tratar">
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Cancelar</button><button class="btn">Criar caso</button></div></form>`, (m) => {
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const f = e.target, t = $('#qcl', m).value.trim(), cl = t ? clubeDe(t) : null;
      if (t && !cl) return toast('Escolha um clube da lista (ou deixe vazio)', 1);
      try { const r = await api('POST', '/casos', { clube_id: cl?.id, tipo: f.tipo.value, prioridade: f.prioridade.value, titulo: f.titulo.value, descricao: f.descricao.value, responsavel: f.responsavel.value }); toast('Caso criado'); mCaso(r.id); render(); } catch (er) { toast(er.message, 1); } };
  });
}
async function mCaso(id) {
  const k = await api('GET', '/casos/' + id), M = missao();
  modal(`<h3>${esc(k.titulo)}</h3><p class="sub">${esc(k.clube || 'Assunto geral')}${k.regiao ? ' · ' + esc(k.regiao) : ''} · ${TIPOS[k.tipo] || k.tipo} · aberto a ${dt(k.criado_em.slice(0, 10))}</p>
   ${k.descricao ? `<p style="white-space:pre-wrap">${esc(k.descricao)}</p>` : ''}
   <div class="fl"><div><label>Estado</label><select id="ke" ${M ? '' : 'disabled'}>${['Aberto', 'Em curso', 'Resolvido'].map((e) => `<option ${k.estado === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
   <div><label>Prioridade</label><select id="kp" ${M ? '' : 'disabled'}>${['Normal', 'Alta'].map((e) => `<option ${k.prioridade === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div></div>
   <label>Responsável</label><input id="kr" value="${esc(k.responsavel)}" ${M ? '' : 'disabled'}>
   <h3 style="margin-top:16px">Historial</h3><div class="list">${k.notas.map((n) => `<div class="card" style="padding:10px"><small style="color:var(--mut)">${esc(n.autor || '')} · ${dt(n.criado_em.slice(0, 10))} ${n.criado_em.slice(11, 16)}</small><div style="white-space:pre-wrap;font-size:14px">${esc(n.texto)}</div></div>`).join('') || '<p class="sub">Sem notas.</p>'}</div>
   ${M ? '<label>Nova nota</label><textarea id="kn" placeholder="Ex.: Liguei ao director, envia a lista até sexta."></textarea>' : ''}
   <div class="acts">${k.dir_tel ? `<a class="btn green" target="_blank" rel="noopener" href="${wa(k.dir_tel, `Maranata, ${k.dir_nome.split(' ')[0]}! Sobre o clube ${k.clube} (Campori): ${k.titulo}.`)}">${IC.wa} Director</a>` : ''}${k.clube_id ? '<button class="btn sec" id="ac">Abrir clube</button>' : ''}</div>
   <div class="acts">${M ? '<button class="btn red" id="kd">Apagar</button>' : ''}<button class="btn sec" id="kf">Fechar</button>${M ? '<button class="btn" id="kg">Guardar</button>' : ''}</div>`, (m) => {
    $('#kf', m).onclick = () => { fechar(); render(); };
    if ($('#ac', m)) $('#ac', m).onclick = () => { S.clube = k.clube_id; st.set('cs_clube', k.clube_id); fechar(); location.hash = '#/clube/painel'; };
    if (!M) return;
    $('#kd', m).onclick = async () => { if (!confirm('Apagar este caso e o historial?')) return; await api('DELETE', '/casos/' + id); fechar(); render(); };
    $('#kg', m).onclick = async () => { try { const n = $('#kn', m).value.trim(); if (n) await api('POST', `/casos/${id}/notas`, { texto: n });
      await api('PUT', '/casos/' + id, { estado: $('#ke', m).value, prioridade: $('#kp', m).value, responsavel: $('#kr', m).value }); toast('Caso actualizado'); mCaso(id); } catch (er) { toast(er.message, 1); } };
  });
}
function mImportarOficiais() {
  modal(`<h3>Inscritos oficiais por clube</h3><p class="sub">CSV com o cabeçalho <b>Região;Clube;Igreja;Inscritos</b> — o número oficial de cada clube (com ou sem lista de nomes). Os clubes que ainda não existem na app (ex.: sem lista) são criados.</p>
   <input type="file" id="fi" accept=".csv,.txt"><p id="pv" class="sub"></p><div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="go" disabled>Importar</button></div>`, (m) => {
    let L = [];
    $('#fi', m).onchange = async (e) => { const t = e.target.files[0] && (await e.target.files[0].text()); if (!t) return;
      const R = t.replace(/\r/g, '').split('\n').filter((l) => l.trim()), sep = R[0].includes(';') ? ';' : ',', n = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
      const cab = R[0].split(sep).map(n), ix = (k) => cab.findIndex((h) => h.startsWith(k));
      L = R.slice(1).map((l) => { const v = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, '')); return { regiao: v[ix('regiao')], clube: v[ix('clube')], igreja: ix('igreja') >= 0 ? v[ix('igreja')] : '', inscritos: v[ix('inscrit')] }; });
      $('#pv', m).textContent = `${L.length} clubes · ${L.reduce((a, l) => a + (parseInt(l.inscritos, 10) || 0), 0)} inscritos.`; $('#go', m).disabled = !L.length; };
    $('#go', m).onclick = async () => { try { const r = await api('POST', '/importar-oficiais', { linhas: L }); S.clubes = await api('GET', '/clubes');
      modal(`<h3>Importação concluída</h3><p>✅ ${r.actualizados} clubes actualizados · ${r.clubes_novos} clubes novos (sem lista)</p>${r.erros.length ? `<div class="alert">${r.erros.map(esc).join('<br>')}</div>` : ''}<div class="acts"><button class="btn" onclick="fechar();render()">Ver Secretaria</button></div>`); } catch (e) { toast(e.message, 1); } };
  });
}

// lupa do topo: procurar clubes e pessoas
function mProcurar() {
  modal(`<h3>Procurar</h3><input type="search" id="q" placeholder="Nome do clube, igreja, região ou de uma pessoa…" autocomplete="off"><div id="rq" style="margin-top:10px"></div>
   <div class="acts"><button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    const nrm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let t, pedido = 0;
    const abrir = (cid, sub, pid) => { S.clube = cid; st.set('cs_clube', cid); destaque = pid || 0; fechar(); filtro = ''; location.hash = '#/clube/' + sub; if (rota() === 'clube') render(); };
    const procurar = async () => {
      const q = $('#q', m).value.trim(), meu = ++pedido; if (q.length < 2) { $('#rq', m).innerHTML = '<p class="sub">Escreva pelo menos 2 letras.</p>'; return; }
      const cs = S.clubes.filter((c) => nrm(c.nome + ' ' + c.igreja + ' ' + c.regiao + ' ' + (c.contacto_nome || '')).includes(nrm(q))).slice(0, 8);
      const pinta = (ps, aCarregar) => { $('#rq', m).innerHTML = (cs.length ? `<div class="fase">Clubes</div><div class="list">${cs.map((c) => `<div class="row" data-c="${c.id}"><div class="t"><b>${esc(c.nome)}</b><small>${esc(c.regiao)}${c.igreja ? ' · ' + esc(c.igreja) : ''}</small></div></div>`).join('')}</div>` : '')
        + (ps.length ? `<div class="fase">Pessoas</div><div class="list">${ps.map((p) => `<div class="row" data-p="${p.id}" data-pc="${p.clube_id}"><div class="t"><b>${esc(p.nome)}</b><small>${p.categoria} · ${esc(p.clube)} · ${esc(p.regiao)}</small></div></div>`).join('')}</div>` : '')
        + (aCarregar ? '<p class="sub">A procurar pessoas…</p>' : !cs.length && !ps.length ? '<p class="sub">Nada encontrado.</p>' : '');
      $('#rq', m).querySelectorAll('[data-c]').forEach((r) => (r.onclick = () => abrir(+r.dataset.c, 'painel')));
      $('#rq', m).querySelectorAll('[data-p]').forEach((r) => (r.onclick = () => abrir(+r.dataset.pc, 'pessoas', +r.dataset.p))); };
      pinta([], true);
      const ps = await api('GET', '/procurar?q=' + encodeURIComponent(q)).catch(() => []); if (meu !== pedido) return;
      pinta(ps, false);
    };
    $('#q', m).oninput = () => { clearTimeout(t); t = setTimeout(procurar, 200); }; procurar(); $('#q', m).focus();
  });
}
// página de um clube, aberta a partir da lista
V.clube = async (el) => {
  const sub = location.hash.split('/')[2] || 'painel', c = S.clubes.find((x) => x.id === S.clube);
  if (!c) { location.hash = '#/visao'; return; }
  const T = [['painel', 'Painel'], ['pessoas', 'Acampantes'], ['pagamentos', 'Pagamentos'], ...(missao() ? [['fichas', 'Fichas']] : []), ['material', 'Material'], ['tarefas', 'Checklist']];
  el.innerHTML = `<p class="sub noprint" style="margin:0 0 6px"><a href="#/visao">← Clubes</a></p><h1>${esc(c.nome)}</h1><p class="sub">${esc(c.regiao)}${c.igreja ? ' · ' + esc(c.igreja) : ''}${pode() ? '' : ' · só leitura'}</p>
   <div class="card noprint" style="margin-bottom:12px"><div>👤 <b>${esc(c.contacto_nome || 'Sem contacto do director')}</b>${c.contacto_tel ? ' · ' + esc(c.contacto_tel) : ''}</div>
    <div class="acoes">${botoesContacto(c.contacto_nome, c.contacto_tel, c.nome)}<button class="acao" id="ec">${IC.editar}<span>Editar</span></button>${missao() ? `<button class="acao gerir largo" id="gerir">${IC.gerir}<span>Gerir clube (nome, oficial, acesso, remover)</span></button>` : ''}</div></div>
   <div class="chips noprint">${T.map(([k, n]) => `<button data-s="${k}" class="${sub === k ? 'on' : ''}">${n}</button>`).join('')}</div><div id="sv"></div>`;
  el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => (location.hash = '#/clube/' + b.dataset.s)));
  if ($('#gerir', el)) $('#gerir', el).onclick = async () => { const v = await api('GET', '/visao'); const x = v.find((y) => y.id === c.id); if (x) mAcesso(x); };
  $('#ec', el).onclick = () => modal(`<h3>Contacto do director · ${esc(c.nome)}</h3><label>Nome</label><input id="cn" value="${esc(c.contacto_nome || '')}"><label>Telefone</label><input id="ct" inputmode="tel" value="${esc(c.contacto_tel || '')}">
    <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="gct">Guardar</button></div>`, (m) => {
    $('#gct', m).onclick = async () => { try { await api('PUT', '/contacto/' + c.id, { nome: $('#cn', m).value, telefone: $('#ct', m).value }); S.clubes = await api('GET', '/clubes'); fechar(); toast('Contacto guardado'); render(); } catch (e) { toast(e.message, 1); } }; });
  const sv = $('#sv', el);
  await (V[sub] || V.painel)(sv);
  const fb = sv.querySelector('.fab'); if (fb) el.append(fb);
  const h = sv.querySelector('h1'); if (h && sub !== 'painel') h.remove();
};
// painel geral da Missão / da região
V.geral = async (el) => {
  const ls = await api('GET', '/visao'), ev = S.me.evento, h = S.me.hoje, M = missao(), f = dias(h, ev.inicio);
  const s = (k, l = ls) => l.reduce((a, c) => a + (c[k] || 0), 0);
  const n = s('n'), dbv = s('dbv'), dir = s('dir'), npd = s('pedidos'), vao = s('vao'), vdbv = s('vao_dbv'), nd = s('desist'), porRep = s('transp_porrep');
  const dm = {}; for (const c of ls) for (const [k, q] of Object.entries(c.desist_m || {})) { const kk = k.split(' — ')[0]; dm[kk] = (dm[kk] || 0) + q; }
  const regs = {}; for (const c of ls) (regs[c.regiao] ||= []).push(c);
  const att = ALERTAS.map(([k, t, fn]) => [k, k === 'nomes' ? `${t} (${oficiais(ls).sem} nomes em falta)` : t, ls.filter(fn).length]).filter((x) => x[2]);
  const top = [...ls].sort((a, b) => b.n - a.n).slice(0, 5);
  el.innerHTML = `<div class="print-h"><b>${esc(ev.nome)}</b> — Painel geral — ${dt(h)}</div>
  ${npd ? `<div class="alert" style="cursor:pointer" id="vp">📨 <b>${npd} pedido(s)</b> de inclusão/retirada à espera de resposta.</div>` : ''}
  <a class="alert dsf" href="#/embarque">🚌 <b>Embarque</b>: escaneie os cartões QR ou marque pela lista na hora de subir nos autocarros.</a>
  <a class="alert dsf" href="#/investidura">🎖️ <b>Investidura · Dupla Liderança</b>: ${M ? 'veja e aprove os candidatos registados pelos regionais' : 'registe os candidatos da sua região'}.</a>
  ${s('rem_pend') ? `<div class="alert" style="cursor:pointer" id="vr">🚌 <b>${s('rem_pend')} reporte(s) de transporte</b> à espera de validação.</div>` : ''}
  <h1>${M ? 'Missão Sul de Luanda e Cabinda' : 'Região ' + esc(S.me.regiao?.nome || '')}</h1><p class="sub">${esc(ev.nome)}</p>
  <div class="card hero"><small>${f >= 0 ? 'Dias até à partida' : 'Campori a decorrer'}</small><div class="big">${Math.max(0, f)}</div><small>${esc(ev.local)} · ${dt(ev.inicio)} a ${dt(ev.fim)}</small>
   <div class="marcos">${[['Cobrança nos clubes', ev.prazo_cobranca], ['Pagamento do transporte', ev.prazo_transporte], ['Partida', ev.inicio]].map(([t, x]) => { const k = dias(h, x); return `<div class="marco ${k < 0 ? 'feito' : k <= 7 ? 'perto' : ''}"><b>${dt(x)}</b>${t}</div>`; }).join('')}</div></div>
  <div class="grid" style="margin-top:12px">
   <div class="card kpi"><small>Inscritos (oficial)</small><b>${oficiais(ls).of.toLocaleString('pt-PT')}</b><i>${n} com nome na app (${dbv} dbv · ${dir} direcção)${oficiais(ls).sem ? ` · <span style="color:var(--red)">${oficiais(ls).sem} sem nome</span>` : ''}</i></div>
   <div class="card kpi"><small>Clubes</small><b>${ls.length}</b><i>${ls.filter((c) => c.dir_id).length} com director na app</i></div>
   <div class="card kpi ${pct(s('recebido'), s('devido')) >= 80 ? 'green' : 'gold'}"><small>Pagamentos</small><b>${pct(s('recebido'), s('devido'))}%</b><i>${kz(s('recebido'))} de ${kz(s('devido'))}</i></div>
   <div class="card kpi green"><small>Inscritos confirmados</small><b>${vao}</b><i>${vdbv} dbv · ${s('vao_dir')} direcção · sem as desistências (o transporte conta-se à parte)</i></div>
   <div class="card kpi ${nd ? 'red' : ''}" id="kdz" style="cursor:pointer"><small>Desistências</small><b>${nd}</b><i>${Object.entries(dm).sort((a, b) => b[1] - a[1]).map(([k, q]) => `${esc(k)} ${q}`).join(' · ') || 'nenhuma'}</i></div>
   <div class="card kpi"><small>Com tudo pago</small><b>${s('pagos')}</b><i>de ${vao} inscritos (inscrição + transporte validado + contribuições)</i></div>
   <div class="card kpi green" id="kt" style="cursor:pointer"><small>Transporte validado</small><b>${s('transp_val')}</b><i>${kz(s('transp_val') * ev.transporte)} · + ${s('transp_rep')} reportados, à espera da Missão</i></div>
   <div class="card kpi"><small>Pago no clube, por reportar</small><b>${porRep}</b><i>${kz(porRep * ev.transporte)} · o director marcou mas ainda não enviou à Missão</i></div>
  </div>
  <div class="card" style="margin-top:12px">${barra('Pagamentos', pct(s('recebido'), s('devido')))}${barra('Autorizações dos pais', pct(vdbv - s('sem_aut'), vdbv))}${barra('Fichas médicas', pct(vao - s('sem_ficha'), vao))}${barra('Fichas individuais completas', pct(s('fichas'), vao))}${barra('Material individual (média)', ls.length ? Math.round(s('pct_material') / ls.length) : 0)}${barra('Checklist dos clubes', pct(s('feitas'), s('total')))}${barra('Clubes com director na app', pct(ls.filter((c) => c.dir_id).length, ls.length))}</div>
  <h2>Pontos de atenção</h2>
  <div class="list">${att.map(([k, t, q]) => `<div class="row" data-a="${k}"><div class="t"><b>${esc(t)}</b></div><span class="tag ${['sem_adultos', 'racio', 'pedidos', 'nomes'].includes(k) ? 'no' : 'w'}">${q} clube${q > 1 ? 's' : ''}</span></div>`).join('') || '<div class="alert ok">✅ Nenhum ponto de atenção.</div>'}</div>
  <h2>${M ? 'Por região' : 'Clubes da região'}</h2>
  ${M ? `<div class="list">${Object.entries(regs).sort((a, b) => s('n', b[1]) - s('n', a[1])).map(([r, cs]) => { const pp = pct(s('recebido', cs), s('devido', cs)), pc = pct(s('feitas', cs), s('total', cs));
    return `<div class="row" data-r="${esc(r)}"><div class="t"><b>${esc(r)}</b><small>${cs.length} clubes · ${s('vao', cs)} vão (${s('vao_dbv', cs)}/${s('vao_dir', cs)})${s('desist', cs) ? ` · <span style="color:var(--red)">${s('desist', cs)} desistiram</span>` : ''} · ${cs.filter((c) => c.dir_id).length} directores na app</small>
     <div style="display:flex;gap:10px;margin-top:6px"><div style="flex:1"><small style="color:var(--mut)">Pago ${pp}%</small><div class="bar ${pp < 40 ? 'r' : pp < 80 ? 'o' : ''}"><span style="width:${pp}%"></span></div></div><div style="flex:1"><small style="color:var(--mut)">Checklist ${pc}%</small><div class="bar ${pc < 40 ? 'r' : pc < 80 ? 'o' : ''}"><span style="width:${pc}%"></span></div></div></div></div></div>`; }).join('')}</div>`
    : `<div class="acts" style="margin-top:0"><a class="btn sec" href="#/visao">Ver os ${ls.length} clubes</a></div>`}
  <h2>Clubes com mais acampantes</h2>
  <div class="list">${top.map((c, i) => `<div class="row" data-id="${c.id}"><span class="chk" style="border:0;font-weight:800">${i + 1}</span><div class="t"><b>${esc(c.nome)}</b><small>${esc(c.regiao)}</small></div><b>${c.n}</b></div>`).join('')}</div>
  <div class="acts noprint"><button class="btn sec" onclick="imprimirPagina()">${IC.print} Imprimir / PDF</button></div>`;
  el.querySelectorAll('[data-a]').forEach((r) => (r.onclick = () => verClubes('', r.dataset.a)));
  el.querySelectorAll('[data-r]').forEach((r) => (r.onclick = () => verClubes(r.dataset.r, '')));
  el.querySelectorAll('.row[data-id]').forEach((r) => (r.onclick = () => { S.clube = +r.dataset.id; st.set('cs_clube', S.clube); location.hash = '#/clube/painel'; }));
  if ($('#vp')) $('#vp').onclick = mPedidos; if ($('#vr')) $('#vr').onclick = mRemessas; $('#kt').onclick = mRemessas;
  $('#kdz').onclick = () => mDesistencias(ls);
};
// desistências de toda a Missão (ou região): por motivo e por clube
function mDesistencias(ls) {
  const cs = ls.filter((c) => c.desist).sort((a, b) => b.desist - a.desist);
  modal(`<h3>Desistências</h3><p class="sub">Marcadas pelos directores. Não há reembolso; estas pessoas não contam como acampantes nem devem transporte.</p>
   <div class="list">${cs.map((c) => `<div class="row" data-id="${c.id}"><div class="t"><b>${esc(c.nome)}</b><small>${esc(c.regiao)} · ${Object.entries(c.desist_m).map(([k, q]) => `${esc(k)}: ${q}`).join(' · ')}</small></div><b>${c.desist}</b></div>`).join('') || '<p class="sub">Ainda ninguém desistiu.</p>'}</div>
   <div class="acts">${cs.length ? '<button class="btn sec" id="xd">Excel (CSV)</button>' : ''}<button class="btn sec" onclick="fechar()">Fechar</button></div>`, (m) => {
    m.querySelectorAll('[data-id]').forEach((r) => (r.onclick = () => { fechar(); S.clube = +r.dataset.id; st.set('cs_clube', S.clube); filtro = 'des'; location.hash = '#/clube/pessoas'; }));
    if ($('#xd', m)) $('#xd', m).onclick = () => baixar('desistencias.csv', csv(['Região', 'Clube', 'Desistiram', 'Motivos'], cs.map((c) => [c.regiao, c.nome, c.desist, Object.entries(c.desist_m).map(([k, q]) => `${k}: ${q}`).join(' | ')])));
  });
}
async function mPedidos() {
  const ps = await api('GET', '/pedidos'), M = missao();
  modal(`<h3>Pedidos dos clubes</h3><p class="sub">Inscrições fechadas: só a Missão inclui ou retira acampantes.</p>
   <div class="list">${ps.map((x) => `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>${x.tipo === 'incluir' ? '➕ Incluir' : '➖ Retirar'} ${esc(x.nome)}</b><span class="tag ${x.estado === 'pendente' ? 'w' : x.estado === 'aceite' ? 'ok' : 'no'}">${x.estado}</span></div>
     <small style="color:var(--mut)">${esc(x.clube)} · ${esc(x.regiao)}${x.inscritos_oficial != null ? ` · oficial ${x.inscritos_oficial}, com nome ${x.com_nome}` : ''}${x.estado === 'pendente' && x.inscritos_oficial != null ? `<br><b>${x.tipo === 'retirar' ? 'Ao aceitar: o total do clube desce 1.' : x.inscritos_oficial > x.com_nome ? 'Ao aceitar: preenche um dos inscritos sem nome (o total fica igual).' : 'Ao aceitar: é uma inscrição nova (o total sobe 1).'}</b>` : ''} · ${x.categoria}${x.nascimento ? ' · nasc. ' + dt(x.nascimento) + '/' + x.nascimento.slice(0, 4) : ''} · ${dt(x.criado_em.slice(0, 10))}</small>
     ${x.motivo ? `<p style="margin:6px 0;font-size:14px">${esc(x.motivo)}</p>` : ''}${x.resposta ? `<p class="sub" style="margin:4px 0">Resposta: ${esc(x.resposta)}</p>` : ''}
     ${M && x.estado === 'pendente' ? `<div class="acts" style="margin-top:8px"><button class="btn red sm" data-r="${x.id}">Recusar</button><button class="btn sm" data-a="${x.id}">Aceitar</button></div>` : ''}</div>`).join('') || '<p class="sub">Sem pedidos.</p>'}</div>
   <div class="acts"><button class="btn sec" onclick="fechar();render()">Fechar</button></div>`, (m) => {
    const responder = async (id, acao) => { const resposta = acao === 'recusar' ? prompt('Motivo da recusa (o director vai ver):') ?? '' : '';
      try { await api('PUT', '/pedidos/' + id, { acao, resposta }); toast(acao === 'aceitar' ? 'Pedido aceite' : 'Pedido recusado'); mPedidos(); } catch (e) { toast(e.message, 1); } };
    m.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => responder(b.dataset.a, 'aceitar')));
    m.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => responder(b.dataset.r, 'recusar')));
  });
}
function mImportarTodos() {
  modal(`<h3>Importar acampantes de todos os clubes</h3><p class="sub">Um CSV com uma linha por pessoa e o cabeçalho:<br><b>Região;Clube;Igreja;Nome;Categoria;Nascimento</b><br>Clubes que não existam são criados. Nomes repetidos no mesmo clube são ignorados.</p>
   <input type="file" id="fi" accept=".csv,.txt"><p id="pv" class="sub"></p><div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="go" disabled>Importar</button></div>`, (m) => {
    let L = [];
    $('#fi', m).onchange = async (e) => { const t = e.target.files[0] && (await e.target.files[0].text()); if (!t) return;
      const R = t.replace(/\r/g, '').split('\n').filter((l) => l.trim()), sep = R[0].includes(';') ? ';' : ',', n = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
      const cab = R[0].split(sep).map(n), ix = (k) => cab.findIndex((h) => h.startsWith(k));
      const I = { regiao: ix('regiao'), clube: ix('clube'), igreja: ix('igreja'), nome: ix('nome'), categoria: Math.max(ix('categ'), ix('func')), nascimento: ix('nasc') };
      L = R.slice(1).map((l, i) => { const v = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, '')); return { linha: i + 2, ...Object.fromEntries(Object.entries(I).map(([k, j]) => [k, j >= 0 ? v[j] || '' : ''])) }; });
      $('#pv', m).textContent = `${L.length} pessoas em ${new Set(L.map((l) => l.regiao + '|' + l.clube)).size} clubes.`; $('#go', m).disabled = !L.length; };
    $('#go', m).onclick = async () => { const b = $('#go', m); b.disabled = true; const T = { criados: 0, repetidos: 0, clubes_novos: 0, erros: [] };
      try { for (let i = 0; i < L.length; i += 300) { b.textContent = `A importar… ${Math.min(i + 300, L.length)}/${L.length}`; const r = await api('POST', '/importar-acampantes', { linhas: L.slice(i, i + 300) }); for (const k of ['criados', 'repetidos', 'clubes_novos']) T[k] += r[k]; T.erros.push(...r.erros); }
        S.clubes = await api('GET', '/clubes');
        modal(`<h3>Importação concluída</h3><p>✅ ${T.criados} acampantes · ${T.clubes_novos} clubes novos · ${T.repetidos} repetidos ignorados</p>${T.erros.length ? `<div class="alert">${T.erros.slice(0, 30).map(esc).join('<br>')}${T.erros.length > 30 ? '<br>…' : ''}</div>` : ''}<div class="acts"><button class="btn" onclick="fechar();render()">Fechar</button></div>`);
      } catch (e) { toast(e.message, 1); b.disabled = false; b.textContent = 'Importar'; } };
  });
}
const msgAcesso = (nome, r, clube) => `Maranata, ${String(nome || '').split(' ')[0]}!\nO seu acesso à app do *Campori 2026*${clube ? ' (clube ' + clube + ')' : ''}:\n\n🔗 ${location.origin}\n👤 Login: ${r.login}\n🔑 Senha provisória: ${r.senha}\n\n1) Abra o link e entre com o login e a senha.\n2) A app pede uma senha nova: escolha uma e guarde-a.\n3) Toque em *Instalar a app* para a ter no telemóvel.\n4) Confirme os nomes do seu clube em *Acampantes*.\n\nO guia rápido está em *Mais → Documentos*. Dúvidas: responda a esta mensagem. Deus abençoe!`;
function mostraSenha(nome, r, tel) {
  modal(`<h3>Acesso de ${esc(nome)}</h3><p>Endereço: <b>${location.host}</b><br>Login: <b>${esc(r.login)}</b><br>Senha provisória: <b style="font-size:22px">${esc(r.senha)}</b></p><p class="sub">No primeiro acesso é pedida uma senha nova.</p>
   <div class="acts"><a class="btn green" target="_blank" rel="noopener" href="${wa(tel, msgAcesso(nome, r))}">${IC.wa} Enviar por WhatsApp</a><button class="btn sec" onclick="fechar();render()">Fechar</button></div>`);
}
// Missão: criar os acessos dos directores de uma vez (um pedido por clube, para não exceder os limites do servidor)
function mAcessosLote(ls) {
  const regs = [...new Set(ls.map((c) => c.regiao))].sort(); let rg = '', refaz = false;
  const desenhar = () => {
    const f = ls.filter((c) => (!c.dir_id || (refaz && c.dir_novo)) && (!rg || c.regiao === rg)), tem = (c) => c.dir_id || (c.contacto_nome && c.contacto_tel), ok = f.filter(tem), sem = f.filter((c) => !tem(c)), novos = ls.filter((c) => c.dir_id && c.dir_novo && (!rg || c.regiao === rg)).length;
    $('.sheet').innerHTML = `<h3>Acessos em lote</h3><p class="sub">Cria o acesso do director de cada clube que ainda não tem, com o nome e o telefone guardados no contacto do clube. Cada um recebe uma senha provisória e tem de a trocar no primeiro acesso.</p>
     <label>Região</label><select id="lr"><option value="">Todas as regiões</option>${regs.map((r) => `<option ${r === rg ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>
     <label class="chk" style="display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-weight:500"><input type="checkbox" id="rf" ${refaz ? 'checked' : ''} style="width:auto;margin-top:3px"><span><b>Refazer</b>: gerar senhas novas para os directores que já têm acesso mas <b>ainda não entraram</b> (${novos}). As senhas antigas deixam de funcionar.</span></label>
     <div class="alert ok" style="margin-top:12px">✅ <b>${ok.length}</b> clube(s) prontos a receber acesso.</div>
     ${sem.length ? `<div class="alert">⚠️ <b>${sem.length}</b> sem nome ou telefone do director (complete em ⚙️ Gerir → Contacto):<br><small>${sem.map((c) => esc(c.nome)).join(', ')}</small></div>` : ''}
     <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button>${ok.length ? `<button class="btn" id="go">Criar ${ok.length} acesso(s)</button>` : ''}</div>`;
    $('#lr').onchange = (e) => { rg = e.target.value; desenhar(); };
    $('#rf').onchange = (e) => { refaz = e.target.checked; desenhar(); };
    if ($('#go')) $('#go').onclick = () => criar(ok);
  };
  const criar = async (ok) => {
    if (!confirm(`Criar ${ok.length} acesso(s) de directores?\n\nAs senhas só aparecem no fim: guarde a lista (Excel) e envie as mensagens.`)) return;
    const res = [], err = [];
    for (const [i, c] of ok.entries()) {
      $('.sheet').innerHTML = `<h3>A criar acessos…</h3><p>${i + 1} de ${ok.length}: <b>${esc(c.nome)}</b></p><div class="bar"><span style="width:${pct(i, ok.length)}%"></span></div><p class="sub">Não feche esta janela.</p>`;
      try { res.push({ c: { ...c, contacto_nome: c.contacto_nome || c.dir_nome, contacto_tel: c.contacto_tel || c.dir_tel }, r: c.dir_id ? await api('POST', `/contas/${c.dir_id}/senha`) : await api('POST', '/contas', { nome: c.contacto_nome, telefone: c.contacto_tel, papel: 'director', clube_id: c.id }) }); }
      catch (e) { err.push({ c, e: e.message }); }
    }
    CACHE.clear?.();
    $('.sheet').innerHTML = `<h3>Acessos criados: ${res.length}</h3><p class="sub">⚠️ As senhas só aparecem agora. <b>Baixe a lista</b> e envie a mensagem a cada director (cada botão abre o WhatsApp com a mensagem pronta).</p>
     ${err.length ? `<div class="alert">Não foi possível criar ${err.length}:<br><small>${err.map((x) => `${esc(x.c.nome)}: ${esc(x.e)}`).join('<br>')}</small></div>` : ''}
     <div class="acts" style="margin-top:0"><button class="btn gold" id="xl">${IC.csv} Baixar lista com as senhas</button></div>
     <div class="list">${res.map(({ c, r }, i) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(c.nome)}</b><small>${esc(c.regiao)} · ${esc(c.contacto_nome)} · ${esc(r.login)} · senha <b>${esc(r.senha)}</b></small></div><a class="acao wa" data-i="${i}" target="_blank" rel="noopener" href="${wa(c.contacto_tel, msgAcesso(c.contacto_nome, r, c.nome))}">${IC.wa}<span>Enviar</span></a></div>`).join('')}</div>
     <div class="acts"><button class="btn sec" onclick="fechar();renderTudo()">Fechar</button></div>`;
    $('#xl').onclick = () => baixar('acessos_directores.csv', csv(['Região', 'Clube', 'Director', 'Telefone', 'Login', 'Senha provisória', 'Link'], res.map(({ c, r }) => [c.regiao, c.nome, c.contacto_nome, c.contacto_tel, r.login, r.senha, location.origin])));
    $('.sheet').querySelectorAll('[data-i]').forEach((a) => a.addEventListener('click', () => { a.style.opacity = '.45'; a.querySelector('span').textContent = 'Enviado'; }));
  };
  modal('', () => desenhar());
}
async function mAcesso(c) {
  const regs = await api('GET', '/regioes'), cc = S.clubes.find((x) => x.id === c.id) || {};
  modal(`<h3>${esc(c.nome)}</h3>
   <details style="margin-top:6px"><summary style="font-weight:600">✏️ Editar nome, igreja ou região</summary>
    <label>Nome do clube</label><input id="enm" value="${esc(c.nome)}"><label>Igreja</label><input id="eig" value="${esc(cc.igreja || '')}">
    <label>Região</label><select id="erg">${regs.map((r) => `<option value="${r.id}" ${r.id === c.regiao_id ? 'selected' : ''}>${esc(r.nome)}</option>`).join('')}</select>
    <div class="acts"><button class="btn" id="gec">Guardar</button></div></details>
   <h3 style="margin-top:10px">Contacto do director</h3><p class="sub" style="margin:0">Para contactar o clube, mesmo que o director ainda não use a app.</p>
   <div class="fl"><div><label>Nome</label><input id="cn" value="${esc(c.contacto_nome || c.dir_nome || '')}"></div><div><label>Telefone</label><input id="ct" inputmode="tel" value="${esc(c.contacto_tel || c.dir_tel || '')}"></div></div>
   ${c.ct_tel ? `<div class="acoes">${botoesContacto(c.ct_nome, c.ct_tel, c.nome)}</div>` : ''}<div class="acts" style="margin-top:8px"><button class="btn sec sm" id="gct">Guardar contacto</button></div>
   <h3 style="margin-top:18px">Acesso à app</h3>${c.dir_id ? `<p>Director: <b>${esc(c.dir_nome)}</b><br>${esc(c.dir_tel || c.dir_email || '')}</p><div class="acts"><button class="btn gold" id="rs">Repor senha</button></div><h3 style="margin-top:18px">Trocar de director</h3>` : '<p class="sub">Este clube ainda não tem director com acesso.</p>'}
   <form id="f"><label>Nome</label><input name="nome" required value="${c.dir_id ? '' : esc(c.contacto_nome || '')}"><label>Telefone</label><input name="telefone" inputmode="tel" required value="${c.dir_id ? '' : esc(c.contacto_tel || '')}"><div class="acts"><button type="button" class="btn sec" onclick="fechar()">Fechar</button><button class="btn">Criar acesso</button></div></form>
   <h3 style="margin-top:18px">Inscritos oficiais</h3><div style="display:flex;gap:8px"><input id="io" type="number" min="0" inputmode="numeric" value="${c.inscritos_oficial ?? ''}" placeholder="Nº oficial"><button class="btn sec" id="gio">Guardar</button></div>
   <p class="sub">Com nome na app: ${c.n}. A Secretaria compara os dois números.</p>
   <details style="margin-top:18px"><summary style="color:var(--red);font-weight:600">Remover este clube</summary>
    <p class="sub">Para um clube registado em duplicado ou com o nome errado. ${c.n ? `Tem <b>${c.n} nome(s)</b>: escolha o clube certo que os recebe (passam também pedidos, casos e transporte).` : 'Não tem nomes na app.'}</p>
    <label>Passar os dados para o clube${c.n ? '' : ' (opcional)'}</label>${campoClube('rd')}
    <div id="rof" hidden><label>Inscritos oficiais do clube que fica</label><input id="rio" type="number" min="0" inputmode="numeric"><p class="sub" id="rinf"></p></div>
    <div class="acts"><button class="btn red" id="rm">Remover ${esc(c.nome)}</button></div></details>`, (m) => {
    $('#gec', m).onclick = async () => { try { await api('PUT', '/editar-clube/' + c.id, { nome: $('#enm', m).value, igreja: $('#eig', m).value, regiao_id: +$('#erg', m).value });
      S.clubes = await api('GET', '/clubes'); fechar(); toast('Clube actualizado'); renderTudo(); } catch (e) { toast(e.message, 1); } };
    $('#rd', m).oninput = () => { const d = clubeDe($('#rd', m).value), ok = d && d.id !== c.id; $('#rof', m).hidden = !ok; if (!ok) return;
      const dd = (CACHE.get('/visao') || []).find((x) => x.id === d.id) || {}; $('#rio', m).value = (c.inscritos_oficial || 0) + (dd.inscritos_oficial || 0);
      $('#rinf', m).textContent = `Oficial agora: ${esc(c.nome)} ${c.inscritos_oficial ?? '—'} + ${d.nome} ${dd.inscritos_oficial ?? '—'}. Se for o mesmo clube contado duas vezes, ponha só o número certo.`; };
    $('#rm', m).onclick = async () => { const d = clubeDe($('#rd', m).value);
      if ($('#rd', m).value && (!d || d.id === c.id)) return toast('Escolha um clube da lista (diferente deste)', 1);
      if (c.n && !d) return toast('Escolha o clube que recebe os nomes', 1);
      if (!confirm(d ? `Remover "${c.nome}" e passar ${c.n} nome(s) para "${d.nome}"?` : `Remover "${c.nome}"? Esta acção não se pode desfazer.`)) return;
      try { const r = await api('POST', '/remover-clube/' + c.id, { destino: d?.id || null, oficial: d ? $('#rio', m).value : null });
        S.clubes = await api('GET', '/clubes'); fechar(); toast(r.destino ? `Clube removido · ${r.movidos} nome(s) passaram para ${r.destino}` : 'Clube removido'); renderTudo(); } catch (e) { toast(e.message, 1); } };
    $('#gio', m).onclick = async () => { try { await api('PUT', '/oficial/' + c.id, { inscritos: $('#io', m).value }); toast('Guardado'); } catch (e) { toast(e.message, 1); } };
    $('#gct', m).onclick = async () => { try { await api('PUT', '/contacto/' + c.id, { nome: $('#cn', m).value, telefone: $('#ct', m).value }); S.clubes = await api('GET', '/clubes'); fechar(); toast('Contacto guardado'); render(); } catch (e) { toast(e.message, 1); } };
    if (c.dir_id) $('#rs', m).onclick = async () => { try { mostraSenha(c.dir_nome, await api('POST', `/contas/${c.dir_id}/senha`), c.dir_tel); } catch (e) { toast(e.message, 1); } };
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const b = { nome: e.target.nome.value, telefone: e.target.telefone.value, papel: 'director', clube_id: c.id };
      try { mostraSenha(b.nome, await api('POST', '/contas', b), b.telefone); } catch (er) { toast(er.message, 1); } };
  });
}
function mImportarContactos() {
  modal(`<h3>Importar contactos dos directores</h3><p class="sub">CSV com o cabeçalho <b>Região;Clube;Director;Telefone</b> — uma linha por clube. O nome do clube tem de ser igual ao da app. Não cria acessos à app: só guarda o contacto.</p>
   <input type="file" id="fi" accept=".csv,.txt"><label>…ou cole aqui</label><textarea id="tx" placeholder="Região;Clube;Director;Telefone"></textarea><p id="pv" class="sub"></p>
   <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="go" disabled>Importar</button></div>`, (m) => {
    let L = [];
    const ler = (t) => { const R = t.replace(/\r/g, '').split('\n').filter((l) => l.trim()); if (!R.length) return [];
      const sep = R[0].includes(';') ? ';' : R[0].includes('\t') ? '\t' : ',', n = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
      const cab = R[0].split(sep).map(n), ix = (k) => cab.findIndex((h) => h.startsWith(k));
      return R.slice(1).map((l) => { const v = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, '')); return { regiao: v[ix('regiao')], clube: v[ix('clube')], director: ix('director') >= 0 ? v[ix('director')] : (ix('nome') >= 0 ? v[ix('nome')] : ''), telefone: v[Math.max(ix('telefone'), ix('contacto'), ix('tel'))] }; }); };
    const ver = (t) => { L = ler(t); $('#pv', m).textContent = L.length ? `${L.length} clubes prontos a importar.` : ''; $('#go', m).disabled = !L.length; };
    $('#fi', m).onchange = async (e) => e.target.files[0] && ver(await e.target.files[0].text()); $('#tx', m).oninput = (e) => ver(e.target.value);
    $('#go', m).onclick = async () => { try { const r = await api('POST', '/importar-contactos', { linhas: L });
      modal(`<h3>Contactos importados</h3><p>✅ ${r.actualizados} clubes actualizados</p>${r.erros.length ? `<div class="alert">${r.erros.map(esc).join('<br>')}</div>` : ''}<div class="acts"><button class="btn" onclick="fechar();render()">Fechar</button></div>`); } catch (e) { toast(e.message, 1); } };
  });
}
// membros da Coordenação da Missão (cada um com o seu acesso)
async function mCoordenacao() {
  const cs = await api('GET', '/contas?papel=missao');
  modal(`<h3>Coordenação da Missão</h3><p class="sub">Cada membro tem o seu próprio acesso, com os mesmos poderes da Missão: ver e editar todos os clubes, responder a pedidos, Secretaria, avisos, documentos e acessos.</p>
   <div class="list">${cs.map((x) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(x.nome)}</b><small>${esc(x.email || x.telefone || '')}${x.id === S.me.user.id ? ' · (você)' : ''}</small></div>
     <div class="v"><button class="tag b" data-rs="${x.id}">Repor senha</button>${x.id === S.me.user.id ? '' : `<br><button class="tag no" data-x="${x.id}">Retirar acesso</button>`}</div></div>`).join('')}</div>
   <h3 style="margin-top:16px">Novo membro</h3><form id="f"><label>Nome</label><input name="nome" required placeholder="Ex.: Lázaro Romeu">
   <div class="fl"><div><label>Telefone</label><input name="telefone" inputmode="tel" placeholder="9 dígitos"></div><div><label>ou e-mail</label><input name="email" type="email"></div></div>
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Fechar</button><button class="btn">Criar acesso</button></div></form>`, (m) => {
    m.querySelectorAll('[data-rs]').forEach((b) => (b.onclick = async () => { const x = cs.find((y) => y.id === +b.dataset.rs); try { mostraSenha(x.nome, await api('POST', `/contas/${x.id}/senha`), x.telefone); } catch (e) { toast(e.message, 1); } }));
    m.querySelectorAll('[data-x]').forEach((b) => (b.onclick = async () => { if (!confirm('Retirar o acesso deste membro da Coordenação?')) return; try { await api('DELETE', '/contas/' + b.dataset.x); toast('Acesso retirado'); mCoordenacao(); } catch (e) { toast(e.message, 1); } }));
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const f = e.target, b = { nome: f.nome.value, telefone: f.telefone.value, email: f.email.value, papel: 'missao' };
      if (!b.telefone.trim() && !b.email.trim()) return toast('Indique o telefone ou o e-mail', 1);
      try { mostraSenha(b.nome, await api('POST', '/contas', b), b.telefone); } catch (er) { toast(er.message, 1); } };
  });
}
async function mRegionais() {
  const [rs, regs, RG] = await Promise.all([api('GET', '/contas'), api('GET', '/regioes'), api('GET', '/registos')]);
  const link = `${location.origin}/#/registo?c=${RG.codigo}`, FN = { vice: 'Vice-regional', regional: 'Regional' };
  const msgLink = `Maranata, queridos Regionais! 🙏🏽\n\nPara terem acesso à app do *Campori 2026*, registem-se neste link:\n${link}\n\nPreencham o nome, o telefone, a região e escolham uma senha. Depois de a Coordenação confirmar, entrem com o vosso *telefone* e a *senha que escolheram*.\n\n_Coordenação dos Desbravadores da MSC_`;
  modal(`<h3>Regionais</h3>
   <div class="card" style="background:var(--bg)"><b>📝 Link de registo para Regionais</b><p class="sub" style="margin:4px 0 8px">Envie no grupo. Cada regional regista-se e escolhe a senha; o acesso só funciona depois de o aceitar aqui.</p>
    <input readonly value="${esc(link)}" id="lnk" onclick="this.select()"><div class="acts" style="margin-top:8px"><button class="btn sec" id="cpl">Copiar link</button><a class="btn green" target="_blank" rel="noopener" href="${wa('', msgLink)}">${IC.wa} Enviar no WhatsApp</a><button class="btn sec" id="ncd">Trocar código</button></div></div>
   <h3 style="margin-top:14px">Pedidos de acesso (${RG.pedidos.length})</h3>
   <div class="list">${RG.pedidos.map((x) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(x.nome)}</b><small>${esc(FN[x.funcao] || 'Regional')} · ${esc(x.regiao || '')} · ${esc(x.telefone)}</small></div><button class="tag ok" data-ac="${x.id}">✅ Aceitar</button><button class="tag no" data-rc="${x.id}">❌</button></div>`).join('') || '<p class="sub">Sem pedidos pendentes.</p>'}</div>
   <h3 style="margin-top:14px">Regionais com acesso (${rs.length})</h3><div class="list">${rs.map((r) => `<div class="row" style="cursor:default"><div class="t"><b>${esc(r.nome)}</b><small>${esc(r.regiao)} · ${esc(r.telefone || r.email)}</small></div><button class="tag b" data-rs="${r.id}">Repor senha</button></div>`).join('') || '<p class="sub">Ainda sem regionais.</p>'}</div>
   <h3 style="margin-top:16px">Novo regional</h3><form id="f"><label>Nome</label><input name="nome" required><div class="fl"><div><label>Telefone</label><input name="telefone" inputmode="tel" required></div><div><label>Região</label><select name="regiao_id">${regs.map((r) => `<option value="${r.id}">${esc(r.nome)}</option>`).join('')}</select></div></div>
   <div class="acts"><button type="button" class="btn sec" onclick="fechar()">Fechar</button><button class="btn">Criar acesso</button></div></form>`, (m) => {
    m.querySelectorAll('[data-rs]').forEach((b) => (b.onclick = async () => { const r = rs.find((x) => x.id === +b.dataset.rs); mostraSenha(r.nome, await api('POST', `/contas/${r.id}/senha`), r.telefone); }));
    $('#cpl', m).onclick = async () => { try { await navigator.clipboard.writeText(link); toast('Link copiado ✓'); } catch { $('#lnk', m).select(); document.execCommand('copy'); toast('Link copiado ✓'); } };
    $('#ncd', m).onclick = async () => { if (!confirm('Trocar o código do link? O link antigo deixa de funcionar.')) return; await api('POST', '/registos/codigo'); mRegionais(); };
    m.querySelectorAll('[data-rc]').forEach((b) => (b.onclick = async () => { const x = RG.pedidos.find((y) => y.id === +b.dataset.rc); if (!confirm(`Recusar o pedido de ${x.nome}?`)) return; await api('POST', `/registos/${x.id}`, { aceitar: false }); toast('Pedido recusado'); mRegionais(); }));
    m.querySelectorAll('[data-ac]').forEach((b) => (b.onclick = async () => { const x = RG.pedidos.find((y) => y.id === +b.dataset.ac); await api('POST', `/registos/${x.id}`, { aceitar: true });
      const txt = `Maranata, ${x.nome.split(' ')[0]}! ✅ O seu acesso de *${FN[x.funcao] || 'Regional'}* (${x.regiao}) à app do *Campori 2026* foi aprovado.\n\n🔗 ${location.origin}\n👤 Login: ${x.telefone}\n🔑 Senha: a que escolheu no registo\n\nDeus abençoe!`;
      modal(`<h3>Acesso aprovado ✅</h3><p><b>${esc(x.nome)}</b> já pode entrar com o telefone <b>${esc(x.telefone)}</b> e a senha que escolheu.</p><div class="acts"><a class="btn green" target="_blank" rel="noopener" href="${wa(x.telefone, txt)}">${IC.wa} Avisar no WhatsApp</a><button class="btn sec" id="vt">Voltar aos regionais</button></div>`, (m2) => ($('#vt', m2).onclick = mRegionais)); }));
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); const b = { nome: e.target.nome.value, telefone: e.target.telefone.value, regiao_id: +e.target.regiao_id.value, papel: 'regional' };
      try { mostraSenha(b.nome, await api('POST', '/contas', b), b.telefone); } catch (er) { toast(er.message, 1); } };
  });
}
function lerCSV(t) {
  const L = t.replace(/\r/g, '').split('\n').filter((l) => l.trim()); if (!L.length) return [];
  const sep = L[0].includes(';') ? ';' : L[0].includes('\t') ? '\t' : ',';
  const n = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
  const cab = L[0].split(sep).map(n), col = { regiao: 'regiao', clube: 'clube', igreja: 'igreja', director: 'director', telefone: 'telefone', email: 'email' };
  return L.slice(1).map((l) => { const v = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, '')); return Object.fromEntries(Object.entries(col).map(([k, h]) => [k, v[cab.indexOf(h)] || ''])); });
}
function mImportar() {
  modal(`<h3>Importar clubes</h3><p class="sub">Uma linha por clube, com o cabeçalho:<br><b>Região;Clube;Igreja;Director;Telefone</b><br>Se tiver director e telefone, o acesso é criado logo.</p>
   <input type="file" id="fi" accept=".csv,.txt"><label>…ou cole aqui</label><textarea id="tx" placeholder="Região;Clube;Igreja;Director;Telefone"></textarea><p id="pv" class="sub"></p>
   <div class="acts"><button class="btn sec" onclick="fechar()">Cancelar</button><button class="btn" id="go" disabled>Importar</button></div>`, (m) => {
    let L = []; const ver = (t) => { L = lerCSV(t); $('#pv', m).textContent = L.length ? `${L.length} linhas prontas a importar.` : ''; $('#go', m).disabled = !L.length; };
    $('#fi', m).onchange = async (e) => e.target.files[0] && ver(await e.target.files[0].text()); $('#tx', m).oninput = (e) => ver(e.target.value);
    $('#go', m).onclick = async () => { try { const r = await api('POST', '/importar', { linhas: L }); S.clubes = await api('GET', '/clubes');
      modal(`<h3>Importação feita</h3><p>✅ ${r.clubes} clubes novos · ${r.acessos.length} acessos criados</p>${r.erros.length ? `<div class="alert">${r.erros.map(esc).join('<br>')}</div>` : ''}${r.acessos.length ? '<p class="sub">As senhas só aparecem agora. Baixe a lista.</p><button class="btn gold" id="cs">Baixar acessos (CSV)</button>' : ''}<div class="acts"><button class="btn sec" onclick="fechar();render()">Fechar</button></div>`,
        (m2) => r.acessos.length && ($('#cs', m2).onclick = () => baixar('acessos_directores.csv', csv(['Nome', 'Clube', 'Login', 'Senha', 'Endereço'], r.acessos.map((a) => [a.nome, a.clube, a.login, a.senha, location.origin]))))); } catch (e) { toast(e.message, 1); } };
  });
}

// ---------- senha ----------
function mSenha(obrig) {
  modal(`<h3>${obrig ? 'Escolha a sua senha' : 'Trocar senha'}</h3>${obrig ? '<p class="sub">Está a usar uma senha provisória.</p>' : `<p class="sub">${esc(S.me.user.nome)} · ${esc(S.me.user.login)}</p>`}
   <form id="f"><label>Senha actual</label><input type="password" name="atual" required><label>Nova senha (mín. 6)</label><input type="password" name="nova" minlength="6" required>
   <div class="acts">${obrig ? '' : '<button type="button" class="btn sec" onclick="fechar()">Cancelar</button>'}<button class="btn">Guardar</button></div></form>`, (m) => {
    if (obrig) m.onclick = null;
    $('#f', m).onsubmit = async (e) => { e.preventDefault(); try { await api('POST', '/me/senha', { atual: e.target.atual.value, nova: e.target.nova.value }); S.me.user.trocar_senha = 0; fechar(); toast('Senha guardada'); } catch (er) { toast(er.message, 1); } };
  });
}
iniciar();

// ---- v5.15: transporte — polo de recolha, cartões QR e controlo de embarque ----
const PARTIDA = '27/12/2026 às 04h00';
const carregaJS = (src, g) => (window[g] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Sem internet para carregar o leitor')); document.head.append(s); }));
const qrSVG = (txt, px = 4) => { const q = qrcode(0, 'M'); q.addData(txt); q.make(); return q.createSvgTag({ cellSize: px, margin: 2, scalable: true }); };
const SIM = (b) => (b === null ? '' : b ? '✅' : '❌');
const estadoEmb = (x) => (x.embarcou ? '<span class="tag ok">🚌 Embarcou</span>' : x.falta.length ? `<span class="tag no">Falta: ${x.falta.map((k) => ({ transporte: 'transporte', ficha: 'ficha', autorizacao: 'autorização' })[k]).join(', ')}</span>` : '<span class="tag b">Pronto</span>');

async function bannerTransporte(el) { // aviso no painel do director
  let d; try { d = await api('GET', '/embarque/clube'); } catch { return; }
  if (!d.polos.length) return;
  const box = document.createElement('div');
  box.innerHTML = `<div class="card emb-b"><b>🚌 Transporte · partida ${PARTIDA}</b>${d.polos.map((q) => `<div style="margin-top:6px">📍 Polo de recolha: <b>${esc(q.polo)}</b><br><small>${q.autocarros.map((a) => `${a.id} (${a.n})`).join(' · ')}</small><br><small>📞 ${esc(q.contactos || 'responsáveis a indicar')}</small></div>`).join('')}
   <div class="acts" style="margin-top:8px"><button class="btn" id="eba">Ver onde vão os membros</button><button class="btn" id="ebq">Cartões QR</button></div></div>`;
  el.prepend(box);
  $('#eba', box).onclick = () => mMembrosAutocarro(d);
  $('#ebq', box).onclick = () => cartoesQR(d);
}
function mMembrosAutocarro(d) {
  const g = {}; for (const x of d.membros) (g[x.autocarro_id || 'Sem autocarro'] ||= []).push(x);
  modal(`<h2>Onde vão os membros</h2><p class="sub">Toque num nome para mostrar o cartão QR no telemóvel.</p>${Object.entries(g).map(([k, L]) => `<h3 style="margin:12px 0 4px">${k === 'Sem autocarro' ? '⚠️ Sem autocarro (transporte não validado)' : '🚌 ' + esc(k) + ' · ' + esc(L[0].polo || '')}</h3><div class="list">${L.map((x) => `<div class="row" data-q="${x.id}"><div class="t"><b>${esc(x.nome)}</b><small>${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'} · transporte ${SIM(x.transporte)} · ficha ${SIM(x.ficha)}${x.autorizacao === null ? '' : ' · autorização ' + SIM(x.autorizacao)}</small></div>${estadoEmb(x)}</div>`).join('')}</div>`).join('')}<div class="acts"><button class="btn" id="fx">Fechar</button></div>`, (m) => {
    $('#fx', m).onclick = fechar;
    m.querySelectorAll('[data-q]').forEach((r) => (r.onclick = async () => { const x = d.membros.find((y) => y.id === +r.dataset.q); await carregaJS('/qrcode.min.js', 'qrcode');
      modal(`<div style="text-align:center"><h2>${esc(x.nome)}</h2><p class="sub">${esc(x.clube)} · ${x.autocarro_id ? 'Autocarro ' + esc(x.autocarro_id) + ' · ' + esc(x.polo) : 'sem autocarro'}</p><div style="max-width:260px;margin:10px auto;background:#fff;padding:8px;border-radius:8px">${qrSVG(x.qr, 8)}</div><small class="sub">${esc(x.qr)}</small></div><div class="acts"><button class="btn" id="vt">Voltar</button></div>`, (mm) => ($('#vt', mm).onclick = () => mMembrosAutocarro(d))); }));
  });
}
async function cartoesQR(d) {
  await carregaJS('/qrcode.min.js', 'qrcode');
  const L = d.membros.filter((x) => x.autocarro_id);
  if (!L.length) return toast('Nenhum membro com autocarro atribuído.', 1);
  janelaImpressao('Cartões de embarque', `<p>Recorte e entregue a cada membro. O regional escaneia o cartão na hora de subir no autocarro.</p><div class="cq">${L.map((x) => `<div class="c"><div class="q">${qrSVG(x.qr, 3)}</div><div><b>${esc(x.nome)}</b><br>${esc(x.clube)}<br><span class="bx">🚌 ${esc(x.autocarro_id)}</span><br><small>${esc(x.polo || '')}<br>Partida ${PARTIDA}</small></div></div>`).join('')}</div>`,
    '.cq{display:grid;grid-template-columns:1fr 1fr;gap:6px}.c{border:1px dashed #888;border-radius:6px;padding:6px;display:flex;gap:8px;align-items:center;break-inside:avoid;font-size:11px}.q{width:96px;flex:none}.q svg{width:96px;height:96px}.bx{display:inline-block;background:#0B2A4A;color:#fff;border-radius:4px;padding:1px 6px;font-weight:bold;margin:2px 0}');
}

V.embarque = async (el) => {
  const A = await api('GET', '/embarque/autocarros'), M = missao();
  const n = A.reduce((s, a) => s + (a.n || 0), 0), e = A.reduce((s, a) => s + (a.embarcados || 0), 0);
  const polos = {}; for (const a of A) (polos[a.polo] ||= []).push(a);
  el.innerHTML = `<h1>🚌 Embarque</h1><p class="sub">Partida ${PARTIDA} · ${M ? 'todas as regiões' : 'Região ' + esc(S.me.regiao?.nome || '')}</p>
  <div class="grid"><div class="card kpi green"><small>Embarcaram</small><b>${e}/${n}</b><i>${pct(e, n)}%</i></div><div class="card kpi"><small>Autocarros</small><b>${A.length}</b><i>${A.filter((a) => a.n && a.embarcados >= a.n).length} completos</i></div></div>
  <div class="acts"><button class="btn green" id="esc">📷 Escanear QR</button><button class="btn" id="pq">🔎 Procurar nome</button><button class="btn" id="rf">↻ Actualizar</button></div>
  ${Object.entries(polos).map(([p, L]) => `<h2>📍 ${esc(p)}</h2><p class="sub">📞 ${esc(L[0].contactos || 'responsáveis a indicar')}</p><div class="list">${L.map((a) => `<div class="row" data-a="${esc(a.id)}"><div class="t"><b>${esc(a.id)} · ${esc(a.transportadora)} ${esc(a.tipo)}${/sem porão/.test(a.tipo) ? ' ⚠️' : ''}</b><small>${a.lugares} lugares · ${a.embarcados || 0} de ${a.n} embarcaram</small>${barra('', pct(a.embarcados || 0, a.n))}</div></div>`).join('')}</div>`).join('') || '<div class="empty">Ainda não há autocarros carregados.</div>'}`;
  $('#esc').onclick = escanear; $('#pq').onclick = mProcurarEmb; $('#rf').onclick = () => render();
  el.querySelectorAll('[data-a]').forEach((r) => (r.onclick = () => mAutocarro(r.dataset.a)));
};
async function mAutocarro(id) {
  const d = await api('GET', '/embarque/autocarro/' + encodeURIComponent(id)), a = d.autocarro, e = d.membros.filter((x) => x.embarcou).length;
  modal(`<h2>🚌 ${esc(a.id)} · ${esc(a.polo)}</h2><p class="sub">${esc(a.transportadora)} ${esc(a.tipo)} · ${a.lugares} lugares · <b>${e} de ${d.membros.length}</b> embarcaram</p>
   <input id="fq" placeholder="Filtrar nome ou clube…" style="margin:6px 0"><div class="list" id="ml">${d.membros.map((x) => `<div class="row" data-p="${x.id}" data-t="${esc(nrmE(x.nome + ' ' + x.clube))}"><div class="t"><b>${esc(x.nome)}</b><small>${esc(x.clube)} · ${x.categoria === 'Desbravador' ? 'DBV' : 'Dir.'}</small></div>${estadoEmb(x)}</div>`).join('')}</div>
   <div class="acts"><button class="btn green" id="esc">📷 Escanear</button><button class="btn" id="fx">Fechar</button></div>`, (m) => {
    $('#fx', m).onclick = () => { fechar(); render(); }; $('#esc', m).onclick = escanear;
    $('#fq', m).oninput = (ev) => { const q = nrmE(ev.target.value); m.querySelectorAll('[data-p]').forEach((r) => (r.hidden = q && !r.dataset.t.includes(q))); };
    m.querySelectorAll('[data-p]').forEach((r) => (r.onclick = () => mEmbarque(r.dataset.p, () => mAutocarro(id))));
  });
}
const nrmE = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function mProcurarEmb() {
  modal(`<h2>🔎 Procurar acampante</h2><input id="q" placeholder="Nome (mín. 2 letras)" autofocus><div class="list" id="rs" style="margin-top:8px"></div><div class="acts"><button class="btn" id="fx">Fechar</button></div>`, (m) => {
    $('#fx', m).onclick = fechar; let t;
    $('#q', m).oninput = (ev) => { clearTimeout(t); t = setTimeout(async () => { const L = await api('GET', '/embarque/procurar?q=' + encodeURIComponent(ev.target.value)).catch(() => []);
      $('#rs', m).innerHTML = L.map((x) => `<div class="row" data-p="${x.id}"><div class="t"><b>${esc(x.nome)}</b><small>${esc(x.clube)} · ${esc(x.regiao)} · ${x.autocarro_id ? esc(x.autocarro_id) : 'sem autocarro'}</small></div>${estadoEmb(x)}</div>`).join('') || '<div class="empty">Sem resultados.</div>';
      m.querySelectorAll('[data-p]').forEach((r) => (r.onclick = () => mEmbarque(r.dataset.p))); }, 300); };
  });
}
async function escanear() {
  if (!navigator.mediaDevices?.getUserMedia) return toast('Este telemóvel não permite usar a câmara aqui. Use "Procurar nome".', 1);
  let det = null; if ('BarcodeDetector' in window) { try { det = new BarcodeDetector({ formats: ['qr_code'] }); } catch {} }
  if (!det) { try { await carregaJS('/jsqr.min.js', 'jsQR'); } catch (e) { return toast(e.message, 1); } }
  let fluxo, vivo = true;
  modal(`<h2>📷 Aponte para o cartão</h2><div style="position:relative"><video id="vd" playsinline muted style="width:100%;border-radius:10px;background:#000"></video><div style="position:absolute;inset:18%;border:3px solid #F3C15B;border-radius:12px;pointer-events:none"></div></div><canvas id="cv" hidden></canvas><p class="sub" id="ms">A procurar código…</p><div class="acts"><button class="btn" id="mn">Procurar nome</button><button class="btn" id="fx">Fechar</button></div>`, (m) => {
    const parar = () => { vivo = false; fluxo && fluxo.getTracks().forEach((t) => t.stop()); };
    $('#fx', m).onclick = () => { parar(); fechar(); render(); }; $('#mn', m).onclick = () => { parar(); mProcurarEmb(); };
    const v = $('#vd', m), cv = $('#cv', m), cx = cv.getContext('2d', { willReadFrequently: true });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then((s) => { fluxo = s; v.srcObject = s; v.play(); loop(); }).catch(() => { $('#ms', m).textContent = 'Sem acesso à câmara. Autorize a câmara ou use "Procurar nome".'; });
    async function loop() {
      if (!vivo || $('#modal').hidden || !$('#vd')) { parar(); return; }
      if (v.readyState >= 2) {
        let txt = '';
        try { if (det) { const r = await det.detect(v); txt = r[0]?.rawValue || ''; } else { cv.width = v.videoWidth; cv.height = v.videoHeight; cx.drawImage(v, 0, 0); const im = cx.getImageData(0, 0, cv.width, cv.height); txt = jsQR(im.data, im.width, im.height, { inversionAttempts: 'dontInvert' })?.data || ''; } } catch {}
        if (txt) { parar(); if (navigator.vibrate) navigator.vibrate(80); return mEmbarque(txt.trim(), escanear); }
      }
      setTimeout(loop, 200);
    }
  });
}
const TS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Não sabe'];
async function mEmbarque(cod, depois) {
  let x; try { x = await api('GET', '/embarque/p/' + encodeURIComponent(cod)); } catch (e) { modal(`<h2>❌ ${esc(e.message)}</h2><div class="acts">${depois ? '<button class="btn green" id="nx">Tentar outra vez</button>' : ''}<button class="btn" id="fx">Fechar</button></div>`, (m) => { $('#fx', m).onclick = fechar; if ($('#nx', m)) $('#nx', m).onclick = depois; }); return; }
  const ok = !x.falta.length, linha = (t, b, extra = '') => `<div class="row"><div class="t"><b>${t}</b>${extra}</div><span class="tag ${b ? 'ok' : 'no'}">${b ? '✅ Sim' : '❌ Não'}</span></div>`;
  const precisaDocs = !x.ficha || x.autorizacao === false;
  modal(`<div class="emb-h ${x.embarcou ? 'ja' : ok ? 'ok' : 'no'}"><b>${esc(x.nome)}</b><small>${esc(x.clube)} · ${esc(x.regiao)} · ${x.categoria === 'Desbravador' ? 'Desbravador' : 'Direcção'}</small></div>
   ${x.outra_regiao ? '<div class="alert">⚠️ Esta pessoa é de outra região.</div>' : ''}
   <p style="margin:8px 0">🚌 ${x.autocarro_id ? `Autocarro <b>${esc(x.autocarro_id)}</b> · ${esc(x.polo)}` : '<b>Sem autocarro atribuído</b>'}</p>
   <div class="list">${linha('Transporte pago', x.transporte)}${linha('Ficha médica', x.ficha)}${x.autorizacao === null ? '' : linha('Autorização dos pais', x.autorizacao)}</div>
   ${x.embarcou ? `<div class="alert ok" style="margin-top:8px">🚌 Já embarcou${x.em ? ' às ' + esc(x.em.slice(11, 16)) : ''}${x.por_nome ? ' · marcado por ' + esc(x.por_nome) : ''}.</div>` : ''}
   ${!x.embarcou && !x.transporte ? '<div class="alert" style="margin-top:8px">❌ <b>Não pode embarcar:</b> o transporte não está pago e validado pela Missão.</div>' : ''}
   ${!x.embarcou && x.transporte && precisaDocs ? `<form id="fd" class="card" style="margin-top:8px"><b>Completar antes de subir</b>
     ${x.campos_ficha.map((c) => `<label>${esc(c.l)}</label>${c.k === 'tipo_sangue' ? `<select name="${c.k}"><option value="">—</option>${TS.map((t) => `<option>${t}</option>`).join('')}</select>` : `<input name="${c.k}" ${/tel/.test(c.k) ? 'inputmode="tel"' : ''} placeholder="${/alergias|medicacao|condicoes/.test(c.k) ? 'Escreva Nenhuma se não tiver' : ''}">`}`).join('')}
     ${x.autorizacao === false ? '<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" name="aut" style="width:auto"> Recebi a autorização dos pais assinada</label>' : ''}
     <button class="btn" style="margin-top:8px">Guardar documentos</button></form>` : ''}
   ${!x.embarcou && ok && !x.autocarro_id ? `<label>Autocarro</label><select id="au">${x.autocarros.map((a) => `<option value="${esc(a.id)}">${esc(a.id)} · ${esc(a.polo)}</option>`).join('')}</select>` : ''}
   <div class="acts">${!x.embarcou && ok ? '<button class="btn green" id="em">✅ Embarcou</button>' : ''}${x.embarcou ? '<button class="btn" id="dz">Desfazer embarque</button>' : ''}${depois ? '<button class="btn" id="nx">Próximo</button>' : ''}<button class="btn" id="fx">Fechar</button></div>`, (m) => {
    $('#fx', m).onclick = () => { fechar(); render(); }; if ($('#nx', m)) $('#nx', m).onclick = depois;
    if ($('#fd', m)) $('#fd', m).onsubmit = async (ev) => { ev.preventDefault(); const f = ev.target, dados = {}; for (const c of x.campos_ficha) dados[c.k] = f[c.k].value;
      try { const r = await api('POST', `/embarque/p/${x.id}/docs`, { dados, autorizacao: f.aut?.checked ? 1 : 0 }); toast(r.faltam.length ? 'Guardado. Ainda falta: ' + r.faltam.join(', ') : 'Documentos guardados ✓', r.faltam.length); mEmbarque(x.id, depois); } catch (er) { toast(er.message, 1); } };
    if ($('#em', m)) $('#em', m).onclick = async () => { try { const r = await api('POST', '/embarque/p/' + x.id, { autocarro_id: $('#au', m)?.value }); toast(r.ja ? 'Já tinha embarcado' : `Embarcou no ${r.autocarro_id} ✓`); if (depois) depois(); else { fechar(); render(); } } catch (er) { toast(er.message, 1); } };
    if ($('#dz', m)) $('#dz', m).onclick = async () => { if (!confirm('Desfazer o embarque de ' + x.nome + '?')) return; try { await api('DELETE', '/embarque/p/' + x.id); toast('Embarque desfeito'); mEmbarque(x.id, depois); } catch (er) { toast(er.message, 1); } };
  });
}
