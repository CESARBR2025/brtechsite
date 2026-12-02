import type { Reloj } from "@/src/modules/shared/domain/reloj"
import { DURACION_MINUTOS, espaciosDisponibles } from "../domain/disponibilidad"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"

export interface DisponibilidadConsulta {
  dias: { fecha: string; espacios: string[] }[]
}

export class ConsultarDisponibilidad {
  constructor(private readonly repo: RepositorioProspectos, private readonly reloj: Reloj) {}

  async ejecutar(): Promise<DisponibilidadConsulta> {
    const ahora = this.reloj.ahora()
    const posibles = espaciosDisponibles(ahora, [])
    const primero = posibles[0]?.espacios[0]
    const ultimo = posibles.at(-1)?.espacios.at(-1)
    if (!primero || !ultimo) return { dias: [] }
    const ocupados = await this.repo.citasOcupadas(primero, new Date(ultimo.getTime() + DURACION_MINUTOS * 60_000))
    return {
      dias: espaciosDisponibles(ahora, ocupados).map((dia) => ({
        fecha: dia.fecha, espacios: dia.espacios.map((inicio) => inicio.toISOString()),
      })),
    }
  }
}
