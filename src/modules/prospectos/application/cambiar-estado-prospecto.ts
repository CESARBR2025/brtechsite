import { DatosInvalidos, RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"

export type AccionEstadoProspecto = "contactado" | "descartado" | "reabrir"

export class CambiarEstadoProspecto {
  constructor(private readonly repo: RepositorioProspectos, private readonly reloj: Reloj) {}

  async ejecutar(id: string, accion: AccionEstadoProspecto): Promise<void> {
    const prospecto = await this.repo.obtener(id)
    if (!prospecto) throw new RecursoNoEncontrado("No existe el prospecto")
    switch (accion) {
      case "contactado": prospecto.marcarContactado(this.reloj); break
      case "descartado": prospecto.descartar(this.reloj); break
      case "reabrir": prospecto.reabrir(this.reloj); break
      default: throw new DatosInvalidos("La acción no es válida")
    }
    await this.repo.guardar(prospecto)
  }
}
