import { describe, expect, it } from "vitest"
import { enlaceCalendario, fechaConsulta, horaConsulta } from "./formato-agenda"

describe("Confirmación de agenda", () => {
  it("muestra el día local aunque UTC ya sea el día siguiente", () => {
    expect(fechaConsulta("2026-12-08T00:30:00Z")).toBe("lunes 7 de diciembre")
    expect(horaConsulta("2026-12-08T00:30:00Z")).toBe("18:30")
  })

  it("la pastilla del día es corta y con mayúscula inicial", () => {
    expect(fechaConsulta("2026-12-08T00:30:00Z", true)).toMatch(/^Lun\.? 7 dic\.?$/)
  })

  it("el calendario usa inicio y fin en UTC, dura 30 minutos y solo describe la modalidad", () => {
    const url = new URL(enlaceCalendario("2026-12-07T23:30:00Z", "llamada"))
    expect(url.searchParams.get("dates")).toBe("20261207T233000Z/20261208T000000Z")
    expect(url.searchParams.get("text")).toBe("Consulta con BR TECH")
    expect(url.searchParams.get("details")).toContain("por llamada")
    expect(url.searchParams.get("ctz")).toBe("America/Mexico_City")
  })
})
