import { OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import { Prospecto } from "@/src/modules/prospectos/domain/prospecto"
import type { FiltroProspectos, RepositorioProspectos } from "@/src/modules/prospectos/domain/repositorio-prospectos"
import type { ConsultaAgendada, CreadorLevantamientos, DatosCrearLevantamiento, NotificadorProspectos } from "@/src/modules/prospectos/domain/puertos"
import type { GeneradorId } from "@/src/modules/shared/domain/id"
import type { Reloj } from "@/src/modules/shared/domain/reloj"
import type {
  FiltroListado,
  RepositorioTickets,
} from "@/src/modules/tickets/domain/repositorio-tickets"
import {
  type GeneradorSlug,
  SlugTicket,
} from "@/src/modules/tickets/domain/slug-ticket"
import type { Ticket } from "@/src/modules/tickets/domain/ticket"
import type { Levantamiento } from "@/src/modules/levantamientos/domain/levantamiento"
import type {
  NotificadorRespuestas,
  RespuestasCompletas,
} from "@/src/modules/levantamientos/domain/notificador-respuestas"
import type {
  FiltroLevantamientos,
  RepositorioLevantamientos,
} from "@/src/modules/levantamientos/domain/repositorio-levantamientos"
import {
  type GeneradorSlugLevantamiento,
  SlugLevantamiento,
} from "@/src/modules/levantamientos/domain/slug-levantamiento"

import type { Proyecto } from "@/src/modules/proyectos/domain/proyecto"
import type { DocumentoContrato } from "@/src/modules/proyectos/domain/contrato"
import type {
  ContratoParaCliente,
  FuenteLevantamientos,
  GeneradorPdfContrato,
  NotificadorAceptacion,
  OrigenLevantamiento,
  PropuestaAceptada,
} from "@/src/modules/proyectos/domain/puertos"
import type {
  FiltroProyectos,
  RepositorioProyectos,
} from "@/src/modules/proyectos/domain/repositorio-proyectos"
import {
  type GeneradorSlugProyecto,
  SlugProyecto,
} from "@/src/modules/proyectos/domain/slug-proyecto"

export class NotificadorRespuestasEnMemoria implements NotificadorRespuestas {
  enviados: RespuestasCompletas[] = []
  falla = false
  async respuestasCompletas(datos: RespuestasCompletas): Promise<void> {
    if (this.falla) throw new Error("Correo caído")
    this.enviados.push(datos)
  }
}

export class RelojFijo implements Reloj {
  constructor(private instante: Date) {}
  ahora(): Date {
    return new Date(this.instante)
  }
  avanzar(ms: number): void {
    this.instante = new Date(this.instante.getTime() + ms)
  }
}

export class GeneradorIdSecuencial implements GeneradorId {
  private n = 0
  constructor(private readonly prefijo = "id") {}
  nuevo(): string {
    this.n += 1
    return `${this.prefijo}-${this.n}`
  }
}

export class GeneradorSlugSecuencial implements GeneradorSlug {
  private n = 0
  nuevo(): SlugTicket {
    this.n += 1
    return SlugTicket.desde(`slugtest${String(this.n).padStart(4, "0")}`)
  }
}

export class RepositorioTicketsEnMemoria implements RepositorioTickets {
  private readonly porId = new Map<string, Ticket>()
  private folio = 0

  async guardar(ticket: Ticket): Promise<void> {
    this.porId.set(ticket.id, ticket)
  }

  async obtenerPorId(id: string): Promise<Ticket | null> {
    return this.porId.get(id) ?? null
  }

  async obtenerPorSlug(slug: SlugTicket): Promise<Ticket | null> {
    for (const t of this.porId.values()) {
      if (t.slug.valor === slug.valor) return t
    }
    return null
  }

  async listar(filtro: FiltroListado = {}): Promise<Ticket[]> {
    let lista = [...this.porId.values()]
    if (filtro.estado) lista = lista.filter((t) => t.estado === filtro.estado)
    lista.sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime())
    return filtro.limite ? lista.slice(0, filtro.limite) : lista
  }

  async siguienteFolio(): Promise<string> {
    this.folio += 1
    return `BRT-${String(this.folio).padStart(6, "0")}`
  }
}

export class GeneradorSlugLevantamientoSecuencial
  implements GeneradorSlugLevantamiento
{
  private n = 0
  nuevo(): SlugLevantamiento {
    this.n += 1
    return SlugLevantamiento.desde(`diagtest${String(this.n).padStart(4, "0")}`)
  }
}

export class RepositorioLevantamientosEnMemoria
  implements RepositorioLevantamientos
{
  private readonly porId = new Map<string, Levantamiento>()
  private folio = 0

  async guardar(levantamiento: Levantamiento): Promise<void> {
    this.porId.set(levantamiento.id, levantamiento)
  }

  async obtenerPorId(id: string): Promise<Levantamiento | null> {
    return this.porId.get(id) ?? null
  }

  async obtenerPorSlug(slug: SlugLevantamiento): Promise<Levantamiento | null> {
    for (const l of this.porId.values()) {
      if (l.slug.valor === slug.valor) return l
    }
    return null
  }

  async listar(filtro: FiltroLevantamientos = {}): Promise<Levantamiento[]> {
    let lista = [...this.porId.values()]
    if (filtro.estado) lista = lista.filter((l) => l.estado === filtro.estado)
    lista.sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime())
    return filtro.limite ? lista.slice(0, filtro.limite) : lista
  }

  async siguienteFolio(): Promise<string> {
    this.folio += 1
    return `BRD-${String(this.folio).padStart(6, "0")}`
  }
}

export class GeneradorSlugProyectoSecuencial implements GeneradorSlugProyecto {
  private n = 0
  nuevo(): SlugProyecto {
    this.n += 1
    return SlugProyecto.desde(`proptest${String(this.n).padStart(4, "0")}`)
  }
}

export class RepositorioProyectosEnMemoria implements RepositorioProyectos {
  private readonly porId = new Map<string, Proyecto>()
  private folio = 0

  async guardar(proyecto: Proyecto): Promise<void> {
    this.porId.set(proyecto.id, proyecto)
  }

  async obtenerPorId(id: string): Promise<Proyecto | null> {
    return this.porId.get(id) ?? null
  }

  async obtenerPorSlug(slug: SlugProyecto): Promise<Proyecto | null> {
    for (const p of this.porId.values()) {
      if (p.slug.valor === slug.valor) return p
    }
    return null
  }

  async listar(filtro: FiltroProyectos = {}): Promise<Proyecto[]> {
    let lista = [...this.porId.values()]
    if (filtro.estado) lista = lista.filter((p) => p.estado === filtro.estado)
    lista.sort((a, b) => b.creadoEn.getTime() - a.creadoEn.getTime())
    return filtro.limite ? lista.slice(0, filtro.limite) : lista
  }

  async siguienteFolio(): Promise<string> {
    this.folio += 1
    return `BRP-${String(this.folio).padStart(6, "0")}`
  }
}

export class FuenteLevantamientosEnMemoria implements FuenteLevantamientos {
  constructor(private readonly origenes: OrigenLevantamiento[] = []) {}

  async obtener(id: string): Promise<OrigenLevantamiento | null> {
    return this.origenes.find((o) => o.id === id) ?? null
  }

  async listar() {
    return this.origenes.map(({ id, folio, clienteNombre, proyectoNombre }) => ({
      id,
      folio,
      clienteNombre,
      proyectoNombre,
    }))
  }
}

export class NotificadorAceptacionEnMemoria implements NotificadorAceptacion {
  enviados: PropuestaAceptada[] = []
  alCliente: ContratoParaCliente[] = []
  falla = false
  async propuestaAceptada(datos: PropuestaAceptada): Promise<void> {
    if (this.falla) throw new Error("Correo caído")
    this.enviados.push(datos)
  }
  async contratoParaCliente(datos: ContratoParaCliente): Promise<void> {
    if (this.falla) throw new Error("Correo caído")
    this.alCliente.push(datos)
  }
}

/** "PDF" de mentira: guarda los contratos que se le pidieron. */
export class GeneradorPdfContratoEnMemoria implements GeneradorPdfContrato {
  generados: DocumentoContrato[] = []
  falla = false
  async generar(contrato: DocumentoContrato): Promise<Uint8Array> {
    if (this.falla) throw new Error("No se pudo generar el PDF")
    this.generados.push(contrato)
    return new TextEncoder().encode(`%PDF ${contrato.subtitulo}`)
  }
}

// Dobles del seguimiento de prospectos.
export class RepositorioProspectosEnMemoria implements RepositorioProspectos {
  private readonly porId = new Map<string, Prospecto>()
  private folio = 0
  constructor(private readonly reloj: Reloj = { ahora: () => new Date() }) {}

  async guardar(prospecto: Prospecto): Promise<void> {
    const s = prospecto.instantanea()
    if (s.cita && s.estado !== "descartado") {
      for (const otro of this.porId.values()) {
        const o = otro.instantanea()
        if (o.id !== s.id && o.estado !== "descartado" && o.cita?.inicio.getTime() === s.cita.inicio.getTime()) {
          throw new OperacionNoPermitida("Ese horario se acaba de ocupar. Elige otro.")
        }
      }
    }
    this.porId.set(s.id, Prospecto.desdePersistencia(s))
  }

  async obtener(id: string): Promise<Prospecto | null> {
    const p = this.porId.get(id)
    return p ? Prospecto.desdePersistencia(p.instantanea()) : null
  }

  async listar({ estados, limite }: FiltroProspectos): Promise<Prospecto[]> {
    const ahora = this.reloj.ahora().getTime()
    return [...this.porId.values()]
      .filter((p) => !estados || estados.includes(p.estado))
      .sort((a, b) => {
        const x = a.instantanea(), y = b.instantanea()
        const citaA = x.cita && x.cita.inicio.getTime() > ahora ? x.cita.inicio.getTime() : Infinity
        const citaB = y.cita && y.cita.inicio.getTime() > ahora ? y.cita.inicio.getTime() : Infinity
        return (citaA !== citaB ? citaA - citaB : 0) || y.creadoEn.getTime() - x.creadoEn.getTime() || y.id.localeCompare(x.id)
      })
      .slice(0, Math.min(Math.max(limite, 1), 200))
      .map((p) => Prospecto.desdePersistencia(p.instantanea()))
  }

  async siguienteFolio(): Promise<string> {
    return `PR-${String(++this.folio).padStart(4, "0")}`
  }

  async citasOcupadas(desde: Date, hasta: Date): Promise<Date[]> {
    return [...this.porId.values()].map((p) => p.instantanea())
      .filter((s) => s.estado !== "descartado" && s.cita && s.cita.inicio >= desde && s.cita.inicio < hasta)
      .map((s) => new Date(s.cita!.inicio)).sort((a, b) => a.getTime() - b.getTime())
  }

  async contarCitasFuturasPorTelefono(telefono: string, ahora: Date): Promise<number> {
    return [...this.porId.values()].map((p) => p.instantanea())
      .filter((s) => s.telefono === telefono && s.estado !== "descartado" && s.cita && s.cita.inicio > ahora).length
  }
}

export class CreadorLevantamientosEnMemoria implements CreadorLevantamientos {
  creados: DatosCrearLevantamiento[] = []
  async crearDesdeProspecto(datos: DatosCrearLevantamiento): Promise<{ id: string; folio: string }> {
    this.creados.push(structuredClone(datos))
    return { id: `levantamiento-${this.creados.length}`, folio: `BRD-${String(this.creados.length).padStart(6, "0")}` }
  }
}

export class NotificadorProspectosEnMemoria implements NotificadorProspectos {
  enviados: ConsultaAgendada[] = []
  falla = false
  async consultaAgendada(datos: ConsultaAgendada): Promise<void> {
    if (this.falla) throw new Error("Correo caído")
    this.enviados.push(structuredClone(datos))
  }
}
