"use server"

import { revalidatePath } from "next/cache"
import { exigirSesionPanel } from "@/src/modules/panel/infrastructure/exigir-sesion"
import { ErrorDominio } from "@/src/modules/shared/domain/errors"
import type { AccionEstadoProspecto } from "../application/cambiar-estado-prospecto"
import { prospectos } from "./contenedor"
import type { ResultadoAccionProspecto } from "./tipos"

const RUTA = "/panel/prospectos"

async function ejecutar(id: string, fn: () => Promise<{ id?: string } | void>): Promise<ResultadoAccionProspecto> {
  try {
    await exigirSesionPanel()
    const resultado = await fn()
    revalidatePath(RUTA)
    revalidatePath(`${RUTA}/${id}`)
    return { ok: true, ...resultado }
  } catch (err) {
    if (err instanceof ErrorDominio) return { ok: false, error: err.message }
    console.error("[prospectos] error inesperado:", err)
    return { ok: false, error: "Ocurrió un error al guardar. Intenta de nuevo." }
  }
}

export async function cambiarEstadoProspecto(id: string, accion: AccionEstadoProspecto): Promise<ResultadoAccionProspecto> {
  return ejecutar(id, () => prospectos().cambiarEstado.ejecutar(id, accion))
}

export async function guardarNotasProspecto(id: string, notas: string): Promise<ResultadoAccionProspecto> {
  return ejecutar(id, () => prospectos().guardarNotas.ejecutar(id, notas))
}

export async function convertirEnLevantamiento(id: string): Promise<ResultadoAccionProspecto> {
  return ejecutar(id, async () => {
    const resultado = await prospectos().convertirEnLevantamiento.ejecutar(id)
    revalidatePath("/panel/levantamientos")
    return resultado
  })
}
