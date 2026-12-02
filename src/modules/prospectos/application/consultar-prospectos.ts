import { RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import type { EstadoProspecto } from "../domain/estado-prospecto"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"
import {
  aProspectoDetalleDTO, aProspectoResumenDTO,
  type ProspectoDetalleDTO, type ProspectoResumenDTO,
} from "./dtos"

export type FiltroPanelProspectos = "activos" | "convertidos" | "descartados"
const ESTADOS: Record<FiltroPanelProspectos, EstadoProspecto[]> = {
  activos: ["nuevo", "contactado"],
  convertidos: ["convertido"],
  descartados: ["descartado"],
}

export class ConsultarProspectos {
  constructor(
    private readonly repo: RepositorioProspectos,
    private readonly reloj: Reloj,
  ) {}

  async listar({ filtro }: { filtro: FiltroPanelProspectos }): Promise<ProspectoResumenDTO[]> {
    const lista = await this.repo.listar({ estados: ESTADOS[filtro], limite: 100 })
    const ahora = this.reloj.ahora().getTime()
    return lista.map(aProspectoResumenDTO).sort((a, b) => {
      const citaA = a.cita && Date.parse(a.cita.inicio) > ahora ? Date.parse(a.cita.inicio) : Infinity
      const citaB = b.cita && Date.parse(b.cita.inicio) > ahora ? Date.parse(b.cita.inicio) : Infinity
      if (citaA !== citaB) return citaA - citaB
      return Date.parse(b.creadoEn) - Date.parse(a.creadoEn) || b.id.localeCompare(a.id)
    })
  }

  async obtenerDetalle(id: string): Promise<ProspectoDetalleDTO> {
    const prospecto = await this.repo.obtener(id)
    if (!prospecto) throw new RecursoNoEncontrado("No existe el prospecto")
    return aProspectoDetalleDTO(prospecto)
  }
}
