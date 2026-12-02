"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ProspectoDetalleDTO } from "@/src/modules/prospectos/application/dtos"
import {
  cambiarEstadoProspecto,
  convertirEnLevantamiento,
  guardarNotasProspecto,
} from "@/src/modules/prospectos/infrastructure/acciones-prospectos"
import type { ResultadoAccionProspecto } from "@/src/modules/prospectos/infrastructure/tipos"

const BOTON = "inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-60"
const SECUNDARIO = `${BOTON} bg-primary-light text-primary hover:bg-primary hover:text-white`
const PRIMARIO = `${BOTON} bg-primary text-white hover:bg-primary-hover`

export function AccionesProspecto({ dto }: { dto: ProspectoDetalleDTO }) {
  const router = useRouter()
  const [notas, setNotas] = useState(dto.notas)
  const [aviso, setAviso] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pendiente, iniciar] = useTransition()

  function ejecutar(accion: () => Promise<ResultadoAccionProspecto>, convertir = false) {
    setAviso(null)
    setError(null)
    iniciar(async () => {
      try {
        const resultado = await accion()
        if (!resultado.ok) {
          setError(resultado.error ?? "No se pudo guardar.")
          return
        }
        if (convertir && resultado.id) {
          router.push(`/panel/levantamientos/${resultado.id}`)
        } else {
          setAviso("Cambios guardados.")
          router.refresh()
        }
      } catch {
        setError("No se pudo conectar. Intenta de nuevo.")
      }
    })
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-card" aria-busy={pendiente}>
      <form onSubmit={(e) => {
        e.preventDefault()
        ejecutar(() => guardarNotasProspecto(dto.id, notas))
      }}>
        <label htmlFor="notas-prospecto" className="block text-base font-semibold text-text-primary">
          Notas internas
        </label>
        <textarea
          id="notas-prospecto"
          rows={6}
          maxLength={5000}
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          disabled={pendiente}
          className="mt-3 w-full rounded-lg border border-border bg-surface px-3 py-2 text-base text-text-primary outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
        />
        <button type="submit" disabled={pendiente} className={`${SECUNDARIO} mt-3`}>
          Guardar notas
        </button>
      </form>
      <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
        {dto.estado === "nuevo" && (
          <button
            type="button"
            disabled={pendiente}
            onClick={() => ejecutar(() => cambiarEstadoProspecto(dto.id, "contactado"))}
            className={SECUNDARIO}
          >
            Marcar como contactado
          </button>
        )}
        {dto.estado === "descartado" ? (
          <button
            type="button"
            disabled={pendiente}
            onClick={() => ejecutar(() => cambiarEstadoProspecto(dto.id, "reabrir"))}
            className={SECUNDARIO}
          >
            Reabrir
          </button>
        ) : dto.estado !== "convertido" && (
          <button
            type="button"
            disabled={pendiente}
            onClick={() => ejecutar(() => cambiarEstadoProspecto(dto.id, "descartado"))}
            className={`${BOTON} text-text-muted hover:bg-bg-section hover:text-text-primary`}
          >
            Descartar
          </button>
        )}
        {dto.levantamientoId ? (
          <Link href={`/panel/levantamientos/${dto.levantamientoId}`} className={PRIMARIO}>
            Ver levantamiento
          </Link>
        ) : dto.estado !== "descartado" && (
          <button
            type="button"
            disabled={pendiente}
            onClick={() => ejecutar(() => convertirEnLevantamiento(dto.id), true)}
            className={PRIMARIO}
          >
            Abrir levantamiento
          </button>
        )}
      </div>
      {pendiente && <p role="status" className="mt-3 text-sm text-text-muted">Guardando…</p>}
      {aviso && <p role="status" className="mt-3 text-sm text-success">{aviso}</p>}
      {error && <p role="alert" className="mt-3 text-sm text-red-500">{error}</p>}
    </section>
  )
}
