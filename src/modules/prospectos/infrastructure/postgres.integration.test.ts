import { randomUUID } from "node:crypto"
import { afterAll, describe, expect, it } from "vitest"
import { Pool } from "pg"
import { OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import { RelojFijo } from "@/src/testing/dobles"
import { Prospecto } from "../domain/prospecto"
import { RepositorioProspectosPostgres } from "./repositorio-prospectos-postgres"

// Opt-in: requiere la migración aplicada. No se conecta en la suite ordinaria.
const activa = process.env.RUN_DB_TESTS === "1"
const pool = activa ? new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10_000 }) : null
const reloj = new RelojFijo(new Date("2040-12-03T18:00:00Z"))
const creados: string[] = []

afterAll(async () => { await pool?.end() })

describe.skipIf(!activa)("RepositorioProspectosPostgres (integración)", () => {
  const repo = new RepositorioProspectosPostgres(pool!)
  afterAll(async () => {
    if (creados.length) await pool!.query("DELETE FROM prospecto WHERE id = ANY($1::uuid[])", [creados])
  })

  async function crear(inicio?: Date) {
    const p = Prospecto.registrar({ origen: inicio ? "agenda" : "formulario", nombre: "Ana integración", telefono: "4272011625", correo: "ana@correo.mx", dolores: ["mermas"], interes: "web", mensaje: "Mensaje de integración", cita: inicio ? { inicio, modalidad: "videollamada" } : null }, { id: randomUUID(), folio: await repo.siguienteFolio(), reloj })
    creados.push(p.id)
    return p
  }

  it("persiste, rehidrata, actualiza y filtra estados", async () => {
    const p = await crear()
    await repo.guardar(p)
    expect(p.folio).toMatch(/^PR-\d{4,}$/)
    expect((await repo.obtener(p.id))?.instantanea()).toEqual(p.instantanea())
    p.marcarContactado(reloj)
    p.actualizarNotas("Llamar mañana", reloj)
    await repo.guardar(p)
    expect((await repo.obtener(p.id))?.instantanea()).toMatchObject({ estado: "contactado", notas: "Llamar mañana" })
    const lista = await repo.listar({ estados: ["contactado"], limite: 200 })
    expect(lista.some((x) => x.id === p.id)).toBe(true)
    expect(lista.every((x) => x.estado === "contactado")).toBe(true)
    expect(await repo.obtener("no-es-uuid")).toBeNull()
  }, 30_000)

  it("traduce la colisión de cita, libera al descartar y rechaza reabrir si se ocupó", async () => {
    // Instante por ejecución para no chocar con datos ajenos a la prueba.
    const inicio = new Date(Date.UTC(2041, 0, 1) + Math.floor(Math.random() * 365 * 86400) * 1000)
    const primero = await crear(inicio)
    const segundo = await crear(inicio)
    await repo.guardar(primero)
    await expect(repo.guardar(segundo)).rejects.toThrow("Ese horario se acaba de ocupar. Elige otro.")
    const hasta = new Date(inicio.getTime() + 1)
    expect(await repo.citasOcupadas(inicio, hasta)).toEqual([inicio])
    const antes = await repo.contarCitasFuturasPorTelefono("4272011625", reloj.ahora())
    primero.descartar(reloj)
    await repo.guardar(primero)
    expect(await repo.citasOcupadas(inicio, hasta)).toEqual([])
    expect(await repo.contarCitasFuturasPorTelefono("4272011625", reloj.ahora())).toBe(antes - 1)
    await repo.guardar(segundo)
    primero.reabrir(reloj)
    await expect(repo.guardar(primero)).rejects.toThrow(OperacionNoPermitida)
    expect((await repo.obtener(primero.id))?.estado).toBe("descartado")
  }, 30_000)
})
