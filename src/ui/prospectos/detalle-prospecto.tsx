import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { ProspectoDetalleDTO } from "@/src/modules/prospectos/application/dtos"
import {
  enlaceWhatsAppProspecto,
  formatearCita,
  formatearTelefono,
} from "@/src/modules/prospectos/application/formato-consulta"
import { INTERESES, esInteres } from "@/src/modules/shared/domain/intereses"
import { BadgeEstado } from "@/src/ui/primitivos/badge-estado"
import { AccionesProspecto } from "./acciones-prospecto"

const TARJETA = "rounded-2xl border border-border bg-surface p-5 shadow-card"
const FILA = "flex flex-wrap justify-between gap-2"

export function DetalleProspecto({ dto }: { dto: ProspectoDetalleDTO }) {
  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/panel/prospectos"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Prospectos
      </Link>
      <div className="mt-3 mb-6">
        <p className="text-xs font-semibold tracking-wider text-primary">
          {dto.folio} · {dto.origen === "formulario" ? "Formulario" : "Agenda"}
        </p>
        <h1 className="mt-1 break-words text-xl font-bold text-text-primary sm:text-2xl">
          {dto.nombre}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <BadgeEstado estado={dto.estado} />
          {dto.negocio && <span className="text-sm text-text-secondary">{dto.negocio}</span>}
        </div>
      </div>

      <div className="space-y-5">
        <section className={TARJETA}>
          <h2 className="text-base font-semibold text-text-primary">Datos de contacto</h2>
          <dl className="mt-4 space-y-3 text-sm">
            {dto.telefono && (
              <div className={FILA}>
                <dt className="text-text-muted">Teléfono</dt>
                <dd className="text-text-primary">{formatearTelefono(dto.telefono)}</dd>
              </div>
            )}
            {dto.correo && (
              <div className={FILA}>
                <dt className="text-text-muted">Correo</dt>
                <dd className="min-w-0 break-all text-primary">
                  <a href={`mailto:${dto.correo}`}>{dto.correo}</a>
                </dd>
              </div>
            )}
            {dto.interes && esInteres(dto.interes) && (
              <div className={FILA}>
                <dt className="text-text-muted">Le interesa</dt>
                <dd className="text-text-primary">{INTERESES[dto.interes]}</dd>
              </div>
            )}
            <div className={FILA}>
              <dt className="text-text-muted">Fecha de alta</dt>
              <dd className="text-text-primary">
                {new Intl.DateTimeFormat("es-MX", {
                  timeZone: "America/Mexico_City", dateStyle: "long", timeStyle: "short",
                }).format(new Date(dto.creadoEn))}
              </dd>
            </div>
          </dl>
          {dto.telefono && (
            <a
              href={enlaceWhatsAppProspecto({ nombre: dto.nombre, telefono: dto.telefono, cita: dto.cita })}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Escribir por WhatsApp
            </a>
          )}
        </section>

        {dto.cita && (
          <section className={TARJETA}>
            <h2 className="text-base font-semibold text-text-primary">Consulta agendada</h2>
            <p className="mt-2 text-sm text-text-secondary">
              {formatearCita(dto.cita.inicio)} · {dto.cita.modalidad === "videollamada" ? "Videollamada" : "Llamada"}
            </p>
            <p className="mt-1 text-xs text-text-muted">Hora de Ciudad de México</p>
          </section>
        )}

        <section className={TARJETA}>
          <h2 className="text-base font-semibold text-text-primary">Lo que marcó</h2>
          {dto.dolores.length ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-text-secondary">
              {dto.dolores.map((d) => <li key={d.id}>{d.titulo}</li>)}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-text-muted">No seleccionó problemas.</p>
          )}
          <h2 className="mt-5 text-base font-semibold text-text-primary">Mensaje</h2>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-text-secondary">
            {dto.mensaje ?? "No dejó un mensaje."}
          </p>
        </section>

        <AccionesProspecto key={dto.id} dto={dto} />
      </div>
    </div>
  )
}
