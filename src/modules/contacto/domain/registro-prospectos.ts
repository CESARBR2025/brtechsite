import type { MensajeContacto } from "./mensaje-contacto"

export interface RegistroProspectos {
  registrar(mensaje: MensajeContacto): Promise<{ id: string } | null>
}
