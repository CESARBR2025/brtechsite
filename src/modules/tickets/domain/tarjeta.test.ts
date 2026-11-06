import { describe, expect, it } from "vitest"
import { esTarjetaValida } from "./tarjeta"

// Números de prueba; no representan tarjetas reales.
describe("esTarjetaValida", () => {
  it.each(["4111111111111111", "5555555555554444"])("acepta una tarjeta de prueba con Luhn válido: %s", (numero) => {
    expect(esTarjetaValida(numero)).toBe(true)
  })

  it("rechaza un verificador de Luhn incorrecto", () => {
    expect(esTarjetaValida("4111111111111112")).toBe(false)
  })

  it.each(["", "411111111111111", "41111111111111111", "411111111111111a", "4111 1111 1111 1111", "411111111111111\n"])(
    "rechaza formato inválido: %j",
    (texto) => expect(esTarjetaValida(texto)).toBe(false),
  )
})
