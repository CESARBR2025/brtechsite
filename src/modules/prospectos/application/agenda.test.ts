import { describe, expect, it, vi } from "vitest"
import { DatosInvalidos, OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import { GeneradorIdSecuencial, NotificadorProspectosEnMemoria, RepositorioProspectosEnMemoria, RelojFijo } from "@/src/testing/dobles"
import { AgendarConsulta } from "./agendar-consulta"
import { ConsultarDisponibilidad } from "./consultar-disponibilidad"
import { DOLORES } from "../domain/dolores"

function entorno() {
  const reloj = new RelojFijo(new Date("2026-12-07T15:00:00Z"))
  const repo = new RepositorioProspectosEnMemoria(reloj)
  const notificador = new NotificadorProspectosEnMemoria()
  return {
    repo, reloj, notificador,
    agendar: new AgendarConsulta(repo, new GeneradorIdSecuencial(), reloj, notificador),
    consultar: new ConsultarDisponibilidad(repo, reloj),
  }
}

const datos = {
  inicio: "2026-12-07T22:30:00Z", modalidad: "videollamada" as const, nombre: "Ana López",
  telefono: "427 201 1625", negocio: "La cocina de Ana", dolores: ["mermas", "mermas"], mensaje: "Quiero controlar mi inventario.",
}

describe("Agenda de consultas", () => {
  it.each(["2026-12-07T22:15:00Z", "2026-12-07T22:30:00", "2026-12-13T22:30:00Z", "2026-12-21T22:30:00Z", "invalido"])("rechaza un espacio inválido: %s", async (inicio) => {
    const e = entorno()
    await expect(e.agendar.ejecutar({ ...datos, inicio })).rejects.toThrow(new DatosInvalidos("Ese horario ya no está disponible. Elige otro."))
    expect(await e.repo.listar({ limite: 100 })).toEqual([])
    expect(e.notificador.enviados).toHaveLength(0)
  })

  it("requiere teléfono aunque se haya proporcionado correo y valida la modalidad", async () => {
    const e = entorno()
    await expect(e.agendar.ejecutar({ ...datos, telefono: "", correo: "ana@correo.mx" })).rejects.toThrow(DatosInvalidos)
    await expect(e.agendar.ejecutar({ ...datos, telefono: "123" })).rejects.toThrow(DatosInvalidos)
    await expect(e.agendar.ejecutar({ ...datos, modalidad: "presencial" as never })).rejects.toThrow(DatosInvalidos)
    expect(await e.repo.listar({ limite: 100 })).toEqual([])
  })

  it("guarda un prospecto de agenda, notifica con datos normalizados y elimina el espacio de la disponibilidad", async () => {
    const e = entorno()
    const antes = await e.consultar.ejecutar()
    const resultado = await e.agendar.ejecutar(datos)
    expect(resultado).toEqual({ folio: "PR-0001", inicio: "2026-12-07T22:30:00.000Z" })
    expect((await e.repo.obtener("id-1"))!.instantanea()).toMatchObject({ origen: "agenda", telefono: "4272011625", cita: { inicio: new Date(datos.inicio), modalidad: "videollamada" } })
    expect(e.notificador.enviados).toEqual([{
      id: "id-1", folio: "PR-0001", nombre: "Ana López", negocio: datos.negocio, telefono: "4272011625", correo: null,
      inicio: resultado.inicio, modalidad: datos.modalidad, dolores: [{ id: "mermas", titulo: DOLORES.find((d) => d.id === "mermas")!.titulo }], mensaje: datos.mensaje,
    }])
    const despues = await e.consultar.ejecutar()
    expect(antes.dias[0].espacios).toContain(resultado.inicio)
    expect(despues.dias[0].espacios).not.toContain(resultado.inicio)
  })

  it("permite dos citas futuras y bloquea la tercera del mismo teléfono normalizado", async () => {
    const e = entorno()
    await e.agendar.ejecutar(datos)
    await e.agendar.ejecutar({ ...datos, inicio: "2026-12-07T23:00:00Z", telefono: "(427) 201-1625" })
    await expect(e.agendar.ejecutar({ ...datos, inicio: "2026-12-07T23:30:00Z" })).rejects.toThrow(new OperacionNoPermitida("Ya tienes una consulta agendada. Si necesitas cambiarla, escríbenos por WhatsApp."))
    expect(await e.repo.listar({ limite: 100 })).toHaveLength(2)
  })

  it("una cita descartada libera el espacio y no cuenta para el tope", async () => {
    const e = entorno()
    await e.agendar.ejecutar(datos)
    const p = (await e.repo.obtener("id-1"))!
    p.descartar(e.reloj)
    await e.repo.guardar(p)
    expect((await e.consultar.ejecutar()).dias[0].espacios).toContain("2026-12-07T22:30:00.000Z")
    await expect(e.agendar.ejecutar(datos)).resolves.toMatchObject({ folio: "PR-0002" })
  })

  it("una colisión no duplica la cita ni envía otro aviso", async () => {
    const e = entorno()
    const resultados = await Promise.allSettled([
      e.agendar.ejecutar(datos), e.agendar.ejecutar({ ...datos, telefono: "4271234567" }),
    ])
    expect(resultados.filter((r) => r.status === "fulfilled")).toHaveLength(1)
    expect(resultados.find((r) => r.status === "rejected")).toMatchObject({ reason: new OperacionNoPermitida("Ese horario se acaba de ocupar. Elige otro.") })
    expect(e.notificador.enviados).toHaveLength(1)
  })

  it("un fallo de correo se registra y la cita permanece agendada", async () => {
    const e = entorno()
    e.notificador.falla = true
    const registro = vi.spyOn(console, "error").mockImplementation(() => {})
    try {
      await expect(e.agendar.ejecutar(datos)).resolves.toMatchObject({ folio: "PR-0001" })
      expect(await e.repo.obtener("id-1")).not.toBeNull()
      expect(registro).toHaveBeenCalledWith(expect.stringContaining("notificar"), expect.any(Error))
    } finally {
      registro.mockRestore()
    }
  })
})
