import { describe, expect, it, vi } from "vitest"
import type { Pool } from "pg"
import { RelojFijo } from "@/src/testing/dobles"
import { Prospecto } from "../domain/prospecto"
import { RepositorioProspectosPostgres } from "./repositorio-prospectos-postgres"

const reloj = new RelojFijo(new Date("2026-12-02T23:00:00Z"))
const p = Prospecto.registrar({ origen: "agenda", nombre: "Ana", telefono: "4272011625", dolores: ["mermas"], cita: { inicio: new Date("2026-12-07T23:30:00Z"), modalidad: "llamada" } }, { id: "d88c9ca1-a34a-47e8-8a2a-dce570090c24", folio: "PR-0001", reloj })

function entorno() {
  const query = vi.fn()
  return { query, repo: new RepositorioProspectosPostgres({ query } as unknown as Pool) }
}

describe("Repositorio de prospectos sin conexión", () => {
  it("traduce solo la colisión del índice de citas", async () => {
    const { repo, query } = entorno()
    query.mockRejectedValueOnce({ code: "23505", constraint: "prospecto_cita_unica" })
    await expect(repo.guardar(p)).rejects.toThrow("Ese horario se acaba de ocupar. Elige otro.")
    const error = { code: "23505", constraint: "prospecto_folio_key" }
    query.mockRejectedValueOnce(error)
    await expect(repo.guardar(p)).rejects.toBe(error)
  })

  it("rehidrata fechas, dolores y cita de una fila", async () => {
    const { repo, query } = entorno()
    query.mockResolvedValueOnce({ rows: [{ id: p.id, folio: "PR-0001", estado: "nuevo", origen: "agenda", nombre: "Ana", negocio: null, telefono: "4272011625", correo: null, interes: null, dolores: ["mermas"], mensaje: null, cita_inicio: "2026-12-07T23:30:00Z", cita_modalidad: "llamada", levantamiento_id: null, notas: "", creado_en: reloj.ahora(), actualizado_en: reloj.ahora().toISOString() }] })
    expect((await repo.obtener(p.id))?.instantanea()).toEqual(p.instantanea())
    expect(await repo.obtener("no-es-uuid")).toBeNull()
    expect(query).toHaveBeenCalledOnce()
  })

  it("parametriza los valores del visitante, sin interpolarlos en el SQL", async () => {
    const { repo, query } = entorno()
    query.mockResolvedValue({ rows: [] })
    const nombre = "Ana'); DROP TABLE prospecto; --"
    const p = Prospecto.registrar({ origen: "formulario", nombre, correo: "ana@correo.mx" }, { id: "p1", folio: "PR-0001", reloj })
    await repo.guardar(p)
    const [sql, parametros] = query.mock.calls[0]
    expect(sql).not.toContain(nombre)
    expect(parametros).toContain(nombre)
  })
})
