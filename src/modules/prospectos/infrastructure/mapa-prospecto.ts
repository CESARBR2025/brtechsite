import type { EstadoProspecto } from "../domain/estado-prospecto"
import type { IdDolor } from "../domain/dolores"
import type { InteresContacto } from "@/src/modules/shared/domain/intereses"
import { Prospecto, type ModalidadConsulta, type OrigenProspecto } from "../domain/prospecto"

export interface FilaProspecto {
  id: string
  folio: string
  estado: EstadoProspecto
  origen: OrigenProspecto
  nombre: string
  negocio: string | null
  telefono: string | null
  correo: string | null
  interes: InteresContacto | null
  dolores: IdDolor[]
  mensaje: string | null
  cita_inicio: Date | string | null
  cita_modalidad: ModalidadConsulta | null
  levantamiento_id: string | null
  notas: string
  creado_en: Date | string
  actualizado_en: Date | string
}

export function prospectoADominio(f: FilaProspecto): Prospecto {
  return Prospecto.desdePersistencia({
    id: f.id, folio: f.folio, estado: f.estado, origen: f.origen,
    nombre: f.nombre, negocio: f.negocio, telefono: f.telefono, correo: f.correo,
    interes: f.interes, dolores: f.dolores, mensaje: f.mensaje,
    cita: f.cita_inicio ? { inicio: new Date(f.cita_inicio), modalidad: f.cita_modalidad! } : null,
    levantamientoId: f.levantamiento_id, notas: f.notas,
    creadoEn: new Date(f.creado_en), actualizadoEn: new Date(f.actualizado_en),
  })
}
