// Motor de valoración de las Audiciones Integradas.
//
// Portado del prototipo "Audiciones Integradas 2026 · Valoración" (HTML de
// coordinación académica). Es lógica pura, sin Nest ni Angular: el MISMO
// archivo vive en
//   eventpass-api/src/audiciones/motor/audicion-motor.ts
//   eventpass-app/src/app/services/audiciones/audicion-motor.ts
// El front lo usa para saber qué criterios mostrar al evaluador; la API para
// calcular resultados e informes (los promedios nunca salen al público).
// Si cambias uno, copia el otro.

// ---------- tipos de la circular ----------
export interface Bloque {
  key: string;
  label: string;
  cat: string;
  items: string[] | null;
  correction?: string;
}
export interface Instrumento {
  id: string;
  name: string;
  note?: string;
  tokens: string[];
  areas: string[];
  blocks: Bloque[];
  perc: boolean;
}
export interface Grupo {
  id: string;
  name: string;
  ingreso?: string | null;
  plazas?: string | null;
  repertorio?: string | null;
  nota?: string | null;
  weights: Record<string, number>;
  gate: number;
  coro?: boolean;
  age?: [number, number];
  cuerdas?: string[];
  instruments: Instrumento[];
  groupBlocks: Bloque[];
}
export type Circular = Record<string, Grupo>;

// ---------- configuración (la parametriza coordinación) ----------
export type LecMode = 'both' | 'same' | 'lectura' | 'pasajes';
export interface Frases {
  si: string[]; par: string[]; no: string[];
  dsi: string[]; dpar: string[]; dno: string[];
  pasa: string; mejora: string; nopasa: string; sinplaza: string; presel: string; nopres: string;
}
export interface ConfigAudicion {
  orden: string[];                                   // códigos de agrupación en orden de pestañas
  pass: number;                                      // pasa desde
  improve: number;                                   // pasa con aspectos por mejorar desde
  weights: Record<string, Record<string, number>>;   // g -> categoría -> peso
  gate: Record<string, number>;                      // g -> filtro mínimo de lectura (0 = sin filtro)
  plazas: Record<string, number>;                    // "g|instId" -> tope
  optional: Record<string, Record<string, boolean>>; // "g|instId" -> blockKey -> activo
  lecmode: Record<string, LecMode>;                  // "g|instId" -> modo lectura/pasajes
  phrases: Frases;
  inclOpin: boolean;                                 // las opiniones entran al promedio
  obs: string;                                       // observaciones del informe general
}

// ---------- datos de una valoración ----------
export type Rol = 'decide' | 'opina';
export interface Aspirante {
  id: string;        // id de estudiantes_agrupacion
  g: string;         // código de agrupación (OSI, OSINT…)
  nombre: string;
  inst: string;      // instrumento tal como viene en la inscripción
  escuela: string;
  edad: string;
  instId: string | null; // instrumento de la circular ('perc' = percusión con varios)
}
export interface Valoracion {
  evaluadorId: string;
  evaluador: string;
  rol: Rol;
  picks: string[];
  scores: Record<string, number>;
  adapt: Record<string, boolean>;
  nopres: boolean;
  review: boolean;
  note: string;
  cuerda: string;
}
export type Outcome = 'pasa' | 'mejora' | 'nopasa' | 'sinplaza' | 'presel' | 'nopres';
export interface Decision {
  outcome: Outcome;
  confirmed: boolean;
  motive: string;
  by: string;
  ts: number;
}

// ---------- constantes ----------
export const AREAS = ['maderas', 'bronces', 'percusión', 'cuerdas altas', 'cuerdas bajas', 'voz', 'piano y teclados', 'guitarra y bajo', 'bandoneón'];

export const W2: Record<string, Record<string, number>> = {
  OSI: { destrezas: 10, tecnica: 35, lectura: 25, obra: 20, extractos: 10 },
  OSINT: { destrezas: 10, tecnica: 30, lectura: 25, obra: 20, extractos: 15 },
  OSJ: { destrezas: 10, tecnica: 25, lectura: 35, obra: 20, extractos: 10 },
  BSJ: { destrezas: 10, tecnica: 25, lectura: 35, obra: 20, extractos: 10 },
  SMP: { destrezas: 10, tecnica: 30, lectura: 25, obra: 25, extractos: 10 },
  ST: { destrezas: 10, tecnica: 30, lectura: 20, obra: 25, teoria: 15 },
};

export const CATN: Record<string, string> = {
  destrezas: 'postura', tecnica: 'escalas y técnica', lectura: 'lectura', obra: 'obra',
  extractos: 'extractos', teoria: 'teoría', vocal: 'destrezas vocales',
};

export const DEF_PHRASES: Frases = {
  si: ['Logró lo esperado.', 'Muy buen desempeño.', 'Se evidencia solidez.'],
  par: ['Logró parcialmente lo esperado; debe mejorar.', 'Hay una base; se recomienda seguir trabajándolo.'],
  no: ['Aún no logra lo esperado; se recomienda reforzarlo con su artista formador/a.', 'Requiere más proceso.'],
  dsi: ['Logrado.', 'Buen desempeño.'],
  dpar: ['Debe mejorar.', 'Hay una base; conviene seguir trabajándola.'],
  dno: ['Aún no logrado; se recomienda reforzarlo.', 'Requiere más proceso.'],
  pasa: 'Cumple los criterios para ingresar a {agrupacion}. ¡Felicitaciones!',
  mejora: 'Cumple los criterios para ingresar a {agrupacion}. Se recomienda trabajar los aspectos señalados para fortalecer su proceso.',
  nopasa: 'En esta ocasión no cumple los criterios para ingresar a {agrupacion}. Los aspectos señalados pueden orientar su proceso en la Escuela.',
  sinplaza: 'Cumple el nivel requerido, pero en esta ocasión no hay plaza disponible en {agrupacion}.',
  presel: 'Queda preseleccionado/a en {agrupacion}; la confirmación se hace después del ensayo.',
  nopres: 'No se presentó a la audición.',
};

export const OUT: Record<Outcome, string> = {
  pasa: 'Pasa', mejora: 'Pasa con aspectos por mejorar', nopasa: 'No pasa',
  sinplaza: 'Cumple el nivel, sin plaza', presel: 'Preseleccionado/a', nopres: 'No se presentó',
};
export const OUTCLS: Record<Outcome, 'ok' | 'bad' | 'warn'> = {
  pasa: 'ok', mejora: 'ok', nopasa: 'bad', sinplaza: 'warn', presel: 'warn', nopres: 'bad',
};
export type Estado = 'pend' | 'prog' | 'done' | 'nopres';
export const STAT: Record<Estado, string> = { pend: 'Pendiente', prog: 'En curso', done: 'Listo', nopres: 'No se presentó' };
export const BL: Record<Banda, string> = { si: 'Logró', par: 'Logró parcialmente', no: 'No logró' };

export function configPorDefecto(circ: Circular): ConfigAudicion {
  const orden = Object.keys(circ);
  const weights: Record<string, Record<string, number>> = {};
  const gate: Record<string, number> = {};
  orden.forEach((g) => {
    weights[g] = { ...(W2[g] || circ[g].weights) };
    gate[g] = circ[g].gate;
  });
  return {
    orden, pass: 8, improve: 7, weights, gate, plazas: {}, optional: {}, lecmode: {},
    phrases: JSON.parse(JSON.stringify(DEF_PHRASES)) as Frases, inclOpin: false, obs: '',
  };
}

// ---------- utilidades ----------
export const norm = (s: unknown): string =>
  String(typeof s === 'string' || typeof s === 'number' ? s : '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const mean = (a: number[]): number | null => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
export function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
export type Banda = 'si' | 'par' | 'no';
export const band = (n: number): Banda => (n >= 8 ? 'si' : n >= 5 ? 'par' : 'no');
const fill = (t: string, o: Record<string, string>) => t.replace(/\{(\w+)\}/g, (m, k: string) => (o[k] != null ? o[k] : m));

// ---------- equivalencias de instrumentos ----------
const EQ: Record<string, string> = {
  violin: 'violín', viola: 'viola', cello: 'violonchelo', chelo: 'violonchelo', violonchelo: 'violonchelo', violoncello: 'violonchelo',
  contrabajo: 'contrabajo', 'double bass': 'contrabajo',
  flauta: 'flauta', 'flauta traversa': 'flauta', piccolo: 'flauta', picolo: 'flauta', oboe: 'oboe', clarinete: 'clarinete',
  saxofon: 'saxofón', saxofones: 'saxofón', saxo: 'saxofón', fagot: 'fagot',
  corno: 'corno francés', 'corno frances': 'corno francés', trompeta: 'trompeta', trombon: 'trombón', tuba: 'tuba', baritono: 'barítono',
  'tuba / baritono': 'tuba/barítono', 'tuba/baritono': 'tuba/barítono', 'tuba-baritono': 'tuba/barítono',
  redoblante: 'redoblante', timbales: 'timbales', timbal: 'timbales', xilofono: 'teclados de percusión', glockenspiel: 'teclados de percusión',
  'teclados de percusion': 'teclados de percusión',
  bateria: 'batería y percusión', 'percusion latina': 'batería y percusión', 'percusion tradicional': 'batería y percusión', percusion: 'percusión (general)',
  piano: 'piano', voz: 'canto', canto: 'canto', 'canto popular': 'canto', bajo: 'bajo', 'bajo electrico': 'bajo', 'baby bass': 'bajo',
  guitarra: 'guitarra', 'guitarra electrica': 'guitarra', 'guitarra acustica': 'guitarra', bandoneon: 'bandoneón',
  // sinónimos frecuentes en los listados de las escuelas
  marimba: 'teclados de percusión', vibrafono: 'teclados de percusión', trompa: 'corno francés',
  eufonio: 'barítono', bombardino: 'barítono', 'percusion sinfonica': 'percusión (general)', teclado: 'piano',
  'tuba y baritono': 'tuba/barítono', 'canto lirico': 'canto',
};
// Exacto; si no, el prefijo más largo que sí esté ("saxofón alto" → saxofón, "violín 1" → violín)
export function canon(raw: string): string | null {
  const w = norm(raw).replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  for (let n = w.length; n > 0; n--) {
    const c = EQ[w.slice(0, n).join(' ')];
    if (c) return c;
  }
  return null;
}
// La circular agrupa a veces varios instrumentos en un token ("trombón/barítono/tuba")
const tokensDe = (i: Instrumento) => i.tokens.flatMap((t) => t.split('/').map((x) => x.trim()));

function findInsts(circ: Circular, g: string, c: string | null): Instrumento[] {
  const G = circ[g];
  if (!G || !c) return [];
  if (c === 'percusión (general)') return G.instruments.filter((i) => i.perc);
  const exactos = G.instruments.filter((i) => tokensDe(i).includes(c));
  if (exactos.length) return exactos;
  return G.instruments.filter(
    (i) =>
      (c === 'contrabajo' && tokensDe(i).includes('bajo')) ||
      (c === 'tuba/barítono' && (tokensDe(i).includes('tuba') || tokensDe(i).includes('barítono'))),
  );
}

// Coincidencia directa con el nombre o los sinónimos que coordinación configuró
// para el instrumento (prefijo más largo: "Marimba de concierto" → marimba)
function coincidenciaDirecta(G: Grupo, raw: string): Instrumento[] {
  const w = norm(raw).replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  for (let n = w.length; n > 0; n--) {
    const k = w.slice(0, n).join(' ');
    const m = G.instruments.filter((i) => norm(i.name) === k || tokensDe(i).some((t) => norm(t) === k));
    if (m.length) return m;
  }
  return [];
}

// Instrumento de la circular que corresponde al instrumento inscrito (null = asignar a mano)
export function instIdAutomatico(circ: Circular, g: string, inst: string): string | null {
  const G = circ[g];
  if (!G) return null;
  const directos = coincidenciaDirecta(G, inst);
  // Percusión: el evaluador marca en la audición qué instrumentos presenta
  if (directos.length && directos.every((i) => i.perc)) return 'perc';
  if (directos.length === 1) return directos[0].id;
  const c = canon(inst);
  const ms = findInsts(circ, g, c);
  if (ms.length === 1 && !ms[0].perc) return ms[0].id;
  if (c === 'percusión (general)' || (ms.length && ms.every((m) => m.perc))) return 'perc';
  return null;
}

export function instOf(circ: Circular, st: Aspirante): Instrumento | null {
  const G = circ[st.g];
  if (!G || !st.instId || st.instId === 'perc') return null;
  return G.instruments.find((i) => i.id === st.instId) || null;
}
export const percInsts = (circ: Circular, st: Aspirante) => (circ[st.g]?.instruments || []).filter((i) => i.perc);
export function nombreInst(circ: Circular, st: Aspirante): string {
  const i = instOf(circ, st);
  return i ? i.name.split(' (')[0] : st.instId === 'perc' ? 'Percusión' : st.inst || 'sin instrumento';
}

export function areaOfStudent(circ: Circular, st: Aspirante): string[] {
  const i = instOf(circ, st);
  if (i) return i.areas;
  if (st.instId === 'perc') return ['percusión'];
  const c = canon(st.inst);
  const m = (circ[st.g]?.instruments || []).find((x) => c && tokensDe(x).includes(c));
  return m ? m.areas : [];
}
export const areasOfGroup = (circ: Circular, g: string) =>
  AREAS.filter((a) => (circ[g]?.instruments || []).some((i) => i.areas.includes(a)));

export function stFlags(circ: Circular, st: Aspirante, todos: Aspirante[]): string[] {
  const f: string[] = [];
  const G = circ[st.g];
  if (!G) return ['La agrupación no está en la circular.'];
  if (!st.instId) f.push('Instrumento sin criterios en la circular para esta agrupación: elegir uno manualmente o revisar.');
  if (G.coro && G.age) {
    const a = parseInt(String(st.edad).replace(/\D.*/, ''), 10);
    if (!isNaN(a) && (a < G.age[0] || a > G.age[1]))
      f.push('Edad fuera del rango de la agrupación (' + (G.age[1] >= 99 ? G.age[0] + '+' : G.age[0] + '–' + G.age[1]) + ').');
  }
  const n = norm(st.nombre);
  if (todos.some((o) => o.g === st.g && o.id !== st.id && norm(o.nombre) === n)) f.push('Posible duplicado en la lista.');
  if (todos.some((o) => o.g !== st.g && norm(o.nombre) === n)) f.push('Aparece también en otra agrupación (la regla es una sola).');
  return f;
}

// ---------- criterios activos ----------
export interface BloqueActivo extends Bloque {
  inst?: Instrumento;
  destreza?: boolean;
  optional?: boolean;
  sub?: boolean;
  parent?: string;
  parentLabel?: string;
  parentItems?: string[] | null;
}

function destrezasFor(circ: Circular, st: Aspirante, insts: Instrumento[], opts?: 'post'): string[] {
  const G = circ[st.g];
  if (G.coro || !insts.length) return [];
  const areas = [...new Set(insts.flatMap((i) => i.areas))];
  const d = ['Postura cuerpo-instrumento'];
  if (opts === 'post') return d;
  const afin = areas.some((x) => x !== 'percusión') || insts.some((i) => i.id.startsWith('timbales') || i.id.startsWith('teclados'));
  if (afin) d.push('Afinación');
  d.push('Precisión rítmica');
  if (areas.includes('cuerdas altas') || areas.includes('cuerdas bajas')) d.push('Manejo del arco');
  if (areas.includes('maderas') || areas.includes('bronces')) d.push('Manejo del aire, respiración y emisión del sonido');
  d.push('Dinámicas', 'Fraseo');
  return d;
}

const SUBSKIP: Record<string, string[]> = { tecnica: ['Dinámicas', 'Fraseo'], lectura: ['Dinámicas', 'Fraseo'] };
const slug = (s: string) => norm(s).replace(/ /g, '-');

// Cada ejercicio se evalúa por criterio (afinación, ritmo…); el criterio hereda la categoría del ejercicio
function pushEx(circ: Circular, out: BloqueActivo[], st: Aspirante, i: Instrumento, b: BloqueActivo) {
  const G = circ[st.g];
  if (G.coro || !['tecnica', 'lectura', 'obra', 'extractos'].includes(b.cat)) {
    out.push(b);
    return;
  }
  const skip = SUBSKIP[b.cat] || [];
  destrezasFor(circ, st, [i])
    .filter((n) => n !== 'Postura cuerpo-instrumento' && !skip.includes(n))
    .forEach((n) =>
      out.push({ ...b, key: b.key + '|' + slug(n), label: n, parent: b.key, parentLabel: b.label, parentItems: b.items, sub: true }),
    );
}

export function activeBlocks(circ: Circular, cfg: ConfigAudicion, st: Aspirante, picks: string[]): BloqueActivo[] {
  const G = circ[st.g];
  const out: BloqueActivo[] = [];
  if (!G) return out;
  let insts: Instrumento[] = [];
  if (st.instId === 'perc') insts = (picks || []).map((p) => G.instruments.find((i) => i.id === p)).filter((x): x is Instrumento => !!x);
  else {
    const i = instOf(circ, st);
    if (i) insts = [i];
  }
  insts.forEach((i) =>
    i.blocks.forEach((b) => {
      const lab = st.instId === 'perc' ? b.label + ' · ' + i.name.split(' (')[0] : b.label;
      const lm = cfg.lecmode[st.g + '|' + i.id] || 'both';
      if (b.cat === 'lectura' && lm === 'pasajes') return;
      if (b.cat === 'extractos' && (lm === 'lectura' || lm === 'same')) return;
      let bb: BloqueActivo | null = null;
      if (b.cat === 'extractos' && lm === 'pasajes' && !b.items)
        bb = { ...b, label: lab, inst: i, items: ['La circular no especifica este criterio (—). La mesa decidió valorar solo los pasajes orquestales.'] };
      else if (b.cat === 'lectura' && lm === 'same')
        bb = {
          ...b, label: 'Lectura a primera vista y pasajes orquestales', inst: i,
          items: (b.items || []).concat(['La mesa decidió valorar la lectura y los pasajes orquestales como un solo ejercicio.']),
        };
      else if (b.items) bb = { ...b, label: lab, inst: i };
      else if ((cfg.optional[st.g + '|' + i.id] || {})[b.key])
        bb = { ...b, label: lab, inst: i, optional: true, items: ['La circular no especifica este criterio (—). La mesa lo activó para este instrumento.'] };
      if (bb) pushEx(circ, out, st, i, bb);
    }),
  );
  if (insts.length) {
    out.unshift(
      ...destrezasFor(circ, st, insts, 'post').map((n) => ({
        key: 'D|' + slug(n), label: n, cat: 'destrezas', destreza: true, inst: insts[0],
        items: ['Se observa durante toda la presentación (destrezas generales de la convocatoria).'],
      })),
    );
    G.groupBlocks.forEach((b) => {
      if (b.key.indexOf('|perc|') > -1) {
        if (insts[0].perc) pushEx(circ, out, st, insts[0], { ...b, inst: insts[0] });
      } else pushEx(circ, out, st, insts[0], { ...b, inst: insts[0] });
    });
  }
  return out;
}

export function recComplete(circ: Circular, cfg: ConfigAudicion, st: Aspirante, r: Valoracion): boolean {
  const bl = activeBlocks(circ, cfg, st, r.picks);
  if (!bl.length) return false;
  if (st.instId === 'perc' && !r.picks.length) return false;
  for (const b of bl) {
    if (r.adapt[b.key]) continue;
    if (!r.scores[b.key]) return false;
  }
  if (circ[st.g].coro && !r.cuerda) return false;
  return true;
}

// ---------- cálculo ----------
export interface BloqueResultado { b: BloqueActivo; avg: number | null; adapt: boolean; spread: number; vals: number[] }
export interface Resultado {
  st: Aspirante;
  n: number;
  nOpin: number;
  alerts: string[];
  avg: number | null;
  cats: Record<string, number>;
  blocks: BloqueResultado[];
  status: Estado;
  outcome: Outcome | null;
  base: Outcome | null;
  gated?: boolean;
  override?: Decision;
}

export function calcStudent(circ: Circular, cfg: ConfigAudicion, st: Aspirante, R: Valoracion[], todos: Aspirante[]): Resultado {
  const recs = R.filter((r) => r.nopres || recComplete(circ, cfg, st, r));
  const dec = recs.filter((r) => r.rol !== 'opina');
  const use = cfg.inclOpin ? recs : dec;
  const res: Resultado = { st, n: use.length, nOpin: recs.length - dec.length, alerts: [], avg: null, cats: {}, blocks: [], status: 'pend', outcome: null, base: null };
  const open = R.filter((r) => !r.nopres && Object.keys(r.scores).length && !recComplete(circ, cfg, st, r));
  if (!use.length) {
    res.status = open.length ? 'prog' : 'pend';
    return res;
  }
  if (use.filter((r) => r.nopres).length * 2 > use.length) {
    res.status = 'nopres';
    res.outcome = 'nopres';
    return res;
  }
  const act = use.filter((r) => !r.nopres);
  const picks = [...new Set(act.flatMap((r) => r.picks || []))];
  const bl = activeBlocks(circ, cfg, st, picks);
  const G = circ[st.g];
  const cat: Record<string, number[]> = {};
  bl.forEach((b) => {
    const vals: number[] = [];
    let adaptAll = true;
    act.forEach((r) => {
      if (r.adapt[b.key]) return;
      adaptAll = false;
      const n = r.scores[b.key];
      if (n) vals.push(n);
    });
    const avg = mean(vals);
    const spread = vals.length > 1 ? Math.max(...vals) - Math.min(...vals) : 0;
    res.blocks.push({ b, avg, adapt: adaptAll && act.length > 0, spread, vals });
    if (spread >= 3) res.alerts.push('Diferencia de ' + spread + ' puntos entre evaluadores en «' + b.label + '».');
    if (avg != null) (cat[b.cat] = cat[b.cat] || []).push(avg);
  });
  const w = cfg.weights[st.g] || {};
  let tw = 0, sw = 0;
  Object.keys(cat).forEach((k) => {
    const ca = mean(cat[k]) as number;
    res.cats[k] = ca;
    const ww = G.coro ? 1 : w[k] != null ? w[k] : 0;
    tw += ww;
    sw += ww * ca;
  });
  res.avg = tw ? sw / tw : Object.keys(cat).length ? mean(Object.values(res.cats)) : null;
  res.status = act.every((r) => recComplete(circ, cfg, st, r)) ? 'done' : 'prog';
  const sc = act.flatMap((r) => Object.values(r.scores));
  if (sc.length >= 3 && new Set(sc).size === 1) res.alerts.push('Valoración uniforme en todos los bloques: revisar.');
  if (act.some((r) => r.review)) res.alerts.push('Marcado «revisar al final».');
  if (res.avg != null && (Math.abs(res.avg - cfg.pass) <= 0.3 || Math.abs(res.avg - cfg.improve) <= 0.3))
    res.alerts.push('Cerca de un umbral (' + res.avg.toFixed(1) + ').');
  stFlags(circ, st, todos).forEach((f) => res.alerts.push(f));
  const gate = cfg.gate[st.g] || 0;
  let gated = false;
  if (gate > 0) {
    const lv = res.blocks.filter((x) => x.b.cat === 'lectura' && !x.adapt && x.avg != null).map((x) => x.avg as number);
    if (lv.length && (mean(lv) as number) < gate) gated = true;
  }
  let o: Outcome | null = null;
  if (res.avg == null) o = null;
  else if (gated) o = 'nopasa';
  else if (res.avg >= cfg.pass) o = 'pasa';
  else if (res.avg >= cfg.improve) o = 'mejora';
  else o = 'nopasa';
  res.gated = gated;
  if (gated) res.alerts.push('No alcanza el mínimo de lectura (' + gate + ').');
  res.base = o;
  res.outcome = o;
  return res;
}

export function calcAll(
  circ: Circular, cfg: ConfigAudicion, todos: Aspirante[],
  valoraciones: Record<string, Valoracion[]>, decisiones: Record<string, Decision>,
): Record<string, Resultado> {
  const out: Record<string, Resultado> = {};
  todos.forEach((st) => (out[st.id] = calcStudent(circ, cfg, st, valoraciones[st.id] || [], todos)));
  // plazas
  const keys: Record<string, Resultado[]> = {};
  todos.forEach((st) => {
    const r = out[st.id];
    if (r.outcome === 'pasa' || r.outcome === 'mejora') {
      const k = st.g + '|' + (st.instId === 'perc' ? 'perc' : st.instId || '');
      (keys[k] = keys[k] || []).push(r);
    }
  });
  Object.keys(keys).forEach((k) => {
    const cp = cfg.plazas[k];
    if (!cp) return;
    const L = keys[k].sort((a, b) => (b.avg as number) - (a.avg as number));
    L.forEach((r, i) => { if (i >= cp) r.outcome = 'sinplaza'; });
    if (L.length > cp && cp > 0 && L[cp - 1].avg === L[cp].avg)
      L.filter((r) => r.avg === L[cp - 1].avg).forEach((r) => r.alerts.push('Empate en el corte de plazas: decide el coordinador.'));
  });
  todos.forEach((st) => {
    const r = out[st.id];
    const ov = decisiones[st.id];
    if (ov) { r.override = ov; r.outcome = ov.outcome; }
    if (circ[st.g]?.coro && r.outcome && (r.outcome === 'pasa' || r.outcome === 'mejora') && !(ov && ov.confirmed)) r.outcome = 'presel';
  });
  return out;
}

// ---------- informes ----------
// Informe individual SIN números. `notas` solo se pasa para coordinación.
export function reportFor(circ: Circular, cfg: ConfigAudicion, st: Aspirante, res: Resultado, anio: number, notas?: string[]): string {
  const G = circ[st.g], P = cfg.phrases, i = instOf(circ, st);
  const L: string[] = [];
  L.push('INFORME DE AUDICIÓN · ' + G.name + ' (' + G.id + ') · ' + anio);
  L.push('Participante: ' + st.nombre);
  L.push('Instrumento: ' + (i ? i.name : st.inst) + (st.escuela ? ' · Escuela: ' + st.escuela : ''));
  L.push('');
  if (res.outcome === 'nopres') {
    L.push(fill(P.nopres, { agrupacion: G.name }));
    return L.join('\n');
  }
  L.push('Resultado: ' + (res.outcome ? OUT[res.outcome] : ''));
  const bk = (x: BloqueResultado) => (x.adapt || x.avg == null ? null : band(x.avg));
  const dz = res.blocks.filter((x) => x.b.destreza), ej = res.blocks.filter((x) => !x.b.destreza);
  const pick = (pool: string[], ix: number) => pool[(hash(st.id) + ix) % pool.length];
  const ph = (b: BloqueActivo, bd: Banda, ix: number) =>
    fill(pick(b.destreza || b.sub ? P[('d' + bd) as 'dsi'] : P[bd], ix), { bloque: b.label.toLowerCase(), aspectos: b.label.toLowerCase() });
  let ix = 0;
  if (dz.length) {
    L.push('');
    L.push('DESTREZAS GENERALES');
    dz.forEach((x) => {
      if (x.adapt) { L.push('• ' + x.b.label + ': Se adaptó a las condiciones del participante.'); return; }
      const bd = bk(x);
      if (bd) L.push('• ' + x.b.label + ': ' + ph(x.b, bd, ix++));
    });
  }
  const CT: Record<string, string | null> = { tecnica: 'Escalas y técnica', obra: 'Obra o estudio', lectura: 'Lectura a primera vista', extractos: 'Pasajes orquestales', teoria: 'Teoría', vocal: null };
  const cats: { c: string; rows: BloqueResultado[] }[] = [];
  ej.forEach((x) => {
    let g = cats.find((q) => q.c === x.b.cat);
    if (!g) { g = { c: x.b.cat, rows: [] }; cats.push(g); }
    g.rows.push(x);
  });
  const lm = cfg.lecmode[st.g + '|' + (i && i.id)] || 'both';
  const hasEx = !!i && i.blocks.some((q) => q.cat === 'extractos');
  L.push('');
  L.push(G.coro ? 'DESTREZAS VOCALES' : 'EJERCICIOS');
  const order = ['tecnica', 'obra', 'lectura', 'extractos', 'teoria', 'vocal'];
  cats.sort((a, b2) => order.indexOf(a.c) - order.indexOf(b2.c));
  cats.forEach((g) => {
    if (!g.rows[0].b.sub) {
      g.rows.forEach((x) => {
        if (x.adapt) { L.push('• ' + x.b.label + ': Se adaptó a las condiciones del participante.'); return; }
        const bd = bk(x);
        if (bd) L.push('• ' + (CT[g.c] && g.c !== 'vocal' ? CT[g.c] : x.b.label) + ': ' + ph(x.b, bd, ix++));
      });
      return;
    }
    let title = CT[g.c] || g.c;
    if (g.c === 'lectura' && lm === 'same') title = 'Lectura a primera vista y pasajes orquestales';
    const crit: { l: string; b: BloqueActivo; v: number[]; ad: boolean }[] = [];
    g.rows.forEach((x) => {
      let q = crit.find((z) => z.l === x.b.label);
      if (!q) { q = { l: x.b.label, b: x.b, v: [], ad: true }; crit.push(q); }
      if (!x.adapt) { q.ad = false; if (x.avg != null) q.v.push(x.avg); }
    });
    L.push('');
    L.push('• ' + title);
    crit.forEach((q) => {
      if (q.ad) { L.push('   - ' + q.l + ': Se adaptó a las condiciones del participante.'); return; }
      if (!q.v.length) return;
      L.push('   - ' + q.l + ': ' + ph(q.b, band(mean(q.v) as number), ix++));
    });
  });
  if (hasEx && lm === 'lectura') { L.push(''); L.push('• Pasajes orquestales'); L.push('   No se valoraron en esta audición para este instrumento.'); }
  if (hasEx && lm === 'pasajes') { L.push(''); L.push('• Lectura a primera vista'); L.push('   No se valoró por separado en esta audición para este instrumento.'); }
  L.push('');
  const ck: Outcome = res.outcome === 'pasa' ? 'pasa' : res.outcome === 'mejora' ? 'mejora' : res.outcome === 'sinplaza' ? 'sinplaza' : res.outcome === 'presel' ? 'presel' : 'nopasa';
  L.push(fill(P[ck], { agrupacion: G.name }));
  if (notas && notas.length) { L.push(''); L.push('[Nota interna, solo coordinación] ' + notas.join(' | ')); }
  return L.join('\n');
}

// ---------- informe general ----------
export interface StatsGrupo { ins: number; aud: number; nopres: number; sel: number; presel: number; nosel: number; pend: number }
export function statsAll(cfg: ConfigAudicion, todos: Aspirante[], all: Record<string, Resultado>): Record<string, StatsGrupo> {
  const o: Record<string, StatsGrupo> = {};
  cfg.orden.forEach((g) => (o[g] = { ins: 0, aud: 0, nopres: 0, sel: 0, presel: 0, nosel: 0, pend: 0 }));
  todos.forEach((s) => {
    const x = o[s.g];
    if (!x) return;
    const oc = all[s.id].outcome;
    x.ins++;
    if (oc === 'nopres') x.nopres++;
    else if (!oc) x.pend++;
    else {
      x.aud++;
      if (oc === 'pasa' || oc === 'mejora') x.sel++;
      else if (oc === 'presel') x.presel++;
      else x.nosel++;
    }
  });
  return o;
}
export function totales(st: Record<string, StatsGrupo>): StatsGrupo {
  return Object.values(st).reduce(
    (a, x) => ({ ins: a.ins + x.ins, aud: a.aud + x.aud, nopres: a.nopres + x.nopres, sel: a.sel + x.sel, presel: a.presel + x.presel, nosel: a.nosel + x.nosel, pend: a.pend + x.pend }),
    { ins: 0, aud: 0, nopres: 0, sel: 0, presel: 0, nosel: 0, pend: 0 },
  );
}
export function selList(circ: Circular, todos: Aspirante[], all: Record<string, Resultado>, g: string): Aspirante[] {
  return todos
    .filter((s) => s.g === g && (all[s.id].outcome === 'pasa' || all[s.id].outcome === 'mejora'))
    .sort((a, b) => nombreInst(circ, a).localeCompare(nombreInst(circ, b)) || a.nombre.localeCompare(b.nombre));
}
export function generalText(circ: Circular, cfg: ConfigAudicion, todos: Aspirante[], all: Record<string, Resultado>, anio: number): string {
  const st = statsAll(cfg, todos, all), T = totales(st);
  const L = [
    'RESULTADOS DE LAS AUDICIONES · AGRUPACIONES INTEGRADAS ' + anio, '',
    'A las audiciones se inscribieron ' + T.ins + ' participantes, de los cuales ' + T.aud + ' se presentaron' + (T.pend ? ' (hay ' + T.pend + ' por valorar).' : '.'),
    'Total audicionados: ' + T.aud + (T.pend ? ' (más ' + T.pend + ' pendientes de valorar)' : ''),
    'No se presentaron: ' + T.nopres,
    'Seleccionados: ' + T.sel + (T.presel ? ' · Preseleccionados por confirmar: ' + T.presel : ''),
    'No seleccionados: ' + T.nosel, '',
    'BALANCE POR AGRUPACIÓN (inscritos · audicionaron · no se presentaron · seleccionados · no seleccionados)',
  ];
  cfg.orden.forEach((g) => {
    const x = st[g];
    L.push(g + ': ' + x.ins + ' · ' + x.aud + ' · ' + x.nopres + ' · ' + (x.sel + (x.presel ? ' (+' + x.presel + ' presel.)' : '')) + ' · ' + x.nosel);
  });
  if (cfg.obs) L.push('', 'OBSERVACIONES', cfg.obs);
  L.push('', 'ANEXO: LISTADO DE PARTICIPANTES SELECCIONADOS');
  cfg.orden.forEach((g) => {
    const l = selList(circ, todos, all, g);
    if (!l.length) return;
    L.push('', 'PASAN A ' + circ[g].name.toUpperCase(), 'NOMBRE · INSTRUMENTO · ESCUELA');
    l.forEach((s) => L.push(s.nombre + ' · ' + nombreInst(circ, s) + ' · ' + s.escuela));
  });
  return L.join('\n');
}

// Hay notas para algún participante de ese instrumento: bloquea opcionales y modo de lectura
export function hayNotasEnInstrumento(st: Aspirante[], vals: Record<string, Valoracion[]>, g: string, instId: string): boolean {
  return st.some((s) => {
    if (s.g !== g) return false;
    return (vals[s.id] || []).some((r) => {
      if (!Object.keys(r.scores).length) return false;
      return s.instId === 'perc' ? (r.picks || []).includes(instId) : s.instId === instId;
    });
  });
}
