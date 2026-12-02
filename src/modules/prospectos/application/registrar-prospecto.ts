import type { GeneradorId } from "@/src/modules/shared/domain/id"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import { Prospecto, type DatosProspecto } from "../domain/prospecto"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"

export type DatosRegistrarProspecto = Omit<DatosProspecto, "cita">

export class RegistrarProspecto {
  constructor(
    private readonly repo: RepositorioProspectos,
    private readonly generadorId: GeneradorId,
    private readonly reloj: Reloj,
  ) {}

  async ejecutar(datos: DatosRegistrarProspecto): Promise<{ id: string; folio: string }> {
    const prospecto = Prospecto.registrar(datos, {
      id: this.generadorId.nuevo(), folio: await this.repo.siguienteFolio(), reloj: this.reloj,
    })
    await this.repo.guardar(prospecto)
    return { id: prospecto.id, folio: prospecto.folio }
  }
}
