import { DatosInvalidos, OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import { esInteres, type InteresContacto } from "@/src/modules/shared/domain/intereses"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import { esIdDolor, type IdDolor } from "./dolores"
import type { EstadoProspecto } from "./estado-prospecto"

export type OrigenProspecto = "formulario" | "agenda"
export type ModalidadConsulta = "videollamada" | "llamada"
export interface CitaProspecto {
  inicio: Date
  modalidad: ModalidadConsulta
}
export interface DatosProspecto {
  origen: OrigenProspecto
  nombre: string
  negocio?: string | null
  telefono?: string | null
  correo?: string | null
  interes?: string | null
  dolores?: string[]
  mensaje?: string | null
  cita?: CitaProspecto | null
}
export interface PropsProspecto {
  id: string
  folio: string
  estado: EstadoProspecto
  origen: OrigenProspecto
  nombre: string
  negocio: string | null
  telefono: string | null
  correo: string | null
  interes: InteresContacto | null
  dolores: IdDolor[]
  mensaje: string | null
  cita: CitaProspecto | null
  levantamientoId: string | null
  notas: string
  creadoEn: Date
  actualizadoEn: Date
}

function opcional(valor: string | null | undefined): string | null {
  return valor?.trim() || null
}

/** Raíz de agregado: primer contacto y seguimiento previo al levantamiento. */
export class Prospecto {
  private constructor(private props: PropsProspecto) {}

  static registrar(
    datos: DatosProspecto,
    deps: { id: string; folio: string; reloj: Reloj },
  ): Prospecto {
    const nombre = datos.nombre?.trim() ?? ""
    const negocio = opcional(datos.negocio)
    const telefono = datos.telefono?.replace(/\D/g, "") || null
    const correo = opcional(datos.correo)?.toLowerCase() ?? null
    const mensaje = opcional(datos.mensaje)
    const interes = opcional(datos.interes)
    if (!nombre) throw new DatosInvalidos("El nombre es obligatorio")
    if (nombre.length > 120) throw new DatosInvalidos("El nombre debe tener hasta 120 caracteres")
    if (negocio && negocio.length > 120) throw new DatosInvalidos("El negocio debe tener hasta 120 caracteres")
    if (telefono && !/^\d{10,15}$/.test(telefono)) {
      throw new DatosInvalidos("El teléfono debe tener entre 10 y 15 dígitos")
    }
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) throw new DatosInvalidos("El correo no es válido")
    if (!telefono && !correo) throw new DatosInvalidos("Comparte tu teléfono o correo para poder contactarte")
    if (mensaje && mensaje.length > 2000) throw new DatosInvalidos("El mensaje debe tener hasta 2000 caracteres")
    if (interes && !esInteres(interes)) throw new DatosInvalidos("Elige una opción válida de lo que te interesa")
    if (datos.origen !== "formulario" && datos.origen !== "agenda") throw new DatosInvalidos("El origen no es válido")
    const dolores: IdDolor[] = []
    for (const id of datos.dolores ?? []) {
      if (!esIdDolor(id)) throw new DatosInvalidos("Uno de los problemas seleccionados no es válido")
      if (!dolores.includes(id)) dolores.push(id)
    }
    const cita = datos.cita
    if (cita && (
      !(cita.inicio instanceof Date) || Number.isNaN(cita.inicio.getTime()) ||
      (cita.modalidad !== "videollamada" && cita.modalidad !== "llamada")
    )) {
      throw new DatosInvalidos("La fecha o modalidad de la consulta no es válida")
    }
    const ahora = deps.reloj.ahora()
    return new Prospecto({
      id: deps.id,
      folio: deps.folio,
      estado: "nuevo",
      origen: datos.origen,
      nombre,
      negocio,
      telefono,
      correo,
      mensaje,
      interes: interes as InteresContacto | null,
      dolores,
      cita: cita ? { ...cita, inicio: new Date(cita.inicio) } : null,
      levantamientoId: null,
      notas: "",
      creadoEn: ahora,
      actualizadoEn: ahora,
    })
  }

  static desdePersistencia(props: PropsProspecto): Prospecto {
    return new Prospecto(structuredClone(props))
  }

  get id(): string {
    return this.props.id
  }
  get folio(): string {
    return this.props.folio
  }
  get estado(): EstadoProspecto {
    return this.props.estado
  }
  get levantamientoId(): string | null {
    return this.props.levantamientoId
  }

  marcarContactado(reloj: Reloj): void {
    if (this.estado !== "nuevo") throw new OperacionNoPermitida("Solo puedes contactar un prospecto nuevo")
    this.props.estado = "contactado"
    this.props.actualizadoEn = reloj.ahora()
  }

  descartar(reloj: Reloj): void {
    if (this.estado === "convertido") throw new OperacionNoPermitida("No puedes descartar un prospecto convertido")
    this.props.estado = "descartado"
    this.props.actualizadoEn = reloj.ahora()
  }

  reabrir(reloj: Reloj): void {
    if (this.estado !== "descartado") throw new OperacionNoPermitida("Solo puedes reabrir un prospecto descartado")
    this.props.estado = "nuevo"
    this.props.actualizadoEn = reloj.ahora()
  }

  vincularLevantamiento(id: string, reloj: Reloj): void {
    if (this.estado === "descartado") throw new OperacionNoPermitida("Reabre el prospecto antes de abrir un levantamiento")
    if (!id.trim()) throw new DatosInvalidos("El levantamiento es obligatorio")
    if (this.levantamientoId && this.levantamientoId !== id) {
      throw new OperacionNoPermitida("El prospecto ya tiene un levantamiento")
    }
    this.props.levantamientoId = id
    this.props.estado = "convertido"
    this.props.actualizadoEn = reloj.ahora()
  }

  actualizarNotas(texto: string, reloj: Reloj): void {
    if (texto.length > 5000) throw new DatosInvalidos("Las notas deben tener hasta 5000 caracteres")
    this.props.notas = texto.trim()
    this.props.actualizadoEn = reloj.ahora()
  }

  instantanea(): PropsProspecto {
    return structuredClone(this.props)
  }
}
