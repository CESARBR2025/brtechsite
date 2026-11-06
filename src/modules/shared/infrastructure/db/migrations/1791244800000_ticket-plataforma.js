exports.shorthands = undefined

exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE service_ticket
      ADD COLUMN equipo_plataforma text NOT NULL DEFAULT 'windows'
        CHECK (equipo_plataforma IN ('windows', 'macos'));

    UPDATE service_ticket SET equipo_plataforma = 'macos'
      WHERE equipo_tipo ~* '(mac|imac|macbook)';
  `)
}

exports.down = (pgm) => {
  pgm.sql(`
    ALTER TABLE service_ticket DROP COLUMN equipo_plataforma;
  `)
}
