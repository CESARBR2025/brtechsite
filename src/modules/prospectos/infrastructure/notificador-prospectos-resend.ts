import { Resend } from "resend"
import { getEnv } from "@/src/modules/shared/infrastructure/config/env"
import type { ConsultaAgendada, NotificadorProspectos } from "../domain/puertos"
import { plantillaCorreoProspectos } from "./plantilla-correo-prospectos"

export class NotificadorProspectosResend implements NotificadorProspectos {
  async consultaAgendada(datos: ConsultaAgendada): Promise<void> {
    const env = getEnv()
    if (!env.RESEND_API_KEY) throw new Error("RESEND_API_KEY no está configurada en el servidor")
    const correo = plantillaCorreoProspectos(datos, env.SITE_URL)
    const respuesta = await new Resend(env.RESEND_API_KEY).emails.send({
      from: "BR TECH · Sitio web <onboarding@resend.dev>", to: [env.CONTACT_TO_EMAIL],
      subject: correo.asunto, html: correo.html, text: correo.texto,
    })
    if (respuesta.error) throw new Error(`Resend rechazó el envío: ${respuesta.error.message}`)
  }
}
