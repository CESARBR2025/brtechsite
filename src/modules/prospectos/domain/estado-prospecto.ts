export const ESTADOS_PROSPECTO = ["nuevo", "contactado", "convertido", "descartado"] as const
export type EstadoProspecto = (typeof ESTADOS_PROSPECTO)[number]

export function esEstadoProspecto(valor: string): valor is EstadoProspecto {
  return (ESTADOS_PROSPECTO as readonly string[]).includes(valor)
}
