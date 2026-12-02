import { describe, expect, it } from "vitest"
import { OperacionNoPermitida, RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import { CreadorLevantamientosEnMemoria, GeneradorIdSecuencial, RepositorioProspectosEnMemoria, RelojFijo } from "@/src/testing/dobles"
import { Prospecto } from "../domain/prospecto"
import { RegistrarProspecto } from "./registrar-prospecto"
import { ConsultarProspectos } from "./consultar-prospectos"
import { CambiarEstadoProspecto } from "./cambiar-estado-prospecto"
import { GuardarNotasProspecto } from "./guardar-notas-prospecto"
import { ConvertirEnLevantamiento } from "./convertir-en-levantamiento"
import { DOLORES } from "../domain/dolores"

function entorno() {
  const reloj = new RelojFijo(new Date("2026-12-03T02:00:00Z")) // Todavía 2 de diciembre en CDMX.
  const repo = new RepositorioProspectosEnMemoria(reloj)
  const creador = new CreadorLevantamientosEnMemoria()
  return {
    reloj, repo, creador,
    registrar: new RegistrarProspecto(repo, new GeneradorIdSecuencial(), reloj),
    consultar: new ConsultarProspectos(repo, reloj),
    estado: new CambiarEstadoProspecto(repo, reloj),
    notas: new GuardarNotasProspecto(repo, reloj),
    convertir: new ConvertirEnLevantamiento(repo, creador, reloj),
  }
}
const base = { origen: "formulario" as const, nombre: "Ana López", telefono: "4272011625" }

describe("Casos de uso de prospectos", () => {
  it("registra, guarda notas y filtra los estados", async () => {
    const e = entorno()
    const a = await e.registrar.ejecutar(base)
    expect(a).toEqual({ id: "id-1", folio: "PR-0001" })
    await e.estado.ejecutar(a.id, "contactado")
    await e.notas.ejecutar(a.id, "Llamar por la tarde")
    expect(await e.consultar.obtenerDetalle(a.id)).toMatchObject({ notas: "Llamar por la tarde", estado: "contactado" })
    expect(await e.consultar.listar({ filtro: "activos" })).toHaveLength(1)
    await e.estado.ejecutar(a.id, "descartado")
    expect(await e.consultar.listar({ filtro: "activos" })).toHaveLength(0)
    expect(await e.consultar.listar({ filtro: "descartados" })).toHaveLength(1)
    await e.estado.ejecutar(a.id, "reabrir")
    await e.convertir.ejecutar(a.id)
    expect(await e.consultar.listar({ filtro: "convertidos" })).toHaveLength(1)
  })

  it("convierte con contacto formateado, dolores y mensaje; repetir devuelve el vínculo", async () => {
    const e = entorno()
    const a = await e.registrar.ejecutar({ ...base, negocio: "La cocina de Ana", dolores: ["mermas", "corte-caja", "mermas"], mensaje: "Necesito controlar mis dos sucursales." })
    expect(await e.convertir.ejecutar(a.id)).toEqual({ id: "levantamiento-1" })
    expect(await e.convertir.ejecutar(a.id)).toEqual({ id: "levantamiento-1" })
    expect(e.creador.creados).toEqual([{
      clienteNombre: "La cocina de Ana", clienteContacto: "427 201 1625", contactoNombre: "Ana López", fechaReunion: "2026-12-02",
      situacionActual: `- ${DOLORES.find((d) => d.id === "mermas")!.titulo}\n- ${DOLORES[0].titulo}\n\nNecesito controlar mis dos sucursales.`,
    }])
    expect(await e.consultar.obtenerDetalle(a.id)).toMatchObject({ estado: "convertido", levantamientoId: "levantamiento-1", dolores: [{ id: "mermas", titulo: expect.any(String) }, { id: "corte-caja", titulo: DOLORES[0].titulo }] })
  })

  it("sin negocio ni teléfono toma el nombre y el correo", async () => {
    const e = entorno()
    const a = await e.registrar.ejecutar({ origen: "formulario", nombre: "Luis", correo: "luis@correo.mx", mensaje: "Solo un mensaje" })
    await e.convertir.ejecutar(a.id)
    expect(e.creador.creados[0]).toMatchObject({ clienteNombre: "Luis", clienteContacto: "luis@correo.mx", situacionActual: "Solo un mensaje" })
  })

  it("convierte usando la fecha local de la cita", async () => {
    const e = entorno()
    const p = Prospecto.registrar({ ...base, origen: "agenda", cita: { inicio: new Date("2026-12-08T00:30:00Z"), modalidad: "videollamada" } }, { id: "cita", folio: "PR-0001", reloj: e.reloj })
    await e.repo.guardar(p)
    await e.convertir.ejecutar(p.id)
    expect(e.creador.creados[0].fechaReunion).toBe("2026-12-07")
  })

  it("no crea levantamientos para descartados", async () => {
    const e = entorno()
    const p = await e.registrar.ejecutar(base)
    await e.estado.ejecutar(p.id, "descartado")
    await expect(e.convertir.ejecutar(p.id)).rejects.toThrow(OperacionNoPermitida)
    expect(e.creador.creados).toHaveLength(0)
  })

  it("prioriza las citas futuras por hora; después las altas más recientes", async () => {
    const e = entorno()
    const citas = ["2026-12-07T23:30:00Z", null, "2026-12-07T22:30:00Z", "2026-12-01T22:30:00Z"]
    for (let i = 0; i < citas.length; i++) {
      const p = Prospecto.registrar({ ...base, cita: citas[i] ? { inicio: new Date(citas[i]!), modalidad: "llamada" } : null }, { id: `p${i}`, folio: `PR-${i}`, reloj: e.reloj })
      await e.repo.guardar(p)
      e.reloj.avanzar(1000)
    }
    const lista = await e.consultar.listar({ filtro: "activos" })
    expect(lista.map((p) => p.id)).toEqual(["p2", "p0", "p3", "p1"])
    expect(lista[0].cita?.inicio).toBe(citas[2]!.replace("Z", ".000Z"))
  })

  it("reporta recursos inexistentes en consultas y cambios", async () => {
    const e = entorno()
    await expect(e.consultar.obtenerDetalle("no-existe")).rejects.toThrow(RecursoNoEncontrado)
    await expect(e.convertir.ejecutar("no-existe")).rejects.toThrow(RecursoNoEncontrado)
    await expect(e.notas.ejecutar("no-existe", "nota")).rejects.toThrow(RecursoNoEncontrado)
    await expect(e.estado.ejecutar("no-existe", "contactado")).rejects.toThrow(RecursoNoEncontrado)
  })
})
