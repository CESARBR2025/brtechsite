import type { ModalidadConsulta } from "./prospecto"

export interface DatosCrearLevantamiento {
  clienteNombre: string
  clienteContacto: string
  contactoNombre: string
  fechaReunion: string // YYYY-MM-DD en America/Mexico_City
  situacionActual: string
}

export interface CreadorLevantamientos {
  crearDesdeProspecto(datos: DatosCrearLevantamiento): Promise<{ id: string; folio: string }>
}

/** Aviso al dueño; reservado para la agenda de consultas. */
export interface ConsultaAgendada {
  id: string
  folio: string
  nombre: string
  negocio: string | null
  telefono: string
  correo: string | null
  inicio: string
  modalidad: ModalidadConsulta
  dolores: { id: string; titulo: string }[]
  mensaje: string | null
}

export interface NotificadorProspectos {
  consultaAgendada(datos: ConsultaAgendada): Promise<void>
}
