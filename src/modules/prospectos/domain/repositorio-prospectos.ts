import type { EstadoProspecto } from "./estado-prospecto"
import type { Prospecto } from "./prospecto"

export interface FiltroProspectos {
  estados?: EstadoProspecto[]
  limite: number
}

export interface RepositorioProspectos {
  guardar(prospecto: Prospecto): Promise<void>
  obtener(id: string): Promise<Prospecto | null>
  /** Citas futuras primero (por inicio), después el resto por alta descendente. */
  listar(filtro: FiltroProspectos): Promise<Prospecto[]>
  siguienteFolio(): Promise<string>
  citasOcupadas(desde: Date, hasta: Date): Promise<Date[]>
  contarCitasFuturasPorTelefono(telefono: string, ahora: Date): Promise<number>
}
