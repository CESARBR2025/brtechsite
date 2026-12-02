import { describe, expect, it, vi } from "vitest"

const dobles = vi.hoisted(() => ({ crear: vi.fn(), guardar: vi.fn() }))
vi.mock("server-only", () => ({}))
vi.mock("@/src/modules/levantamientos/infrastructure/contenedor", () => ({
  levantamientos: () => ({ crearLevantamiento: { ejecutar: dobles.crear }, guardarLevantamiento: { ejecutar: dobles.guardar } }),
}))

import { creadorLevantamientos } from "./creador-levantamientos"

describe("Creador de levantamientos desde prospectos", () => {
  it("crea con contacto y guarda el problema conservando el nombre de contacto", async () => {
    dobles.crear.mockResolvedValue({ id: "l1", folio: "BRD-000001", slug: "diagnostico" })
    dobles.guardar.mockResolvedValue({ actualizadoEn: "2026-12-02T23:00:00Z" })
    const generales = { clienteNombre: "La cocina", clienteContacto: "427 201 1625", fechaReunion: "2026-12-07" }
    const resultado = await creadorLevantamientos.crearDesdeProspecto({ ...generales, contactoNombre: "Ana", situacionActual: "- Se pierde producto.\n\nQuiero controlarlo." })
    expect(resultado).toEqual({ id: "l1", folio: "BRD-000001" })
    expect(dobles.crear).toHaveBeenCalledWith({ ...generales, contactoNombre: "Ana" })
    expect(dobles.guardar).toHaveBeenCalledWith("l1", {
      generales, contenido: { contexto: { contactoNombre: "Ana" }, problema: { situacionActual: "- Se pierde producto.\n\nQuiero controlarlo." } },
    })
  })
})
