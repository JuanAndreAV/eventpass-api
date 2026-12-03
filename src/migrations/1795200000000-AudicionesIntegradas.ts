import { MigrationInterface, QueryRunner } from 'typeorm';

// Audiciones de agrupaciones integradas (herramienta de valoración de
// coordinación académica, antes un HTML con localStorage).
//
// - Los aspirantes NO tienen tabla propia: son filas de estudiantes_agrupacion
//   con aspirante = true. Quien entra nuevo a una agrupación queda con
//   activo = false hasta que se aplican los resultados (pasa → activo = true,
//   aspirante = false). Todas las consultas existentes filtran activo = true,
//   así que un aspirante no aparece como integrante antes de tiempo.
//   Quien ya está en la agrupación y audiciona para avanzar conserva su fila
//   (activo = true) y solo se marca aspirante.
// - audiciones: la convocatoria con la circular y la parametrización.
// - audicion_valoraciones: una fila por aspirante × evaluador; el evaluador
//   es una persona de equipo_interno_personas (evidencia de quién valoró).
export class AudicionesIntegradas1795200000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "roles" ("codigo", "nombre", "descripcion") VALUES
        ('COORDINACION', 'Coordinación académica', 'Parametriza y consolida las audiciones de agrupaciones integradas')
      ON CONFLICT ("codigo") DO NOTHING
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS audiciones (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        nombre varchar(150) NOT NULL,
        anio integer NOT NULL,
        activa boolean NOT NULL DEFAULT true,
        -- criterios por agrupación/instrumento (copia editable de la circular)
        circular jsonb NOT NULL,
        -- umbrales, pesos, filtro de lectura, plazas, frases de informes…
        config jsonb NOT NULL,
        -- código de la circular (OSI, OSINT…) -> agrupaciones_integradas.id
        agrupaciones jsonb NOT NULL DEFAULT '{}'::jsonb,
        token_evaluacion varchar(64) NOT NULL UNIQUE,
        jornada_cerrada boolean NOT NULL DEFAULT false,
        -- cambios de resultado hechos por coordinación, con motivo
        decisiones jsonb NOT NULL DEFAULT '{}'::jsonb,
        -- foto de resultados + informes publicados por agrupación (lo único que ve el estudiante)
        publicados jsonb NOT NULL DEFAULT '{}'::jsonb,
        -- agrupaciones cuyos resultados ya se aplicaron a estudiantes_agrupacion
        aplicados jsonb NOT NULL DEFAULT '{}'::jsonb,
        historial jsonb NOT NULL DEFAULT '[]'::jsonb,
        creado_en timestamptz NOT NULL DEFAULT now(),
        actualizado_en timestamptz NOT NULL DEFAULT now()
      )
    `);

    await queryRunner.query(`
      ALTER TABLE estudiantes_agrupacion
        ADD COLUMN IF NOT EXISTS aspirante boolean NOT NULL DEFAULT false,
        ADD COLUMN IF NOT EXISTS audicion_id uuid REFERENCES audiciones(id) ON DELETE SET NULL,
        ADD COLUMN IF NOT EXISTS instrumento_audicion varchar(100),
        ADD COLUMN IF NOT EXISTS instrumento_circular varchar(60)
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_estudiantes_agrupacion_audicion
        ON estudiantes_agrupacion (audicion_id) WHERE audicion_id IS NOT NULL
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS audicion_valoraciones (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        audicion_id uuid NOT NULL REFERENCES audiciones(id) ON DELETE CASCADE,
        estudiante_agrupacion_id uuid NOT NULL REFERENCES estudiantes_agrupacion(id) ON DELETE CASCADE,
        evaluador_id uuid NOT NULL REFERENCES equipo_interno_personas(id) ON DELETE RESTRICT,
        rol varchar(10) NOT NULL DEFAULT 'decide' CHECK (rol IN ('decide', 'opina')),
        picks jsonb NOT NULL DEFAULT '[]'::jsonb,
        scores jsonb NOT NULL DEFAULT '{}'::jsonb,
        adapt jsonb NOT NULL DEFAULT '{}'::jsonb,
        no_presento boolean NOT NULL DEFAULT false,
        revisar boolean NOT NULL DEFAULT false,
        nota text,
        cuerda varchar(40),
        historial jsonb NOT NULL DEFAULT '[]'::jsonb,
        creado_en timestamptz NOT NULL DEFAULT now(),
        actualizado_en timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT uq_audicion_valoracion UNIQUE (audicion_id, estudiante_agrupacion_id, evaluador_id)
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS idx_audicion_valoraciones_aspirante
        ON audicion_valoraciones (estudiante_agrupacion_id)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS audicion_valoraciones`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_estudiantes_agrupacion_audicion`);
    await queryRunner.query(`
      ALTER TABLE estudiantes_agrupacion
        DROP COLUMN IF EXISTS instrumento_circular,
        DROP COLUMN IF EXISTS instrumento_audicion,
        DROP COLUMN IF EXISTS audicion_id,
        DROP COLUMN IF EXISTS aspirante
    `);
    await queryRunner.query(`DROP TABLE IF EXISTS audiciones`);
    await queryRunner.query(`DELETE FROM "roles" WHERE "codigo" = 'COORDINACION'`);
  }
}
