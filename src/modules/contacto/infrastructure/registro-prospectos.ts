import "server-only"

import { prospectos } from "@/src/modules/prospectos/infrastructure/contenedor"
import type { RegistroProspectos } from "../domain/registro-prospectos"

export const registroProspectos: RegistroProspectos = {
  async registrar(mensaje) {
    return prospectos().registrarProspecto.ejecutar({
      origen: "formulario", nombre: mensaje.nombre, correo: mensaje.email,
      telefono: mensaje.telefono, interes: mensaje.interes, mensaje: mensaje.mensaje,
    })
  },
}
