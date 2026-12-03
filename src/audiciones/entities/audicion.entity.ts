import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Circular, ConfigAudicion, Decision, Outcome } from '../motor/audicion-motor';

export interface ResultadoPublicado {
  outcome: Outcome;
  informe: string;
}
export interface Publicacion {
  ts: number;
  por: string;
  resultados: Record<string, ResultadoPublicado>; // estudiante_agrupacion.id -> resultado
}
export interface EntradaHistorial {
  ts: number;
  por: string;
  que: string;
  sid?: string;
}

@Entity('audiciones')
export class Audicion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'integer' })
  anio: number;

  @Column({ default: true })
  activa: boolean;

  @Column({ type: 'jsonb' })
  circular: Circular;

  @Column({ type: 'jsonb' })
  config: ConfigAudicion;

  // código de la circular (OSI, OSINT…) -> agrupaciones_integradas.id
  @Column({ type: 'jsonb', default: {} })
  agrupaciones: Record<string, string>;

  @Column({ name: 'token_evaluacion', length: 64, unique: true, select: false })
  tokenEvaluacion: string;

  @Column({ name: 'jornada_cerrada', default: false })
  jornadaCerrada: boolean;

  @Column({ type: 'jsonb', default: {} })
  decisiones: Record<string, Decision>;

  @Column({ type: 'jsonb', default: {}, select: false })
  publicados: Record<string, Publicacion>;

  @Column({ type: 'jsonb', default: {} })
  aplicados: Record<string, { ts: number; por: string }>;

  @Column({ type: 'jsonb', default: [], select: false })
  historial: EntradaHistorial[];

  @CreateDateColumn({ name: 'creado_en', type: 'timestamptz' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizado_en', type: 'timestamptz' })
  actualizadoEn: Date;
}
