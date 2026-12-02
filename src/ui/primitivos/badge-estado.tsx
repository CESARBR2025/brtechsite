import { Archive, CheckCircle2, Clock, Inbox, MessageCircle, PencilLine } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { EstadoTicket } from "@/src/modules/tickets/domain/estado-ticket"
import type { EstadoProspecto } from "@/src/modules/prospectos/domain/estado-prospecto"

const BASE =
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"

const ESTADO: Record<
  EstadoTicket | EstadoProspecto,
  { clase: string; texto: string; Icono: LucideIcon }
> = {
  nuevo: { clase: "bg-primary-light text-primary", texto: "Nuevo", Icono: Inbox },
  contactado: { clase: "bg-primary-light text-primary", texto: "Contactado", Icono: MessageCircle },
  convertido: { clase: "bg-success-light text-success", texto: "Convertido", Icono: CheckCircle2 },
  descartado: { clase: "bg-bg-section text-text-muted ring-1 ring-inset ring-border", texto: "Descartado", Icono: Archive },
  publicado: {
    clase: "bg-success-light text-success",
    texto: "Publicado",
    Icono: CheckCircle2,
  },
  borrador: {
    clase: "bg-bg-section text-text-muted ring-1 ring-inset ring-border",
    texto: "Borrador",
    Icono: PencilLine,
  },
  archivado: {
    clase: "bg-warning/15 text-warning",
    texto: "Archivado",
    Icono: Archive,
  },
}

export function BadgeEstado({ estado }: { estado: EstadoTicket | EstadoProspecto }) {
  const { clase, texto, Icono } = ESTADO[estado]
  return (
    <span className={`${BASE} ${clase}`}>
      <Icono className="h-3 w-3" />
      {texto}
    </span>
  )
}

export function BadgePago({ pagado }: { pagado: boolean }) {
  return (
    <span
      className={`${BASE} ${
        pagado ? "bg-success-light text-success" : "bg-warning/15 text-warning"
      }`}
    >
      {pagado ? (
        <CheckCircle2 className="h-3 w-3" />
      ) : (
        <Clock className="h-3 w-3" />
      )}
      {pagado ? "Pagado" : "Pendiente de pago"}
    </span>
  )
}
