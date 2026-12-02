exports.shorthands = undefined

exports.up = (pgm) => {
  pgm.sql(`
    CREATE SEQUENCE prospecto_folio_seq START 1;

    CREATE TABLE prospecto (
      id                uuid PRIMARY KEY,
      folio             text NOT NULL UNIQUE,
      estado            text NOT NULL DEFAULT 'nuevo'
                          CHECK (estado IN ('nuevo', 'contactado', 'convertido', 'descartado')),
      origen            text NOT NULL CHECK (origen IN ('formulario', 'agenda')),
      nombre            text NOT NULL,
      negocio           text,
      telefono          text,
      correo            text,
      interes           text,
      dolores           text[] NOT NULL DEFAULT '{}',
      mensaje           text,
      cita_inicio       timestamptz,
      cita_modalidad    text CHECK (cita_modalidad IN ('videollamada', 'llamada')),
      levantamiento_id  uuid REFERENCES levantamiento(id) ON DELETE SET NULL,
      notas             text NOT NULL DEFAULT '',
      creado_en         timestamptz NOT NULL DEFAULT now(),
      actualizado_en    timestamptz NOT NULL DEFAULT now(),
      CHECK ((cita_inicio IS NULL) = (cita_modalidad IS NULL)),
      CHECK (telefono IS NOT NULL OR correo IS NOT NULL)
    );

    CREATE UNIQUE INDEX prospecto_cita_unica
      ON prospecto (cita_inicio) WHERE cita_inicio IS NOT NULL AND estado <> 'descartado';
    CREATE INDEX prospecto_estado_creado_idx ON prospecto (estado, creado_en DESC);
  `)
}

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS prospecto;
    DROP SEQUENCE IF EXISTS prospecto_folio_seq;
  `)
}
