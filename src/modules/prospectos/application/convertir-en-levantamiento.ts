import { OperacionNoPermitida, RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import { DOLORES } from "../domain/dolores"
import type { CreadorLevantamientos } from "../domain/puertos"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"
import { fechaReunionLocal, formatearTelefono } from "./formato-consulta"

export class ConvertirEnLevantamiento {
  constructor(
    private readonly repo: RepositorioProspectos,
    private readonly creador: CreadorLevantamientos,
    private readonly reloj: Reloj,
  ) {}

  async ejecutar(id: string): Promise<{ id: string }> {
    const prospecto = await this.repo.obtener(id)
    if (!prospecto) throw new RecursoNoEncontrado("No existe el prospecto")
    if (prospecto.levantamientoId) return { id: prospecto.levantamientoId }
    if (prospecto.estado === "descartado") {
      throw new OperacionNoPermitida("Reabre el prospecto antes de abrir un levantamiento")
    }
    const s = prospecto.instantanea()
    const problemas = s.dolores.map((id) => `- ${DOLORES.find((d) => d.id === id)!.titulo}`).join("\n")
    const creado = await this.creador.crearDesdeProspecto({
      clienteNombre: s.negocio ?? s.nombre,
      clienteContacto: s.telefono ? formatearTelefono(s.telefono) : s.correo!,
      contactoNombre: s.nombre,
      fechaReunion: fechaReunionLocal(s.cita?.inicio ?? this.reloj.ahora()),
      situacionActual: [problemas, s.mensaje].filter(Boolean).join("\n\n"),
    })
    prospecto.vincularLevantamiento(creado.id, this.reloj)
    await this.repo.guardar(prospecto)
    return { id: creado.id }
  }
}
