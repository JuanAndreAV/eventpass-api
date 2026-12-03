import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { AgrupacionIntegrada } from './agrupacion-integrada.entity';
import { Estudiante } from 'src/estudiantes/entities/estudiante.entity';
// Importa aquí tu entidad de Estudiante existente (ej: import { Estudiante } from '../estudiantes/estudiante.entity';)

@Entity('estudiantes_agrupacion')
@Unique(['estudianteId', 'agrupacionId'])
export class EstudianteAgrupacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'estudiante_id', type: 'uuid' })
  estudianteId: string;

  @Column({ name: 'agrupacion_id', type: 'uuid' })
  agrupacionId: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  // Audiciones: se presenta a esta agrupación (o a avanzar dentro de ella).
  // Quien entra nuevo queda activo=false hasta que se aplican los resultados.
  @Column({ type: 'boolean', default: false })
  aspirante: boolean;

  // Convocatoria a la que se presentó la última vez (null = nunca audicionó)
  @Column({ name: 'audicion_id', type: 'uuid', nullable: true })
  audicionId: string | null;

  // Instrumento tal como vino en el listado de la convocatoria
  @Column({ name: 'instrumento_audicion', type: 'varchar', length: 100, nullable: true })
  instrumentoAudicion: string | null;

  // Instrumento de la circular con el que se valora ('perc' = percusión con varios)
  @Column({ name: 'instrumento_circular', type: 'varchar', length: 60, nullable: true })
  instrumentoCircular: string | null;

  @CreateDateColumn({ name: 'creado_en', type: 'timestamptz' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizado_en', type: 'timestamptz' })
  actualizadoEn: Date;

  // Relación ManyToOne hacia la Agrupación
  @ManyToOne(() => AgrupacionIntegrada, (agrupacion) => agrupacion.estudiantesRelacion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'agrupacion_id' })
  agrupacion: AgrupacionIntegrada;

  
  @ManyToOne(() => Estudiante, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'estudiante_id' })
  estudiante: Estudiante;
  
}