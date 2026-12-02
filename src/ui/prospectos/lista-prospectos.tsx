import Link from "next/link"
import { CalendarDays, Inbox } from "lucide-react"
import type { ProspectoResumenDTO } from "@/src/modules/prospectos/application/dtos"
import type { FiltroPanelProspectos } from "@/src/modules/prospectos/application/consultar-prospectos"
import { formatearCita } from "@/src/modules/prospectos/application/formato-consulta"
import { BadgeEstado } from "@/src/ui/primitivos/badge-estado"

const PESTANAS = [
  { valor: "activos", titulo: "Activos" },
  { valor: "convertidos", titulo: "Convertidos" },
  { valor: "descartados", titulo: "Descartados" },
] as const

export function ListaProspectos({ lista, filtro }: {
  lista: ProspectoResumenDTO[]
  filtro: FiltroPanelProspectos
}) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
        <Inbox className="h-3.5 w-3.5" /> Primer contacto
      </div>
      <h1 className="mt-3 text-2xl font-bold text-text-primary sm:text-3xl">Prospectos</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Mensajes y consultas para empezar a conocer cada negocio.
      </p>
      <nav aria-label="Filtrar prospectos" className="mt-6 grid grid-cols-3 gap-2 sm:flex">
        {PESTANAS.map((p) => (
          <Link
            key={p.valor}
            href={`/panel/prospectos?filtro=${p.valor}`}
            aria-current={filtro === p.valor ? "page" : undefined}
            className={`inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              filtro === p.valor
                ? "bg-primary text-white"
                : "bg-surface text-text-secondary ring-1 ring-inset ring-border hover:bg-primary-light"
            }`}
          >
            {p.titulo}
          </Link>
        ))}
      </nav>

      {lista.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-light to-primary/10 text-primary shadow-sm">
            <Inbox className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-text-primary">
            Aún no hay prospectos {filtro}
          </h2>
          <p className="mt-1 max-w-xs text-sm text-text-secondary">
            Aquí aparecerán los contactos del formulario y las consultas agendadas con este estado.
          </p>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          {lista.map((p) => (
            <Link
              key={p.id}
              href={`/panel/prospectos/${p.id}`}
              className="grid gap-3 p-5 transition-colors hover:bg-bg-section sm:grid-cols-[1fr_1fr_auto] sm:items-center"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-primary">{p.folio}</p>
                <h2 className="mt-1 break-words text-base font-semibold text-text-primary">
                  {p.nombre}{p.negocio ? ` · ${p.negocio}` : ""}
                </h2>
                <p className="mt-1 text-xs text-text-muted">
                  {p.origen === "formulario" ? "Formulario" : "Agenda"}
                </p>
              </div>
              <div className="text-sm text-text-secondary">
                {p.cita && (
                  <p className="flex items-start gap-1.5">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      {formatearCita(p.cita.inicio)} · {p.cita.modalidad === "videollamada" ? "Videollamada" : "Llamada"}
                    </span>
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                <BadgeEstado estado={p.estado} />
                <p className="text-xs text-text-muted">
                  Alta: {new Intl.DateTimeFormat("es-MX", {
                    timeZone: "America/Mexico_City", dateStyle: "medium",
                  }).format(new Date(p.creadoEn))}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
