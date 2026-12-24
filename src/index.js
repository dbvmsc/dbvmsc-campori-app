// Campori — versão simples (Cloudflare Worker + D1)
const VERSAO = '5.15';

const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const hoje = () => new Date(Date.now() + 3600e3).toISOString().slice(0, 10); // hora de Angola
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const rnd = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const tel = (t) => (t || '').replace(/\D/g, '').replace(/^244/, '') || null;
const mail = (e) => (e || '').trim().toLowerCase() || null;
class E extends Error { constructor(m, s = 400) { super(m); this.s = s; } }

async function hash(senha, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256));
}

const ITENS_BASE = ['Tenda', 'Saco-cama ou colchão', 'Prato, caneca e talheres', 'Lanterna', 'Rede mosquiteira', 'Repelente', 'Garrafa de água', 'Uniforme de gala', 'Uniforme de campo', 'Capa de chuva'];
const ASS = '\n\n{director}\nClube {clube}';
const MODELOS_BASE = [
  ['Pagamento em falta', 'deve', 'Saudações, prezado(a) {encarregado}.\n\nFaltam {dias_transporte} dias para o fim dos pagamentos do Campori ({prazo_transporte}). Temos registado para {nome}:\n\n✅ Pago: {pago}\n⏳ Em falta: {falta}\n💰 Total em falta: {total_falta}\n\nSe já pagou, pedimos que nos envie o comprovativo. Caso contrário, solicitamos que o faça com a maior brevidade possível. Se houver alguma dificuldade, fale connosco para encontrarmos juntos uma solução.' + ASS],
  ['Documentos em falta', 'docs', 'Saudações, prezado(a) {encarregado}.\n\nPara que {nome} possa participar no Campori, ainda nos falta: {docs_falta}.\n\nPedimos que nos entregue com a maior brevidade possível. Qualquer dúvida, estamos à disposição.' + ASS],
  ['Material em falta', 'material', 'Saudações, prezado(a) {encarregado}.\n\nSegundo o nosso registo, {nome} ainda não tem: {material_falta}.\n\nSe já tem algum destes itens, avise-nos para actualizarmos a lista. Se houver dificuldade em arranjar algum, fale connosco: o clube pode ajudar.' + ASS],
  ['Informação da partida', 'todos', 'Saudações, prezado(a) {encarregado}.\n\nA partida para o Campori é no dia {data_partida}.\n📍 Local de embarque: [escreva aqui]\n🕕 Hora: [escreva aqui]\n\n{nome} deve trazer o uniforme de gala, a mochila com o material e a garrafa de água cheia.' + ASS],
  ['Aviso geral', 'todos', 'Saudações, prezados pais e encarregados.\n\n[Escreva aqui o aviso]' + ASS],
];
async function iniciar(DB, c) {
  if (c.iniciado) return;
  await DB.batch([DB.prepare('UPDATE clubes SET iniciado=1 WHERE id=?').bind(c.id), ...ITENS_BASE.map((n) => DB.prepare('INSERT INTO itens (clube_id,nome) VALUES (?,?)').bind(c.id, n)),
    ...MODELOS_BASE.map(([t, f, x]) => DB.prepare('INSERT INTO modelos (clube_id,titulo,filtro,texto) VALUES (?,?,?,?)').bind(c.id, t, f, x))]);
}

// ---- participantes: só a Missão inclui ou retira (inscrições fechadas) ----
const catDe = (x) => (/^(desbravador|aventureiro|dbv)?$/i.test(String(x || '').trim()) ? 'Desbravador' : 'Direção');
const dataISO = (x) => { x = String(x || '').trim(); let m = x.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; m = x.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[0] : ''; };
const limpaNome = (x) => String(x || '').trim().replace(/\s+/g, ' ').slice(0, 120);
const insParticipante = (DB, cid, l) => DB.prepare('INSERT INTO participantes (clube_id,nome,categoria,nascimento,encarregado,telefone,obs) VALUES (?,?,?,?,?,?,?)')
  .bind(cid, limpaNome(l.nome), l.categoria === 'Direção' || l.categoria === 'Desbravador' ? l.categoria : catDe(l.categoria), dataISO(l.nascimento), String(l.encarregado || '').trim().slice(0, 120), String(l.telefone || '').replace(/[^\d+ ]/g, '').trim().slice(0, 20), String(l.obs || '').trim().slice(0, 300));
const delParticipante = (DB, cid, pid) => [
  DB.prepare('DELETE FROM contrib_pagas WHERE participante_id IN (SELECT id FROM participantes WHERE id=? AND clube_id=?)').bind(pid, cid),
  DB.prepare('DELETE FROM itens_tem WHERE participante_id IN (SELECT id FROM participantes WHERE id=? AND clube_id=?)').bind(pid, cid),
  DB.prepare('DELETE FROM envios WHERE participante_id=? AND clube_id=?').bind(pid, cid),
  DB.prepare('DELETE FROM fichas WHERE participante_id=? AND clube_id=?').bind(pid, cid),
  DB.prepare('DELETE FROM participantes WHERE id=? AND clube_id=?').bind(pid, cid)];

// ---- campos da ficha individual ----
const FICHA_CAMPOS = ['bi', 'provincia', 'enc_bi', 'alerg_med', 'alerg_alim', 'alerg_insect', 'med_horario', 'vac_tetano', 'vac_tetano_data', 'vac_febre', 'vac_febre_data', 'nascimento', 'sexo', 'morada', 'escola_classe', 'enc_nome', 'enc_parentesco', 'enc_tel', 'enc_tel2', 'emerg_nome', 'emerg_tel',
  'tipo_sangue', 'alergias', 'medicacao', 'condicoes', 'restricoes_alim', 'sabe_nadar', 'obs_saude',
  'autoriza_tratamento', 'autoriza_imagem', 'autorizacao_entregue', 'ficha_entregue', 'data_entrega', 'recebido_por'];
const FICHA_OBRIG_DBV = ['nascimento', 'enc_nome', 'enc_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes', 'autoriza_tratamento'];
const FICHA_OBRIG_DIR = ['emerg_nome', 'emerg_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes'];

// número oficial de inscritos do clube, acertado sozinho:
// - depois de incluir: se o clube passar a ter mais nomes do que o oficial, é inscrição nova → oficial = nº de nomes
// - depois de retirar: o oficial desce 1 (a pessoa já não vai)
const sobeOficial = (DB, cid) => DB.prepare('UPDATE clubes SET inscritos_oficial = MAX(inscritos_oficial, (SELECT COUNT(*) FROM participantes WHERE clube_id=?)) WHERE id=? AND inscritos_oficial IS NOT NULL').bind(cid, cid);
const desceOficial = (DB, cid) => DB.prepare('UPDATE clubes SET inscritos_oficial = MAX(0, inscritos_oficial - 1) WHERE id=? AND inscritos_oficial IS NOT NULL').bind(cid);

const PRAZO = `date(?, printf('%+d days', -m.dias_antes))`;

async function metricas(DB, ids, coord = false) {
  if (!ids.length) return {};
  if (ids.length > 80) { // o D1 aceita no máximo 100 valores por consulta: calcular em blocos
    const out = {};
    for (let i = 0; i < ids.length; i += 80) Object.assign(out, await metricas(DB, ids.slice(i, i + 80), coord));
    return out;
  }
  const ev = await DB.prepare('SELECT * FROM evento WHERE id=1').first();
  const q = ids.map(() => '?').join(','), d = hoje();
  const VAL = `CASE WHEN p.categoria='Desbravador' THEN k.valor_dbv ELSE k.valor_dir END`;
  const EXTRA = `(SELECT COUNT(*) FROM contribuicoes k WHERE k.clube_id=p.clube_id AND ${VAL}>0) =
        (SELECT COUNT(*) FROM contrib_pagas x JOIN contribuicoes k ON k.id=x.contribuicao_id WHERE x.participante_id=p.id AND ${VAL}>0)`;
  const [p, t, e1, e2, i1, i2, fc, rp, dm] = await DB.batch([
    DB.prepare(`SELECT clube_id, COUNT(*) n, SUM(categoria='Desbravador') dbv, SUM(categoria<>'Desbravador') dir,
      SUM(COALESCE(desistiu,0)) desist, SUM(COALESCE(desistiu,0)=0 AND categoria='Desbravador') vao_dbv, SUM(COALESCE(desistiu,0)=0 AND categoria<>'Desbravador') vao_dir,
      SUM(COALESCE(desistiu,0)=0 AND pago_inscricao AND pago_transporte AND
        (SELECT COUNT(*) FROM contribuicoes k WHERE k.clube_id=p.clube_id AND ${VAL}>0) =
        (SELECT COUNT(*) FROM contrib_pagas x JOIN contribuicoes k ON k.id=x.contribuicao_id WHERE x.participante_id=p.id AND ${VAL}>0)) pagos,
      SUM(COALESCE(desistiu,0)=0 AND pago_inscricao AND transp_validado AND ${EXTRA}) pagos_v,
      SUM(pago_inscricao * CASE WHEN categoria='Desbravador' THEN ? ELSE ? END + pago_transporte * ?) recebido,
      SUM(pago_inscricao * CASE WHEN categoria='Desbravador' THEN ? ELSE ? END + COALESCE(transp_validado,0) * ?) recebido_v,
      SUM(pago_transporte) transp_rec, SUM(transp_remessa IS NOT NULL AND COALESCE(transp_validado,0)=0) transp_rep, SUM(COALESCE(transp_validado,0)) transp_val, SUM(COALESCE(desistiu,0)=0 AND pago_transporte=1 AND transp_remessa IS NULL AND COALESCE(transp_validado,0)=0) transp_porrep,
      SUM(COALESCE(desistiu,0)=0 AND categoria='Desbravador' AND autorizacao=0) sem_aut, SUM(COALESCE(desistiu,0)=0 AND ficha_medica=0) sem_ficha
      FROM participantes p WHERE clube_id IN (${q}) GROUP BY clube_id`).bind(ev.taxa_dbv, ev.taxa_dir, ev.transporte, ev.taxa_dbv, ev.taxa_dir, ev.transporte, ...ids),
    DB.prepare(`SELECT c.id clube_id, COUNT(*) total, SUM(COALESCE(t.feita,0)) feitas,
      SUM(COALESCE(t.feita,0)=0 AND ${PRAZO} < ?) atrasadas
      FROM clubes c CROSS JOIN tarefa_modelo m LEFT JOIN tarefas t ON t.clube_id=c.id AND t.ordem=m.ordem
      WHERE c.id IN (${q}) GROUP BY c.id`).bind(ev.inicio, d, ...ids),
    DB.prepare(`SELECT k.clube_id, SUM(${VAL}) devido_extra FROM contribuicoes k JOIN participantes p ON p.clube_id=k.clube_id WHERE COALESCE(p.desistiu,0)=0 AND k.clube_id IN (${q}) GROUP BY k.clube_id`).bind(...ids),
    DB.prepare(`SELECT p.clube_id, SUM(${VAL}) recebido_extra FROM contrib_pagas x JOIN participantes p ON p.id=x.participante_id JOIN contribuicoes k ON k.id=x.contribuicao_id WHERE p.clube_id IN (${q}) GROUP BY p.clube_id`).bind(...ids),
    DB.prepare(`SELECT clube_id, COUNT(*) itens FROM itens WHERE clube_id IN (${q}) GROUP BY clube_id`).bind(...ids),
    DB.prepare(`SELECT p.clube_id, COUNT(*) tem FROM itens_tem t JOIN participantes p ON p.id=t.participante_id JOIN itens i ON i.id=t.item_id WHERE p.clube_id IN (${q}) GROUP BY p.clube_id`).bind(...ids),
    DB.prepare(`SELECT p.clube_id, COUNT(*) fichas FROM fichas f JOIN participantes p ON p.id=f.participante_id WHERE f.completa=1 AND COALESCE(p.desistiu,0)=0 AND p.clube_id IN (${q}) GROUP BY p.clube_id`).bind(...ids),
    DB.prepare(`SELECT clube_id, COUNT(*) rem_pend FROM remessas WHERE estado='pendente' AND clube_id IN (${q}) GROUP BY clube_id`).bind(...ids),
    DB.prepare(`SELECT clube_id, COALESCE(NULLIF(CASE WHEN instr(desist_motivo,' — ')>0 THEN substr(desist_motivo,1,instr(desist_motivo,' — ')-1) ELSE desist_motivo END,''),'Outro') motivo, COUNT(*) k FROM participantes WHERE desistiu=1 AND clube_id IN (${q}) GROUP BY clube_id, motivo`).bind(...ids),
  ]);
  const out = {};
  for (const id of ids) out[id] = { desist: 0, vao_dbv: 0, vao_dir: 0, desist_m: {}, n: 0, dbv: 0, dir: 0, pagos: 0, pagos_v: 0, recebido: 0, recebido_v: 0, transp_rec: 0, transp_rep: 0, transp_val: 0, transp_porrep: 0, rem_pend: 0, sem_aut: 0, sem_ficha: 0, total: 0, feitas: 0, atrasadas: 0, devido_extra: 0, recebido_extra: 0, itens: 0, tem: 0, fichas: 0 };
  for (const r of [p, t, e1, e2, i1, i2, fc, rp].flatMap((x) => x.results)) for (const [k, v] of Object.entries(r)) out[r.clube_id][k] = v ?? 0;
  for (const r of dm.results) out[r.clube_id].desist_m[r.motivo] = r.k;
  for (const id of ids) {
    const o = out[id]; o.vao = o.n - o.desist; // desistentes: continuam no historial, mas não contam como acampantes
    // a Missão e as Regiões só contam o transporte validado; o director vê o que recolheu
    if (coord) { o.pagos = o.pagos_v; o.recebido = o.recebido_v; }
    o.devido = o.dbv * ev.taxa_dbv + o.dir * ev.taxa_dir + o.vao * ev.transporte + o.devido_extra; // sem reembolso: a inscrição de quem desistiu conta
    o.recebido += o.recebido_extra;
    o.pct_material = o.n && o.itens ? Math.round((o.tem / (o.n * o.itens)) * 100) : 0;
    o.pct_pago = o.devido ? Math.round((o.recebido / o.devido) * 100) : 0;
    const a = [];
    if (!o.n) a.push('Sem acampantes registados');
    else if (!o.vao) a.push('Todos desistiram');
    else if (!o.vao_dir) a.push('Sem adultos inscritos');
    else if (o.vao_dbv / o.vao_dir > ev.racio_max) a.push(`Mais de ${ev.racio_max} desbravadores por adulto`);
    if (o.atrasadas) a.push(`${o.atrasadas} tarefa(s) atrasada(s)`);
    if (d > ev.prazo_cobranca && o.vao && o.pagos < o.vao) a.push(`${o.vao - o.pagos} por pagar`);
    if (d > ev.prazo_cobranca && o.sem_aut) a.push(`${o.sem_aut} sem autorização`);
    o.alertas = a;
  }
  return out;
}

// ===== registo de actividade (quem fez o quê e quando; nunca dados de saúde) =====
const nomeP = async (DB, id) => ((await DB.prepare('SELECT nome FROM participantes WHERE id=?').bind(+id).first()) || {}).nome || '';
const ETQ = { pago_inscricao: 'inscrição', pago_transporte: 'transporte', autorizacao: 'autorização', ficha_medica: 'ficha médica', desistiu: 'desistência' };
async function registar(DB, L) {
  const u = L.u; let txt = L.txt || '', cid = u.clube_id;
  if (!txt) {
    const p = L.p, M = L.M; let b = {}; try { b = await L.corpo.json(); } catch {}
    if (p[0] === 'c') {
      cid = +p[1]; const sec = p[2];
      if (sec === 'participantes' && p[3] && M === 'PUT') {
        const n = await nomeP(DB, p[3]), k = Object.keys(b);
        if (k.includes('desistiu')) txt = b.desistiu ? `marcou a desistência de ${n}` : `anulou a desistência de ${n}`;
        else if (k.length === 1 && ETQ[k[0]]) txt = `${b[k[0]] ? 'marcou' : 'desmarcou'} ${ETQ[k[0]]} de ${n}`;
        else if (k.length === 1 && k[0].startsWith('c_')) txt = `${b[k[0]] ? 'marcou' : 'desmarcou'} uma contribuição de ${n}`;
        else txt = `actualizou os dados de ${n}`;
      } else if (sec === 'participantes' && M === 'DELETE') txt = 'retirou um acampante';
      else if (sec === 'fichas') txt = `actualizou a ficha de ${await nomeP(DB, p[3])}`;
      else if (sec === 'remessas') txt = 'reportou o transporte à Missão';
      else if (sec === 'pedidos') txt = 'fez um pedido à Missão';
      else if (sec === 'envios') txt = 'enviou mensagem aos pais';
      else if (sec === 'tarefas') txt = 'actualizou a checklist';
      else if (sec === 'itens') txt = 'actualizou o material';
      else if (sec === 'contribuicoes') txt = 'alterou as contribuições do clube';
      else if (sec === 'importar') txt = 'importou acampantes';
      else txt = `alterou ${sec || 'o clube'}`;
    } else if (p[0] === 'me') txt = 'trocou a senha';
    else if (p[0] === 'remessas') txt = 'tratou um reporte de transporte';
    else if (p[0] === 'pedidos') txt = 'respondeu a um pedido';
    else if (p[0] === 'contas') txt = 'geriu acessos';
    else if (p[0] === 'avisos') txt = 'publicou ou leu um aviso';
    else txt = `fez uma alteração (${p[0]})`;
  }
  const cl = cid ? await DB.prepare('SELECT nome FROM clubes WHERE id=?').bind(cid).first() : null;
  await DB.batch([DB.prepare('INSERT INTO actividade (user_id,user_nome,papel,clube_id,clube_nome,accao) VALUES (?,?,?,?,?,?)').bind(u.id, u.nome, u.papel, cid || null, cl?.nome || '', txt.slice(0, 200)),
    DB.prepare("DELETE FROM actividade WHERE em < datetime('now','-60 days')")]);
}

// Fecho do sistema para clubes e regionais (comunicado de 14/12): quarta 16/12 às 17h30 de Luanda = 16:30 UTC
const FECHO = '2026-12-16T16:30:00Z';
// ---- Desafio entre Missões: cada região indica participantes para a sua prova ----
const DESAFIO_FIM = '2026-12-18T22:59:00Z'; // sexta 18/12, 23h59 (Luanda)
const desafioFechou = (env) => Date.now() >= Date.parse((env && env.DESAFIO_FIM) || DESAFIO_FIM);
const PROVAS = [
  { id: 'ps_m', nome: 'Primeiros socorros – meninos', regiao: 'Belas', vagas: 6, sexo: 'M' },
  { id: 'ps_f', nome: 'Primeiros socorros – meninas', regiao: 'Belas', vagas: 6, sexo: 'F' },
  { id: 'ps_l', nome: 'Primeiros socorros – líderes (saúde)', regiao: 'Belas', vagas: 4, lider: 1, obs: 'Formação / experiência em saúde' },
  { id: 'ponte_humana', nome: 'Ponte móvel humana', regiao: 'Zango e Icolo e Bengo', vagas: 44 },
  { id: 'vestindo', nome: 'Vestindo o Desbravador', regiao: 'Kilamba', vagas: 8 },
  { id: 'nos', nome: 'Corrida de nós', regiao: 'Kilamba Kiaxi B', vagas: 48 },
  { id: 'cabo', nome: 'Cabo quebrado', regiao: 'Viana Sul', vagas: 32 },
  { id: 'barril', nome: 'Barril furado', regiao: 'Talatona Norte', vagas: 32 },
  { id: 'montar_ponte', nome: 'Montando a ponte', regiao: 'Talatona Sul', vagas: 16 },
  { id: 'quebra', nome: 'Quebra-cabeça', regiao: 'Samba e Maianga', vagas: 32 },
  { id: 'orat_kkb', nome: 'Oratória (28 de Agosto)', regiao: 'Kilamba Kiaxi B', vagas: 2, titulo: 'Título do sermão', foto: 1 },
  { id: 'orat_cab', nome: 'Oratória', regiao: 'Cabinda', vagas: 2, titulo: 'Título do sermão', foto: 1 },
  { id: 'musica', nome: 'Música (escrever uma música ligada ao tema)', regiao: 'Viana Centro', vagas: 12, titulo: 'Título da música', grupo: 1, foto: 1 },
  { id: 'poesia', nome: 'Poesia (12 a 13 versos, gravar e enviar antes)', regiao: 'Kilamba Kiaxi A', vagas: 4, titulo: 'Título da poesia', foto: 1 },
  // provas de clubes: vagas para a MSC toda; qualquer regional indica um clube da sua região, por ordem de chegada
  { id: 'ordem_unida', nome: 'Ordem unida', regiao: null, vagas: 2, clube: 1 },
  { id: 'machadinha', nome: 'Machadinha', regiao: null, vagas: 1, clube: 1 },
  { id: 'quadro_nos', nome: 'Quadro de nós', regiao: null, vagas: 1, clube: 1 },
];
// Missões convidadas: as mesmas provas e as mesmas vagas da MSC, mas os dados são escritos à mão
const MISSOES = { msc: 'MSC · Missão Sul de Luanda e Cabinda', norte: 'Missão Norte', leste: 'Missão Leste', nordeste: 'Missão Nordeste' };
const PROVAS_CONV = [...PROVAS.filter((x) => !x.id.startsWith('orat_')).map((x) => ({ ...x, regiao: null, regiao_id: null })),
  { id: 'oratoria', nome: 'Oratória (pequeno sermão ligado ao tema)', regiao: null, regiao_id: null, vagas: 4, titulo: 'Título do sermão', foto: 1 }];
const SEM_TRANSPORTE = ['Cabinda']; // Cabinda vai toda: a Missão leva-os, mesmo sem transporte validado
// vagas do Desafio para o regional / director, calculadas na hora (popup em tempo real)
async function vagasDesafio(DB, u) {
  if (u.convidada || !u.regiao_id || !['regional', 'director'].includes(u.papel)) return null;
  const rg = await DB.prepare('SELECT nome FROM regioes WHERE id=?').bind(u.regiao_id).first(); if (!rg) return null;
  const n = Object.fromEntries((await DB.prepare("SELECT prova, COUNT(*) n FROM desafio WHERE missao='msc' GROUP BY prova").all()).results.map((x) => [x.prova, x.n]));
  const L = PROVAS.filter((x) => (x.regiao === rg.nome && !(u.papel === 'director' && x.lider)) || (x.clube && u.papel === 'regional'))
    .map((x) => ({ nome: x.nome, vagas: x.vagas, n: n[x.id] || 0, clube: x.clube ? 1 : 0 }));
  return { provas: L, livres: L.reduce((a, x) => a + Math.max(0, x.vagas - x.n), 0) };
}
// no prazo, as regiões com vagas por preencher recebem um aviso para os directores
async function avisarDesafio(DB) {
  if (await DB.prepare("SELECT 1 FROM desafio_info WHERE prova='_aviso'").first()) return;
  await DB.prepare("INSERT OR IGNORE INTO desafio_info (prova, titulo) VALUES ('_aviso', datetime('now'))").run();
  const rg = (await DB.prepare('SELECT id, nome FROM regioes').all()).results;
  const n = Object.fromEntries((await DB.prepare("SELECT prova, COUNT(*) n FROM desafio WHERE missao='msc' GROUP BY prova").all()).results.map((x) => [x.prova, x.n]));
  for (const r of rg) {
    const falta = PROVAS.filter((x) => x.regiao === r.nome && !x.lider && !x.clube && (n[x.id] || 0) < x.vagas);
    if (!falta.length) continue;
    const txt = falta.map((x) => `• ${x.nome}: ${x.vagas - (n[x.id] || 0)} vaga(s)`).join('\n');
    await DB.prepare("INSERT INTO avisos (autor_nome, alvo, regiao_id, titulo, texto) VALUES ('Coordenação MSC','regiao',?,?,?)")
      .bind(r.id, '🏆 Desafio entre Missões: há vagas para o seu clube', `A região não preencheu todas as vagas da sua prova. Os directores podem agora indicar desbravadores do seu clube (com transporte confirmado), por ordem de chegada:\n${txt}\n\nNa app: Mais → Desafio entre Missões.`).run();

  }
}
const fechado = (env) => Date.now() >= Date.parse((env && env.FECHO) || FECHO);
// no fecho, os reportes de transporte ainda por validar são recusados e as pessoas voltam ao clube como "recolhido"
const NOTA_FECHO = 'Recusado automaticamente: o prazo terminou a 16/12 às 17h30.';
async function fecharPendentes(DB) {
  await DB.batch([DB.prepare("UPDATE participantes SET transp_remessa=NULL WHERE COALESCE(transp_validado,0)=0 AND transp_remessa IN (SELECT id FROM remessas WHERE estado='pendente')"),
    DB.prepare("UPDATE remessas SET estado='recusada', nota=?, validado_por='Sistema (fecho)', validado_em=datetime('now') WHERE estado='pendente'").bind(NOTA_FECHO)]);
}

async function criarConta(DB, b) {
  const email = mail(b.email), t = tel(b.telefone);
  if (!b.nome) throw new E('Indique o nome');
  if (!email && !t) throw new E('Indique telefone ou e-mail');
  if (t && !/^9\d{8}$/.test(t)) throw new E('Telefone inválido (9 dígitos, começa por 9)');
  const senha = b.senha || rnd(3), salt = rnd(16);
  // conta desactivada (ou do mesmo clube) com o mesmo telefone/e-mail: reaproveita-a em vez de dar erro
  const velha = await DB.prepare('SELECT id, ativo, clube_id FROM utilizadores WHERE (telefone=? AND ? IS NOT NULL) OR (email=? AND ? IS NOT NULL)').bind(t, t, email, email).first();
  if (velha && (!velha.ativo || (b.clube_id && velha.clube_id === +b.clube_id))) {
    await DB.batch([DB.prepare('UPDATE utilizadores SET nome=?, senha_hash=?, salt=?, papel=?, regiao_id=?, clube_id=?, trocar_senha=?, funcao=?, ativo=1 WHERE id=?')
      .bind(b.nome.trim(), await hash(senha, salt), salt, b.papel, b.regiao_id || null, b.clube_id || null, b.trocar ?? 1, b.funcao === 'secretario' ? 'secretario' : 'director', velha.id),
      DB.prepare('DELETE FROM sessoes WHERE user_id=?').bind(velha.id)]);
    return { login: email || t, senha };
  }
  try {
    await DB.prepare('INSERT INTO utilizadores (nome,email,telefone,senha_hash,salt,papel,regiao_id,clube_id,trocar_senha,funcao) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .bind(b.nome.trim(), email, t, await hash(senha, salt), salt, b.papel, b.regiao_id || null, b.clube_id || null, b.trocar ?? 1, b.funcao === 'secretario' ? 'secretario' : 'director').run();
  } catch (e) { if (String(e).includes('UNIQUE')) throw new E('Já existe uma conta com esse telefone ou e-mail'); throw e; }
  return { login: email || t, senha };
}

// ===== contexto do assistente IA (respeita o âmbito: director → clube; regional → região; Missão → tudo) =====
const nrmIA = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const kzIA = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' Kz';
async function detalheClubeIA(DB, c, ev) {
  const ps = (await DB.prepare('SELECT id, nome, categoria, nascimento, pago_inscricao, pago_transporte, transp_remessa, transp_validado, autorizacao, ficha_medica, desistiu, desist_motivo FROM participantes WHERE clube_id=? ORDER BY categoria, nome').bind(c.id).all()).results;
  const ks = (await DB.prepare('SELECT * FROM contribuicoes WHERE clube_id=?').bind(c.id).all()).results;
  const pg = (await DB.prepare('SELECT x.participante_id, x.contribuicao_id FROM contrib_pagas x JOIN participantes p ON p.id=x.participante_id WHERE p.clube_id=?').bind(c.id).all()).results;
  const pagas = {}; for (const x of pg) (pagas[x.participante_id] ||= new Set()).add(x.contribuicao_id);
  const it = (await DB.prepare('SELECT i.nome, COUNT(t.participante_id) n FROM itens i LEFT JOIN itens_tem t ON t.item_id=i.id WHERE i.clube_id=? GROUP BY i.id').bind(c.id).all()).results;
  const tr = (p) => (!p.pago_transporte ? 'por pagar' : p.transp_validado ? 'validado pela Missão' : p.transp_remessa != null ? 'reportado à Missão' : 'recolhido pelo director');
  const id = (n) => (n ? Math.floor((Date.parse(ev.inicio) - Date.parse(n)) / 31557600000) : '?');
  let o = `\nACAMPANTES DO CLUBE ${c.nome} (${ps.length}, dos quais ${ps.filter((p) => p.desistiu).length} desistiram): nome | situação | categoria | idade | inscrição | transporte | ${ks.map((k) => k.nome).join(' | ')}${ks.length ? ' | ' : ''}autorização | ficha médica entregue\n`;
  o += ps.map((p) => [p.nome, p.desistiu ? 'DESISTIU (' + (p.desist_motivo || 'Outro') + ')' : 'vai', p.categoria, id(p.nascimento), p.pago_inscricao ? 'paga' : 'por pagar', tr(p), ...ks.map((k) => (pagas[p.id]?.has(k.id) ? 'pago' : 'por pagar')), p.autorizacao ? 'sim' : 'não', p.ficha_medica ? 'sim' : 'não'].join(' | ')).join('\n');
  if (ks.length) o += `\nCONTRIBUIÇÕES DO CLUBE: ${ks.map((k) => `${k.nome} (dbv ${kzIA(k.valor_dbv)}, direcção ${kzIA(k.valor_dir)})`).join('; ')}`;
  if (it.length) o += `\nMATERIAL (quantos já têm): ${it.map((i) => `${i.nome} ${i.n}/${ps.length}`).join('; ')}`;
  return o;
}
async function contextoIA(DB, u, q) {
  const ev = await DB.prepare('SELECT * FROM evento WHERE id=1').first();
  let o = `EVENTO: ${ev.nome}, ${ev.local}, de ${ev.inicio} a ${ev.fim}. Taxa de inscrição: desbravador ${kzIA(ev.taxa_dbv)}, direcção ${kzIA(ev.taxa_dir)}. Transporte: ${kzIA(ev.transporte)} por pessoa. Prazo de cobrança aos membros: ${ev.prazo_cobranca}. Prazo do transporte: ${ev.prazo_transporte}. Hoje: ${hoje()}.
NOTA: quem desistiu continua inscrito (sem reembolso da inscrição) mas não vai ao Campori nem deve transporte. O transporte passa por 3 etapas (recolhido pelo director → reportado à Missão → validado pela Missão); para a Missão só conta como pago o validado.\n`;
  const w = u.papel === 'director' ? 'WHERE c.id=' + +u.clube_id : u.papel === 'regional' ? 'WHERE c.regiao_id=' + +u.regiao_id : '';
  const cl = (await DB.prepare(`SELECT c.id, c.nome, c.inscritos_oficial, r.nome regiao, COALESCE(d.nome, c.contacto_nome) dir, COALESCE(d.telefone, c.contacto_tel) tel FROM clubes c JOIN regioes r ON r.id=c.regiao_id
    LEFT JOIN utilizadores d ON d.clube_id=c.id AND d.papel='director' AND COALESCE(d.funcao,'director')='director' AND d.ativo=1 ${w} GROUP BY c.id ORDER BY r.nome, c.nome`).all()).results;
  const m = await metricas(DB, cl.map((c) => c.id), u.papel !== 'director');
  const linha = (c) => { const x = m[c.id] || {}, insc = Math.max(c.inscritos_oficial ?? 0, x.n || 0);
    return `${c.nome} [${c.regiao}] | director ${c.dir || '—'} ${c.tel || ''} | inscritos ${insc} (com nome ${x.n || 0}, sem nome ${Math.max(0, insc - (x.n || 0))}; ${x.dbv || 0} dbv, ${x.dir || 0} direcção; desistiram ${x.desist || 0}, vão ${x.vao || 0}) | recebido ${kzIA(x.recebido)} de ${kzIA(x.devido)} | transporte: recolhido ${x.transp_rec || 0}, à espera de validação ${x.transp_rep || 0}, validado ${x.transp_val || 0} | alertas: ${(x.alertas || []).join('; ') || 'nenhum'}`; };
  if (u.papel === 'director') {
    const c = cl[0]; if (!c) return o + 'Sem clube.';
    o += `\nO SEU CLUBE: ${linha(c)}\n` + await detalheClubeIA(DB, c, ev);
    const pd = (await DB.prepare("SELECT tipo, nome, estado FROM pedidos WHERE clube_id=? ORDER BY id DESC LIMIT 10").bind(c.id).all()).results;
    if (pd.length) o += `\nPEDIDOS À MISSÃO: ${pd.map((x) => `${x.tipo} ${x.nome} (${x.estado})`).join('; ')}`;
    return o;
  }
  // Regional e Missão: totais por região + uma linha por clube
  const reg = {};
  for (const c of cl) { const x = m[c.id] || {}, r = (reg[c.regiao] ||= { cl: 0, insc: 0, n: 0, rec: 0, dev: 0, tv: 0, tr: 0 }), insc = Math.max(c.inscritos_oficial ?? 0, x.n || 0);
    r.cl++; r.insc += insc; r.n += x.n || 0; r.rec += x.recebido || 0; r.dev += x.devido || 0; r.tv += x.transp_val || 0; r.tr += x.transp_rec || 0; }
  const T = Object.values(reg).reduce((a, r) => ({ cl: a.cl + r.cl, insc: a.insc + r.insc, n: a.n + r.n }), { cl: 0, insc: 0, n: 0 });
  o += `\nÂMBITO: ${u.papel === 'regional' ? 'região ' + (cl[0]?.regiao || '') : 'toda a Missão'} — ${T.cl} clubes, ${T.insc} inscritos (${T.n} com nome, ${T.insc - T.n} sem nome).\nTOTAIS POR REGIÃO:\n`;
  o += Object.entries(reg).map(([n, r]) => `${n}: ${r.cl} clubes | ${r.insc} inscritos (${r.n} com nome) | recebido ${kzIA(r.rec)} de ${kzIA(r.dev)} | transporte validado ${r.tv}, recolhido ${r.tr}`).join('\n');
  o += `\nCLUBES:\n` + cl.map(linha).join('\n');
  const wr = u.papel === 'regional' ? 'AND c.regiao_id=' + +u.regiao_id : '';
  const [cs, pd, rm] = await DB.batch([
    DB.prepare(`SELECT k.titulo, k.prioridade, k.estado, c.nome clube FROM casos k LEFT JOIN clubes c ON c.id=k.clube_id WHERE k.estado<>'Resolvido' ${wr} ORDER BY k.id DESC LIMIT 25`),
    DB.prepare(`SELECT x.tipo, x.nome, c.nome clube FROM pedidos x JOIN clubes c ON c.id=x.clube_id WHERE x.estado='pendente' ${wr} LIMIT 25`),
    DB.prepare(`SELECT x.n, x.valor, c.nome clube FROM remessas x JOIN clubes c ON c.id=x.clube_id WHERE x.estado='pendente' ${wr}`)]);
  if (cs.results.length) o += `\nCASOS ABERTOS NA SECRETARIA: ${cs.results.map((k) => `${k.clube || 'geral'}: ${k.titulo} (${k.prioridade}, ${k.estado})`).join('; ')}`;
  if (pd.results.length) o += `\nPEDIDOS PENDENTES: ${pd.results.map((x) => `${x.clube}: ${x.tipo} ${x.nome}`).join('; ')}`;
  if (rm.results.length) o += `\nTRANSPORTE À ESPERA DE VALIDAÇÃO: ${rm.results.map((x) => `${x.clube}: ${x.n} pessoas, ${kzIA(x.valor)}`).join('; ')}`;
  // se a pergunta nomeia um clube do âmbito, junta os nomes desse clube (máx. 2)
  const nq = nrmIA(q), alvo = cl.filter((c) => c.nome.length > 3 && nq.includes(nrmIA(c.nome))).sort((a, b) => b.nome.length - a.nome.length).slice(0, 2);
  for (const c of alvo) o += '\n' + await detalheClubeIA(DB, c, ev);
  return o;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try {
      if (fechado(env) && !globalThis.__fechoFeito) { await fecharPendentes(env.DB); globalThis.__fechoFeito = true; }
      if (desafioFechou(env) && !globalThis.__dsfFeito) { await avisarDesafio(env.DB).catch(() => {}); globalThis.__dsfFeito = true; }
      const res = await api(req, env.DB, url, env);
      if (req._log && res.ok) { const t = registar(env.DB, req._log).catch(() => {}); ctx?.waitUntil ? ctx.waitUntil(t) : await t; }
      return res;
    }
    catch (e) { return json({ erro: e instanceof E ? e.message : 'Erro interno: ' + e.message }, e.s || 500); }
  },
};

async function api(req, DB, url, env = {}) {
  const p = url.pathname.split('/').slice(2).filter(Boolean), M = req.method;
  const body = async () => { try { return await req.json(); } catch { return {}; } };

  if (p[0] === 'ping') return json({ ok: true, versao: VERSAO, hoje: hoje() });
  if (p[0] === 'estado') return json({ configurado: (await DB.prepare('SELECT COUNT(*) n FROM utilizadores').first()).n > 0 });
  if (p[0] === 'setup' && M === 'POST') {
    if ((await DB.prepare('SELECT COUNT(*) n FROM utilizadores').first()).n) throw new E('Já configurado', 403);
    await criarConta(DB, { ...(await body()), papel: 'missao', trocar: 0 });
    return json({ ok: true });
  }
  // ---- auto-registo de REGIONAIS (público, com código; a conta só funciona depois de a Missão aceitar) ----
  if (p[0] === 'registo') {
    const ev = await DB.prepare('SELECT codigo_registo FROM evento WHERE id=1').first();
    const cod = String(url.searchParams.get('c') || '').trim();
    const b = M === 'POST' ? await body() : {};
    if (!ev?.codigo_registo || (M === 'GET' ? cod : String(b.c || '').trim()) !== ev.codigo_registo) throw new E('Link de registo inválido ou expirado. Peça o link actual à Coordenação.', 403);
    if (M === 'GET') return json({ regioes: (await DB.prepare('SELECT id, nome FROM regioes ORDER BY nome').all()).results });
    const t = tel(b.telefone), nome = String(b.nome || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    if (nome.length < 5) throw new E('Escreva o nome completo');
    if (!/^9\d{8}$/.test(t || '')) throw new E('Telefone inválido (9 dígitos, começa por 9)');
    if (String(b.senha || '').length < 6) throw new E('A senha precisa de pelo menos 6 caracteres');
    const rg = await DB.prepare('SELECT id FROM regioes WHERE id=?').bind(+b.regiao_id).first();
    if (!rg) throw new E('Escolha a região');
    const fn = b.funcao === 'vice' ? 'vice' : 'regional', salt = rnd(16), h = await hash(String(b.senha), salt);
    const ja = await DB.prepare('SELECT id, ativo, pendente FROM utilizadores WHERE telefone=?').bind(t).first();
    if (ja && ja.ativo) throw new E('Já existe uma conta activa com este telefone. Entre com ele ou peça ajuda à Coordenação.');
    if (ja) await DB.prepare("UPDATE utilizadores SET nome=?, senha_hash=?, salt=?, papel='regional', regiao_id=?, clube_id=NULL, funcao=?, trocar_senha=0, ativo=0, pendente=1, pedido_em=datetime('now') WHERE id=?").bind(nome, h, salt, rg.id, fn, ja.id).run();
    else await DB.prepare("INSERT INTO utilizadores (nome,telefone,senha_hash,salt,papel,regiao_id,funcao,trocar_senha,ativo,pendente,pedido_em) VALUES (?,?,?,?,'regional',?,?,0,0,1,datetime('now'))").bind(nome, t, h, salt, rg.id, fn).run();
    return json({ ok: true });
  }
  if (p[0] === 'login' && M === 'POST') {
    const b = await body();
    const u = await DB.prepare('SELECT * FROM utilizadores WHERE (email=? OR telefone=?) AND ativo=1').bind(mail(b.login), tel(b.login)).first();
    if (!u) { const pd = await DB.prepare('SELECT pendente FROM utilizadores WHERE telefone=? AND pendente=1').bind(tel(b.login)).first(); if (pd) throw new E('O seu pedido de acesso ainda aguarda a aprovação da Coordenação.', 401); }
    if (!u || (await hash(b.senha || '', u.salt)) !== u.senha_hash) { await new Promise((r) => setTimeout(r, 600)); throw new E('Login ou senha incorrectos', 401); }
    const token = rnd(32);
    await DB.prepare("INSERT INTO sessoes VALUES (?,?,datetime('now','+30 days'))").bind(token, u.id).run();
    req._log = { u, txt: 'entrou na app' };
    return json({ token });
  }

  const tk = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const u = tk && await DB.prepare(`SELECT u.* FROM sessoes s JOIN utilizadores u ON u.id=s.user_id WHERE s.token=? AND s.expira>datetime('now') AND u.ativo=1`).bind(tk).first();
  if (!u) throw new E('Sessão expirada. Entre novamente.', 401);
  const missao = u.papel === 'missao';
  if (u.convidada && !['me', 'desafio', 'logout'].includes(p[0])) { if (p[0] === 'clubes') return json([]); throw new E('Esta conta só tem acesso ao Desafio entre Missões', 403); }
  if (!u.visto_em || Date.now() - Date.parse(u.visto_em.replace(' ', 'T') + 'Z') > 300000) await DB.prepare("UPDATE utilizadores SET visto_em=datetime('now') WHERE id=?").bind(u.id).run().catch(() => {});
  if (M !== 'GET' && !['logout', 'ia'].includes(p[0])) req._log = { u, p, M, corpo: req.clone() };
  if (p[0] === 'ia' && M === 'POST') req._log = { u, txt: 'usou o assistente' };
  if (p[0] === 'registos') {
    if (!missao) throw new E('Só a Missão', 403);
    if (M === 'GET') {
      const ev = await DB.prepare('SELECT codigo_registo FROM evento WHERE id=1').first();
      return json({ codigo: ev?.codigo_registo || '', pedidos: (await DB.prepare("SELECT u.id, u.nome, u.telefone, u.funcao, u.pedido_em, r.nome regiao FROM utilizadores u LEFT JOIN regioes r ON r.id=u.regiao_id WHERE u.pendente=1 ORDER BY u.pedido_em").all()).results });
    }
    if (M === 'POST' && p[1] === 'codigo') { const c = 'MSC' + rnd(3).toUpperCase(); await DB.prepare('UPDATE evento SET codigo_registo=? WHERE id=1').bind(c).run(); return json({ codigo: c }); }
    if (M === 'POST' && p[1]) {
      const b = await body(), a = await DB.prepare('SELECT * FROM utilizadores WHERE id=? AND pendente=1').bind(+p[1]).first();
      if (!a) throw new E('Pedido não encontrado (já foi tratado?)', 404);
      if (b.aceitar) await DB.prepare('UPDATE utilizadores SET ativo=1, pendente=0 WHERE id=?').bind(a.id).run();
      else await DB.prepare('DELETE FROM utilizadores WHERE id=? AND pendente=1 AND ativo=0').bind(a.id).run();
      req._log = { u, txt: `${b.aceitar ? 'aceitou' : 'recusou'} o registo de ${a.nome} (regional)` };
      return json({ ok: true, nome: a.nome, telefone: a.telefone });
    }
  }
  if (p[0] === 'actividade' && M === 'GET') {
    if (!missao) throw new E('Só a Missão', 403);
    const [us, ac] = await Promise.all([
      DB.prepare(`SELECT u.id, u.nome, u.papel, u.telefone, u.visto_em, u.trocar_senha, c.nome clube, r.nome regiao,
        (SELECT COUNT(*) FROM actividade a WHERE a.user_id=u.id AND a.em >= datetime('now','start of day')) hoje
        FROM utilizadores u LEFT JOIN clubes c ON c.id=u.clube_id LEFT JOIN regioes r ON r.id=u.regiao_id WHERE u.ativo=1 AND u.papel IN ('director','regional') ORDER BY u.visto_em DESC`).all(),
      DB.prepare('SELECT * FROM actividade ORDER BY id DESC LIMIT ?').bind(Math.min(+url.searchParams.get('n') || 150, 2000)).all()]);
    return json({ agora: new Date().toISOString().slice(0, 19).replace('T', ' '), utilizadores: us.results, accoes: ac.results });
  }

  if (p[0] === 'desafio') {
    const fechou = desafioFechou(env);
    if (fechou) await avisarDesafio(DB).catch(() => {});
    const rg = (await DB.prepare('SELECT id, nome FROM regioes').all()).results, rid = Object.fromEntries(rg.map((r) => [r.nome, r.id]));
    const minhaReg = u.regiao_id, conv = u.convidada || null, ehReg = u.papel === 'regional' && !conv, ehDir = u.papel === 'director';
    const qm = (x) => (missao ? (MISSOES[x] ? x : 'msc') : conv || 'msc'); // missão da lista pedida
    const provasDe = (m) => (m === 'msc' ? PROVAS.map((x) => ({ ...x, regiao_id: x.regiao ? rid[x.regiao] : null })) : PROVAS_CONV);
    const prova = (m, id) => { const x = provasDe(m).find((y) => y.id === id); if (!x) throw new E('Prova inválida'); return x; };
    // quem pode indicar nesta prova agora
    const pode = (x, m) => missao || (conv && m === conv) || (m === 'msc' && !conv && ((ehReg && (x.clube || x.regiao_id === minhaReg)) || (ehDir && fechou && x.regiao_id === minhaReg && !x.lider && !x.clube)));
    const infoK = (m, id) => (m === 'msc' ? id : m + ':' + id);
    const linha = (id) => DB.prepare('SELECT * FROM desafio WHERE id=?').bind(id).first();
    const podeMexer = async (d) => {
      const x = prova(d.missao, d.prova);
      if (missao || (conv && d.missao === conv)) return x;
      if (d.missao === 'msc' && ehReg) {
        if (x.clube) { const c = await DB.prepare('SELECT regiao_id FROM clubes WHERE id=?').bind(d.clube_id).first(); if (c && c.regiao_id === minhaReg) return x; }
        else if (x.regiao_id === minhaReg) return x;
      }
      if (ehDir && d.por_id === u.id) return x;
      throw new E('Sem permissão', 403);
    };
    if (M === 'GET' && !p[1]) {
      const m = qm(url.searchParams.get('m'));
      const ls = provasDe(m).filter((x) => missao || conv || x.clube || x.regiao_id === minhaReg);
      const ins = (await DB.prepare(`SELECT d.id, d.prova, d.sexo, d.obs, d.por_nome, d.por_id, d.em, d.idade, COALESCE(pa.nome, c2.nome, d.nome) nome, COALESCE(c.nome, d.clube_nome) clube, c.id clube_id,
        pa.nascimento, r2.nome regiao, EXISTS(SELECT 1 FROM desafio_foto f WHERE f.id=d.id) foto
        FROM desafio d LEFT JOIN participantes pa ON pa.id=d.participante_id LEFT JOIN clubes c ON c.id=pa.clube_id LEFT JOIN clubes c2 ON c2.id=d.clube_id LEFT JOIN regioes r2 ON r2.id=c2.regiao_id
        WHERE d.missao=? ORDER BY d.id`).bind(m).all()).results;
      const info = Object.fromEntries((await DB.prepare('SELECT * FROM desafio_info').all()).results.map((x) => [x.prova, x]));
      return json({ m, missao_nome: MISSOES[m], missoes: missao ? MISSOES : null, fim: (env && env.DESAFIO_FIM) || DESAFIO_FIM, fechou,
        provas: ls.map((x) => ({ ...x, pode: pode(x, m), info: info[infoK(m, x.id)] || {}, inscritos: ins.filter((i) => i.prova === x.id) })) });
    }
    if (M === 'GET' && p[1] === 'vagas') return json((await vagasDesafio(DB, u)) || { provas: [], livres: 0 });
    if (M === 'GET' && p[1] === 'elegiveis') {
      const x = prova('msc', url.searchParams.get('prova'));
      if (conv || !pode(x, 'msc')) throw new E('Sem permissão para esta prova', 403);
      if (x.clube) return json((await DB.prepare(`SELECT c.id, c.nome, r.nome regiao FROM clubes c JOIN regioes r ON r.id=c.regiao_id WHERE ${missao ? '1=1' : 'c.regiao_id=' + (+minhaReg)}
        AND c.id NOT IN (SELECT clube_id FROM desafio WHERE missao='msc' AND prova=? AND clube_id IS NOT NULL) ORDER BY r.nome, c.nome`).bind(x.id).all()).results);
      const semT = SEM_TRANSPORTE.includes(x.regiao);
      return json((await DB.prepare(`SELECT pa.id, pa.nome, pa.categoria, pa.nascimento, c.nome clube, json_extract(f.dados,'$.sexo') sexo
        FROM participantes pa JOIN clubes c ON c.id=pa.clube_id LEFT JOIN fichas f ON f.participante_id=pa.id
        WHERE c.regiao_id=? AND COALESCE(pa.desistiu,0)=0 AND pa.categoria=? ${semT ? '' : 'AND COALESCE(pa.transp_validado,0)=1'} ${ehDir ? 'AND pa.clube_id=' + (+u.clube_id) : ''}
        AND pa.id NOT IN (SELECT participante_id FROM desafio WHERE participante_id IS NOT NULL) ORDER BY c.nome, pa.nome`).bind(x.regiao_id, x.lider ? 'Direção' : 'Desbravador').all()).results);
    }
    if (M === 'POST' && p[1] === 'info') {
      const b = await body(), m = qm(b.m), x = prova(m, b.prova);
      if (!pode(x, m)) throw new E('Sem permissão para esta prova', 403);
      await DB.prepare('INSERT INTO desafio_info (prova, titulo, grupo) VALUES (?,?,?) ON CONFLICT(prova) DO UPDATE SET titulo=excluded.titulo, grupo=excluded.grupo')
        .bind(infoK(m, x.id), String(b.titulo || '').trim().slice(0, 150), String(b.grupo || '').trim().slice(0, 100)).run();
      return json({ ok: true });
    }
    if (p[1] && p[2] === 'foto') {
      const d = await linha(+p[1]); if (!d) throw new E('Não encontrado', 404);
      if (M === 'GET') { if (!(missao || (conv ? d.missao === conv : d.missao === 'msc'))) throw new E('Sem permissão', 403); const f = await DB.prepare('SELECT img FROM desafio_foto WHERE id=?').bind(d.id).first(); return json({ img: f?.img || null }); }
      const x = await podeMexer(d);
      if (!x.foto) throw new E('Esta prova não leva foto');
      const img = String((await body()).img || '');
      if (!img.startsWith('data:image/jpeg;base64,') || img.length > 400000) throw new E('Foto inválida ou grande demais');
      await DB.prepare('INSERT OR REPLACE INTO desafio_foto (id, img) VALUES (?,?)').bind(d.id, img).run();
      return json({ ok: true });
    }
    if (M === 'POST' && !p[1]) {
      const b = await body(), m = qm(b.m), x = prova(m, b.prova);
      if (!pode(x, m)) throw new E(ehDir && !fechou ? 'Até sexta-feira 18/12 (23h59) quem indica é o regional. Depois, se sobrarem vagas, os directores podem indicar.' : 'Sem permissão para esta prova', 403);
      const n = (await DB.prepare('SELECT COUNT(*) n FROM desafio WHERE missao=? AND prova=?').bind(m, x.id).first()).n;
      if (n >= x.vagas) throw new E(`As ${x.vagas} vagas desta prova já estão preenchidas`);
      const T = (v, k) => String(v || '').trim().replace(/\s+/g, ' ').slice(0, k);
      const ins = (cols, vals) => DB.prepare(`INSERT INTO desafio (missao, prova, ${cols.join(',')}, por_id, por_nome, por_papel) VALUES (?,?,${cols.map(() => '?').join(',')},?,?,?)`).bind(m, x.id, ...vals, u.id, u.nome, conv ? 'convidada' : u.papel).run();
      let r;
      if (m !== 'msc') { // Missões convidadas: escrevem os dados à mão
        if (x.clube) { const cn = T(b.clube_nome, 100); if (cn.length < 3) throw new E('Escreva o nome do clube'); r = await ins(['nome', 'clube_nome'], [cn, cn]); }
        else {
          const nome = T(b.nome, 120); if (nome.length < 5) throw new E('Escreva o nome completo');
          const sexo = x.sexo || (['M', 'F'].includes(b.sexo) ? b.sexo : null); if (!sexo && !x.lider) throw new E('Indique o género');
          const idade = +b.idade || null; if (idade && (idade < 5 || idade > 99)) throw new E('Idade inválida');
          r = await ins(['nome', 'clube_nome', 'idade', 'sexo', 'obs'], [nome, T(b.clube_nome, 100) || null, idade, sexo, T(b.obs, 200) || null]);
        }
        return json({ ok: true, id: r.meta.last_row_id });
      }
      if (x.clube) {
        const c = await DB.prepare('SELECT id, nome, regiao_id FROM clubes WHERE id=?').bind(+b.clube_id).first();
        if (!c) throw new E('Escolha o clube');
        if (!missao && c.regiao_id !== minhaReg) throw new E('Só pode indicar clubes da sua região');
        if (await DB.prepare("SELECT 1 FROM desafio WHERE missao='msc' AND prova=? AND clube_id=?").bind(x.id, c.id).first()) throw new E('Este clube já está nesta prova');
        r = await ins(['clube_id'], [c.id]);
        req._log && (req._log.txt = `indicou o clube ${c.nome} para o Desafio (${x.nome})`);
        return json({ ok: true, id: r.meta.last_row_id });
      }
      const pa = await DB.prepare('SELECT pa.*, c.regiao_id FROM participantes pa JOIN clubes c ON c.id=pa.clube_id WHERE pa.id=?').bind(+b.participante_id).first();
      if (!pa || pa.regiao_id !== x.regiao_id) throw new E('Esta pessoa não é desta região');
      if (ehDir && pa.clube_id !== u.clube_id) throw new E('Só pode indicar desbravadores do seu clube');
      if (pa.desistiu) throw new E('Esta pessoa desistiu');
      if (pa.categoria !== (x.lider ? 'Direção' : 'Desbravador')) throw new E(x.lider ? 'Esta prova é para membros da direcção' : 'Esta prova é só para desbravadores');
      if (!SEM_TRANSPORTE.includes(x.regiao) && !pa.transp_validado) throw new E('Só desbravadores com transporte confirmado pela Missão');
      const sexo = x.sexo || (['M', 'F'].includes(b.sexo) ? b.sexo : null);
      if (!sexo && !x.lider) throw new E('Indique o género');
      const ja = await DB.prepare('SELECT prova FROM desafio WHERE participante_id=?').bind(pa.id).first();
      if (ja) throw new E(`${pa.nome} já está inscrito(a) em: ${PROVAS.find((y) => y.id === ja.prova)?.nome || ja.prova}`);
      r = await ins(['participante_id', 'sexo', 'obs'], [pa.id, sexo, T(b.obs, 200) || null]);
      req._log && (req._log.txt = `indicou ${pa.nome} para o Desafio (${x.nome})`);
      return json({ ok: true, id: r.meta.last_row_id });
    }
    if (M === 'DELETE' && p[1]) {
      const d = await linha(+p[1]); if (!d) throw new E('Não encontrado', 404);
      await podeMexer(d);
      await DB.batch([DB.prepare('DELETE FROM desafio WHERE id=?').bind(d.id), DB.prepare('DELETE FROM desafio_foto WHERE id=?').bind(d.id)]);
      return json({ ok: true });
    }
    throw new E('Pedido inválido', 404);
  }

  if (p[0] === 'logout') { await DB.prepare('DELETE FROM sessoes WHERE token=?').bind(tk).run(); return json({ ok: true }); }
  if (p[0] === 'me' && M === 'GET') {
    const [ev, cl, rg] = await Promise.all([DB.prepare('SELECT * FROM evento WHERE id=1').first(),
      DB.prepare('SELECT c.*, r.nome regiao FROM clubes c JOIN regioes r ON r.id=c.regiao_id WHERE c.id=?').bind(u.clube_id).first(),
      DB.prepare('SELECT * FROM regioes WHERE id=?').bind(u.regiao_id).first()]);
    return json({ user: { id: u.id, nome: u.nome, papel: u.papel, clube_id: u.clube_id, regiao_id: u.regiao_id, trocar_senha: u.trocar_senha, login: u.email || u.telefone, convidada: u.convidada || null, missao_nome: u.convidada ? MISSOES[u.convidada] : null, funcao: u.funcao || 'director' }, clube: cl, regiao: rg, evento: ev, hoje: hoje(), fecho: (env && env.FECHO) || FECHO, fechado: fechado(env) });
  }
  if (p[0] === 'me' && p[1] === 'senha' && M === 'POST') {
    const b = await body();
    if ((await hash(b.atual || '', u.salt)) !== u.senha_hash) throw new E('Senha actual incorrecta');
    if (!b.nova || b.nova.length < 6) throw new E('A nova senha precisa de pelo menos 6 caracteres');
    const salt = rnd(16);
    await DB.prepare('UPDATE utilizadores SET senha_hash=?, salt=?, trocar_senha=0 WHERE id=?').bind(await hash(b.nova, salt), salt, u.id).run();
    return json({ ok: true });
  }

  // ---- ASSISTENTE IA: responde só com os dados que o utilizador pode ver ----
  if (p[0] === 'ia' && M === 'POST') {
    if (!env.AI && !env.IA_TESTE) throw new E('O assistente ainda não está ligado (falta a ligação "AI" no wrangler.jsonc).', 503);
    await DB.prepare('CREATE TABLE IF NOT EXISTS ia_uso (user_id INTEGER, dia TEXT, n INTEGER DEFAULT 0, PRIMARY KEY (user_id, dia))').run();
    const lim = { director: 20, regional: 30, missao: 60 }[u.papel] || 20;
    const uso = (await DB.prepare('SELECT n FROM ia_uso WHERE user_id=? AND dia=?').bind(u.id, hoje()).first())?.n || 0;
    if (uso >= lim) throw new E(`Já fez ${lim} perguntas hoje. O assistente volta amanhã.`, 429);
    const b = await body(), q = String(b.pergunta || '').trim().slice(0, 500);
    if (q.length < 3) throw new E('Escreva a pergunta');
    const hist = (Array.isArray(b.historico) ? b.historico : []).slice(-6).filter((m) => ['user', 'assistant'].includes(m.role)).map((m) => ({ role: m.role, content: String(m.content || '').slice(0, 1500) }));
    const ctx = await contextoIA(DB, u, q);
    const sys = `És o assistente da app "Campori 2026" (II Campori dos Desbravadores da UNA, Missão Sul de Luanda e Cabinda).
Responde em português de Angola/Portugal, de forma curta, clara e directa. Usa listas curtas quando ajudar.
REGRAS:
- Responde APENAS com base nos DADOS abaixo. Se a resposta não estiver nos dados, diz que não tens essa informação na app e sugere onde ver (ex.: "abra o clube na aba Clubes").
- Nunca inventes nomes, números ou valores. Usa os totais já calculados nos dados; não refaças contas grandes.
- Quem pergunta: ${u.nome} (${ {director: 'director do clube', regional: 'coordenador regional', missao: 'coordenação da Missão'}[u.papel] }). Só podes falar do que está nos dados (o âmbito de acesso dessa pessoa).
- Nunca dês dados de saúde (não estão nos dados) nem contactos de encarregados.
- Valores em Kz com ponto nos milhares (ex.: 22.000 Kz).
DADOS DA APP (actualizados agora, ${hoje()}):
${ctx}`;
    const msgs = [{ role: 'system', content: sys }, ...hist, { role: 'user', content: q }];
    if (env.IA_TESTE && !env.AI) return json({ resposta: 'Resposta de teste para: ' + q, restam: lim - uso - 1, contexto: ctx }); // só em testes locais
    // Gemma 4 sem "pensar" (rápido); se falhar, Llama 3.3 70B (não pensa, bom em português)
    const MODS = [['@cf/google/gemma-4-26b-a4b-it', { messages: msgs, max_completion_tokens: 900, temperature: 0.2, chat_template_kwargs: { enable_thinking: false } }],
      ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: msgs, max_tokens: 900, temperature: 0.2 }]];
    let txt = '', ult = '';
    for (const [mod, inp] of MODS) {
      try {
        const r = await env.AI.run(mod, inp);
        const c = r?.choices?.[0]?.message?.content ?? r?.response ?? r?.result?.response ?? '';
        txt = (typeof c === 'string' ? c : Array.isArray(c) ? c.map((x) => x.text || '').join('') : String(c || '')).trim();
        if (txt) break;
        ult = mod.split('/').pop() + ': resposta vazia (' + (r?.choices?.[0]?.finish_reason || 'sem texto') + ')';
      } catch (e) { ult = mod.split('/').pop() + ': ' + String(e.message || e).slice(0, 160); if (/neuron|quota|daily|4006/i.test(ult)) break; }
    }
    if (!txt) throw new E(/neuron|quota|daily|4006/i.test(ult) ? 'A quota diária gratuita da IA esgotou. Tente amanhã.' : 'O assistente não respondeu. Tente de novo.' + (missao ? ' (Detalhe técnico: ' + ult + ')' : ''), 503);
    txt = txt.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    await DB.prepare('INSERT INTO ia_uso (user_id,dia,n) VALUES (?,?,1) ON CONFLICT(user_id,dia) DO UPDATE SET n=n+1').bind(u.id, hoje()).run();
    return json({ resposta: txt, restam: lim - uso - 1 });
  }

  // procurar pessoas (lupa do topo, Regional / Missão)
  if (p[0] === 'procurar') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    const q = String(url.searchParams.get('q') || '').trim();
    if (q.length < 2) return json([]);
    const w = u.papel === 'regional' ? 'AND c.regiao_id=' + +u.regiao_id : '';
    return json((await DB.prepare(`SELECT p.id, p.nome, p.categoria, c.id clube_id, c.nome clube, r.nome regiao FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id
      WHERE p.nome LIKE ? ${w} ORDER BY p.nome LIMIT 30`).bind('%' + q.replace(/[%_]/g, '') + '%').all()).results);
  }
  if (p[0] === 'regioes') return json((await DB.prepare('SELECT * FROM regioes ORDER BY nome').all()).results);

  if (p[0] === 'clubes') {
    const w = u.papel === 'regional' ? 'WHERE c.regiao_id=' + +u.regiao_id : u.papel === 'director' ? 'WHERE c.id=' + +u.clube_id : '';
    return json((await DB.prepare(`SELECT c.id, c.nome, c.igreja, c.regiao_id, r.nome regiao, c.contacto_nome, c.contacto_tel FROM clubes c JOIN regioes r ON r.id=c.regiao_id ${w} ORDER BY r.nome, c.nome`).all()).results);
  }

  // Visão geral (Regional / Missão)
  if (p[0] === 'acampantes' && M === 'GET') {
    if (!missao && u.papel !== 'regional') throw new E('Sem permissão', 403);
    const q = `SELECT r.nome regiao, c.nome clube, p.nome, p.categoria, p.nascimento, COALESCE(p.desistiu,0) desistiu, p.desist_motivo, p.pago_inscricao, p.pago_transporte, p.transp_remessa, p.transp_validado
      FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id ${missao ? '' : 'WHERE c.regiao_id=?'} ORDER BY r.nome, c.nome, (p.categoria<>'Desbravador'), p.nome`;
    return json((await (missao ? DB.prepare(q) : DB.prepare(q).bind(u.regiao_id)).all()).results);
  }
  if (p[0] === 'visao') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    const w = u.papel === 'regional' ? 'WHERE c.regiao_id=' + +u.regiao_id : '';
    const cl = (await DB.prepare(`SELECT c.id, c.nome, c.regiao_id, c.inscritos_oficial, c.contacto_nome, c.contacto_tel, r.nome regiao, d.id dir_id, d.trocar_senha dir_novo, d.nome dir_nome, d.telefone dir_tel, d.email dir_email, COALESCE(d.nome, c.contacto_nome) ct_nome, COALESCE(d.telefone, c.contacto_tel) ct_tel
      FROM clubes c JOIN regioes r ON r.id=c.regiao_id LEFT JOIN utilizadores d ON d.clube_id=c.id AND d.papel='director' AND COALESCE(d.funcao,'director')='director' AND d.ativo=1 ${w} GROUP BY c.id ORDER BY r.nome, c.nome`).all()).results;
    const m = await metricas(DB, cl.map((c) => c.id), true);
    const pend = Object.fromEntries((await DB.prepare("SELECT clube_id, COUNT(*) n FROM pedidos WHERE estado='pendente' GROUP BY clube_id").all()).results.map((r) => [r.clube_id, r.n]));
    return json(cl.map((c) => ({ ...c, ...m[c.id], pedidos: pend[c.id] || 0 })));
  }

  // ---- pedidos de inclusão/retirada ----
  if (p[0] === 'pedidos') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    if (M === 'GET') {
      const w = u.papel === 'regional' ? 'AND c.regiao_id=' + +u.regiao_id : '';
      return json((await DB.prepare(`SELECT x.*, c.nome clube, r.nome regiao, c.inscritos_oficial, (SELECT COUNT(*) FROM participantes p WHERE p.clube_id=c.id) com_nome FROM pedidos x JOIN clubes c ON c.id=x.clube_id JOIN regioes r ON r.id=c.regiao_id WHERE (x.estado='pendente' OR x.respondido_em > datetime('now','-6 days')) ${w} ORDER BY x.estado='pendente' DESC, x.id DESC LIMIT 200`).all()).results);
    }
    if (!missao) throw new E('Só a Missão responde a pedidos', 403);
    const x = await DB.prepare("SELECT * FROM pedidos WHERE id=? AND estado='pendente'").bind(+p[1]).first();
    if (!x) throw new E('Pedido não encontrado ou já respondido');
    const b = await body(), aceitar = b.acao === 'aceitar';
    const st = [DB.prepare("UPDATE pedidos SET estado=?, resposta=?, respondido_em=datetime('now','+1 hour') WHERE id=?").bind(aceitar ? 'aceite' : 'recusado', String(b.resposta || '').slice(0, 300), x.id)];
    if (aceitar && x.tipo === 'incluir') st.push(insParticipante(DB, x.clube_id, x), sobeOficial(DB, x.clube_id));
    if (aceitar && x.tipo === 'retirar') st.push(...delParticipante(DB, x.clube_id, x.participante_id), desceOficial(DB, x.clube_id));
    await DB.batch(st);
    return json({ ok: true });
  }

  // ---- DOCUMENTOS da Missão / Região para os clubes ----
  if (p[0] === 'documentos') {
    const PARTE = 524288, MAX = 20 * 1024 * 1024;
    const vis = (d) => missao || d.alvo === 'todos' || d.regiao_id === u.regiao_id;
    if (M === 'GET' && !p[1]) {
      const ls = (await DB.prepare('SELECT d.id, d.titulo, d.descricao, d.ficheiro, d.tipo, d.tamanho, d.partes, d.alvo, d.regiao_id, d.autor_id, d.autor_nome, d.criado_em, r.nome regiao FROM documentos d LEFT JOIN regioes r ON r.id=d.regiao_id WHERE d.completo=1 ORDER BY d.id DESC').all()).results;
      return json(ls.filter(vis));
    }
    const d = p[1] ? await DB.prepare('SELECT * FROM documentos WHERE id=?').bind(+p[1]).first() : null;
    if (p[1] && (!d || !vis(d))) throw new E('Documento não encontrado', 404);
    if (M === 'GET' && p[2] === 'parte') {
      const r = await DB.prepare('SELECT dados FROM documento_partes WHERE doc_id=? AND n=?').bind(d.id, +p[3]).first();
      if (!r) throw new E('Parte em falta', 404);
      const v = r.dados, bytes = v instanceof ArrayBuffer ? new Uint8Array(v) : Array.isArray(v) ? Uint8Array.from(v) : v;
      return new Response(bytes, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'private, max-age=86400' } });
    }
    if (u.papel === 'director') throw new E('Só a Missão e as Regiões publicam documentos', 403);
    if (M === 'POST' && !p[1]) {
      const b = await body(), titulo = String(b.titulo || '').trim().slice(0, 150), ficheiro = String(b.ficheiro || '').trim().slice(0, 150), tam = +b.tamanho || 0;
      if (!titulo || !ficheiro) throw new E('Indique o título e escolha o ficheiro');
      if (tam <= 0 || tam > MAX) throw new E('O ficheiro tem de ter até 20 MB');
      let alvo = b.alvo === 'regiao' ? 'regiao' : 'todos', rid = alvo === 'regiao' ? +b.regiao_id || null : null;
      if (u.papel === 'regional') { alvo = 'regiao'; rid = u.regiao_id; }
      if (alvo === 'regiao' && !rid) throw new E('Escolha a região');
      const r = await DB.prepare('INSERT INTO documentos (titulo,descricao,ficheiro,tipo,tamanho,partes,alvo,regiao_id,autor_id,autor_nome) VALUES (?,?,?,?,?,?,?,?,?,?)')
        .bind(titulo, String(b.descricao || '').slice(0, 500), ficheiro, String(b.tipo || 'application/octet-stream').slice(0, 100), tam, Math.ceil(tam / PARTE), alvo, rid, u.id, u.nome).run();
      return json({ id: r.meta.last_row_id, parte: PARTE });
    }
    if (!missao && d.autor_id !== u.id) throw new E('Só pode alterar os seus documentos', 403);
    if (M === 'PUT' && p[2] === 'parte') {
      const n = +p[3]; if (!(n >= 0 && n < d.partes)) throw new E('Parte inválida');
      const buf = new Uint8Array(await req.arrayBuffer()); if (!buf.length || buf.length > PARTE) throw new E('Parte com tamanho inválido');
      await DB.prepare('INSERT OR REPLACE INTO documento_partes (doc_id,n,dados) VALUES (?,?,?)').bind(d.id, n, buf).run();
      const c = await DB.prepare('SELECT COUNT(*) n FROM documento_partes WHERE doc_id=?').bind(d.id).first();
      if (c.n === d.partes) await DB.prepare('UPDATE documentos SET completo=1 WHERE id=?').bind(d.id).run();
      return json({ ok: true, completo: c.n === d.partes });
    }
    if (M === 'DELETE') { await DB.batch([DB.prepare('DELETE FROM documento_partes WHERE doc_id=?').bind(d.id), DB.prepare('DELETE FROM documentos WHERE id=?').bind(d.id)]); return json({ ok: true }); }
  }

  // ---- AVISOS aos directores (Missão / Região) ----
  // ---- ANÚNCIOS EM DESTAQUE (ecrã grande ao abrir a app) ----
  if (p[0] === 'destaques') {
    const agora = "datetime('now','+1 hour')";
    if (M === 'GET' && p[1] === 'ativos') {
      const r = (await DB.prepare(`SELECT * FROM destaques WHERE ativo=1 AND (inicio IS NULL OR inicio <= ${agora}) AND (fim IS NULL OR fim >= ${agora}) ORDER BY id DESC`).all()).results;
      const fx = r.filter((d) => d.alvo === 'todos' || (d.alvo === 'directores' && u.papel === 'director') || (d.alvo === 'regionais' && u.papel === 'regional') || (d.alvo === 'regiao' && u.regiao_id === d.regiao_id) || (missao && d.criado_por !== 'Sistema'));
      const v = await vagasDesafio(DB, u).catch(() => null), fim = (env && env.DESAFIO_FIM) || DESAFIO_FIM, ja = desafioFechou(env);
      if (v && v.livres > 0 && Date.now() < Date.parse('2026-12-21T22:59:00Z')) {
        const reg = u.papel === 'regional';
        if (reg && !ja) fx.unshift({ id: 'dsf', vivo: 1, emoji: '🏆', cor: 'roxo', titulo: 'Desafio entre Missões: indique já!', texto: `A sua região ainda tem ${v.livres} vaga(s) por preencher. Quando o tempo acabar, as vagas que sobrarem passam para os directores.`, contagem_ate: fim, botao: 'Indicar agora', rota: 'desafio', vagas: v.provas });
        if (!reg && !ja) fx.unshift({ id: 'dsf', vivo: 1, emoji: '🏆', cor: 'azul', titulo: 'Desafio entre Missões: vagas da sua região', texto: 'O regional está a indicar os participantes. Quando o tempo acabar, as vagas que sobrarem abrem para os directores, por ordem de chegada. Acompanhe aqui em tempo real!', contagem_ate: fim, botao: 'Ver o Desafio', rota: 'desafio', vagas: v.provas });
        if (!reg && ja) fx.unshift({ id: 'dsf', vivo: 1, emoji: '🔥', cor: 'laranja', titulo: 'Vagas abertas no Desafio!', texto: 'Indique já desbravadores do seu clube com transporte pago. É por ordem de chegada!', botao: 'Indicar agora', rota: 'desafio', vagas: v.provas });
      }
      return json(fx);;
    }
    if (!missao) throw new E('Só a Missão', 403);
    if (M === 'GET') return json((await DB.prepare('SELECT d.*, r.nome regiao FROM destaques d LEFT JOIN regioes r ON r.id=d.regiao_id ORDER BY d.id DESC').all()).results);
    if (M === 'DELETE') { await DB.prepare('DELETE FROM destaques WHERE id=?').bind(+p[1]).run(); return json({ ok: true }); }
    if (M === 'POST') {
      const b = await body(), T = (x, n) => String(x || '').trim().slice(0, n), dtl = (x) => (x ? String(x).replace('T', ' ').slice(0, 16) + ':00' : null);
      if (p[1] && b.so_ativo !== undefined) { await DB.prepare('UPDATE destaques SET ativo=? WHERE id=?').bind(b.so_ativo ? 1 : 0, +p[1]).run(); return json({ ok: true }); }
      if (!T(b.titulo, 1)) throw new E('Indique o título');
      const alvo = ['todos', 'directores', 'regionais', 'regiao'].includes(b.alvo) ? b.alvo : 'todos';
      const v = [T(b.titulo, 90), T(b.texto, 400), T(b.emoji, 8) || '📢', T(b.cor, 20) || 'laranja', T(b.botao, 40), T(b.rota, 40), b.contagem_ate ? T(b.contagem_ate, 30) : null, dtl(b.inicio), dtl(b.fim), alvo, alvo === 'regiao' ? +b.regiao_id || null : null];
      if (p[1]) await DB.prepare('UPDATE destaques SET titulo=?,texto=?,emoji=?,cor=?,botao=?,rota=?,contagem_ate=?,inicio=?,fim=?,alvo=?,regiao_id=? WHERE id=?').bind(...v, +p[1]).run();
      else await DB.prepare('INSERT INTO destaques (titulo,texto,emoji,cor,botao,rota,contagem_ate,inicio,fim,alvo,regiao_id,criado_por) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)').bind(...v, u.nome).run();
      return json({ ok: true });
    }
  }
  if (p[0] === 'avisos') {
    if (M === 'GET') {
      if (u.papel === 'director') {
        return json((await DB.prepare(`SELECT a.*, (SELECT lido_em FROM avisos_lidos l WHERE l.aviso_id=a.id AND l.user_id=?) lido_em FROM avisos a
          WHERE (a.alvo='todos' OR (a.alvo='regiao' AND a.regiao_id=?) OR (a.alvo='clube' AND a.clube_id=?)) AND (a.publicar_em IS NULL OR a.publicar_em <= datetime('now','+1 hour')) ORDER BY COALESCE(a.publicar_em, a.criado_em) DESC LIMIT 100`).bind(u.id, u.regiao_id, u.clube_id).all()).results);
      }
      const w = u.papel === 'regional' ? `WHERE (a.alvo='todos' OR (a.alvo='regiao' AND a.regiao_id=${+u.regiao_id}) OR (a.alvo='clube' AND a.clube_id IN (SELECT id FROM clubes WHERE regiao_id=${+u.regiao_id}))) AND (a.publicar_em IS NULL OR a.publicar_em <= datetime('now','+1 hour'))` : '';
      const av = (await DB.prepare(`SELECT a.*, r.nome regiao, c.nome clube FROM avisos a LEFT JOIN regioes r ON r.id=a.regiao_id LEFT JOIN clubes c ON c.id=a.clube_id ${w} ORDER BY COALESCE(a.publicar_em, a.criado_em) DESC LIMIT 150`).all()).results;
      const dirs = (await DB.prepare("SELECT u.id, u.nome, u.telefone, u.regiao_id, u.clube_id, c.nome clube FROM utilizadores u JOIN clubes c ON c.id=u.clube_id WHERE u.papel='director' AND COALESCE(u.funcao,'director')='director' AND u.ativo=1").all()).results;
      const lidos = (await DB.prepare('SELECT aviso_id, user_id FROM avisos_lidos').all()).results;
      return json(av.map((a) => {
        let d = dirs.filter((x) => a.alvo === 'todos' || (a.alvo === 'regiao' && x.regiao_id === a.regiao_id) || (a.alvo === 'clube' && x.clube_id === a.clube_id));
        if (u.papel === 'regional') d = d.filter((x) => x.regiao_id === u.regiao_id);
        const L = new Set(lidos.filter((l) => l.aviso_id === a.id).map((l) => l.user_id));
        return { ...a, destinatarios: d.length, lidos: d.filter((x) => L.has(x.id)).length, por_ler: d.filter((x) => !L.has(x.id)).map((x) => ({ nome: x.nome, telefone: x.telefone, clube: x.clube })) };
      }));
    }
    if (M === 'POST' && p[2] === 'lido') { await DB.prepare('INSERT OR IGNORE INTO avisos_lidos (aviso_id,user_id) VALUES (?,?)').bind(+p[1], u.id).run(); return json({ ok: true }); }
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    if (M === 'POST') {
      const b = await body(), titulo = String(b.titulo || '').trim().slice(0, 120), texto = String(b.texto || '').trim().slice(0, 3000);
      if (!titulo) throw new E('Indique o título');
      let alvo = ['todos', 'regiao', 'clube'].includes(b.alvo) ? b.alvo : 'todos', rid = null, cid = null;
      if (alvo === 'clube') { const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+b.clube_id).first(); if (!c) throw new E('Escolha o clube'); cid = c.id; rid = c.regiao_id; }
      if (alvo === 'regiao') { rid = +b.regiao_id; if (!rid) throw new E('Escolha a região'); }
      if (u.papel === 'regional') { if (alvo === 'todos') { alvo = 'regiao'; rid = u.regiao_id; } if (rid !== u.regiao_id) throw new E('Só pode enviar para a sua região', 403); }
      // agendar (hora de Luanda) e/ou repetir todos os dias até uma data
      const q = String(b.quando || '').replace('T', ' ').slice(0, 16), ate = String(b.repetir_ate || '').slice(0, 10);
      if (q && !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(q)) throw new E('Data/hora de publicação inválida');
      const datas = [];
      if (ate) {
        if (!q) throw new E('Para repetir, indique o dia e a hora da primeira publicação');
        let d = new Date(q.slice(0, 10) + 'T00:00:00Z'); const fim = new Date(ate + 'T00:00:00Z');
        while (d <= fim && datas.length < 31) { datas.push(d.toISOString().slice(0, 10) + ' ' + q.slice(11) + ':00'); d = new Date(d.getTime() + 864e5); }
        if (!datas.length) throw new E('A data final tem de ser depois da primeira publicação');
      } else datas.push(q ? q + ':00' : null);
      const grupo = datas.length > 1 ? rnd(4) : null;
      await DB.batch(datas.map((pe) => DB.prepare('INSERT INTO avisos (autor_id,autor_nome,alvo,regiao_id,clube_id,titulo,texto,publicar_em,grupo) VALUES (?,?,?,?,?,?,?,?,?)').bind(u.id, u.nome, alvo, rid, cid, titulo, texto, pe, grupo)));
      return json({ ok: true, n: datas.length });
    }
    if (M === 'DELETE') {
      const a = await DB.prepare('SELECT * FROM avisos WHERE id=?').bind(+p[1]).first();
      if (!a) throw new E('Aviso não encontrado', 404);
      if (!missao && a.autor_id !== u.id) throw new E('Só pode apagar os seus avisos', 403);
      if (url.searchParams.get('grupo') && a.grupo) {
        await DB.batch([DB.prepare("DELETE FROM avisos_lidos WHERE aviso_id IN (SELECT id FROM avisos WHERE grupo=? AND (id=? OR publicar_em > datetime('now','+1 hour')))").bind(a.grupo, a.id),
          DB.prepare("DELETE FROM avisos WHERE grupo=? AND (id=? OR publicar_em > datetime('now','+1 hour'))").bind(a.grupo, a.id)]);
        return json({ ok: true });
      }
      await DB.batch([DB.prepare('DELETE FROM avisos_lidos WHERE aviso_id=?').bind(a.id), DB.prepare('DELETE FROM avisos WHERE id=?').bind(a.id)]);
      return json({ ok: true });
    }
  }

  // ---- SECRETARIA: casos a seguir (Missão gere; Regional consulta a sua região) ----
  if (p[0] === 'secretaria' || p[0] === 'casos') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    const wr = u.papel === 'regional' ? 'WHERE c.regiao_id=' + +u.regiao_id : '';
    if (p[0] === 'secretaria' && M === 'GET') {
      const cl = (await DB.prepare(`SELECT c.id, c.nome, c.inscritos_oficial, c.regiao_id, r.nome regiao, d.id dir_id, COALESCE(d.nome, c.contacto_nome) dir_nome, COALESCE(d.telefone, c.contacto_tel) dir_tel FROM clubes c JOIN regioes r ON r.id=c.regiao_id
        LEFT JOIN utilizadores d ON d.clube_id=c.id AND d.papel='director' AND COALESCE(d.funcao,'director')='director' AND d.ativo=1 ${wr} GROUP BY c.id`).all()).results;
      const m = await metricas(DB, cl.map((c) => c.id), true);
      const avent = Object.fromEntries((await DB.prepare("SELECT clube_id, COUNT(*) n FROM participantes WHERE obs LIKE '%Aventureiro%' GROUP BY clube_id").all()).results.map((r) => [r.clube_id, r.n]));
      const pend = Object.fromEntries((await DB.prepare("SELECT clube_id, COUNT(*) n FROM pedidos WHERE estado='pendente' GROUP BY clube_id").all()).results.map((r) => [r.clube_id, r.n]));
      const casos = (await DB.prepare(`SELECT k.*, c.nome clube, r.nome regiao, c.regiao_id, (SELECT COUNT(*) FROM caso_notas n WHERE n.caso_id=k.id) notas
        FROM casos k LEFT JOIN clubes c ON c.id=k.clube_id LEFT JOIN regioes r ON r.id=c.regiao_id ${wr ? wr.replace('WHERE', 'WHERE (') + ' OR k.clube_id IS NULL)' : ''}
        ${wr ? 'AND' : 'WHERE'} (k.estado<>'Resolvido' OR k.resolvido_em > datetime('now','-14 days')) ORDER BY k.estado='Resolvido', k.prioridade='Alta' DESC, k.id DESC`).all()).results;
      const abertos = new Set(casos.filter((k) => k.estado !== 'Resolvido').map((k) => k.clube_id + '|' + k.tipo));
      // sugestões dispensadas pela Missão não voltam a aparecer
      for (const x of (await DB.prepare('SELECT clube_id, tipo FROM sug_dispensadas').all().catch(() => ({ results: [] }))).results) abertos.add(x.clube_id + '|' + x.tipo);
      const fx = fechado(env);
      const sug = [];
      const add = (c, tipo, titulo, prioridade) => { if (!abertos.has(c.id + '|' + tipo)) sug.push({ clube_id: c.id, clube: c.nome, regiao: c.regiao, dir_nome: c.dir_nome, dir_tel: c.dir_tel, tipo, titulo, prioridade }); };
      for (const c of cl) {
        const x = m[c.id];
        if (c.inscritos_oficial != null && x.n < c.inscritos_oficial) add(c, 'lista', x.n ? `Lista incompleta: faltam ${c.inscritos_oficial - x.n} nomes (oficial ${c.inscritos_oficial}, com nome ${x.n})` : `Sem lista nominal: ${c.inscritos_oficial} inscritos sem nomes`, 'Alta');
        if (c.inscritos_oficial != null && x.n > c.inscritos_oficial) add(c, 'lista', `Mais nomes do que inscritos oficiais (${x.n} para ${c.inscritos_oficial})`, 'Normal');
        if (x.n && !x.dir) add(c, 'adultos', `Sem adultos inscritos (${x.dbv} desbravadores)`, 'Alta');
        else if (x.dir && x.dbv / x.dir > 8) add(c, 'adultos', `Poucos adultos: ${x.dbv} desbravadores para ${x.dir} adultos`, 'Normal');
        if (!c.dir_id) add(c, 'acesso', 'Director ainda sem acesso à app', 'Normal');
        if (avent[c.id]) add(c, 'aventureiros', `${avent[c.id]} inscrito(s) como Aventureiro: confirmar se podem participar`, 'Normal');
        if (pend[c.id]) add(c, 'pedidos', `${pend[c.id]} pedido(s) de inclusão/retirada por responder`, 'Alta');
        if (!fx && x.rem_pend) add(c, 'pagamentos', `Transporte reportado pelo clube à espera de validação (${x.transp_rep} pessoa(s))`, 'Alta');
        if (!fx && x.alertas.some((a) => a.includes('por pagar'))) add(c, 'pagamentos', `${x.n - x.pagos} acampante(s) com pagamentos em falta após o prazo`, 'Alta');
      }
      const ordem = { Alta: 0, Normal: 1 };
      sug.sort((a, b) => ordem[a.prioridade] - ordem[b.prioridade] || a.regiao.localeCompare(b.regiao));
      const tp = missao ? (await DB.prepare('SELECT COUNT(*) n FROM participantes WHERE COALESCE(desistiu,0)=0 AND pago_transporte=1 AND COALESCE(transp_validado,0)=0').first()).n : 0;
      return json({ transp_pend: tp, casos, sugestoes: sug, oficiais: cl.filter((c) => c.inscritos_oficial != null).length, clubes: cl.length });
    }
    if (p[0] === 'casos' && p[1] === 'dispensar') {
      if (!missao) throw new E('Só a Missão', 403);
      const L = ((await body()).itens || []).slice(0, 500).filter((x) => x && x.clube_id && x.tipo);
      if (L.length) await DB.batch(L.map((x) => DB.prepare("INSERT OR IGNORE INTO sug_dispensadas (clube_id, tipo, por) VALUES (?,?,?)").bind(+x.clube_id, String(x.tipo).slice(0, 30), u.nome)));
      req._log && (req._log.txt = `dispensou ${L.length} sugestão(ões) na Secretaria`);
      return json({ ok: true, n: L.length });
    }
    if (p[0] === 'casos') {
      if (M === 'GET' && p[1]) {
        const k = await DB.prepare(`SELECT k.*, c.nome clube, c.regiao_id, r.nome regiao, COALESCE(d.nome, c.contacto_nome) dir_nome, COALESCE(d.telefone, c.contacto_tel) dir_tel FROM casos k LEFT JOIN clubes c ON c.id=k.clube_id LEFT JOIN regioes r ON r.id=c.regiao_id
          LEFT JOIN utilizadores d ON d.clube_id=c.id AND d.papel='director' AND COALESCE(d.funcao,'director')='director' AND d.ativo=1 WHERE k.id=?`).bind(+p[1]).first();
        if (!k || (u.papel === 'regional' && k.regiao_id !== u.regiao_id)) throw new E('Caso não encontrado', 404);
        return json({ ...k, notas: (await DB.prepare('SELECT * FROM caso_notas WHERE caso_id=? ORDER BY id').bind(k.id).all()).results });
      }
      if (!missao) throw new E('Só a Secretaria da Missão altera os casos', 403);
      const b = await body();
      if (M === 'POST' && !p[1]) {
        const titulo = String(b.titulo || '').trim().slice(0, 200); if (!titulo) throw new E('Indique o assunto');
        const r = await DB.prepare('INSERT INTO casos (clube_id,tipo,titulo,descricao,prioridade,responsavel) VALUES (?,?,?,?,?,?)')
          .bind(b.clube_id ? +b.clube_id : null, String(b.tipo || 'outro').slice(0, 30), titulo, String(b.descricao || '').slice(0, 2000), b.prioridade === 'Alta' ? 'Alta' : 'Normal', String(b.responsavel || '').slice(0, 80)).run();
        return json({ id: r.meta.last_row_id });
      }
      if (M === 'POST' && p[2] === 'notas') {
        const t = String(b.texto || '').trim().slice(0, 2000); if (!t) throw new E('Escreva a nota');
        await DB.batch([DB.prepare('INSERT INTO caso_notas (caso_id,autor,texto) VALUES (?,?,?)').bind(+p[1], u.nome, t), DB.prepare("UPDATE casos SET atualizado_em=datetime('now','+1 hour') WHERE id=?").bind(+p[1])]);
        return json({ ok: true });
      }
      if (M === 'PUT') {
        const k = await DB.prepare('SELECT * FROM casos WHERE id=?').bind(+p[1]).first(); if (!k) throw new E('Caso não encontrado', 404);
        const estado = ['Aberto', 'Em curso', 'Resolvido'].includes(b.estado) ? b.estado : k.estado;
        const st = [DB.prepare(`UPDATE casos SET estado=?, prioridade=?, responsavel=?, atualizado_em=datetime('now','+1 hour'), resolvido_em=${estado === 'Resolvido' ? "COALESCE(resolvido_em, datetime('now','+1 hour'))" : 'NULL'} WHERE id=?`)
          .bind(estado, b.prioridade === 'Alta' || b.prioridade === 'Normal' ? b.prioridade : k.prioridade, b.responsavel !== undefined ? String(b.responsavel).slice(0, 80) : k.responsavel, k.id)];
        if (estado !== k.estado) st.push(DB.prepare('INSERT INTO caso_notas (caso_id,autor,texto) VALUES (?,?,?)').bind(k.id, u.nome, `Estado: ${k.estado} → ${estado}`));
        await DB.batch(st); return json({ ok: true });
      }
      if (M === 'DELETE') { await DB.batch([DB.prepare('DELETE FROM caso_notas WHERE caso_id=?').bind(+p[1]), DB.prepare('DELETE FROM casos WHERE id=?').bind(+p[1])]); return json({ ok: true }); }
    }
  }

  // ---- CASOS DE TRANSPORTE (só Missão): resolver pendentes e correcções sem SQL ----
  if (p[0] === 'embarque') { // v5.15: polo de recolha, autocarros e controlo de embarque (QR ou lista)
    const SAUDE = { Desbravador: ['enc_nome', 'enc_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes'], 'Direção': FICHA_OBRIG_DIR };
    const ROT = { enc_nome: 'Nome do encarregado', enc_tel: 'Telefone do encarregado', emerg_nome: 'Contacto de emergência (nome)', emerg_tel: 'Contacto de emergência (telefone)', tipo_sangue: 'Tipo de sangue', alergias: 'Alergias', medicacao: 'Medicação', condicoes: 'Condições de saúde' };
    const chk = async (id) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('campori26:' + id)))].slice(0, 3).map((b) => b.toString(16).padStart(2, '0')).join('');
    const codigo = async (id) => `CMP-${id}-${await chk(id)}`;
    const SEL = `SELECT p.id, p.nome, p.categoria, p.clube_id, COALESCE(p.transp_validado,0) transp, p.ficha_medica, p.autorizacao, COALESCE(p.desistiu,0) desistiu, c.nome clube, c.regiao_id, r.nome regiao,
      e.autocarro_id, COALESCE(e.embarcou,0) embarcou, e.em, e.por_nome, a.polo, a.transportadora, a.tipo, a.lugares, a.contactos
      FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id LEFT JOIN embarque e ON e.participante_id=p.id LEFT JOIN autocarros a ON a.id=e.autocarro_id`;
    const falta = (x) => [...(x.transp ? [] : ['transporte']), ...(x.ficha_medica ? [] : ['ficha']), ...(x.categoria === 'Desbravador' && !x.autorizacao ? ['autorizacao'] : [])];
    const leve = (x) => ({ id: x.id, nome: x.nome, categoria: x.categoria, clube: x.clube, regiao: x.regiao, autocarro_id: x.autocarro_id, polo: x.polo, transportadora: x.transportadora, tipo: x.tipo, embarcou: x.embarcou, em: x.em, por_nome: x.por_nome,
      transporte: !!x.transp, ficha: !!x.ficha_medica, autorizacao: x.categoria === 'Desbravador' ? !!x.autorizacao : null, falta: falta(x), desistiu: x.desistiu });
    // director: polo de recolha, autocarros dos membros e códigos QR
    if (p[1] === 'clube' && M === 'GET') {
      const cid = u.papel === 'director' ? u.clube_id : +url.searchParams.get('c');
      if (!cid) throw new E('Clube em falta');
      if (u.papel === 'regional' && !(await DB.prepare('SELECT 1 FROM clubes WHERE id=? AND regiao_id=?').bind(cid, u.regiao_id).first())) throw new E('Sem acesso a este clube', 403);
      const ls = (await DB.prepare(SEL + ' WHERE p.clube_id=? AND COALESCE(p.desistiu,0)=0 ORDER BY e.autocarro_id IS NULL, e.autocarro_id, (p.categoria<>\'Desbravador\'), p.nome').bind(cid).all()).results;
      const polos = {}; for (const x of ls) if (x.autocarro_id) { const k = x.polo; (polos[k] ||= { polo: k, contactos: x.contactos, autocarros: {} }).autocarros[x.autocarro_id] ||= { id: x.autocarro_id, transportadora: x.transportadora, tipo: x.tipo, lugares: x.lugares, n: 0 }; polos[k].autocarros[x.autocarro_id].n++; }
      return json({ polos: Object.values(polos).map((q) => ({ ...q, autocarros: Object.values(q.autocarros) })), membros: await Promise.all(ls.map(async (x) => ({ ...leve(x), qr: await codigo(x.id) }))) });
    }
    if (!missao && u.papel !== 'regional') throw new E('Só os regionais e a Missão fazem o controlo de embarque', 403);
    if (p[1] === 'autocarros' && M === 'GET') {
      const w = missao ? '' : 'WHERE a.regiao=(SELECT nome FROM regioes WHERE id=' + +u.regiao_id + ')';
      return json((await DB.prepare(`SELECT a.*, COUNT(p.id) n, SUM(COALESCE(e.embarcou,0)) embarcados FROM autocarros a LEFT JOIN embarque e ON e.autocarro_id=a.id LEFT JOIN participantes p ON p.id=e.participante_id AND COALESCE(p.desistiu,0)=0 ${w} GROUP BY a.id ORDER BY a.ordem`).all()).results);
    }
    if (p[1] === 'autocarro' && M === 'GET') {
      const a = await DB.prepare('SELECT * FROM autocarros WHERE id=?').bind(p[2]).first();
      if (!a) throw new E('Autocarro não encontrado', 404);
      const ls = (await DB.prepare(SEL + " WHERE e.autocarro_id=? AND COALESCE(p.desistiu,0)=0 ORDER BY c.nome, (p.categoria<>'Desbravador'), p.nome").bind(a.id).all()).results;
      return json({ autocarro: a, membros: ls.map(leve) });
    }
    if (p[1] === 'procurar' && M === 'GET') {
      const q = String(url.searchParams.get('q') || '').trim();
      if (q.length < 2) return json([]);
      return json((await DB.prepare(SEL + ' WHERE p.nome LIKE ? AND COALESCE(p.desistiu,0)=0 ORDER BY p.nome LIMIT 30').bind('%' + q.replace(/[%_]/g, '') + '%').all()).results.map(leve));
    }
    if (p[1] === 'p') {
      // aceita o código do cartão (CMP-id-xxxxxx) ou o id (quando se escolhe na lista)
      const cod = String(decodeURIComponent(p[2] || '')).trim(), m = cod.match(/^CMP-(\d+)-([0-9a-f]{6})$/i);
      const id = m ? +m[1] : /^\d+$/.test(cod) ? +cod : 0;
      if (!id || (m && m[2].toLowerCase() !== await chk(id))) throw new E('Código QR inválido: não é um cartão do Campori.');
      const x = await DB.prepare(SEL + ' WHERE p.id=?').bind(id).first();
      if (!x) throw new E('Acampante não encontrado', 404);
      const f = await DB.prepare('SELECT dados FROM fichas WHERE participante_id=?').bind(id).first(), d = JSON.parse(f?.dados || '{}');
      const campos = x.ficha_medica ? [] : (SAUDE[x.categoria] || SAUDE['Direção']).filter((k) => !d[k]).map((k) => ({ k, l: ROT[k] || k }));
      if (M === 'GET') {
        const auto = missao ? (await DB.prepare('SELECT id, polo, transportadora, tipo, lugares, regiao FROM autocarros ORDER BY ordem').all()).results
          : (await DB.prepare('SELECT id, polo, transportadora, tipo, lugares, regiao FROM autocarros WHERE regiao=? OR regiao=(SELECT nome FROM regioes WHERE id=?) ORDER BY ordem').bind(x.regiao, u.regiao_id).all()).results;
        return json({ ...leve(x), campos_ficha: campos, outra_regiao: u.papel === 'regional' && x.regiao_id !== u.regiao_id, autocarros: auto });
      }
      if (x.desistiu) throw new E(x.nome + ' desistiu do Campori.');
      // completar documentos na hora (o regional só escreve os campos em falta; nunca lê os dados de saúde)
      if (p[3] === 'docs' && M === 'POST') {
        const b = await body(), n = { ...d };
        for (const c of campos) if (b.dados && String(b.dados[c.k] || '').trim()) n[c.k] = String(b.dados[c.k]).trim().slice(0, 300);
        if (+b.autorizacao && x.categoria === 'Desbravador') n.autorizacao_entregue = 'Sim';
        const saude = (SAUDE[x.categoria] || SAUDE['Direção']).every((k) => n[k]);
        const obrig = x.categoria === 'Desbravador' ? FICHA_OBRIG_DBV : FICHA_OBRIG_DIR;
        const completa = obrig.every((k) => n[k]) && (x.categoria !== 'Desbravador' || n.autorizacao_entregue === 'Sim') ? 1 : 0;
        await DB.batch([
          DB.prepare(`INSERT INTO fichas (participante_id,clube_id,dados,completa,atualizado_por) VALUES (?,?,?,?,?) ON CONFLICT(participante_id) DO UPDATE SET dados=excluded.dados, completa=excluded.completa, atualizado_por=excluded.atualizado_por, atualizado_em=datetime('now','+1 hour')`).bind(id, x.clube_id, JSON.stringify(n), completa, u.nome + ' (embarque)'),
          DB.prepare('UPDATE participantes SET ficha_medica=?, autorizacao=? WHERE id=?').bind(saude || x.ficha_medica ? 1 : 0, n.autorizacao_entregue === 'Sim' ? 1 : x.autorizacao || 0, id)]);
        req._log = { u, txt: 'completou documentos no embarque de ' + x.nome };
        return json({ ok: true, ficha: !!(saude || x.ficha_medica), faltam: campos.filter((c) => !n[c.k]).map((c) => c.l) });
      }
      if (!p[3] && M === 'POST') {
        if (x.embarcou) { req._log = null; return json({ ja: true, em: x.em, por_nome: x.por_nome, autocarro_id: x.autocarro_id }); }
        if (SEM_TRANSPORTE.includes(x.regiao)) throw new E('A região ' + x.regiao + ' não usa estes autocarros.');
        const fl = falta(x);
        if (fl.length) throw new E('Não pode embarcar. Falta: ' + fl.map((k) => ({ transporte: 'transporte pago', ficha: 'ficha médica', autorizacao: 'autorização dos pais' })[k]).join(', ') + '.');
        const b = await body(), aid = x.autocarro_id || String(b.autocarro_id || '');
        if (!aid || !(await DB.prepare('SELECT 1 FROM autocarros WHERE id=?').bind(aid).first())) throw new E('Escolha o autocarro.');
        await DB.prepare(`INSERT INTO embarque (participante_id,autocarro_id,embarcou,em,por_id,por_nome) VALUES (?,?,1,datetime('now','+1 hour'),?,?) ON CONFLICT(participante_id) DO UPDATE SET autocarro_id=excluded.autocarro_id, embarcou=1, em=excluded.em, por_id=excluded.por_id, por_nome=excluded.por_nome`).bind(id, aid, u.id, u.nome).run();
        req._log = { u, txt: 'marcou o embarque de ' + x.nome + ' (' + aid + ')' };
        return json({ ok: true, autocarro_id: aid });
      }
      if (!p[3] && M === 'DELETE') {
        await DB.prepare("UPDATE embarque SET embarcou=0, em=NULL, por_id=NULL, por_nome=NULL WHERE participante_id=?").bind(id).run();
        req._log = { u, txt: 'desfez o embarque de ' + x.nome };
        return json({ ok: true });
      }
    }
    throw new E('Pedido inválido');
  }
  if (p[0] === 'investidura') { // candidatos à investidura em Dupla Liderança (registados pelos regionais, aprovados pela Missão)
    const ehReg = u.papel === 'regional' && !u.convidada;
    if (!missao && !ehReg) throw new E('Só a Missão e os regionais', 403);
    const PAG = ['pago', 'nao'], NIV = ['Júnior · Desbravador', 'Júnior · Aventureiro', 'Sénior'];
    const linha = (id) => DB.prepare('SELECT * FROM investidura WHERE id=?').bind(id).first();
    const daMinha = (x) => missao || x.regiao_id === u.regiao_id;
    const clubeOk = async (id) => { const c = await DB.prepare('SELECT id, nome, regiao_id FROM clubes WHERE id=?').bind(+id).first(); if (!c) throw new E('Escolha o clube'); if (!missao && c.regiao_id !== u.regiao_id) throw new E('Este clube não é da sua região', 403); return c; };
    if (M === 'GET' && p[1] === 'clube' && p[2]) { // inscritos do clube, com a situação no Campori
      const c = await clubeOk(p[2]);
      return json((await DB.prepare(`SELECT p.id, p.nome, p.categoria, COALESCE(p.desistiu,0) desistiu, p.pago_inscricao, p.pago_transporte, p.transp_validado,
        EXISTS(SELECT 1 FROM investidura i WHERE i.participante_id=p.id) ja FROM participantes p WHERE p.clube_id=? ORDER BY p.nome`).bind(c.id).all()).results);
    }
    if (M === 'GET' && p[1] === 'procurar') {
      const q = String(url.searchParams.get('q') || '').trim(); if (q.length < 3) return json([]);
      return json((await DB.prepare(`SELECT p.id, p.nome, p.categoria, c.nome clube, r.nome regiao, r.id regiao_id,
        EXISTS(SELECT 1 FROM investidura i WHERE i.participante_id=p.id) ja
        FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id
        WHERE COALESCE(p.desistiu,0)=0 AND (p.nome LIKE ? OR c.nome LIKE ?) ${missao ? '' : 'AND r.id=?'} ORDER BY p.nome LIMIT 40`)
        .bind('%' + q + '%', '%' + q + '%', ...(missao ? [] : [u.regiao_id])).all()).results);
    }
    if (M === 'GET') {
      const ls = (await DB.prepare(`SELECT i.*, r.nome regiao, COALESCE(c.nome, c2.nome, i.clube_nome) clube, COALESCE(c.id, c2.id) clube_id, p.categoria,
        p.pago_inscricao, p.pago_transporte, p.transp_validado, COALESCE(p.desistiu,0) desistiu
        FROM investidura i JOIN regioes r ON r.id=i.regiao_id LEFT JOIN participantes p ON p.id=i.participante_id LEFT JOIN clubes c ON c.id=p.clube_id LEFT JOIN clubes c2 ON c2.id=i.clube_id
        ${missao ? '' : 'WHERE i.regiao_id=?'} ORDER BY r.nome, i.nome`).bind(...(missao ? [] : [u.regiao_id])).all()).results;
      return json({ lista: ls, regioes: (await DB.prepare('SELECT id, nome FROM regioes ORDER BY nome').all()).results });
    }
    const b = await body();
    const campos = (x) => {
      const cargo = String(b.cargo ?? x.cargo ?? '').trim().slice(0, 120), pag = b.pagamento ?? x.pagamento ?? 'nao', obs = String(b.obs ?? x.obs ?? '').trim().slice(0, 300);
      const na = b.nivel_atual ?? x.nivel_atual, nd = b.nivel_desejado ?? x.nivel_desejado;
      if (!PAG.includes(pag)) throw new E('Indique se a taxa foi paga');
      if (na === 'Júnior' || nd === 'Júnior') throw new E('No nível Júnior, escolha a especialidade: Desbravador ou Aventureiro');
      if (!NIV.includes(na)) throw new E('Indique o nível de liderança que já tem');
      if (!NIV.includes(nd)) throw new E('Indique o nível de liderança que deseja');
      if (nd === na) throw new E('O nível desejado tem de ser diferente do que já tem');
      return { cargo, pag, obs, na, nd };
    };
    if (M === 'POST' && !p[1]) {
      const f = campos({}); let pid = null, nome, clube = null, rg;
      if (b.participante_id) {
        const pa = await DB.prepare('SELECT p.id, p.nome, c.nome clube, c.regiao_id FROM participantes p JOIN clubes c ON c.id=p.clube_id WHERE p.id=?').bind(+b.participante_id).first();
        if (!pa) throw new E('Pessoa não encontrada', 404);
        if (!missao && pa.regiao_id !== u.regiao_id) throw new E('Esta pessoa não é da sua região', 403);
        if (await DB.prepare('SELECT 1 FROM investidura WHERE participante_id=?').bind(pa.id).first()) throw new E(`${pa.nome} já está na lista de candidatos`);
        pid = pa.id; nome = pa.nome; rg = pa.regiao_id;
      } else {
        nome = limpaNome(b.nome); const c = await clubeOk(b.clube_id); clube = c.id;
        if (nome.length < 5) throw new E('Escreva o nome completo');
        rg = c.regiao_id;
        if (await DB.prepare('SELECT 1 FROM investidura WHERE regiao_id=? AND lower(nome)=lower(?)').bind(rg, nome).first()) throw new E(`${nome} já está na lista desta região`);
      }
      await DB.prepare(`INSERT INTO investidura (regiao_id, participante_id, nome, clube_id, cargo, pagamento, obs, nivel_atual, nivel_desejado, estado, por_id, por_nome) VALUES (?,?,?,?,?,?,?,?,?,'indicado',?,?)`)
        .bind(rg, pid, nome, clube, f.cargo, f.pag, f.obs, f.na, f.nd, u.id, u.nome).run();
      req._log && (req._log.txt = `registou ${nome} como candidato(a) à investidura (Dupla Liderança)`);
      return json({ ok: true });
    }
    const x = p[1] && await linha(+p[1]);
    if (!x || !daMinha(x)) throw new E('Candidato não encontrado', 404);
    if (M === 'PUT' && p[2] === 'decidir') {
      if (!missao) throw new E('Só a Missão aprova', 403);
      if (!['aprovado', 'recusado', 'indicado'].includes(b.estado)) throw new E('Estado inválido');
      await DB.prepare("UPDATE investidura SET estado=?, nota=?, decidido_por=?, decidido_em=datetime('now') WHERE id=?").bind(b.estado, String(b.nota || '').trim().slice(0, 300) || null, u.nome, x.id).run();
      req._log && (req._log.txt = `${b.estado === 'aprovado' ? 'aprovou' : b.estado === 'recusado' ? 'recusou' : 'reabriu'} a candidatura de ${x.nome} (investidura)`);
      return json({ ok: true });
    }
    if (!missao && x.estado === 'aprovado') throw new E('Já foi aprovado pela Missão: peça à Missão para alterar');
    if (M === 'PUT') {
      const f = campos(x), nome = x.participante_id ? x.nome : (b.nome !== undefined ? limpaNome(b.nome) : x.nome);
      if (nome.length < 5) throw new E('Escreva o nome completo');
      const cl = !x.participante_id && b.clube_id ? await clubeOk(b.clube_id) : null;
      await DB.prepare("UPDATE investidura SET nome=?, clube_id=?, regiao_id=?, cargo=?, pagamento=?, obs=?, nivel_atual=?, nivel_desejado=?, estado=CASE WHEN estado='recusado' THEN 'indicado' ELSE estado END WHERE id=?")
        .bind(nome, cl ? cl.id : x.clube_id, cl ? cl.regiao_id : x.regiao_id, f.cargo, f.pag, f.obs, f.na, f.nd, x.id).run();
      return json({ ok: true });
    }
    if (M === 'DELETE') {
      await DB.prepare('DELETE FROM investidura WHERE id=?').bind(x.id).run();
      req._log && (req._log.txt = `tirou ${x.nome} da lista de candidatos à investidura`);
      return json({ ok: true });
    }
  }
  if (p[0] === 'tcasos') {
    if (!missao) throw new E('Só a Missão', 403);
    const pessoa = (id) => DB.prepare('SELECT p.*, c.nome clube, r.nome regiao FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id WHERE p.id=?').bind(id).first();
    if (M === 'GET' && p[1] === 'pendentes') return json((await DB.prepare(`SELECT p.id, p.nome, p.categoria, c.id clube_id, c.nome clube, r.nome regiao FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id
      WHERE COALESCE(p.desistiu,0)=0 AND p.pago_transporte=1 AND COALESCE(p.transp_validado,0)=0 ORDER BY r.nome, c.nome, p.nome`).all()).results);
    if (M === 'GET' && p[1] === 'procurar') {
      const q = String(url.searchParams.get('q') || '').trim(); if (q.length < 3) return json([]);
      return json((await DB.prepare(`SELECT p.id, p.nome, p.categoria, p.desistiu, p.pago_transporte, p.transp_validado, c.nome clube, r.nome regiao FROM participantes p JOIN clubes c ON c.id=p.clube_id JOIN regioes r ON r.id=c.regiao_id
        WHERE p.nome LIKE ? OR c.nome LIKE ? ORDER BY p.nome LIMIT 40`).bind('%' + q + '%', '%' + q + '%').all()).results);
    }
    if (M === 'POST' && p[1] === 'acao') { // validar / não pago, em lote
      const b = await body(), ids = (b.ids || []).map((x) => +x).filter(Boolean).slice(0, 300);
      if (!ids.length) throw new E('Nada seleccionado');
      const sql = b.acao === 'validar' ? 'UPDATE participantes SET pago_transporte=1, transp_validado=1 WHERE id=?'
        : b.acao === 'naopago' ? 'UPDATE participantes SET pago_transporte=0, transp_validado=0, transp_remessa=NULL WHERE id=?' : null;
      if (!sql) throw new E('Acção inválida');
      await DB.batch(ids.map((id) => DB.prepare(sql).bind(id)));
      req._log && (req._log.txt = `${b.acao === 'validar' ? 'validou' : 'marcou como não pago'} o transporte de ${ids.length} pessoa(s)`);
      return json({ ok: true, n: ids.length });
    }
    if (M === 'PUT' && p[1] === 'pessoa' && p[2]) { // correcções de uma pessoa
      const x = await pessoa(+p[2]); if (!x) throw new E('Pessoa não encontrada', 404);
      const b = await body(), set = [], v = [], feito = [];
      if (b.nome !== undefined) { const n = String(b.nome).trim().replace(/\s+/g, ' ').slice(0, 120); if (n.length < 3) throw new E('Nome inválido'); if (n !== x.nome) { set.push('nome=?'); v.push(n); feito.push(`nome ${x.nome} → ${n}`); } }
      if (b.categoria !== undefined) { if (!['Desbravador', 'Direção'].includes(b.categoria)) throw new E('Categoria inválida'); if (b.categoria !== x.categoria) { set.push('categoria=?'); v.push(b.categoria); feito.push('categoria → ' + b.categoria); } }
      if (b.desistiu === 0 && x.desistiu) { set.push('desistiu=0'); feito.push('desistência anulada'); }
      if (b.transp === 'validar') { set.push('pago_transporte=1', 'transp_validado=1'); feito.push('transporte validado'); }
      if (b.transp === 'naopago') { set.push('pago_transporte=0', 'transp_validado=0', 'transp_remessa=NULL'); feito.push('transporte: não pago'); }
      if (!set.length) return json({ ok: true, nada: 1 });
      await DB.prepare(`UPDATE participantes SET ${set.join(', ')} WHERE id=?`).bind(...v, x.id).run();
      req._log && (req._log.txt = `corrigiu ${x.nome} (${x.clube}): ${feito.join('; ')}`);
      return json({ ok: true });
    }
    if (M === 'PUT' && p[1] === 'clube' && p[2]) {
      const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+p[2]).first(); if (!c) throw new E('Clube não encontrado', 404);
      const n = String((await body()).nome || '').trim().replace(/\s+/g, ' ').slice(0, 100); if (n.length < 3) throw new E('Nome inválido');
      if (await DB.prepare('SELECT 1 FROM clubes WHERE nome=? AND id<>? AND regiao_id=?').bind(n, c.id, c.regiao_id).first()) throw new E('Já existe um clube com esse nome nesta região');
      await DB.prepare('UPDATE clubes SET nome=? WHERE id=?').bind(n, c.id).run();
      req._log && (req._log.txt = `mudou o nome do clube ${c.nome} → ${n}`);
      return json({ ok: true });
    }
    throw new E('Pedido inválido', 404);
  }

  // ---- REMESSAS do transporte: lista (Missão/Regional) e validação (Missão) ----
  if (p[0] === 'remessas') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    if (M === 'GET') {
      const w = u.papel === 'regional' ? 'AND c.regiao_id=' + +u.regiao_id : '';
      const rs = (await DB.prepare(`SELECT x.*, c.nome clube, r.nome regiao, COALESCE(d.nome, c.contacto_nome) dir_nome, COALESCE(d.telefone, c.contacto_tel) dir_tel FROM remessas x JOIN clubes c ON c.id=x.clube_id JOIN regioes r ON r.id=c.regiao_id
        LEFT JOIN utilizadores d ON d.clube_id=c.id AND d.papel='director' AND COALESCE(d.funcao,'director')='director' AND d.ativo=1
        WHERE (x.estado='pendente' OR x.validado_em > datetime('now','-30 days')) ${w} GROUP BY x.id ORDER BY x.estado<>'pendente', x.id DESC`).all()).results;
      const ids = rs.filter((x) => x.estado === 'pendente').map((x) => x.id), pes = {};
      for (let i = 0; i < ids.length; i += 80) {
        const b = ids.slice(i, i + 80);
        for (const q of (await DB.prepare(`SELECT id, nome, categoria, transp_remessa FROM participantes WHERE transp_remessa IN (${b.map(() => '?')}) ORDER BY nome`).bind(...b).all()).results) (pes[q.transp_remessa] ||= []).push(q);
      }
      return json(rs.map((x) => ({ ...x, pessoas: pes[x.id] || [] })));
    }
    if (!missao) throw new E('Só a Missão valida', 403);
    if (fechado(env)) throw new E('O prazo terminou a 16/12 às 17h30: os reportes já não podem ser validados nem recusados.');
    const x = await DB.prepare("SELECT * FROM remessas WHERE id=? AND estado='pendente'").bind(+p[1]).first();
    if (!x) throw new E('Remessa não encontrada ou já tratada', 404);
    const b = await body(), nota = String(b.nota || '').trim().slice(0, 300), ev = await DB.prepare('SELECT transporte FROM evento WHERE id=1').first();
    if (b.acao === 'recusar') {
      await DB.batch([DB.prepare('UPDATE participantes SET transp_remessa=NULL WHERE transp_remessa=?').bind(x.id),
        DB.prepare("UPDATE remessas SET estado='recusada', nota=?, validado_por=?, validado_em=datetime('now') WHERE id=?").bind(nota, u.nome, x.id)]);
      return json({ ok: true });
    }
    const fora = (Array.isArray(b.excluir) ? b.excluir : []).map(Number);
    const st = [DB.prepare('UPDATE participantes SET transp_validado=1 WHERE transp_remessa=?').bind(x.id)];
    for (const pid of fora) st.push(DB.prepare('UPDATE participantes SET transp_validado=0, transp_remessa=NULL WHERE id=? AND transp_remessa=?').bind(pid, x.id));
    st.push(DB.prepare("UPDATE remessas SET estado='validada', nota=?, validado_por=?, validado_em=datetime('now'), n_validados=(SELECT COUNT(*) FROM participantes WHERE transp_remessa=? AND transp_validado=1) WHERE id=?").bind(nota, u.nome, x.id, x.id));
    await DB.batch(st);
    const r = await DB.prepare('SELECT n_validados FROM remessas WHERE id=?').bind(x.id).first();
    return json({ ok: true, validados: r.n_validados, valor: r.n_validados * ev.transporte });
  }

  // ---- contacto do director de cada clube ----
  if (p[0] === 'contacto' && M === 'PUT') {
    if (u.papel === 'director') throw new E('Sem permissão', 403);
    const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+p[1]).first();
    if (!c || (u.papel === 'regional' && c.regiao_id !== u.regiao_id)) throw new E('Clube não encontrado', 404);
    const b = await body(), t = tel(b.telefone);
    if (t && !/^9\d{8}$/.test(t)) throw new E('Telefone inválido (9 dígitos, começa por 9)');
    await DB.prepare('UPDATE clubes SET contacto_nome=?, contacto_tel=? WHERE id=?').bind(String(b.nome || '').trim().slice(0, 120) || null, t, c.id).run();
    return json({ ok: true });
  }

  // ---- só Missão: contas e importação ----
  if (['importar', 'contas', 'importar-acampantes', 'importar-oficiais', 'importar-contactos', 'remover-clube', 'editar-clube'].includes(p[0]) && !missao) throw new E('Só a Missão', 403);
  if (p[0] === 'importar' && M === 'POST') {
    const regs = Object.fromEntries((await DB.prepare('SELECT * FROM regioes').all()).results.map((r) => [r.nome.toLowerCase(), r.id]));
    const res = { clubes: 0, acessos: [], erros: [] };
    for (const [i, l] of ((await body()).linhas || []).entries()) {
      const rid = regs[(l.regiao || '').trim().toLowerCase()];
      if (!rid || !l.clube) { res.erros.push(`Linha ${i + 2}: ${!rid ? `região "${l.regiao}" não existe` : 'falta o clube'}`); continue; }
      let c = await DB.prepare('SELECT id FROM clubes WHERE regiao_id=? AND nome=?').bind(rid, l.clube.trim()).first();
      if (!c) { c = { id: (await DB.prepare('INSERT INTO clubes (regiao_id,nome,igreja) VALUES (?,?,?)').bind(rid, l.clube.trim(), l.igreja || '').run()).meta.last_row_id }; res.clubes++; }
      if (l.director || l.telefone) await DB.prepare('UPDATE clubes SET contacto_nome=COALESCE(?, contacto_nome), contacto_tel=COALESCE(?, contacto_tel) WHERE id=?').bind(String(l.director || '').trim() || null, /^9\d{8}$/.test(tel(l.telefone) || '') ? tel(l.telefone) : null, c.id).run();
      if (l.director && (l.telefone || l.email)) {
        try { res.acessos.push({ nome: l.director, clube: l.clube, ...(await criarConta(DB, { nome: l.director, telefone: l.telefone, email: l.email, papel: 'director', clube_id: c.id, regiao_id: rid })) }); }
        catch (e) { res.erros.push(`Linha ${i + 2} (${l.director}): ${e.message}`); }
      }
    }
    return json(res);
  }
  // Lista nominal de todos os clubes (Região;Clube;Nome;Categoria;Nascimento…), enviada em blocos
  if (p[0] === 'importar-acampantes' && M === 'POST') {
    const regs = Object.fromEntries((await DB.prepare('SELECT * FROM regioes').all()).results.map((r) => [r.nome.toLowerCase(), r.id]));
    const clubes = {}; for (const c of (await DB.prepare('SELECT id, regiao_id, nome FROM clubes').all()).results) clubes[c.regiao_id + '|' + c.nome.toLowerCase()] = c.id;
    const ja = new Set((await DB.prepare('SELECT clube_id, nome FROM participantes').all()).results.map((r) => r.clube_id + '|' + r.nome.toLowerCase()));
    const res = { criados: 0, repetidos: 0, clubes_novos: 0, erros: [] }, st = [];
    for (const [i, l] of ((await body()).linhas || []).slice(0, 400).entries()) {
      const rid = regs[String(l.regiao || '').trim().toLowerCase()], cn = String(l.clube || '').trim(), nome = limpaNome(l.nome);
      if (!rid || !cn || !nome) { res.erros.push(`${l.linha || i + 2}: ${!rid ? `região "${l.regiao}" não existe` : !cn ? 'falta o clube' : 'falta o nome'}`); continue; }
      let cid = clubes[rid + '|' + cn.toLowerCase()];
      if (!cid) { cid = (await DB.prepare('INSERT INTO clubes (regiao_id,nome,igreja) VALUES (?,?,?)').bind(rid, cn, String(l.igreja || '').trim()).run()).meta.last_row_id; clubes[rid + '|' + cn.toLowerCase()] = cid; res.clubes_novos++; }
      const k = cid + '|' + nome.toLowerCase(); if (ja.has(k)) { res.repetidos++; continue; }
      ja.add(k); st.push(insParticipante(DB, cid, l)); res.criados++;
    }
    for (let i = 0; i < st.length; i += 100) await DB.batch(st.slice(i, i + 100));
    return json(res);
  }
  // Inscritos oficiais por clube (Região;Clube;Igreja;Inscritos) — cria os clubes que ainda não existem (ex.: sem lista)
  if (p[0] === 'importar-oficiais' && M === 'POST') {
    const regs = Object.fromEntries((await DB.prepare('SELECT * FROM regioes').all()).results.map((r) => [r.nome.toLowerCase(), r.id]));
    const res = { actualizados: 0, clubes_novos: 0, erros: [] };
    for (const [i, l] of ((await body()).linhas || []).slice(0, 400).entries()) {
      const rid = regs[String(l.regiao || '').trim().toLowerCase()], cn = String(l.clube || '').trim(), n = parseInt(String(l.inscritos).replace(/\D/g, ''), 10);
      if (!rid || !cn || isNaN(n)) { res.erros.push(`Linha ${i + 2}: ${!rid ? `região "${l.regiao}" não existe` : !cn ? 'falta o clube' : 'número inválido'}`); continue; }
      const c = await DB.prepare('SELECT id FROM clubes WHERE regiao_id=? AND nome=?').bind(rid, cn).first();
      if (c) { await DB.prepare('UPDATE clubes SET inscritos_oficial=? WHERE id=?').bind(n, c.id).run(); res.actualizados++; }
      else { await DB.prepare('INSERT INTO clubes (regiao_id,nome,igreja,inscritos_oficial) VALUES (?,?,?,?)').bind(rid, cn, String(l.igreja || '').trim(), n).run(); res.clubes_novos++; }
    }
    return json(res);
  }
  // Contactos dos directores (Região;Clube;Director;Telefone) — só actualiza clubes que já existem
  if (p[0] === 'importar-contactos' && M === 'POST') {
    const regs = Object.fromEntries((await DB.prepare('SELECT * FROM regioes').all()).results.map((r) => [r.nome.toLowerCase(), r.id]));
    const res = { actualizados: 0, erros: [] }, st = [];
    for (const [i, l] of ((await body()).linhas || []).slice(0, 400).entries()) {
      const rid = regs[String(l.regiao || '').trim().toLowerCase()], cn = String(l.clube || '').trim(), t = tel(l.telefone);
      if (!rid || !cn) { res.erros.push(`Linha ${i + 2}: ${!rid ? `região "${l.regiao}" não existe` : 'falta o clube'}`); continue; }
      if (t && !/^9\d{8}$/.test(t)) { res.erros.push(`Linha ${i + 2} (${cn}): telefone "${l.telefone}" inválido`); continue; }
      const c = await DB.prepare('SELECT id FROM clubes WHERE regiao_id=? AND nome=?').bind(rid, cn).first();
      if (!c) { res.erros.push(`Linha ${i + 2}: clube "${cn}" não existe na região ${l.regiao}`); continue; }
      st.push(DB.prepare('UPDATE clubes SET contacto_nome=COALESCE(?, contacto_nome), contacto_tel=COALESCE(?, contacto_tel) WHERE id=?').bind(String(l.director || '').trim() || null, t, c.id)); res.actualizados++;
    }
    for (let i = 0; i < st.length; i += 100) await DB.batch(st.slice(i, i + 100));
    return json(res);
  }
  // Editar nome, igreja e região de um clube
  if (p[0] === 'editar-clube' && M === 'PUT') {
    const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+p[1]).first();
    if (!c) throw new E('Clube não encontrado', 404);
    const b = await body(), nome = String(b.nome || '').trim().replace(/\s+/g, ' ').slice(0, 120), rid = +b.regiao_id || c.regiao_id;
    if (!nome) throw new E('Escreva o nome do clube');
    if (!(await DB.prepare('SELECT id FROM regioes WHERE id=?').bind(rid).first())) throw new E('Região inválida');
    if (await DB.prepare('SELECT id FROM clubes WHERE regiao_id=? AND lower(nome)=lower(?) AND id<>?').bind(rid, nome, c.id).first()) throw new E('Já existe um clube com esse nome nessa região. Se é o mesmo, use "Remover este clube" para juntar os dois.');
    await DB.batch([DB.prepare('UPDATE clubes SET nome=?, igreja=?, regiao_id=? WHERE id=?').bind(nome, String(b.igreja ?? c.igreja ?? '').trim().slice(0, 120), rid, c.id),
      DB.prepare('UPDATE utilizadores SET regiao_id=? WHERE clube_id=?').bind(rid, c.id)]);
    return json({ ok: true });
  }
  // Remover um clube (ex.: registado em duplicado). Com destino: os acampantes, pedidos, casos e transporte passam para o outro clube.
  if (p[0] === 'remover-clube' && M === 'POST') {
    const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+p[1]).first();
    if (!c) throw new E('Clube não encontrado', 404);
    const b = await body(), n = (await DB.prepare('SELECT COUNT(*) n FROM participantes WHERE clube_id=?').bind(c.id).first()).n;
    const d = b.destino ? await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+b.destino).first() : null;
    if (b.destino && (!d || d.id === c.id)) throw new E('Escolha outro clube para receber os dados');
    if (n && !d && !b.apagar_nomes) throw new E(`Este clube tem ${n} nome(s). Escolha o clube que os recebe.`);
    const pids = `SELECT id FROM participantes WHERE clube_id=${c.id}`, st = [
      DB.prepare(`DELETE FROM contrib_pagas WHERE participante_id IN (${pids})`), DB.prepare(`DELETE FROM itens_tem WHERE participante_id IN (${pids})`),
      DB.prepare('DELETE FROM envios WHERE clube_id=?').bind(c.id), DB.prepare('DELETE FROM contribuicoes WHERE clube_id=?').bind(c.id),
      DB.prepare('DELETE FROM itens WHERE clube_id=?').bind(c.id), DB.prepare('DELETE FROM modelos WHERE clube_id=?').bind(c.id), DB.prepare('DELETE FROM tarefas WHERE clube_id=?').bind(c.id)];
    if (d) {
      const temDir = await DB.prepare("SELECT id FROM utilizadores WHERE clube_id=? AND papel='director' AND ativo=1").bind(d.id).first();
      const ofi = b.oficial === '' || b.oficial == null ? (c.inscritos_oficial == null && d.inscritos_oficial == null ? null : (c.inscritos_oficial || 0) + (d.inscritos_oficial || 0)) : Math.max(0, parseInt(b.oficial, 10) || 0);
      st.push(DB.prepare('UPDATE participantes SET clube_id=? WHERE clube_id=?').bind(d.id, c.id), DB.prepare('UPDATE fichas SET clube_id=? WHERE clube_id=?').bind(d.id, c.id),
        DB.prepare('UPDATE remessas SET clube_id=? WHERE clube_id=?').bind(d.id, c.id), DB.prepare('UPDATE pedidos SET clube_id=? WHERE clube_id=?').bind(d.id, c.id),
        DB.prepare('UPDATE casos SET clube_id=? WHERE clube_id=?').bind(d.id, c.id), DB.prepare("UPDATE avisos SET clube_id=? WHERE alvo='clube' AND clube_id=?").bind(d.id, c.id),
        DB.prepare('UPDATE clubes SET inscritos_oficial=?, contacto_nome=COALESCE(contacto_nome, ?), contacto_tel=COALESCE(contacto_tel, ?) WHERE id=?').bind(ofi, c.contacto_nome, c.contacto_tel, d.id),
        temDir ? DB.prepare("UPDATE utilizadores SET ativo=0, clube_id=NULL WHERE clube_id=?").bind(c.id) : DB.prepare('UPDATE utilizadores SET clube_id=?, regiao_id=? WHERE clube_id=?').bind(d.id, d.regiao_id, c.id));
    } else {
      st.push(DB.prepare(`DELETE FROM fichas WHERE clube_id=?`).bind(c.id), DB.prepare('DELETE FROM participantes WHERE clube_id=?').bind(c.id), DB.prepare('DELETE FROM remessas WHERE clube_id=?').bind(c.id),
        DB.prepare('DELETE FROM pedidos WHERE clube_id=?').bind(c.id), DB.prepare(`DELETE FROM caso_notas WHERE caso_id IN (SELECT id FROM casos WHERE clube_id=${c.id})`), DB.prepare('DELETE FROM casos WHERE clube_id=?').bind(c.id),
        DB.prepare("DELETE FROM avisos WHERE alvo='clube' AND clube_id=?").bind(c.id), DB.prepare('UPDATE utilizadores SET ativo=0, clube_id=NULL WHERE clube_id=?').bind(c.id));
    }
    st.push(DB.prepare(`DELETE FROM sessoes WHERE user_id IN (SELECT id FROM utilizadores WHERE ativo=0)`), DB.prepare('DELETE FROM clubes WHERE id=?').bind(c.id));
    await DB.batch(st);
    return json({ ok: true, movidos: d ? n : 0, destino: d?.nome || null });
  }
  if (p[0] === 'oficial' && M === 'PUT') {
    if (!missao) throw new E('Só a Missão', 403);
    const b = await body(), n = b.inscritos === '' || b.inscritos == null ? null : Math.max(0, parseInt(b.inscritos, 10) || 0);
    await DB.prepare('UPDATE clubes SET inscritos_oficial=? WHERE id=?').bind(n, +p[1]).run();
    return json({ ok: true });
  }
  if (p[0] === 'contas') {
    if (M === 'GET') {
      const pap = url.searchParams.get('papel') === 'missao' ? 'missao' : 'regional';
      return json((await DB.prepare(`SELECT u.id, u.nome, u.telefone, u.email, u.papel, r.nome regiao FROM utilizadores u LEFT JOIN regioes r ON r.id=u.regiao_id WHERE u.papel=? AND u.ativo=1 ORDER BY r.nome, u.nome`).bind(pap).all()).results);
    }
    if (M === 'POST' && !p[1]) {
      const b = await body();
      if (b.papel === 'regional' && !b.regiao_id) throw new E('Escolha a região');
      if (b.papel === 'director') {
        const c = await DB.prepare('SELECT * FROM clubes WHERE id=?').bind(+b.clube_id).first();
        if (!c) throw new E('Clube não encontrado');
        await DB.prepare("UPDATE utilizadores SET ativo=0 WHERE clube_id=? AND papel='director' AND COALESCE(funcao,'director')='director'").bind(c.id).run(); // um director por clube
        b.regiao_id = c.regiao_id;
        const r = await criarConta(DB, b);
        await DB.prepare('UPDATE clubes SET contacto_nome=?, contacto_tel=COALESCE(?, contacto_tel) WHERE id=?').bind(b.nome.trim(), tel(b.telefone), c.id).run();
        return json(r);
      } else if (b.papel === 'missao') { b.regiao_id = null; b.clube_id = null; }
      else if (b.papel !== 'regional') throw new E('Papel inválido');
      return json(await criarConta(DB, b));
    }
    if (M === 'POST' && p[2] === 'senha') {
      const a = await DB.prepare('SELECT * FROM utilizadores WHERE id=?').bind(+p[1]).first();
      if (!a) throw new E('Conta não encontrada', 404);
      const senha = rnd(3), salt = rnd(16);
      await DB.batch([DB.prepare('UPDATE utilizadores SET senha_hash=?, salt=?, trocar_senha=1 WHERE id=?').bind(await hash(senha, salt), salt, a.id), DB.prepare('DELETE FROM sessoes WHERE user_id=?').bind(a.id)]);
      return json({ login: a.email || a.telefone, senha });
    }
    if (M === 'DELETE') {
      if (+p[1] === u.id) throw new E('Não pode retirar o seu próprio acesso');
      const a = await DB.prepare('SELECT papel FROM utilizadores WHERE id=? AND ativo=1').bind(+p[1]).first();
      if (a?.papel === 'missao' && (await DB.prepare("SELECT COUNT(*) n FROM utilizadores WHERE papel='missao' AND ativo=1").first()).n <= 1) throw new E('Tem de ficar pelo menos uma conta da Missão');
      await DB.batch([DB.prepare('UPDATE utilizadores SET ativo=0 WHERE id=?').bind(+p[1]), DB.prepare('DELETE FROM sessoes WHERE user_id=?').bind(+p[1])]); return json({ ok: true }); }
  }

  // ---- dados do clube: /api/c/:id/... ----
  if (p[0] === 'c') {
    const c = await DB.prepare('SELECT c.*, r.nome regiao FROM clubes c JOIN regioes r ON r.id=c.regiao_id WHERE c.id=?').bind(+p[1]).first();
    if (!c) throw new E('Clube não encontrado', 404);
    const ler = missao || (u.papel === 'regional' && u.regiao_id === c.regiao_id) || u.clube_id === c.id;
    const escrever = missao || (u.papel === 'director' && u.clube_id === c.id);
    if (!ler) throw new E('Sem acesso a este clube', 403);
    await iniciar(DB, c);
    const ev = await DB.prepare('SELECT * FROM evento WHERE id=1').first();

    if (p[2] === 'painel') {
      const prox = (await DB.prepare(`SELECT m.titulo, ${PRAZO} prazo FROM tarefa_modelo m LEFT JOIN tarefas t ON t.clube_id=? AND t.ordem=m.ordem WHERE COALESCE(t.feita,0)=0 ORDER BY m.ordem LIMIT 3`).bind(ev.inicio, c.id).all()).results;
      const contrib = (await DB.prepare('SELECT * FROM contribuicoes WHERE clube_id=? ORDER BY id').bind(c.id).all()).results;
      return json({ clube: c, m: (await metricas(DB, [c.id], u.papel !== 'director'))[c.id], proximas: prox, contribuicoes: contrib, evento: ev, hoje: hoje(), editar: escrever });
    }
    if (p[2] === 'contribuicoes') {
      if (M === 'GET') return json((await DB.prepare('SELECT * FROM contribuicoes WHERE clube_id=? ORDER BY id').bind(c.id).all()).results);
      if (!escrever) throw new E('Apenas leitura', 403);
      if (M === 'DELETE') { await DB.batch([DB.prepare('DELETE FROM contrib_pagas WHERE contribuicao_id=? AND contribuicao_id IN (SELECT id FROM contribuicoes WHERE clube_id=?)').bind(+p[3], c.id), DB.prepare('DELETE FROM contribuicoes WHERE id=? AND clube_id=?').bind(+p[3], c.id)]); return json({ ok: true }); }
      const b = await body(), nome = String(b.nome || '').trim().slice(0, 60), vd = Math.max(0, Math.round(+b.valor_dbv || 0)), vr = Math.max(0, Math.round(+b.valor_dir || 0));
      if (!nome) throw new E('Indique o nome da contribuição');
      if (!vd && !vr) throw new E('Indique pelo menos um valor');
      if (M === 'POST') return json({ id: (await DB.prepare('INSERT INTO contribuicoes (clube_id,nome,valor_dbv,valor_dir) VALUES (?,?,?,?)').bind(c.id, nome, vd, vr).run()).meta.last_row_id });
      await DB.prepare('UPDATE contribuicoes SET nome=?, valor_dbv=?, valor_dir=? WHERE id=? AND clube_id=?').bind(nome, vd, vr, +p[3], c.id).run();
      return json({ ok: true });
    }
    if (p[2] === 'modelos') {
      if (M === 'GET') return json((await DB.prepare('SELECT * FROM modelos WHERE clube_id=? ORDER BY id').bind(c.id).all()).results);
      if (!escrever) throw new E('Apenas leitura', 403);
      if (M === 'DELETE') { await DB.batch([DB.prepare('DELETE FROM envios WHERE modelo_id=? AND clube_id=?').bind(+p[3], c.id), DB.prepare('DELETE FROM modelos WHERE id=? AND clube_id=?').bind(+p[3], c.id)]); return json({ ok: true }); }
      const b = await body(), t = String(b.titulo || '').trim().slice(0, 80), x = String(b.texto || '').trim().slice(0, 3000), f = ['todos', 'deve', 'docs', 'material'].includes(b.filtro) ? b.filtro : 'todos';
      if (!t || !x) throw new E('Indique o título e o texto');
      if (M === 'POST') return json({ id: (await DB.prepare('INSERT INTO modelos (clube_id,titulo,texto,filtro) VALUES (?,?,?,?)').bind(c.id, t, x, f).run()).meta.last_row_id });
      await DB.prepare('UPDATE modelos SET titulo=?, texto=?, filtro=? WHERE id=? AND clube_id=?').bind(t, x, f, +p[3], c.id).run();
      return json({ ok: true });
    }
    if (p[2] === 'envios') {
      if (M === 'GET') return json((await DB.prepare('SELECT modelo_id, participante_id, MAX(em) em FROM envios WHERE clube_id=? GROUP BY modelo_id, participante_id').bind(c.id).all()).results);
      if (!escrever) throw new E('Apenas leitura', 403);
      const b = await body();
      const ok = await DB.prepare('SELECT (SELECT COUNT(*) FROM participantes WHERE id=? AND clube_id=?) a, (SELECT COUNT(*) FROM modelos WHERE id=? AND clube_id=?) b').bind(+b.participante_id, c.id, +b.modelo_id, c.id).first();
      if (!ok.a || !ok.b) throw new E('Registo inválido');
      await DB.prepare('INSERT INTO envios (clube_id,participante_id,modelo_id) VALUES (?,?,?)').bind(c.id, +b.participante_id, +b.modelo_id).run();
      return json({ ok: true });
    }
    if (p[2] === 'itens') {
      if (M === 'GET') return json((await DB.prepare('SELECT i.id, i.nome, (SELECT COUNT(*) FROM itens_tem t JOIN participantes p ON p.id=t.participante_id WHERE t.item_id=i.id AND p.clube_id=i.clube_id) tem FROM itens i WHERE clube_id=? ORDER BY id').bind(c.id).all()).results);
      if (!escrever) throw new E('Apenas leitura', 403);
      if (M === 'DELETE') { await DB.batch([DB.prepare('DELETE FROM itens_tem WHERE item_id IN (SELECT id FROM itens WHERE id=? AND clube_id=?)').bind(+p[3], c.id), DB.prepare('DELETE FROM itens WHERE id=? AND clube_id=?').bind(+p[3], c.id)]); return json({ ok: true }); }
      const nome = String((await body()).nome || '').trim().slice(0, 60);
      if (!nome) throw new E('Indique o nome do item');
      if (M === 'POST') return json({ id: (await DB.prepare('INSERT INTO itens (clube_id,nome) VALUES (?,?)').bind(c.id, nome).run()).meta.last_row_id });
      await DB.prepare('UPDATE itens SET nome=? WHERE id=? AND clube_id=?').bind(nome, +p[3], c.id).run();
      return json({ ok: true });
    }
    if (p[2] === 'tarefas') {
      if (M === 'GET') return json((await DB.prepare(`SELECT m.ordem, m.fase, m.titulo, ${PRAZO} prazo, COALESCE(t.feita,0) feita FROM tarefa_modelo m LEFT JOIN tarefas t ON t.clube_id=? AND t.ordem=m.ordem ORDER BY m.ordem`).bind(ev.inicio, c.id).all()).results);
      if (!escrever) throw new E('Apenas leitura', 403);
      const b = await body();
      await DB.prepare('INSERT INTO tarefas (clube_id,ordem,feita) VALUES (?,?,?) ON CONFLICT(clube_id,ordem) DO UPDATE SET feita=excluded.feita').bind(c.id, +p[3], b.feita ? 1 : 0).run();
      return json({ ok: true });
    }
    if (p[2] === 'importar' && M === 'POST') {
      if (!missao) throw new E('As inscrições estão fechadas. Só a Missão pode acrescentar acampantes.', 403);
      const ja = new Set((await DB.prepare('SELECT nome FROM participantes WHERE clube_id=?').bind(c.id).all()).results.map((r) => r.nome.trim().toLowerCase()));
      const st = [], rep = [];
      for (const l of ((await body()).linhas || []).slice(0, 500)) {
        const nome = limpaNome(l.nome);
        if (!nome) continue;
        if (ja.has(nome.toLowerCase())) { rep.push(nome); continue; }
        ja.add(nome.toLowerCase());
        st.push(insParticipante(DB, c.id, l));
      }
      if (st.length) await DB.batch([...st, sobeOficial(DB, c.id)]);
      return json({ criados: st.length, repetidos: rep });
    }
    // ---- FICHAS individuais (clube e Missão; dados de saúde não vão para o Regional) ----
    if (['fichas', 'saude'].includes(p[2])) {
      if (u.papel === 'regional') throw new E('As fichas individuais só são visíveis ao clube e à Missão', 403);
      if (p[2] === 'saude') {
        const ps = (await DB.prepare("SELECT p.id, p.nome, p.categoria, p.nascimento, p.encarregado, p.telefone, p.desistiu, p.pago_transporte, p.transp_remessa, p.transp_validado, f.dados, f.completa FROM participantes p LEFT JOIN fichas f ON f.participante_id=p.id WHERE p.clube_id=? ORDER BY p.categoria, p.nome").bind(c.id).all()).results;
        return json(ps.map((x) => { const d = JSON.parse(x.dados || '{}'); return { id: x.id, nome: x.nome, categoria: x.categoria, nascimento: x.nascimento, tipo_sangue: d.tipo_sangue || '', alergias: d.alergias || '', medicacao: d.medicacao || '', condicoes: d.condicoes || '', restricoes_alim: d.restricoes_alim || '', sabe_nadar: d.sabe_nadar || '', emerg_nome: d.emerg_nome || d.enc_nome || '', emerg_tel: d.emerg_tel || d.enc_tel || '', tem_ficha: !!x.dados, completa: x.completa || 0, desistiu: x.desistiu || 0, encarregado: x.encarregado || '', telefone: x.telefone || '', pago_transporte: x.pago_transporte || 0, transp_remessa: x.transp_remessa, transp_validado: x.transp_validado || 0, d: { ...d, enc_nome: d.enc_nome || x.encarregado || '', enc_tel: d.enc_tel || (x.categoria === 'Desbravador' ? x.telefone : '') || '' } }; }));
      }
      if (M === 'GET' && !p[3]) return json((await DB.prepare('SELECT f.participante_id, f.completa, f.atualizado_em, f.atualizado_por FROM fichas f JOIN participantes p ON p.id=f.participante_id WHERE p.clube_id=?').bind(c.id).all()).results);
      const pp = await DB.prepare('SELECT * FROM participantes WHERE id=? AND clube_id=?').bind(+p[3], c.id).first();
      if (!pp) throw new E('Acampante não encontrado', 404);
      if (M === 'GET') { const f = await DB.prepare('SELECT * FROM fichas WHERE participante_id=?').bind(pp.id).first(); return json({ participante: pp, dados: f ? JSON.parse(f.dados) : {}, completa: f?.completa || 0, atualizado_em: f?.atualizado_em, atualizado_por: f?.atualizado_por }); }
      if (M !== 'PUT') throw new E('Pedido inválido');
      if (!escrever) throw new E('Apenas leitura', 403);
      const b = (await body()).dados || {}, d = {};
      for (const k of FICHA_CAMPOS) if (b[k] !== undefined) d[k] = String(b[k]).trim().slice(0, 500);
      d.nascimento = dataISO(d.nascimento) || '';
      const obrig = pp.categoria === 'Desbravador' ? FICHA_OBRIG_DBV : FICHA_OBRIG_DIR;
      const completa = obrig.every((k) => d[k]) && (pp.categoria !== 'Desbravador' || d.autorizacao_entregue === 'Sim') ? 1 : 0;
      // v5.14: a ficha médica fica marcada sozinha quando a parte de saúde e os contactos estão preenchidos; a autorização dos pais continua manual
      const saude = (pp.categoria === 'Desbravador' ? ['enc_nome', 'enc_tel', 'tipo_sangue', 'alergias', 'medicacao', 'condicoes'] : FICHA_OBRIG_DIR).every((k) => d[k]);
      const sync = { nascimento: d.nascimento || pp.nascimento, encarregado: d.enc_nome || pp.encarregado, telefone: pp.categoria === 'Desbravador' ? d.enc_tel || pp.telefone : pp.telefone,
        autorizacao: d.autorizacao_entregue === 'Sim' ? 1 : d.autorizacao_entregue === 'Não' ? 0 : pp.autorizacao, ficha_medica: saude || d.ficha_entregue === 'Sim' ? 1 : d.ficha_entregue === 'Não' ? 0 : pp.ficha_medica };
      await DB.batch([
        DB.prepare(`INSERT INTO fichas (participante_id,clube_id,dados,completa,atualizado_por) VALUES (?,?,?,?,?) ON CONFLICT(participante_id) DO UPDATE SET dados=excluded.dados, completa=excluded.completa, atualizado_por=excluded.atualizado_por, atualizado_em=datetime('now','+1 hour')`).bind(pp.id, c.id, JSON.stringify(d), completa, u.nome),
        DB.prepare('UPDATE participantes SET nascimento=?, encarregado=?, telefone=?, autorizacao=?, ficha_medica=? WHERE id=?').bind(sync.nascimento, sync.encarregado, sync.telefone, sync.autorizacao, sync.ficha_medica, pp.id)]);
      return json({ completa });
    }
    if (p[2] === 'pedidos') {
      if (M === 'GET') return json((await DB.prepare('SELECT * FROM pedidos WHERE clube_id=? ORDER BY id DESC LIMIT 50').bind(c.id).all()).results);
      if (M !== 'POST' || u.papel !== 'director' || u.clube_id !== c.id) throw new E('Só a direcção do clube faz pedidos', 403);
      const b = await body(), motivo = String(b.motivo || '').trim().slice(0, 300);
      if (b.tipo !== 'retirar') throw new E('A lista do Campori está fechada: já não é possível pedir inclusões.');
      if (b.tipo === 'retirar') {
        const pp = await DB.prepare('SELECT * FROM participantes WHERE id=? AND clube_id=?').bind(+b.participante_id, c.id).first();
        if (!pp) throw new E('Acampante não encontrado');
        if (await DB.prepare("SELECT id FROM pedidos WHERE participante_id=? AND estado='pendente'").bind(pp.id).first()) throw new E('Já existe um pedido pendente para esta pessoa');
        await DB.prepare("INSERT INTO pedidos (clube_id,tipo,participante_id,nome,categoria,motivo) VALUES (?,'retirar',?,?,?,?)").bind(c.id, pp.id, pp.nome, pp.categoria, motivo).run();
      } else {
        const nome = limpaNome(b.nome);
        if (!nome) throw new E('Indique o nome');
        await DB.prepare("INSERT INTO pedidos (clube_id,tipo,nome,categoria,nascimento,motivo) VALUES (?,'incluir',?,?,?,?)").bind(c.id, nome, catDe(b.categoria), dataISO(b.nascimento), motivo).run();
      }
      return json({ ok: true });
    }
    if (p[2] === 'remessas') {
      if (M === 'GET') return json((await DB.prepare('SELECT * FROM remessas WHERE clube_id=? ORDER BY id DESC LIMIT 30').bind(c.id).all()).results);
      if (M !== 'POST' || !escrever) throw new E('Sem permissão', 403);
      if (fechado(env) && !missao) throw new E('O envio de reportes à Missão fechou na quarta-feira, 16/12, às 17h30.', 403);
      const ps = (await DB.prepare('SELECT id FROM participantes WHERE clube_id=? AND pago_transporte=1 AND transp_remessa IS NULL').bind(c.id).all()).results;
      if (!ps.length) throw new E('Não há transporte recolhido por reportar');
      const id = (await DB.prepare('INSERT INTO remessas (clube_id,n,valor,criado_por) VALUES (?,?,?,?)').bind(c.id, ps.length, ps.length * ev.transporte, u.nome).run()).meta.last_row_id;
      await DB.prepare('UPDATE participantes SET transp_remessa=? WHERE clube_id=? AND pago_transporte=1 AND transp_remessa IS NULL').bind(id, c.id).run();
      return json({ id, n: ps.length, valor: ps.length * ev.transporte });
    }
    if (p[2] === 'participantes') {
      if (M === 'GET') {
        const [ps, pg, it] = await DB.batch([
          DB.prepare(`SELECT *, CASE WHEN categoria='Desbravador' THEN ? ELSE ? END taxa FROM participantes WHERE clube_id=? ORDER BY categoria, nome`).bind(ev.taxa_dbv, ev.taxa_dir, c.id),
          DB.prepare('SELECT x.* FROM contrib_pagas x JOIN participantes p ON p.id=x.participante_id WHERE p.clube_id=?').bind(c.id),
          DB.prepare('SELECT t.* FROM itens_tem t JOIN participantes p ON p.id=t.participante_id WHERE p.clube_id=?').bind(c.id)]);
        return json(ps.results.map((q) => ({ ...q, pagas: pg.results.filter((x) => x.participante_id === q.id).map((x) => x.contribuicao_id), itens: it.results.filter((x) => x.participante_id === q.id).map((x) => x.item_id) })));
      }
      if (!escrever) throw new E('Apenas leitura', 403);
      if ((M === 'DELETE' || M === 'POST') && !missao) throw new E('As inscrições estão fechadas. Faça um pedido à Missão.', 403);
      if (M === 'DELETE') { await DB.batch([...delParticipante(DB, c.id, +p[3]), desceOficial(DB, c.id)]); return json({ ok: true }); }
      // marcar/desmarcar uma contribuição ou um item: PUT /c/:id/participantes/:pid/(contrib|item)/:x  { sim: 1|0 }
      if (M === 'PUT' && ['contrib', 'item'].includes(p[4])) {
        const pp = await DB.prepare('SELECT id FROM participantes WHERE id=? AND clube_id=?').bind(+p[3], c.id).first();
        const [tab, col, dono] = p[4] === 'contrib' ? ['contrib_pagas', 'contribuicao_id', 'contribuicoes'] : ['itens_tem', 'item_id', 'itens'];
        const ok = await DB.prepare(`SELECT id FROM ${dono} WHERE id=? AND clube_id=?`).bind(+p[5], c.id).first();
        if (!pp || !ok) throw new E('Registo inválido');
        await DB.prepare((await body()).sim ? `INSERT OR IGNORE INTO ${tab} VALUES (?,?)` : `DELETE FROM ${tab} WHERE participante_id=? AND ${col}=?`).bind(pp.id, ok.id).run();
        return json({ ok: true });
      }
      const b = await body(), F = ['nome', 'nascimento', 'telefone', 'encarregado', 'pago_inscricao', 'pago_transporte', 'autorizacao', 'ficha_medica', 'obs', 'desistiu', 'desist_motivo', ...(missao ? ['categoria'] : [])];
      const v = {}; for (const k of F) if (b[k] !== undefined) v[k] = k.startsWith('pago') || k === 'autorizacao' || k === 'ficha_medica' || k === 'desistiu' ? (+b[k] ? 1 : 0) : k === 'nascimento' ? dataISO(b[k]) : k === 'nome' ? limpaNome(b[k]) : String(b[k]).trim().slice(0, 300);
      if (v.categoria && !['Desbravador', 'Direção'].includes(v.categoria)) throw new E('Categoria inválida');
      // excepção: só a Missão valida (ou anula) o transporte de uma pessoa à mão
      if (missao && M === 'PUT' && b.transp_validado !== undefined) { v.transp_validado = +b.transp_validado ? 1 : 0; if (v.transp_validado) v.pago_transporte = 1; else v.transp_remessa = null; }
      // a inscrição foi confirmada pela Missão: o director não a altera
      if (v.pago_inscricao !== undefined && !missao) {
        const cur = M === 'PUT' ? await DB.prepare('SELECT pago_inscricao FROM participantes WHERE id=? AND clube_id=?').bind(+p[3], c.id).first() : null;
        if (cur && cur.pago_inscricao !== v.pago_inscricao && Object.keys(v).length === 1) throw new E('A inscrição é confirmada pela Missão: só a Missão pode alterar');
        delete v.pago_inscricao;
      }
      // fecho de 16/12 às 17h30: transporte e nomes deixam de poder ser alterados por clubes/regionais
      if (fechado(env) && !missao && M === 'PUT') {
        const cur = await DB.prepare('SELECT nome, pago_transporte FROM participantes WHERE id=? AND clube_id=?').bind(+p[3], c.id).first();
        if (cur) {
          if (v.pago_transporte !== undefined && v.pago_transporte !== cur.pago_transporte) throw new E('Os pagamentos do transporte fecharam na quarta-feira, 16/12, às 17h30.');
          if (v.nome !== undefined && v.nome !== cur.nome) throw new E('Os nomes já não podem ser alterados (sistema fechado a 16/12 às 17h30).');
          if (v.desistiu === 1 && cur.pago_transporte) throw new E('Quem já pagou o transporte não pode ser marcado como desistente depois do fecho.');
        }
      }
      // desistência: o director marca e fica logo registada (sem reembolso)
      if (v.desistiu === 1) { v.desist_em = hoje(); v.desist_por = u.nome; v.desist_motivo = (v.desist_motivo || 'Outro').slice(0, 120); }
      else if (v.desistiu === 0) throw new E('A lista do Campori está fechada: uma desistência é definitiva e não pode ser anulada.');
      else delete v.desist_motivo;
      // transporte já reportado à Missão: o director não o pode desmarcar; a Missão pode (anula também a validação)
      if (M === 'PUT' && v.pago_transporte === 0) {
        const cur = await DB.prepare('SELECT transp_remessa FROM participantes WHERE id=? AND clube_id=?').bind(+p[3], c.id).first();
        if (cur?.transp_remessa != null) {
          if (!missao) { if (Object.keys(v).length === 1) throw new E('Transporte já reportado à Missão: só a Missão pode alterar'); delete v.pago_transporte; }
          else { v.transp_remessa = null; v.transp_validado = 0; }
        }
      }
      const ks = Object.keys(v);
      let pid = +p[3];
      if (M === 'POST') {
        if (!v.nome) throw new E('Indique o nome');
        pid = (await DB.prepare(`INSERT INTO participantes (clube_id,${ks}) VALUES (?,${ks.map(() => '?')})`).bind(c.id, ...ks.map((k) => v[k])).run()).meta.last_row_id;
        await sobeOficial(DB, c.id).run();
      } else if (M === 'PUT' && ks.length) {
        if (v.nome === '') throw new E('Indique o nome');
        await DB.prepare(`UPDATE participantes SET ${ks.map((k) => k + '=?')} WHERE id=? AND clube_id=?`).bind(...ks.map((k) => v[k]), pid, c.id).run();
      }
      // conjuntos completos vindos do formulário
      for (const [campo, tab, col, dono] of [['pagas', 'contrib_pagas', 'contribuicao_id', 'contribuicoes'], ['itens', 'itens_tem', 'item_id', 'itens']]) {
        if (!Array.isArray(b[campo])) continue;
        const validos = new Set((await DB.prepare(`SELECT id FROM ${dono} WHERE clube_id=?`).bind(c.id).all()).results.map((r) => r.id));
        await DB.batch([DB.prepare(`DELETE FROM ${tab} WHERE participante_id IN (SELECT id FROM participantes WHERE id=? AND clube_id=?)`).bind(pid, c.id),
          ...b[campo].map(Number).filter((x) => validos.has(x)).map((x) => DB.prepare(`INSERT OR IGNORE INTO ${tab} (participante_id,${col}) VALUES (?,?)`).bind(pid, x))]);
      }
      return json({ id: pid });
    }
  }
  throw new E('Rota não encontrada', 404);
}
