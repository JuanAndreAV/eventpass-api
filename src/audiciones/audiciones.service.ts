import {
  BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes } from 'crypto';
import { DataSource, In, Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { AgrupacionIntegrada } from '../agrupacion-integrada/entities/agrupacion-integrada.entity';
import { EstudianteAgrupacion } from '../agrupacion-integrada/entities/estudiante-agrupacion.entity';
import { EquipoInterno } from '../equipo-interno/entities/equipo-interno.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import { CIRCULAR_INTEGRADAS_2026 } from './data/circular-integradas-2026';
import {
  ActualizarConfigDto, AspiranteManualDto, CrearAudicionDto, DecisionDto, GuardarValoracionDto, InstrumentoCircularDto, MesaDto,
} from './dto/audiciones.dto';
import { AudicionValoracion } from './entities/audicion-valoracion.entity';
import { Audicion, EntradaHistorial, Publicacion } from './entities/audicion.entity';
import {
  AREAS, Aspirante, Bloque, ConfigAudicion, DEF_PHRASES, Instrumento, Frases, OUT, STAT, Valoracion, calcAll, configPorDefecto,
  hayNotasEnInstrumento, instIdAutomatico, norm, reportFor,
} from './motor/audicion-motor';

export interface SesionEvaluador {
  personaId: string;
  nombre: string;
  audicionId: string;
}

interface PayloadSesion {
  sub: string;
  nombre: string;
  aud: string;
  tk: string; // huella del token del enlace: si coordinación lo regenera, la sesión muere
  typ: 'evaluador-audicion';
}

const celda = (v: unknown): string => (typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '');
// Para emparejar nombres de agrupación: "Semillero de Tango" = "Semillero Tango"
const VACIAS = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y']);
const claveNombre = (v: string) => norm(v).split(' ').filter((w) => !VACIAS.has(w)).join(' ');
const slugId = (v: string) => norm(v).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'x';
// Texto del instrumento inscrito tal como se muestra: «Cello» en vez de «Violonchelo»
// (respeta mayúsculas: VIOLONCHELO → CELLO). En la base queda el texto original.
const textoInstrumento = (v: string) =>
  v.replace(/viol[oó]n?\s*ch?ell?o|violoncello|violoncelo|\bchelo\b/gi, (m) => (m === m.toUpperCase() ? 'CELLO' : 'Cello'));
const huella = (token: string) => createHash('sha256').update(token).digest('hex').slice(0, 16);

function edad(fecha?: Date | string | null): string {
  if (!fecha) return '';
  const f = new Date(fecha);
  if (isNaN(f.getTime())) return '';
  const hoy = new Date();
  let a = hoy.getFullYear() - f.getFullYear();
  const m = hoy.getMonth() - f.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < f.getDate())) a--;
  return a >= 0 && a < 120 ? String(a) : '';
}

@Injectable()
export class AudicionesService {
  constructor(
    @InjectRepository(Audicion) private readonly audRepo: Repository<Audicion>,
    @InjectRepository(AudicionValoracion) private readonly valRepo: Repository<AudicionValoracion>,
    @InjectRepository(EstudianteAgrupacion) private readonly eaRepo: Repository<EstudianteAgrupacion>,
    @InjectRepository(Estudiante) private readonly estRepo: Repository<Estudiante>,
    @InjectRepository(AgrupacionIntegrada) private readonly agrRepo: Repository<AgrupacionIntegrada>,
    @InjectRepository(EquipoInterno) private readonly personaRepo: Repository<EquipoInterno>,
    private readonly jwt: JwtService,
    private readonly dataSource: DataSource,
  ) {}

  // ============================================================
  // Lectura común
  // ============================================================

  private async activa(): Promise<Audicion> {
    const a = await this.audRepo.findOne({ where: { activa: true }, order: { creadoEn: 'DESC' } });
    if (!a) throw new NotFoundException('No hay una convocatoria de audiciones activa.');
    return a;
  }

  private async porToken(token: string): Promise<Audicion> {
    if (!token || token.length < 20) throw new NotFoundException('Enlace no válido.');
    const a = await this.audRepo.findOne({ where: { tokenEvaluacion: token, activa: true } });
    if (!a) throw new NotFoundException('Este enlace de evaluación no es válido o ya no está activo.');
    return a;
  }

  // agrupaciones_integradas.id -> código de la circular
  private inverso(a: Audicion): Record<string, string> {
    const inv: Record<string, string> = {};
    Object.entries(a.agrupaciones || {}).forEach(([g, id]) => (inv[id] = g));
    return inv;
  }

  private async filasAspirantes(a: Audicion): Promise<EstudianteAgrupacion[]> {
    return this.eaRepo.find({
      where: { audicionId: a.id },
      relations: { estudiante: { escuela: true } },
      order: { creadoEn: 'ASC' },
    });
  }

  private aMotor(a: Audicion, filas: EstudianteAgrupacion[]): { asp: Aspirante; fila: EstudianteAgrupacion }[] {
    const inv = this.inverso(a);
    return filas
      .filter((f) => inv[f.agrupacionId])
      .map((f) => ({
        fila: f,
        asp: {
          id: f.id,
          g: inv[f.agrupacionId],
          nombre: `${f.estudiante.nombres} ${f.estudiante.apellidos}`.replace(/\s+/g, ' ').trim().toLocaleUpperCase('es'),
          inst: textoInstrumento(f.instrumentoAudicion || f.estudiante.instrumento || ''),
          escuela: f.estudiante.escuela?.nombre || '',
          edad: edad(f.estudiante.fechaNacimiento),
          instId: f.instrumentoCircular,
        },
      }));
  }

  private async valoracionesPorAspirante(a: Audicion): Promise<Record<string, Valoracion[]>> {
    const filas = await this.valRepo.find({ where: { audicionId: a.id }, relations: { evaluador: true } });
    const out: Record<string, Valoracion[]> = {};
    filas.forEach((v) => (out[v.estudianteAgrupacionId] = out[v.estudianteAgrupacionId] || []).push(this.valMotor(v)));
    return out;
  }

  private valMotor(v: AudicionValoracion): Valoracion {
    return {
      evaluadorId: v.evaluadorId,
      evaluador: v.evaluador?.nombreCompleto || '',
      rol: v.rol,
      picks: v.picks || [],
      scores: v.scores || {},
      adapt: v.adapt || {},
      nopres: v.noPresento,
      review: v.revisar,
      note: v.nota || '',
      cuerda: v.cuerda || '',
    };
  }

  private async registrar(audicionId: string, por: string, que: string, sid?: string) {
    const e: EntradaHistorial = { ts: Date.now(), por, que, ...(sid ? { sid } : {}) };
    // Append atómico: no se pisa con otra escritura concurrente de coordinación
    await this.dataSource.query(
      `UPDATE audiciones SET historial = historial || $1::jsonb WHERE id = $2`,
      [JSON.stringify([e]), audicionId],
    );
  }

  private async hayNotas(audicionId: string): Promise<boolean> {
    const r: { n: string }[] = await this.dataSource.query(
      `SELECT count(*) AS n FROM audicion_valoraciones WHERE audicion_id = $1 AND scores <> '{}'::jsonb`,
      [audicionId],
    );
    return Number(r[0]?.n || 0) > 0;
  }

  // ============================================================
  // COORDINACIÓN
  // ============================================================

  async resumenCoordinacion() {
    const a = await this.audRepo
      .createQueryBuilder('a')
      .addSelect('a.tokenEvaluacion')
      .where('a.activa = true')
      .orderBy('a.creadoEn', 'DESC')
      .getOne();
    const agrupaciones = await this.agrRepo.find({ select: { id: true, nombre: true, activa: true }, order: { nombre: 'ASC' } });
    if (!a) return { audicion: null, agrupaciones };
    const pub = await this.audRepo.findOne({ where: { id: a.id }, select: { id: true, publicados: true } });
    const publicados: Record<string, { ts: number; por: string; total: number }> = {};
    Object.entries(pub?.publicados || {}).forEach(([g, p]) => (publicados[g] = { ts: p.ts, por: p.por, total: Object.keys(p.resultados).length }));
    return {
      audicion: {
        id: a.id, nombre: a.nombre, anio: a.anio, circular: a.circular, config: a.config, agrupaciones: a.agrupaciones,
        tokenEvaluacion: a.tokenEvaluacion, jornadaCerrada: a.jornadaCerrada, decisiones: a.decisiones,
        aplicados: a.aplicados, publicados, hayNotas: await this.hayNotas(a.id),
      },
      agrupaciones,
    };
  }

  async crear(dto: CrearAudicionDto, por: string) {
    if (await this.audRepo.exists({ where: { activa: true } }))
      throw new ConflictException('Ya hay una convocatoria activa. Ciérrala antes de crear otra.');
    const circular = CIRCULAR_INTEGRADAS_2026;
    // Empareja cada agrupación de la circular con agrupaciones_integradas por nombre
    const agrs = await this.agrRepo.find();
    const agrupaciones: Record<string, string> = {};
    Object.values(circular).forEach((g) => {
      const m = agrs.find((x) => claveNombre(x.nombre) === claveNombre(g.name)) || agrs.find((x) => norm(x.nombre) === norm(g.id));
      if (m) agrupaciones[g.id] = m.id;
    });
    const a = this.audRepo.create({
      nombre: dto.nombre.trim(), anio: dto.anio, activa: true, circular, config: configPorDefecto(circular),
      agrupaciones, tokenEvaluacion: randomBytes(24).toString('base64url'), jornadaCerrada: false,
      decisiones: {}, publicados: {}, aplicados: {}, historial: [],
    });
    const g = await this.audRepo.save(a);
    await this.registrar(g.id, por, 'convocatoria creada');
    return this.resumenCoordinacion();
  }

  async finalizar(por: string) {
    const a = await this.activa();
    await this.audRepo.update(a.id, { activa: false });
    await this.registrar(a.id, por, 'convocatoria finalizada');
    return { ok: true };
  }

  async actualizarConfig(dto: ActualizarConfigDto, por: string) {
    const a = await this.activa();
    const cfg: ConfigAudicion = { ...a.config };
    const tocaCalculo = dto.pass != null || dto.improve != null || dto.weights || dto.gate;
    if (tocaCalculo && (a.jornadaCerrada || (await this.hayNotas(a.id))))
      throw new ConflictException('Umbrales, pesos y filtro de lectura se bloquean cuando ya hay valoraciones.');
    const num = (v: unknown, min: number, max: number) => typeof v === 'number' && isFinite(v) && v >= min && v <= max;

    if (dto.pass != null) cfg.pass = dto.pass;
    if (dto.improve != null) cfg.improve = dto.improve;
    if (cfg.improve > cfg.pass) throw new BadRequestException('«Pasa con aspectos por mejorar» no puede ser mayor que «Pasa».');
    if (dto.weights) {
      const w: ConfigAudicion['weights'] = { ...cfg.weights };
      for (const [g, cats] of Object.entries(dto.weights)) {
        if (!a.circular[g] || typeof cats !== 'object') throw new BadRequestException(`Agrupación desconocida: ${g}`);
        const limpio: Record<string, number> = {};
        for (const [k, v] of Object.entries(cats)) {
          if (!num(v, 0, 100)) throw new BadRequestException(`Peso inválido en ${g}/${k}`);
          limpio[k] = v;
        }
        w[g] = limpio;
      }
      cfg.weights = w;
    }
    if (dto.gate) {
      const gt = { ...cfg.gate };
      for (const [g, v] of Object.entries(dto.gate)) {
        if (!a.circular[g] || !num(v, 0, 10)) throw new BadRequestException(`Filtro de lectura inválido en ${g}`);
        gt[g] = v;
      }
      cfg.gate = gt;
    }
    if (dto.plazas) {
      if (a.jornadaCerrada) throw new ConflictException('La jornada está cerrada.');
      const pl: Record<string, number> = {};
      for (const [k, v] of Object.entries(dto.plazas)) {
        if (!a.circular[k.split('|')[0]]) continue;
        if (typeof v === 'number' && Number.isInteger(v) && v > 0 && v < 1000) pl[k] = v;
      }
      cfg.plazas = pl;
    }
    if (dto.inclOpin != null) cfg.inclOpin = dto.inclOpin;
    if (dto.obs != null) cfg.obs = dto.obs;
    if (dto.phrases) {
      const ph: Frases = { ...cfg.phrases };
      for (const k of Object.keys(DEF_PHRASES) as (keyof Frases)[]) {
        const v = dto.phrases[k];
        if (v == null) continue;
        if (Array.isArray(DEF_PHRASES[k])) {
          const arr = (Array.isArray(v) ? v : [v]).map((x) => String(x).trim().slice(0, 500)).filter(Boolean);
          if (arr.length) (ph[k] as string[]) = arr.slice(0, 20);
        } else if (typeof v === 'string' && v.trim()) (ph[k] as string) = v.trim().slice(0, 1000);
      }
      cfg.phrases = ph;
    }
    if (dto.agrupaciones) {
      const ids = Object.values(dto.agrupaciones).filter(Boolean);
      const existentes = ids.length ? await this.agrRepo.count({ where: { id: In(ids) } }) : 0;
      if (existentes !== new Set(ids).size) throw new BadRequestException('Alguna agrupación no existe.');
      const mapa: Record<string, string> = {};
      for (const [g, id] of Object.entries(dto.agrupaciones)) {
        if (!a.circular[g]) throw new BadRequestException(`Agrupación desconocida: ${g}`);
        if (id) mapa[g] = id;
      }
      a.agrupaciones = mapa;
    }
    // Solo las claves que cambian (config || parcial): no pisa lo que la mesa
    // decide al mismo tiempo (criterios opcionales, modo de lectura)
    const parcial: Partial<ConfigAudicion> = {};
    (['pass', 'improve', 'weights', 'gate', 'plazas', 'inclOpin', 'obs', 'phrases'] as const).forEach((k) => {
      if (dto[k] != null) (parcial as Record<string, unknown>)[k] = cfg[k];
    });
    await this.dataSource.query(
      `UPDATE audiciones SET config = config || $2::jsonb, agrupaciones = $3::jsonb, actualizado_en = now() WHERE id = $1`,
      [a.id, JSON.stringify(parcial), JSON.stringify(a.agrupaciones)],
    );
    await this.registrar(a.id, por, 'ajustes actualizados: ' + Object.keys(dto).join(', '));
    return this.resumenCoordinacion();
  }

  // Copia la circular vigente (data/circular-integradas-2026.ts) a la convocatoria
  // y reasigna el instrumento de los aspirantes cuyo instrumento ya no existe
  // (p. ej. «Trombón, barítono y tuba» separado en dos). Solo sin valoraciones:
  // las notas guardadas usan las claves de los criterios anteriores.
  async actualizarCircular(por: string) {
    const a = await this.activa();
    if (await this.valRepo.exists({ where: { audicionId: a.id } }))
      throw new ConflictException('Ya hay valoraciones: reinícialas antes de actualizar los criterios de la circular.');
    const circular = CIRCULAR_INTEGRADAS_2026;
    const filas = await this.filasAspirantes(a);
    const inv = this.inverso(a);
    let reasignados = 0, sinInstrumento = 0;
    for (const f of filas) {
      const g = inv[f.agrupacionId];
      const G = circular[g];
      if (!G) continue;
      const vigente = f.instrumentoCircular === 'perc' ? G.instruments.some((i) => i.perc) : G.instruments.some((i) => i.id === f.instrumentoCircular);
      if (f.instrumentoCircular && vigente) continue;
      const nuevo = instIdAutomatico(circular, g, f.instrumentoAudicion || f.estudiante.instrumento || '');
      if (nuevo !== f.instrumentoCircular) {
        await this.eaRepo.update(f.id, { instrumentoCircular: nuevo });
        reasignados++;
      }
      if (!nuevo) sinInstrumento++;
    }
    // Decisiones de la mesa que apuntaban a instrumentos que ya no existen
    const existe = (k: string) => { const [g, id] = k.split('|'); return !!circular[g]?.instruments.some((i) => i.id === id); };
    const optional = Object.fromEntries(Object.entries(a.config.optional || {}).filter(([k]) => existe(k)));
    const lecmode = Object.fromEntries(Object.entries(a.config.lecmode || {}).filter(([k]) => existe(k)));
    const plazas = Object.fromEntries(Object.entries(a.config.plazas || {}).filter(([k]) => k.endsWith('|perc') || existe(k)));
    await this.dataSource.query(
      `UPDATE audiciones SET circular = $2::jsonb, config = config || $3::jsonb, actualizado_en = now() WHERE id = $1`,
      [a.id, JSON.stringify(circular), JSON.stringify({ optional, lecmode, plazas })],
    );
    await this.registrar(a.id, por, `criterios de la circular actualizados: ${reasignados} aspirantes reasignados, ${sinInstrumento} sin instrumento`);
    return { reasignados, sinInstrumento };
  }

  // ---------- instrumentos por agrupación (parametrización) ----------

  private async instrumentoConNotas(a: Audicion, g: string, instId: string): Promise<boolean> {
    const asp = this.aMotor(a, await this.filasAspirantes(a)).map((x) => x.asp);
    return hayNotasEnInstrumento(asp, await this.valoracionesPorAspirante(a), g, instId);
  }

  // Reasigna automáticamente a los aspirantes de la agrupación sin instrumento
  // (o con uno que ya no existe) según nombres y sinónimos de la circular.
  private async reasignarGrupo(a: Audicion, g: string, circular: Audicion['circular']): Promise<number> {
    const G = circular[g];
    const agrId = a.agrupaciones[g];
    if (!G || !agrId) return 0;
    const filas = await this.eaRepo.find({ where: { audicionId: a.id, agrupacionId: agrId }, relations: { estudiante: true } });
    let n = 0;
    for (const f of filas) {
      const vigente = f.instrumentoCircular === 'perc' ? G.instruments.some((i) => i.perc) : G.instruments.some((i) => i.id === f.instrumentoCircular);
      if (f.instrumentoCircular && vigente) continue;
      const nuevo = instIdAutomatico(circular, g, f.instrumentoAudicion || f.estudiante.instrumento || '');
      if (nuevo !== f.instrumentoCircular) { await this.eaRepo.update(f.id, { instrumentoCircular: nuevo }); n++; }
    }
    return n;
  }

  async guardarInstrumento(g: string, dto: InstrumentoCircularDto, por: string) {
    const a = await this.activa();
    const G = a.circular[g];
    if (!G) throw new BadRequestException(`Agrupación desconocida: ${g}`);
    if (dto.areas.some((x) => !AREAS.includes(x))) throw new BadRequestException('Área no válida.');
    const previo = dto.id ? G.instruments.find((i) => i.id === dto.id) : undefined;
    if (dto.id && !previo) throw new NotFoundException('Ese instrumento no existe en la agrupación.');
    let id = previo?.id;
    if (!id) {
      const base = slugId(dto.name);
      id = base;
      for (let k = 2; G.instruments.some((i) => i.id === id) || id === 'perc'; k++) id = `${base}-${k}`;
    }
    const tokens = [...new Set(dto.tokens.map((t) => t.trim().toLowerCase()).filter(Boolean))];
    const usadas = new Set<string>();
    const blocks: Bloque[] = dto.blocks.map((b) => {
      const vieja = b.key && previo?.blocks.find((x) => x.key === b.key);
      let key = vieja ? vieja.key : `${g}|${id}|${slugId(b.label)}`;
      for (let k = 2; usadas.has(key); k++) key = `${g}|${id}|${slugId(b.label)}-${k}`;
      usadas.add(key);
      const items = (b.items || []).map((t) => t.trim()).filter(Boolean);
      return { key, label: b.label.trim(), cat: b.cat, items: items.length ? items : null };
    });
    const nuevo: Instrumento = { id, name: dto.name.trim(), note: dto.note?.trim() || '', tokens, areas: dto.areas, perc: dto.perc, blocks };

    if (previo && (await this.instrumentoConNotas(a, g, id))) {
      const igual = (x: unknown, y: unknown) => JSON.stringify(x) === JSON.stringify(y);
      const firma = (bs: Bloque[]) => bs.map((b) => [b.key, b.cat, !!b.items]);
      if (!igual(firma(previo.blocks), firma(blocks)) || !igual(previo.areas, nuevo.areas) || previo.perc !== nuevo.perc)
        throw new ConflictException('Ya hay notas para este instrumento: solo se pueden cambiar el nombre, los sinónimos y las descripciones de los ejercicios.');
    }

    const instruments = previo ? G.instruments.map((i) => (i.id === id ? nuevo : i)) : [...G.instruments, nuevo];
    await this.dataSource.query(
      `UPDATE audiciones SET circular = jsonb_set(circular, ARRAY[$2::text, 'instruments'], $3::jsonb), actualizado_en = now() WHERE id = $1`,
      [a.id, g, JSON.stringify(instruments)],
    );
    // Categorías sin peso en la agrupación: se agregan con 10 (si no, no contarían en el promedio)
    const nuevasCats = G.coro ? [] : [...new Set(blocks.map((b) => b.cat))].filter((c) => a.config.weights[g]?.[c] == null);
    for (const c of nuevasCats)
      await this.dataSource.query(
        `UPDATE audiciones SET config = jsonb_set(config, ARRAY['weights', $2::text, $3::text], '10'::jsonb) WHERE id = $1`,
        [a.id, g, c],
      );
    const circular = { ...a.circular, [g]: { ...G, instruments } };
    const reasignados = await this.reasignarGrupo(a, g, circular);
    await this.registrar(a.id, por, `instrumento ${previo ? 'editado' : 'agregado'} en ${g}: ${nuevo.name}${reasignados ? ` (${reasignados} aspirantes reasignados)` : ''}`);
    return { id, reasignados, pesosAgregados: nuevasCats };
  }

  async eliminarInstrumento(g: string, instId: string, por: string) {
    const a = await this.activa();
    const G = a.circular[g];
    const previo = G?.instruments.find((i) => i.id === instId);
    if (!previo) throw new NotFoundException('Ese instrumento no existe en la agrupación.');
    if (G.instruments.length === 1) throw new BadRequestException('La agrupación debe tener al menos un instrumento.');
    if (await this.instrumentoConNotas(a, g, instId)) throw new ConflictException('Ya hay notas para este instrumento: no se puede quitar.');
    const instruments = G.instruments.filter((i) => i.id !== instId);
    const clave = `${g}|${instId}`;
    await this.dataSource.query(
      `UPDATE audiciones
          SET circular = jsonb_set(circular, ARRAY[$2::text, 'instruments'], $3::jsonb),
              config = jsonb_set(jsonb_set(jsonb_set(config,
                         '{optional}', (config->'optional') - $4::text),
                         '{lecmode}', (config->'lecmode') - $4::text),
                         '{plazas}', (config->'plazas') - $4::text),
              actualizado_en = now()
        WHERE id = $1`,
      [a.id, g, JSON.stringify(instruments), clave],
    );
    const reasignados = await this.reasignarGrupo(a, g, { ...a.circular, [g]: { ...G, instruments } });
    await this.registrar(a.id, por, `instrumento quitado de ${g}: ${previo.name}`);
    return { reasignados };
  }

  async regenerarToken(por: string) {
    const a = await this.activa();
    const token = randomBytes(24).toString('base64url');
    await this.audRepo.update(a.id, { tokenEvaluacion: token });
    await this.registrar(a.id, por, 'enlace de evaluación regenerado');
    return { tokenEvaluacion: token };
  }

  async jornada(cerrada: boolean, por: string) {
    const a = await this.activa();
    await this.audRepo.update(a.id, { jornadaCerrada: cerrada });
    await this.registrar(a.id, por, cerrada ? 'jornada cerrada' : 'jornada reabierta');
    return { jornadaCerrada: cerrada };
  }

  // Todo lo que coordinación necesita para calcular en el navegador (con el mismo motor)
  async datosCoordinacion() {
    const a = await this.activa();
    const filas = await this.filasAspirantes(a);
    const vals = await this.valoracionesPorAspirante(a);
    return {
      aspirantes: this.aMotor(a, filas).map(({ asp, fila }) => ({
        ...asp,
        documento: fila.estudiante.documento,
        telefono: fila.estudiante.telefono || '',
        email: fila.estudiante.email || '',
        aspirante: fila.aspirante,
        activo: fila.activo,
      })),
      sinAgrupacionMapeada: filas.length - this.aMotor(a, filas).length,
      valoraciones: vals,
    };
  }

  async historial() {
    const a = await this.activa();
    const h = await this.audRepo.findOne({ where: { id: a.id }, select: { id: true, historial: true } });
    const vals: { ts: string; que: string; evaluador: string; aspirante: string }[] = await this.dataSource.query(
      `SELECT (e->>'ts') AS ts, e->>'que' AS que, p.nombre_completo AS evaluador, v.estudiante_agrupacion_id AS aspirante
         FROM audicion_valoraciones v
         JOIN equipo_interno_personas p ON p.id = v.evaluador_id
         CROSS JOIN LATERAL jsonb_array_elements(v.historial) e
        WHERE v.audicion_id = $1
        ORDER BY (e->>'ts')::bigint DESC
        LIMIT 300`,
      [a.id],
    );
    const todo = [
      ...(h?.historial || []).map((e) => ({ ts: e.ts, por: e.por, que: e.que, sid: e.sid || null })),
      ...vals.map((v) => ({ ts: Number(v.ts), por: v.evaluador, que: v.que, sid: v.aspirante })),
    ];
    return todo.sort((x, y) => y.ts - x.ts).slice(0, 300);
  }

  async decidir(eaId: string, dto: DecisionDto, por: string) {
    const a = await this.activa();
    await this.aspiranteDe(a, eaId);
    const motivo = (dto.motivo || '').trim();
    if (dto.outcome && !motivo && !dto.confirmado) throw new BadRequestException('Escribe el motivo del cambio.');
    const sql = dto.outcome
      ? `UPDATE audiciones SET decisiones = jsonb_set(decisiones, ARRAY[$2::text], $3::jsonb) WHERE id = $1`
      : `UPDATE audiciones SET decisiones = decisiones - $2::text WHERE id = $1`;
    const params: unknown[] = [a.id, eaId];
    if (dto.outcome)
      params.push(JSON.stringify({ outcome: dto.outcome, confirmed: true, motive: motivo || 'Confirmado tras el ensayo', by: por, ts: Date.now() }));
    await this.dataSource.query(sql, params);
    await this.registrar(a.id, por, dto.outcome ? `resultado cambiado a ${dto.outcome}: ${motivo}` : 'resultado devuelto al cálculo', eaId);
    return { ok: true };
  }

  // ---------- aspirantes ----------

  private async aspiranteDe(a: Audicion, eaId: string): Promise<EstudianteAgrupacion> {
    const f = await this.eaRepo.findOne({ where: { id: eaId, audicionId: a.id } });
    if (!f) throw new NotFoundException('Ese aspirante no está en la convocatoria.');
    return f;
  }

  // Acepta el código (OSI), el nombre de la circular o el de la agrupación en el sistema
  private resolverGrupo(a: Audicion, valor: string, agrs: AgrupacionIntegrada[]): string | null {
    const v = valor.trim();
    if (!v) return null;
    if (a.circular[v.toUpperCase()]) return v.toUpperCase();
    const k = claveNombre(v);
    const porCircular = Object.values(a.circular).find((G) => claveNombre(G.name) === k);
    if (porCircular) return porCircular.id;
    const agr = agrs.find((x) => claveNombre(x.nombre) === k);
    if (agr) return Object.entries(a.agrupaciones).find(([, id]) => id === agr.id)?.[0] ?? null;
    return null;
  }

  private async inscribir(
    a: Audicion, documento: string, codigo: string, instrumento: string,
  ): Promise<'creado' | 'actualizado'> {
    const g = this.resolverGrupo(a, codigo, await this.agrRepo.find()) ?? codigo.trim().toUpperCase();
    if (!a.circular[g]) throw new BadRequestException(`Agrupación desconocida: ${codigo}`);
    const agrupacionId = a.agrupaciones[g];
    if (!agrupacionId) throw new BadRequestException(`La agrupación ${g} no está vinculada a una agrupación del sistema (Ajustes).`);
    const est = await this.estRepo.findOne({ where: { documento: documento.trim() } });
    if (!est) throw new NotFoundException(`No hay estudiante con documento ${documento}.`);
    const inst = instrumento.trim().slice(0, 100);
    const instId = instIdAutomatico(a.circular, g, inst || est.instrumento || '');
    const fila = await this.eaRepo.findOne({ where: { estudianteId: est.id, agrupacionId } });
    if (fila) {
      // Ya estuvo/está en la agrupación: se marca aspirante sin tocar "activo"
      // (si ya es integrante, audiciona para avanzar dentro de ella)
      const cambioInstrumento = !!inst && inst !== fila.instrumentoAudicion;
      fila.aspirante = true;
      fila.audicionId = a.id;
      if (inst) fila.instrumentoAudicion = inst;
      if (cambioInstrumento || !fila.instrumentoCircular) fila.instrumentoCircular = instId;
      await this.eaRepo.save(fila);
      return 'actualizado';
    }
    await this.eaRepo.save(
      this.eaRepo.create({
        estudianteId: est.id, agrupacionId, activo: false, aspirante: true, audicionId: a.id,
        instrumentoAudicion: inst || null, instrumentoCircular: instId,
      }),
    );
    return 'creado';
  }

  async agregarAspirante(dto: AspiranteManualDto, por: string) {
    const a = await this.activa();
    const r = await this.inscribir(a, dto.documento, dto.agrupacion, dto.instrumento);
    await this.registrar(a.id, por, `aspirante ${r}: ${dto.documento} en ${dto.agrupacion.toUpperCase()}`);
    return { resultado: r };
  }

  async quitarAspirante(eaId: string, por: string) {
    const a = await this.activa();
    const f = await this.aspiranteDe(a, eaId);
    if (await this.valRepo.exists({ where: { audicionId: a.id, estudianteAgrupacionId: eaId } }))
      throw new ConflictException('Ya tiene valoraciones: no se puede quitar de la convocatoria.');
    // No se borra la fila: puede ser una membresía real (activa o histórica)
    f.aspirante = false;
    f.audicionId = null;
    await this.eaRepo.save(f);
    await this.registrar(a.id, por, 'aspirante retirado de la convocatoria', eaId);
    return { ok: true };
  }

  async asignarInstrumento(a: Audicion, eaId: string, instId: string | null, por: string) {
    if (a.jornadaCerrada) throw new ConflictException('La jornada está cerrada.');
    const f = await this.aspiranteDe(a, eaId);
    const g = this.inverso(a)[f.agrupacionId];
    const G = a.circular[g];
    if (instId && instId !== 'perc' && !G?.instruments.some((i) => i.id === instId))
      throw new BadRequestException('Ese instrumento no está en la circular de la agrupación.');
    if (instId === 'perc' && !G?.instruments.some((i) => i.perc)) throw new BadRequestException('La agrupación no tiene percusión.');
    f.instrumentoCircular = instId;
    await this.eaRepo.save(f);
    await this.registrar(a.id, por, `instrumento asignado: ${instId ?? '—'}`, eaId);
    return { ok: true };
  }

  async asignarInstrumentoCoordinacion(eaId: string, instId: string | null, por: string) {
    return this.asignarInstrumento(await this.activa(), eaId, instId, por);
  }

  async plantilla(): Promise<{ archivo: Buffer; nombre: string }> {
    const a = await this.activa();
    const agrs = await this.agrRepo.find({ order: { nombre: 'ASC' } });
    const nombreAgr = (id?: string) => agrs.find((x) => x.id === id)?.nombre ?? '— sin vincular (Ajustes) —';
    const grupos = a.config.orden.map((g) => a.circular[g]).filter(Boolean);
    const ws = XLSX.utils.aoa_to_sheet([
      ['Documento', 'Nombre (referencia)', 'Agrupación', 'Instrumento'],
      ['1000000000', 'Nombre Apellido', grupos[0]?.id ?? 'OSI', 'Violín'],
    ]);
    ws['!cols'] = [{ wch: 16 }, { wch: 34 }, { wch: 14 }, { wch: 20 }];
    const vinculadas = new Set(Object.values(a.agrupaciones));
    const fuera = agrs.filter((x) => !vinculadas.has(x.id));
    const ayuda = XLSX.utils.aoa_to_sheet([
      ['En la columna «Agrupación» escribe el código (o el nombre completo).'],
      [],
      ['Código', 'Agrupación (circular)', 'Agrupación en el sistema', 'Instrumentos con criterios'],
      ...grupos.map((G) => [G.id, G.name, nombreAgr(a.agrupaciones[G.id]), G.instruments.map((i) => i.name.split(' (')[0]).join(', ')]),
      ...(fuera.length
        ? [[], ['Agrupaciones del sistema que NO hacen parte de esta convocatoria (no tienen criterios en la circular):'], ...fuera.map((x) => ['', x.nombre])]
        : []),
    ]);
    ayuda['!cols'] = [{ wch: 10 }, { wch: 34 }, { wch: 34 }, { wch: 80 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Aspirantes');
    XLSX.utils.book_append_sheet(wb, ayuda, 'Agrupaciones');
    return { archivo: XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer, nombre: 'plantilla_aspirantes_audiciones.xlsx' };
  }

  // Excel/CSV con Documento, Agrupación (código) e Instrumento. dry=true solo valida.
  async importar(buffer: Buffer, dry: boolean, por: string) {
    const a = await this.activa();
    let filas: unknown[][];
    try {
      const wb = XLSX.read(buffer, { type: 'buffer' });
      filas = XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
    } catch {
      throw new BadRequestException('No se pudo leer el archivo. Usa la plantilla (.xlsx) o un .csv.');
    }
    const N = (v: unknown) => norm(v);
    const idxEnc = filas.findIndex((f) => f.some((c) => N(c).startsWith('documento')));
    if (idxEnc < 0) throw new BadRequestException('No encontré la columna «Documento».');
    const enc = filas[idxEnc].map(N);
    const col = (...n: string[]) => enc.findIndex((x) => n.some((y) => x.startsWith(y)));
    const cDoc = col('documento'), cAgr = col('agrupacion', 'codigo'), cInst = col('instrumento'), cNom = col('nombre');
    if (cAgr < 0 || cInst < 0) throw new BadRequestException('Faltan las columnas «Agrupación» o «Instrumento».');

    const reporte = {
      total: 0, creados: 0, actualizados: 0,
      errores: [] as { fila: number; documento: string; nombre: string; motivo: string }[],
    };
    const agrs = await this.agrRepo.find();
    const vistos = new Set<string>();
    const validas: { fila: number; doc: string; g: string; inst: string; nombre: string }[] = [];
    filas.slice(idxEnc + 1).forEach((f, i) => {
      const doc = celda(f[cDoc]).replace(/[.\s]/g, '');
      const valorAgr = celda(f[cAgr]);
      const g = this.resolverGrupo(a, valorAgr, agrs) ?? valorAgr.toUpperCase();
      const inst = celda(f[cInst]);
      const nombre = cNom >= 0 ? celda(f[cNom]) : '';
      if (!doc && !g && !inst) return;
      reporte.total++;
      const fila = idxEnc + i + 2;
      const err = (motivo: string) => reporte.errores.push({ fila, documento: doc, nombre, motivo });
      if (!/^[A-Za-z0-9]{4,20}$/.test(doc)) return err('Documento inválido');
      if (!a.circular[g]) {
        const enSistema = agrs.find((x) => claveNombre(x.nombre) === claveNombre(valorAgr));
        return err(enSistema
          ? `«${enSistema.nombre}» no hace parte de esta convocatoria (no tiene criterios en la circular)`
          : `Agrupación desconocida «${valorAgr}»`);
      }
      if (!a.agrupaciones[g]) return err(`${g} no está vinculada a una agrupación del sistema`);
      if (vistos.has(doc + '|' + g)) return err('Repetido en el archivo');
      vistos.add(doc + '|' + g);
      validas.push({ fila, doc, g, inst, nombre });
    });
    const docs = [...new Set(validas.map((v) => v.doc))];
    const existentes = docs.length
      ? new Set((await this.estRepo.find({ where: { documento: In(docs) }, select: { id: true, documento: true } })).map((e) => e.documento))
      : new Set<string>();
    const ok = validas.filter((v) => {
      if (existentes.has(v.doc)) return true;
      reporte.errores.push({ fila: v.fila, documento: v.doc, nombre: v.nombre, motivo: 'No existe como estudiante en el sistema' });
      return false;
    });
    if (!dry) {
      for (const v of ok) {
        const r = await this.inscribir(a, v.doc, v.g, v.inst);
        if (r === 'creado') reporte.creados++;
        else reporte.actualizados++;
      }
      await this.registrar(a.id, por, `importación: ${reporte.creados} nuevos, ${reporte.actualizados} actualizados, ${reporte.errores.length} con error`);
    } else {
      reporte.creados = ok.length; // en simulación: los que se cargarían
    }
    reporte.errores.sort((x, y) => x.fila - y.fila);
    return { dry, ...reporte };
  }

  // ---------- publicar y aplicar ----------

  private async calcular(a: Audicion) {
    const filas = await this.filasAspirantes(a);
    const lista = this.aMotor(a, filas);
    const asp = lista.map((x) => x.asp);
    const vals = await this.valoracionesPorAspirante(a);
    const all = calcAll(a.circular, a.config, asp, vals, a.decisiones || {});
    return { lista, asp, all };
  }

  async publicar(grupos: string[], por: string) {
    const a = await this.activa();
    const { asp, all } = await this.calcular(a);
    const resumen: Record<string, { publicados: number; pendientes: number }> = {};
    for (const g of grupos) {
      if (!a.circular[g]) throw new BadRequestException(`Agrupación desconocida: ${g}`);
      const p: Publicacion = { ts: Date.now(), por, resultados: {} };
      let pendientes = 0;
      asp.filter((s) => s.g === g).forEach((s) => {
        const r = all[s.id];
        if (!r.outcome) { pendientes++; return; }
        p.resultados[s.id] = { outcome: r.outcome, informe: reportFor(a.circular, a.config, s, r, a.anio) };
      });
      await this.dataSource.query(
        `UPDATE audiciones SET publicados = jsonb_set(publicados, ARRAY[$2::text], $3::jsonb) WHERE id = $1`,
        [a.id, g, JSON.stringify(p)],
      );
      resumen[g] = { publicados: Object.keys(p.resultados).length, pendientes };
      await this.registrar(a.id, por, `resultados publicados en ${g}: ${resumen[g].publicados} (${pendientes} pendientes sin publicar)`);
    }
    return resumen;
  }

  async despublicar(grupo: string, por: string) {
    const a = await this.activa();
    await this.dataSource.query(`UPDATE audiciones SET publicados = publicados - $2::text WHERE id = $1`, [a.id, grupo]);
    await this.registrar(a.id, por, `resultados retirados de la consulta en ${grupo}`);
    return { ok: true };
  }

  // Pasa los resultados PUBLICADOS a estudiantes_agrupacion:
  //   pasa / pasa con aspectos → activo = true, aspirante = false
  //   no pasa / sin plaza / no se presentó → aspirante = false (activo queda como estaba)
  //   preseleccionado (coros) → sigue aspirante hasta confirmar
  async aplicar(grupo: string, por: string) {
    const a = await this.activa();
    const pub = await this.audRepo.findOne({ where: { id: a.id }, select: { id: true, publicados: true } });
    const p = pub?.publicados?.[grupo];
    if (!p) throw new ConflictException('Primero publica los resultados de esa agrupación.');
    const ingresan: string[] = [], cierran: string[] = [];
    Object.entries(p.resultados).forEach(([id, r]) => {
      if (r.outcome === 'pasa' || r.outcome === 'mejora') ingresan.push(id);
      else if (r.outcome !== 'presel') cierran.push(id);
    });
    await this.dataSource.transaction(async (m) => {
      if (ingresan.length)
        await m.update(EstudianteAgrupacion, { id: In(ingresan), audicionId: a.id }, { activo: true, aspirante: false });
      if (cierran.length) await m.update(EstudianteAgrupacion, { id: In(cierran), audicionId: a.id }, { aspirante: false });
      await m.query(
        `UPDATE audiciones SET aplicados = jsonb_set(aplicados, ARRAY[$2::text], $3::jsonb) WHERE id = $1`,
        [a.id, grupo, JSON.stringify({ ts: Date.now(), por })],
      );
    });
    await this.registrar(a.id, por, `resultados aplicados en ${grupo}: ${ingresan.length} ingresan, ${cierran.length} no ingresan`);
    return { ingresan: ingresan.length, noIngresan: cierran.length };
  }

  // ============================================================
  // EVALUADOR (enlace público con token + documento del equipo interno)
  // ============================================================

  async infoEnlace(token: string) {
    const a = await this.porToken(token);
    return { nombre: a.nombre, anio: a.anio, jornadaCerrada: a.jornadaCerrada };
  }

  async ingresar(token: string, documento: string) {
    const a = await this.porToken(token);
    const p = await this.personaRepo.findOne({ where: { documento: documento.trim(), activo: true } });
    // Mismo mensaje en ambos casos para no revelar quién es del equipo
    if (!p) throw new ForbiddenException('Ese documento no corresponde a una persona activa del equipo interno.');
    const payload: PayloadSesion = { sub: p.id, nombre: p.nombreCompleto, aud: a.id, tk: huella(token), typ: 'evaluador-audicion' };
    await this.registrar(a.id, p.nombreCompleto, 'ingreso de evaluador');
    return { sesion: await this.jwt.signAsync(payload), evaluador: { id: p.id, nombre: p.nombreCompleto } };
  }

  // Valida la sesión del evaluador. 403 (no 401) para que el interceptor del
  // front no intente refrescar la sesión de administrador.
  async sesion(token: string, cabecera: string | undefined): Promise<{ a: Audicion; s: SesionEvaluador }> {
    const a = await this.porToken(token);
    if (!cabecera) throw new ForbiddenException('Ingresa tu documento para valorar.');
    let p: PayloadSesion;
    try {
      p = await this.jwt.verifyAsync<PayloadSesion>(cabecera);
    } catch {
      throw new ForbiddenException('Tu sesión de evaluación venció. Ingresa de nuevo tu documento.');
    }
    if (p.typ !== 'evaluador-audicion' || p.aud !== a.id || p.tk !== huella(token))
      throw new ForbiddenException('Tu sesión de evaluación ya no es válida. Ingresa de nuevo tu documento.');
    return { a, s: { personaId: p.sub, nombre: p.nombre, audicionId: a.id } };
  }

  async datosEvaluador(a: Audicion, s: SesionEvaluador) {
    const filas = await this.filasAspirantes(a);
    const lista = this.aMotor(a, filas);
    const vals = await this.valoracionesPorAspirante(a);
    const asp = lista.map((x) => x.asp);
    // Cuántas valoraciones completas o "no se presentó" tiene cada aspirante (sin exponer notas ajenas)
    const otros: Record<string, number> = {};
    asp.forEach((st) => {
      const rs = (vals[st.id] || []).filter((r) => r.evaluadorId !== s.personaId && (r.nopres || Object.keys(r.scores).length));
      if (rs.length) otros[st.id] = rs.length;
    });
    // Instrumentos con notas: bloquean opcionales y modo de lectura
    const bloqueos: string[] = [];
    Object.values(a.circular).forEach((G) =>
      G.instruments.forEach((i) => { if (hayNotasEnInstrumento(asp, vals, G.id, i.id)) bloqueos.push(G.id + '|' + i.id); }),
    );
    const mias: Record<string, Valoracion> = {};
    asp.forEach((st) => {
      const m = (vals[st.id] || []).find((r) => r.evaluadorId === s.personaId);
      if (m) mias[st.id] = m;
    });
    return {
      audicion: {
        nombre: a.nombre, anio: a.anio, jornadaCerrada: a.jornadaCerrada, circular: a.circular,
        config: { orden: a.config.orden, optional: a.config.optional, lecmode: a.config.lecmode },
      },
      evaluador: { id: s.personaId, nombre: s.nombre },
      aspirantes: asp, // sin documento ni contacto
      mias, otros, bloqueos,
    };
  }

  // Promedio y resultado de todos los aspirantes para las mesas (artistas
  // formadores): se ve en la lista mientras valoran y deliberan.
  async resultadosParaEvaluador(a: Audicion) {
    const { all } = await this.calcular(a);
    const resultados: Record<string, {
      resultado: string; pasa: boolean | null; promedio: number | null; evaluaciones: number;
      alertas: string[]; decidido: boolean;
    }> = {};
    Object.entries(all).forEach(([id, r]) => {
      resultados[id] = {
        resultado: r.outcome ? OUT[r.outcome] : STAT[r.status],
        pasa: r.outcome ? r.outcome === 'pasa' || r.outcome === 'mejora' || r.outcome === 'presel' : null,
        promedio: r.avg == null ? null : Math.round(r.avg * 10) / 10,
        evaluaciones: r.n,
        alertas: r.alerts,
        decidido: !!r.override,
      };
    });
    return { umbrales: { pasa: a.config.pass, mejora: a.config.improve, lectura: a.config.gate || {} }, resultados };
  }

  async guardarValoracion(a: Audicion, s: SesionEvaluador, eaId: string, dto: GuardarValoracionDto) {
    if (a.jornadaCerrada) throw new ConflictException('La jornada está cerrada: las valoraciones ya no se pueden editar.');
    await this.aspiranteDe(a, eaId);
    const scores: Record<string, number> = {};
    for (const [k, v] of Object.entries(dto.scores || {})) {
      if (k.length > 200) continue;
      if (!Number.isInteger(v) || v < 1 || v > 10) throw new BadRequestException('Las notas van de 1 a 10.');
      scores[k] = v;
    }
    const adapt: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(dto.adapt || {})) if (v === true && k.length <= 200) adapt[k] = true;

    const previa = await this.valRepo.findOne({
      where: { audicionId: a.id, estudianteAgrupacionId: eaId, evaluadorId: s.personaId },
    });
    // Historial: qué cambió respecto a lo guardado
    const cambios: string[] = [];
    const ant = previa?.scores || {};
    new Set([...Object.keys(ant), ...Object.keys(scores)]).forEach((k) => {
      if (ant[k] !== scores[k]) cambios.push(`${k}: ${ant[k] ?? '—'} → ${scores[k] ?? '—'}`);
    });
    if ((previa?.noPresento ?? false) !== dto.nopres) cambios.push(`no se presentó: ${dto.nopres ? 'sí' : 'no'}`);
    const antAd = previa?.adapt || {};
    new Set([...Object.keys(antAd), ...Object.keys(adapt)]).forEach((k) => {
      if (!!antAd[k] !== !!adapt[k]) cambios.push(`${k}: adaptación ${adapt[k] ? 'sí' : 'no'}`);
    });

    const datos = {
      rol: dto.rol, picks: dto.picks.slice(0, 20), scores, adapt, noPresento: dto.nopres, revisar: dto.review,
      nota: dto.note?.trim() || null, cuerda: dto.cuerda?.trim() || null,
    };
    let id: string;
    if (previa) {
      await this.valRepo.update(previa.id, datos);
      id = previa.id;
    } else {
      const nueva = await this.valRepo.save(
        this.valRepo.create({ audicionId: a.id, estudianteAgrupacionId: eaId, evaluadorId: s.personaId, ...datos, historial: [] }),
      );
      id = nueva.id;
    }
    if (cambios.length) {
      const e = cambios.slice(0, 30).map((que) => ({ ts: Date.now(), que }));
      await this.dataSource.query(
        `UPDATE audicion_valoraciones SET historial = historial || $1::jsonb WHERE id = $2`,
        [JSON.stringify(e), id],
      );
    }
    return { ok: true, guardado: Date.now() };
  }

  // Decisiones de la mesa por instrumento: criterios «—» que se evalúan y modo lectura/pasajes.
  // Se bloquean con la primera nota de ese instrumento.
  async mesa(a: Audicion, s: SesionEvaluador, dto: MesaDto) {
    if (a.jornadaCerrada) throw new ConflictException('La jornada está cerrada.');
    const [g, instId] = dto.clave.split('|');
    const inst = a.circular[g]?.instruments.find((i) => i.id === instId);
    if (!inst) throw new BadRequestException('Instrumento desconocido.');
    const filas = await this.filasAspirantes(a);
    const asp = this.aMotor(a, filas).map((x) => x.asp);
    if (hayNotasEnInstrumento(asp, await this.valoracionesPorAspirante(a), g, instId))
      throw new ConflictException('Ya hay notas para este instrumento: la decisión de la mesa quedó bloqueada.');
    // jsonb_set sobre la clave del instrumento: no pisa otros cambios de config
    if (dto.optional) {
      const validas = new Set(inst.blocks.filter((b) => !b.items).map((b) => b.key));
      const m: Record<string, boolean> = {};
      Object.entries(dto.optional).forEach(([k, v]) => { if (validas.has(k) && v === true) m[k] = true; });
      await this.dataSource.query(
        `UPDATE audiciones SET config = jsonb_set(config, ARRAY['optional', $2::text], $3::jsonb) WHERE id = $1`,
        [a.id, dto.clave, JSON.stringify(m)],
      );
    }
    if (dto.lecmode)
      await this.dataSource.query(
        `UPDATE audiciones SET config = jsonb_set(config, ARRAY['lecmode', $2::text], $3::jsonb) WHERE id = $1`,
        [a.id, dto.clave, JSON.stringify(dto.lecmode)],
      );
    await this.registrar(a.id, s.nombre, `mesa ${dto.clave}: ${dto.lecmode ? 'lectura=' + dto.lecmode : 'criterios opcionales'}`);
    const act = await this.audRepo.findOneOrFail({ where: { id: a.id }, select: { id: true, config: true } });
    return { optional: act.config.optional, lecmode: act.config.lecmode };
  }

  // ============================================================
  // RESULTADOS (enlace público por documento)
  // ============================================================

  // Misma respuesta si el documento no existe o no tiene nada publicado:
  // la consulta pública no debe servir para saber quién es estudiante.
  async consultarResultado(documento: string) {
    const resultados: { agrupacion: string; convocatoria: string; resultado: string; informe: string }[] = [];
    const est = await this.estRepo.findOne({ where: { documento: documento.trim() }, select: { id: true } });
    if (!est) return { resultados };
    const filas = await this.eaRepo.find({ where: { estudianteId: est.id }, relations: { agrupacion: true } });
    const conAudicion = filas.filter((f) => f.audicionId);
    if (!conAudicion.length) return { resultados };
    const auds = await this.audRepo.find({
      where: { id: In([...new Set(conAudicion.map((f) => f.audicionId as string))]) },
      select: { id: true, nombre: true, anio: true, agrupaciones: true, circular: true, publicados: true },
    });
    conAudicion.forEach((f) => {
      const a = auds.find((x) => x.id === f.audicionId);
      if (!a) return;
      const g = this.inverso(a)[f.agrupacionId];
      const r = g ? a.publicados?.[g]?.resultados?.[f.id] : undefined;
      if (!r) return;
      resultados.push({ agrupacion: a.circular[g]?.name || f.agrupacion?.nombre || g, convocatoria: a.nombre, resultado: OUT[r.outcome], informe: r.informe });
    });
    return { resultados };
  }
}
