import { beforeEach, describe, expect, it, vi } from "vitest"
import { DatosInvalidos, OperacionNoPermitida } from "@/src/modules/shared/domain/errors"

const dobles = vi.hoisted(() => ({ contenedor: vi.fn(), agendar: vi.fn(), consultar: vi.fn() }))
vi.mock("./contenedor", () => ({ prospectos: dobles.contenedor }))
import { agendarConsulta, consultarDisponibilidadAgenda } from "./acciones-agenda"

beforeEach(() => {
  vi.resetAllMocks()
  dobles.contenedor.mockReturnValue({ agendarConsulta: { ejecutar: dobles.agendar }, consultarDisponibilidad: { ejecutar: dobles.consultar } })
})

describe("Acciones públicas de agenda", () => {
  it("el campo trampa responde éxito sin tocar el contenedor", async () => {
    const formulario = new FormData()
    formulario.set("sitio_web", "https://ejemplo.mx")
    expect(await agendarConsulta(formulario)).toEqual({ ok: true })
    expect(dobles.contenedor).not.toHaveBeenCalled()
  })

  it("traduce los campos y conserva los dolores repetidos para validarlos en dominio", async () => {
    const formulario = new FormData()
    formulario.set("inicio", "2026-12-07T22:30:00Z")
    formulario.set("modalidad", "llamada")
    formulario.set("nombre", "Ana")
    formulario.set("telefono", "4272011625")
    formulario.append("dolores", "mermas")
    formulario.append("dolores", "ganancia")
    dobles.agendar.mockResolvedValue({ folio: "PR-0001", inicio: "2026-12-07T22:30:00.000Z" })
    expect(await agendarConsulta(formulario)).toMatchObject({ ok: true, folio: "PR-0001" })
    expect(dobles.agendar).toHaveBeenCalledWith({ inicio: "2026-12-07T22:30:00Z", modalidad: "llamada", nombre: "Ana", telefono: "4272011625", negocio: "", correo: "", mensaje: "", dolores: ["mermas", "ganancia"] })
  })

  it.each([new DatosInvalidos("Comparte tu WhatsApp"), new OperacionNoPermitida("Ese horario se acaba de ocupar. Elige otro.")])("devuelve los errores de dominio al visitante", async (error) => {
    dobles.agendar.mockRejectedValue(error)
    expect(await agendarConsulta(new FormData())).toEqual({ ok: false, error: error.message })
  })

  it("permite volver a consultar los horarios sin sesión", async () => {
    dobles.consultar.mockResolvedValue({ dias: [{ fecha: "2026-12-07", espacios: ["2026-12-07T22:30:00.000Z"] }] })
    expect(await consultarDisponibilidadAgenda()).toEqual({ ok: true, dias: [{ fecha: "2026-12-07", espacios: ["2026-12-07T22:30:00.000Z"] }] })
  })

  it("no expone detalles de infraestructura si falla la reserva o la consulta", async () => {
    const registro = vi.spyOn(console, "error").mockImplementation(() => {})
    try {
      dobles.agendar.mockRejectedValue(new Error("detalle privado"))
      dobles.consultar.mockRejectedValue(new Error("detalle privado"))
      expect(await agendarConsulta(new FormData())).toMatchObject({ ok: false, error: expect.not.stringContaining("detalle privado") })
      expect(await consultarDisponibilidadAgenda()).toMatchObject({ ok: false, error: expect.not.stringContaining("detalle privado") })
    } finally {
      registro.mockRestore()
    }
  })
})
