import "server-only"

import { levantamientos } from "@/src/modules/levantamientos/infrastructure/contenedor"
import type { CreadorLevantamientos, DatosCrearLevantamiento } from "../domain/puertos"

/** Adaptador entre módulos: solo utiliza los casos de uso de levantamientos. */
export const creadorLevantamientos: CreadorLevantamientos = {
  async crearDesdeProspecto(datos: DatosCrearLevantamiento) {
    const modulo = levantamientos()
    const generales = {
      clienteNombre: datos.clienteNombre, clienteContacto: datos.clienteContacto,
      fechaReunion: datos.fechaReunion,
    }
    const creado = await modulo.crearLevantamiento.ejecutar({
      ...generales, contactoNombre: datos.contactoNombre,
    })
    await modulo.guardarLevantamiento.ejecutar(creado.id, {
      generales,
      contenido: {
        contexto: { contactoNombre: datos.contactoNombre },
        problema: { situacionActual: datos.situacionActual },
      },
    })
    return { id: creado.id, folio: creado.folio }
  },
}
