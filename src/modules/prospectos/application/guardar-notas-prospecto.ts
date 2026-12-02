import { RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import type { RepositorioProspectos } from "../domain/repositorio-prospectos"

export class GuardarNotasProspecto {
  constructor(private readonly repo: RepositorioProspectos, private readonly reloj: Reloj) {}

  async ejecutar(id: string, texto: string): Promise<void> {
    const prospecto = await this.repo.obtener(id)
    if (!prospecto) throw new RecursoNoEncontrado("No existe el prospecto")
    prospecto.actualizarNotas(texto, this.reloj)
    await this.repo.guardar(prospecto)
  }
}
