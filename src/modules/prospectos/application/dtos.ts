import { DOLORES } from "../domain/dolores"
import type { EstadoProspecto } from "../domain/estado-prospecto"
import type { ModalidadConsulta, OrigenProspecto, Prospecto } from "../domain/prospecto"

export interface ProspectoDetalleDTO {
  id: string
  folio: string
  estado: EstadoProspecto
  origen: OrigenProspecto
  nombre: string
  negocio: string | null
  telefono: string | null
  correo: string | null
  interes: string | null
  dolores: { id: string; titulo: string }[]
  mensaje: string | null
  cita: { inicio: string; modalidad: ModalidadConsulta } | null
  levantamientoId: string | null
  notas: string
  creadoEn: string
  actualizadoEn: string
}

export type ProspectoResumenDTO = Pick<ProspectoDetalleDTO,
  "id" | "folio" | "estado" | "origen" | "nombre" | "negocio" | "cita" | "creadoEn">

export function aProspectoDetalleDTO(prospecto: Prospecto): ProspectoDetalleDTO {
  const s = prospecto.instantanea()
  return {
    ...s,
    dolores: s.dolores.map((id) => ({ id, titulo: DOLORES.find((d) => d.id === id)!.titulo })),
    cita: s.cita ? { inicio: s.cita.inicio.toISOString(), modalidad: s.cita.modalidad } : null,
    creadoEn: s.creadoEn.toISOString(), actualizadoEn: s.actualizadoEn.toISOString(),
  }
}

export function aProspectoResumenDTO(prospecto: Prospecto): ProspectoResumenDTO {
  const { id, folio, estado, origen, nombre, negocio, cita, creadoEn } = aProspectoDetalleDTO(prospecto)
  return { id, folio, estado, origen, nombre, negocio, cita, creadoEn }
}
