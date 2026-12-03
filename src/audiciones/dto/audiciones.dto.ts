import { Type } from 'class-transformer';
import {
  ArrayMaxSize, ArrayMinSize, IsArray, ValidateNested, IsBoolean, IsIn, IsInt, IsNotEmpty, IsNumber, IsObject, IsOptional,
  IsString, Matches, Max, MaxLength, Min,
} from 'class-validator';

const DOCUMENTO = /^[A-Za-z0-9]{4,20}$/;

// ---------- coordinación ----------
export class CrearAudicionDto {
  @IsString() @IsNotEmpty() @MaxLength(150)
  nombre: string;

  @IsInt() @Min(2024) @Max(2100)
  anio: number;
}

// Todos opcionales: se aplica lo que venga. Los objetos se validan en el service.
export class ActualizarConfigDto {
  @IsOptional() @IsNumber() @Min(1) @Max(10)
  pass?: number;

  @IsOptional() @IsNumber() @Min(1) @Max(10)
  improve?: number;

  @IsOptional() @IsObject()
  weights?: Record<string, Record<string, number>>;

  @IsOptional() @IsObject()
  gate?: Record<string, number>;

  @IsOptional() @IsObject()
  plazas?: Record<string, number>;

  @IsOptional() @IsBoolean()
  inclOpin?: boolean;

  @IsOptional() @IsObject()
  phrases?: Record<string, string | string[]>;

  @IsOptional() @IsString() @MaxLength(5000)
  obs?: string;

  // código de la circular -> agrupaciones_integradas.id
  @IsOptional() @IsObject()
  agrupaciones?: Record<string, string>;
}

export class JornadaDto {
  @IsBoolean()
  cerrada: boolean;
}

export class DecisionDto {
  // null = volver al resultado que calcula la herramienta
  @IsOptional() @IsIn(['pasa', 'mejora', 'nopasa', null])
  outcome: 'pasa' | 'mejora' | 'nopasa' | null;

  @IsOptional() @IsBoolean()
  confirmado?: boolean; // coros: confirmar ingreso tras el ensayo

  @IsString() @MaxLength(1000)
  motivo: string;
}

export class GruposDto {
  @IsArray() @ArrayMaxSize(30) @IsString({ each: true })
  grupos: string[];
}

export class AspiranteManualDto {
  @Matches(DOCUMENTO, { message: 'Documento inválido' })
  documento: string;

  @IsString() @IsNotEmpty() @MaxLength(20)
  agrupacion: string; // código de la circular (OSI, OSINT…)

  @IsString() @IsNotEmpty() @MaxLength(100)
  instrumento: string;
}

// ---------- evaluador (enlace público) ----------
export class IngresarEvaluadorDto {
  @Matches(DOCUMENTO, { message: 'Documento inválido' })
  documento: string;
}

export class InstrumentoDto {
  // id de un instrumento de la circular, 'perc' o null para desasignar
  @IsOptional() @IsString() @MaxLength(60)
  instrumentoCircular: string | null;
}

export class MesaDto {
  // "g|instId"
  @IsString() @MaxLength(80)
  clave: string;

  @IsOptional() @IsObject()
  optional?: Record<string, boolean>;

  @IsOptional() @IsIn(['both', 'same', 'lectura', 'pasajes'])
  lecmode?: 'both' | 'same' | 'lectura' | 'pasajes';
}

export class GuardarValoracionDto {
  @IsIn(['decide', 'opina'])
  rol: 'decide' | 'opina';

  @IsArray() @ArrayMaxSize(20) @IsString({ each: true })
  picks: string[];

  @IsObject()
  scores: Record<string, number>;

  @IsObject()
  adapt: Record<string, boolean>;

  @IsBoolean()
  nopres: boolean;

  @IsBoolean()
  review: boolean;

  @IsOptional() @IsString() @MaxLength(2000)
  note?: string;

  @IsOptional() @IsString() @MaxLength(40)
  cuerda?: string;
}

// ---------- resultados (enlace público) ----------
export class ConsultarResultadoDto {
  @Matches(DOCUMENTO, { message: 'Documento inválido' })
  documento: string;
}

// ---------- instrumentos de la circular (parametrización de coordinación) ----------
export class EjercicioDto {
  @IsOptional() @IsString() @MaxLength(200)
  key?: string; // vacío = ejercicio nuevo

  @IsString() @IsNotEmpty() @MaxLength(120)
  label: string;

  @IsIn(['tecnica', 'obra', 'lectura', 'extractos', 'teoria', 'vocal'])
  cat: string;

  // vacío o null = criterio «—» que la mesa decide si evalúa
  @IsOptional() @IsArray() @ArrayMaxSize(20) @IsString({ each: true }) @MaxLength(1000, { each: true })
  items: string[] | null;
}

export class InstrumentoCircularDto {
  @IsOptional() @IsString() @MaxLength(60)
  id?: string; // vacío = instrumento nuevo

  @IsString() @IsNotEmpty() @MaxLength(100)
  name: string;

  @IsOptional() @IsString() @MaxLength(1000)
  note?: string;

  // sinónimos con los que puede venir en el listado (violonchelo, chelo…)
  @IsArray() @ArrayMaxSize(20) @IsString({ each: true }) @MaxLength(60, { each: true })
  tokens: string[];

  @IsArray() @ArrayMinSize(1) @ArrayMaxSize(3) @IsString({ each: true })
  areas: string[];

  @IsBoolean()
  perc: boolean;

  @IsArray() @ArrayMinSize(1) @ArrayMaxSize(20) @ValidateNested({ each: true }) @Type(() => EjercicioDto)
  blocks: EjercicioDto[];
}
