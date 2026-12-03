import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import { EquipoInterno } from '../../equipo-interno/entities/equipo-interno.entity';
import { EstudianteAgrupacion } from '../../agrupacion-integrada/entities/estudiante-agrupacion.entity';
import type { Rol } from '../motor/audicion-motor';

// Una fila por aspirante × evaluador. Solo la escribe ese evaluador.
@Entity('audicion_valoraciones')
@Unique('uq_audicion_valoracion', ['audicionId', 'estudianteAgrupacionId', 'evaluadorId'])
export class AudicionValoracion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'audicion_id', type: 'uuid' })
  audicionId: string;

  @Column({ name: 'estudiante_agrupacion_id', type: 'uuid' })
  estudianteAgrupacionId: string;

  @ManyToOne(() => EstudianteAgrupacion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'estudiante_agrupacion_id' })
  aspirante: EstudianteAgrupacion;

  @Column({ name: 'evaluador_id', type: 'uuid' })
  evaluadorId: string;

  @ManyToOne(() => EquipoInterno, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'evaluador_id' })
  evaluador: EquipoInterno;

  @Column({ type: 'varchar', length: 10, default: 'decide' })
  rol: Rol;

  @Column({ type: 'jsonb', default: [] })
  picks: string[];

  @Column({ type: 'jsonb', default: {} })
  scores: Record<string, number>;

  @Column({ type: 'jsonb', default: {} })
  adapt: Record<string, boolean>;

  @Column({ name: 'no_presento', default: false })
  noPresento: boolean;

  @Column({ default: false })
  revisar: boolean;

  @Column({ type: 'text', nullable: true })
  nota: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  cuerda: string | null;

  @Column({ type: 'jsonb', default: [], select: false })
  historial: { ts: number; que: string }[];

  @CreateDateColumn({ name: 'creado_en', type: 'timestamptz' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizado_en', type: 'timestamptz' })
  actualizadoEn: Date;
}
