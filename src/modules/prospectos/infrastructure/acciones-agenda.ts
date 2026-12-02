"use server"

import { ErrorDominio } from "@/src/modules/shared/domain/errors"
import type { ModalidadConsulta } from "../domain/prospecto"
import { prospectos } from "./contenedor"
import type { ResultadoAgenda, ResultadoDisponibilidad } from "./tipos"

/** Acciones públicas: la agenda no requiere una sesión del panel. */
export async function agendarConsulta(formData: FormData): Promise<ResultadoAgenda> {
  if (formData.get("sitio_web")) return { ok: true }
  try {
    const resultado = await prospectos().agendarConsulta.ejecutar({
      inicio: String(formData.get("inicio") ?? ""),
      modalidad: String(formData.get("modalidad") ?? "") as ModalidadConsulta,
      nombre: String(formData.get("nombre") ?? ""),
      telefono: String(formData.get("telefono") ?? ""),
      negocio: String(formData.get("negocio") ?? ""),
      correo: String(formData.get("correo") ?? ""),
      mensaje: String(formData.get("mensaje") ?? ""),
      dolores: formData.getAll("dolores").map(String),
    })
    return { ok: true, ...resultado }
  } catch (error) {
    if (error instanceof ErrorDominio) return { ok: false, error: error.message }
    console.error("[agenda] No se pudo agendar la consulta:", error)
    return { ok: false, error: "No se pudo agendar la consulta. Intenta de nuevo más tarde o escríbenos por WhatsApp." }
  }
}

export async function consultarDisponibilidadAgenda(): Promise<ResultadoDisponibilidad> {
  try {
    return { ok: true, ...await prospectos().consultarDisponibilidad.ejecutar() }
  } catch (error) {
    console.error("[agenda] No se pudo consultar la disponibilidad:", error)
    return { ok: false, error: "No pudimos actualizar los horarios. Intenta de nuevo o escríbenos por WhatsApp." }
  }
}
