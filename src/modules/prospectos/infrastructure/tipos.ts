export interface ResultadoAccionProspecto {
  ok: boolean
  error?: string
  id?: string
}

export interface ResultadoAgenda {
  ok: boolean
  error?: string
  folio?: string
  inicio?: string
}

export interface ResultadoDisponibilidad {
  ok: boolean
  error?: string
  dias?: { fecha: string; espacios: string[] }[]
}
