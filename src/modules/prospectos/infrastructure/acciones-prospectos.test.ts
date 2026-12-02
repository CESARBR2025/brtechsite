import { beforeEach, describe, expect, it, vi } from "vitest"
import { OperacionNoPermitida } from "@/src/modules/shared/domain/errors"

const dobles = vi.hoisted(() => ({ sesion: vi.fn(), contenedor: vi.fn(), estado: vi.fn(), notas: vi.fn(), convertir: vi.fn(), revalidar: vi.fn() }))
vi.mock("@/src/modules/panel/infrastructure/exigir-sesion", () => ({ exigirSesionPanel: dobles.sesion }))
vi.mock("./contenedor", () => ({ prospectos: dobles.contenedor }))
vi.mock("next/cache", () => ({ revalidatePath: dobles.revalidar }))

import { cambiarEstadoProspecto, convertirEnLevantamiento, guardarNotasProspecto } from "./acciones-prospectos"

beforeEach(() => {
  vi.resetAllMocks()
  dobles.sesion.mockResolvedValue(undefined)
  dobles.convertir.mockResolvedValue({ id: "l1" })
  dobles.contenedor.mockReturnValue({
    cambiarEstado: { ejecutar: dobles.estado }, guardarNotas: { ejecutar: dobles.notas }, convertirEnLevantamiento: { ejecutar: dobles.convertir },
  })
})

const acciones = [
  { nombre: "cambio de estado", ejecutar: () => cambiarEstadoProspecto("p1", "contactado"), caso: dobles.estado },
  { nombre: "notas", ejecutar: () => guardarNotasProspecto("p1", "Llamar mañana"), caso: dobles.notas },
  { nombre: "conversión", ejecutar: () => convertirEnLevantamiento("p1"), caso: dobles.convertir },
]

describe("Acciones de prospectos", () => {
  it.each(acciones)("$nombre rechaza una sesión inválida sin acceder al módulo", async ({ ejecutar }) => {
    dobles.sesion.mockRejectedValue(new OperacionNoPermitida("La sesión expiró"))
    expect(await ejecutar()).toEqual({ ok: false, error: "La sesión expiró" })
    expect(dobles.contenedor).not.toHaveBeenCalled()
    expect(dobles.revalidar).not.toHaveBeenCalled()
  })

  it.each(acciones)("$nombre espera la sesión antes del caso de uso", async ({ ejecutar, caso }) => {
    let resolver!: () => void
    dobles.sesion.mockReturnValue(new Promise<void>((resolve) => { resolver = resolve }))
    const pendiente = ejecutar()
    expect(dobles.contenedor).not.toHaveBeenCalled()
    resolver()
    expect(await pendiente).toMatchObject({ ok: true })
    expect(caso).toHaveBeenCalledOnce()
    expect(dobles.revalidar).toHaveBeenCalledWith("/panel/prospectos")
    expect(dobles.revalidar).toHaveBeenCalledWith("/panel/prospectos/p1")
  })

  it("devuelve el levantamiento creado y revalida su lista", async () => {
    expect(await convertirEnLevantamiento("p1")).toEqual({ ok: true, id: "l1" })
    expect(dobles.revalidar).toHaveBeenCalledWith("/panel/levantamientos")
  })
})
