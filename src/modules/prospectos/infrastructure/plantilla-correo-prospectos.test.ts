import { describe, expect, it } from "vitest"
import type { ConsultaAgendada } from "../domain/puertos"
import { plantillaCorreoProspectos } from "./plantilla-correo-prospectos"

const datos: ConsultaAgendada = {
  id: "p1", folio: "PR-0001", nombre: "Ana", telefono: "4272011625", negocio: "La cocina", correo: "ana@correo.mx",
  inicio: "2026-12-07T23:30:00Z", modalidad: "videollamada", dolores: [{ id: "mermas", titulo: "Se pierde producto." }], mensaje: "Necesito un sistema",
}

describe("plantillaCorreoProspectos", () => {
  it("incluye fecha local, datos, enlace al panel y confirmación por WhatsApp", () => {
    const correo = plantillaCorreoProspectos(datos, "https://brtech.mx/")
    expect(correo.asunto).toContain("17:30")
    expect(correo.asunto).toContain("Ana")
    expect(correo.html).toContain('href="https://brtech.mx/panel/prospectos/p1"')
    expect(correo.html).toContain("https://wa.me/524272011625?text=")
    expect(correo.texto).toContain("Negocio: La cocina")
    expect(correo.texto).toContain("Modalidad: Videollamada")
    expect(correo.texto).toContain("Se pierde producto.")
    expect(correo.texto).toContain("Necesito un sistema")
  })

  it("escapa todos los textos del visitante y elimina saltos del asunto", () => {
    const correo = plantillaCorreoProspectos({ ...datos, nombre: "Ana\r\nBcc: otra@cuenta.mx", negocio: '<img src=x onerror="alert(1)">', mensaje: '<a href="https://falso.mx">Pagar</a>', dolores: [{ id: "mermas", titulo: "<script>dolor</script>" }] }, "https://brtech.mx")
    expect(correo.asunto).not.toMatch(/[\r\n]/)
    expect(correo.html).not.toContain("<img src=x")
    expect(correo.html).not.toContain('<a href="https://falso.mx"')
    expect(correo.html).not.toContain("<script>")
    expect(correo.html).toContain("&lt;img")
  })
})
