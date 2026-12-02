import { describe, expect, it, vi } from "vitest"
import { DatosInvalidos } from "@/src/modules/shared/domain/errors"
import { EnviarMensajeContacto } from "./enviar-mensaje-contacto"

const base = { nombre: "Ana", email: "ana@correo.mx", mensaje: "Necesito un sistema" }

describe("EnviarMensajeContacto", () => {
  it("registra antes de enviar y entrega el id del prospecto al notificador", async () => {
    const orden: string[] = []
    const enviar = vi.fn(async () => { orden.push("correo") })
    const registrar = vi.fn(async () => { orden.push("registro"); return { id: "p1" } })
    await new EnviarMensajeContacto({ enviar }, { registrar }).ejecutar(base)
    expect(orden).toEqual(["registro", "correo"])
    expect(enviar).toHaveBeenCalledWith(expect.objectContaining({ nombre: "Ana" }), "p1")
    expect(registrar).toHaveBeenCalledWith(expect.objectContaining({ email: "ana@correo.mx" }))
  })

  it("si falla el registro, informa el error y envía el correo de todas formas", async () => {
    const error = new Error("Base de datos no disponible")
    const consola = vi.spyOn(console, "error").mockImplementation(() => {})
    try {
      const enviar = vi.fn(async () => {})
      const registrar = vi.fn(async () => { throw error })
      await new EnviarMensajeContacto({ enviar }, { registrar }).ejecutar(base)
      expect(enviar).toHaveBeenCalledWith(expect.objectContaining({ mensaje: base.mensaje }), undefined)
      expect(consola).toHaveBeenCalledWith("[contacto] fallo al registrar prospecto:", error)
    } finally {
      consola.mockRestore()
    }
  })

  it("permite omitir el enlace cuando el puerto devuelve null", async () => {
    const enviar = vi.fn(async () => {})
    await new EnviarMensajeContacto({ enviar }, { registrar: async () => null }).ejecutar(base)
    expect(enviar).toHaveBeenCalledWith(expect.anything(), undefined)
  })

  it("valida antes del registro y propaga un fallo de correo", async () => {
    const registrar = vi.fn(async () => ({ id: "p1" }))
    const enviar = vi.fn(async () => { throw new Error("Fallo de correo") })
    const caso = new EnviarMensajeContacto({ enviar }, { registrar })
    await expect(caso.ejecutar({ ...base, email: "invalido" })).rejects.toThrow(DatosInvalidos)
    expect(registrar).not.toHaveBeenCalled()
    expect(enviar).not.toHaveBeenCalled()
    await expect(caso.ejecutar(base)).rejects.toThrow("Fallo de correo")
  })
})
