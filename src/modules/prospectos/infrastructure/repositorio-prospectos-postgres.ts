import type { Pool } from "pg"
import { OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import type { Prospecto } from "../domain/prospecto"
import type { FiltroProspectos, RepositorioProspectos } from "../domain/repositorio-prospectos"
import { prospectoADominio, type FilaProspecto } from "./mapa-prospecto"

const COLUMNAS = `id, folio, estado, origen, nombre, negocio, telefono, correo,
  interes, dolores, mensaje, cita_inicio, cita_modalidad, levantamiento_id,
  notas, creado_en, actualizado_en`

export class RepositorioProspectosPostgres implements RepositorioProspectos {
  constructor(private readonly pool: Pool) {}

  async siguienteFolio(): Promise<string> {
    const { rows } = await this.pool.query<{ folio: string }>(
      `SELECT 'PR-' || lpad(n, greatest(4, length(n)), '0') AS folio
       FROM (SELECT nextval('prospecto_folio_seq')::text AS n) AS siguiente`,
    )
    return rows[0].folio
  }

  async obtener(id: string): Promise<Prospecto | null> {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return null
    const { rows } = await this.pool.query<FilaProspecto>(
      `SELECT ${COLUMNAS} FROM prospecto WHERE id = $1`, [id],
    )
    return rows[0] ? prospectoADominio(rows[0]) : null
  }

  async listar({ estados, limite }: FiltroProspectos): Promise<Prospecto[]> {
    const { rows } = await this.pool.query<FilaProspecto>(
      `SELECT ${COLUMNAS} FROM prospecto
       WHERE ($1::text[] IS NULL OR estado = ANY($1::text[]))
       ORDER BY CASE WHEN cita_inicio > CURRENT_TIMESTAMP THEN cita_inicio END ASC NULLS LAST,
                creado_en DESC, id DESC
       LIMIT $2`,
      [estados ?? null, Math.min(Math.max(limite, 1), 200)],
    )
    return rows.map(prospectoADominio)
  }

  async citasOcupadas(desde: Date, hasta: Date): Promise<Date[]> {
    const { rows } = await this.pool.query<{ cita_inicio: Date }>(
      `SELECT cita_inicio FROM prospecto
       WHERE estado <> 'descartado' AND cita_inicio >= $1 AND cita_inicio < $2
       ORDER BY cita_inicio`, [desde.toISOString(), hasta.toISOString()],
    )
    return rows.map((f) => new Date(f.cita_inicio))
  }

  async contarCitasFuturasPorTelefono(telefono: string, ahora: Date): Promise<number> {
    const { rows } = await this.pool.query<{ total: string }>(
      `SELECT count(*) AS total FROM prospecto
       WHERE telefono = $1 AND cita_inicio > $2 AND estado <> 'descartado'`,
      [telefono, ahora.toISOString()],
    )
    return Number(rows[0].total)
  }

  async guardar(prospecto: Prospecto): Promise<void> {
    const s = prospecto.instantanea()
    try {
      await this.pool.query(
        `INSERT INTO prospecto (${COLUMNAS})
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
         ON CONFLICT (id) DO UPDATE SET
           estado = EXCLUDED.estado, nombre = EXCLUDED.nombre, negocio = EXCLUDED.negocio,
           telefono = EXCLUDED.telefono, correo = EXCLUDED.correo, interes = EXCLUDED.interes,
           dolores = EXCLUDED.dolores, mensaje = EXCLUDED.mensaje,
           cita_inicio = EXCLUDED.cita_inicio, cita_modalidad = EXCLUDED.cita_modalidad,
           levantamiento_id = EXCLUDED.levantamiento_id, notas = EXCLUDED.notas,
           actualizado_en = EXCLUDED.actualizado_en`,
        [s.id, s.folio, s.estado, s.origen, s.nombre, s.negocio, s.telefono, s.correo,
          s.interes, s.dolores, s.mensaje, s.cita?.inicio.toISOString() ?? null,
          s.cita?.modalidad ?? null, s.levantamientoId, s.notas,
          s.creadoEn.toISOString(), s.actualizadoEn.toISOString()],
      )
    } catch (err) {
      const error = err as { code?: string; constraint?: string } | null
      if (error?.code === "23505" && error.constraint === "prospecto_cita_unica") {
        throw new OperacionNoPermitida("Ese horario se acaba de ocupar. Elige otro.")
      }
      throw err
    }
  }
}
