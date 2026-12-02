import { escaparHtml } from "@/src/modules/contacto/infrastructure/plantilla-correo-contacto"
import type { ConsultaAgendada } from "../domain/puertos"
import { enlaceWhatsAppProspecto, formatearCita, formatearTelefono } from "../application/formato-consulta"

/** Preparada para la agenda; únicamente se envía al dueño del sitio. */
export function plantillaCorreoProspectos(datos: ConsultaAgendada, sitio: string) {
  const cita = { inicio: datos.inicio, modalidad: datos.modalidad }
  const panel = `${sitio.replace(/\/$/, "")}/panel/prospectos/${encodeURIComponent(datos.id)}`
  const whatsapp = enlaceWhatsAppProspecto({ ...datos, cita })
  const cuando = formatearCita(datos.inicio)
  const texto = [
    `Consulta agendada: ${cuando}`, `Folio: ${datos.folio}`, `Nombre: ${datos.nombre}`,
    ...(datos.negocio ? [`Negocio: ${datos.negocio}`] : []),
    `Modalidad: ${datos.modalidad === "videollamada" ? "Videollamada" : "Llamada"}`,
    `Teléfono: ${formatearTelefono(datos.telefono)}`,
    ...(datos.correo ? [`Correo: ${datos.correo}`] : []),
    ...datos.dolores.map((d) => `- ${d.titulo}`),
    ...(datos.mensaje ? ["", datos.mensaje] : []),
  ].join("\n")
  const asunto = `Consulta agendada: ${cuando} · ${datos.nombre}`
    .replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 160)
  return {
    asunto,
    html: `<!doctype html><html lang="es"><body style="background:#F7F6FA;color:#15121F;font-family:Arial,sans-serif;padding:24px;">
      <h1 style="color:#7836E2;">Consulta agendada</h1>
      <p style="white-space:pre-wrap;">${escaparHtml(texto)}</p>
      <p><a style="background:#7836E2;color:white;padding:14px 24px;border-radius:12px;display:inline-block;" href="${escaparHtml(panel)}">Ver en el panel</a></p>
      <p><a href="${escaparHtml(whatsapp)}">Confirmar por WhatsApp</a></p>
      </body></html>`,
    texto: `${texto}\n\nVer en el panel: ${panel}\nConfirmar por WhatsApp: ${whatsapp}`,
  }
}
