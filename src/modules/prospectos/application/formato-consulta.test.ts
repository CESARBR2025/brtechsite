import { describe, expect, it } from "vitest"
import { enlaceWhatsAppProspecto, formatearCita } from "./formato-consulta"

const base = { nombre: "Ana López", telefono: "4272011625", cita: null }

describe("WhatsApp y fechas de prospectos", () => {
  it("agrega lada mexicana a diez dígitos y codifica el mensaje", () => {
    const url = new URL(enlaceWhatsAppProspecto(base))
    expect(url.pathname).toBe("/524272011625")
    expect(url.searchParams.get("text")).toBe("Hola Ana López, soy César de BR TECH. Recibí tu mensaje y me gustaría platicar sobre tu negocio.")
  })

  it.each(["videollamada", "llamada"] as const)("confirma por %s con fecha y hora de CDMX", (modalidad) => {
    const url = new URL(enlaceWhatsAppProspecto({ ...base, telefono: "524272011625", cita: { inicio: "2026-12-08T00:30:00Z", modalidad } }))
    expect(url.pathname).toBe("/524272011625")
    expect(url.searchParams.get("text")).toBe(`Hola Ana López, soy César de BR TECH. Te confirmo nuestra consulta por ${modalidad} el lunes 7 de diciembre a las 18:30. ¿Te queda bien?`)
    expect(formatearCita("2026-12-08T00:30:00Z")).toBe("lun 7 dic, 18:30")
  })
})
