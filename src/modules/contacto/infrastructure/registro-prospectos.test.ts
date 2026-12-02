import { describe, expect, it, vi } from "vitest"
import { MensajeContacto } from "../domain/mensaje-contacto"

const registrar = vi.hoisted(() => vi.fn())
vi.mock("server-only", () => ({}))
vi.mock("@/src/modules/prospectos/infrastructure/contenedor", () => ({ prospectos: () => ({ registrarProspecto: { ejecutar: registrar } }) }))

import { registroProspectos } from "./registro-prospectos"

describe("Registro de prospectos desde contacto", () => {
  it("traduce el mensaje al caso de uso sin cambiar los datos", async () => {
    registrar.mockResolvedValue({ id: "p1", folio: "PR-0001" })
    const mensaje = MensajeContacto.crear({ nombre: "Ana", email: "Ana@Negocio.mx", mensaje: "Necesito un sistema", interes: "inventarios", telefono: "427 201 1625" })
    expect(await registroProspectos.registrar(mensaje)).toMatchObject({ id: "p1" })
    expect(registrar).toHaveBeenCalledWith({ origen: "formulario", nombre: "Ana", correo: "ana@negocio.mx", mensaje: "Necesito un sistema", interes: "inventarios", telefono: "4272011625" })
  })
})
