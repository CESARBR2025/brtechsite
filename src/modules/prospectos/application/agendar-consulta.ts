import { DatosInvalidos, OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import type { GeneradorId } from "@/src/modules/shared/domain/id"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import { esEspacioValido } from "../domain/disponibilidad"
import { DOLORES } from "../domain/dolores"
import { Prospecto, type ModalidadConsulta } from "../domain/prospecto"
import type { NotificadorProspectos } from "../domain/puertos"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"

export interface DatosAgendarConsulta {
  inicio: string
  modalidad: ModalidadConsulta
  nombre: string
  telefono: string
  negocio?: string
  correo?: string
  mensaje?: string
  dolores?: string[]
}

export class AgendarConsulta {
  constructor(
    private readonly repo: RepositorioProspectos,
    private readonly generadorId: GeneradorId,
    private readonly reloj: Reloj,
    private readonly notificador: NotificadorProspectos,
  ) {}

  async ejecutar(datos: DatosAgendarConsulta): Promise<{ folio: string; inicio: string }> {
    const ahora = this.reloj.ahora()
    // Exige un instante ISO con zona explícita; nunca interpreta la zona del servidor.
    const inicio = new Date(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(datos.inicio) ? datos.inicio : NaN)
    if (!esEspacioValido(inicio, ahora)) throw new DatosInvalidos("Ese horario ya no está disponible. Elige otro.")
    const telefono = datos.telefono.replace(/\D/g, "")
    if (!telefono) throw new DatosInvalidos("Comparte tu WhatsApp para confirmar la consulta.")
    if (await this.repo.contarCitasFuturasPorTelefono(telefono, ahora) >= 2) {
      throw new OperacionNoPermitida("Ya tienes una consulta agendada. Si necesitas cambiarla, escríbenos por WhatsApp.")
    }
    const prospecto = Prospecto.registrar({ ...datos, telefono, origen: "agenda", cita: { inicio, modalidad: datos.modalidad } }, {
      id: this.generadorId.nuevo(), folio: await this.repo.siguienteFolio(), reloj: this.reloj,
    })
    await this.repo.guardar(prospecto)
    const p = prospecto.instantanea()
    try {
      await this.notificador.consultaAgendada({
        id: p.id, folio: p.folio, nombre: p.nombre, negocio: p.negocio,
        telefono, correo: p.correo, inicio: inicio.toISOString(), modalidad: datos.modalidad,
        dolores: p.dolores.map((id) => ({ id, titulo: DOLORES.find((dolor) => dolor.id === id)!.titulo })),
        mensaje: p.mensaje,
      })
    } catch (error) {
      console.error("[agenda] No se pudo notificar la consulta agendada:", error)
    }
    return { folio: p.folio, inicio: inicio.toISOString() }
  }
}
