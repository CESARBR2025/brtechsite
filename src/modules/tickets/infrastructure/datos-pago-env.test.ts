import { afterEach, describe, expect, it, vi } from "vitest"
import { obtenerDatosPago } from "./datos-pago-env"

// Cuerpo inventado, con su dígito verificador calculado aquí.
const cuerpo = "98765432109876543"
const suma = [...cuerpo].reduce((s, d, i) => s + (Number(d) * [3, 7, 1][i % 3]) % 10, 0)
const clabe = `${cuerpo}${(10 - (suma % 10)) % 10}`
const tarjeta = "4111111111111111" // Número de prueba, nunca una tarjeta real.
const entorno = { PAGO_BANCO: "Banco de prueba", PAGO_TITULAR: "Titular de prueba", PAGO_CLABE: clabe }

afterEach(() => vi.restoreAllMocks())

describe("obtenerDatosPago", () => {
  it("expone los datos completos con CLABE sola", () => {
    expect(obtenerDatosPago(entorno)).toEqual({ banco: entorno.PAGO_BANCO, titular: entorno.PAGO_TITULAR, cuenta: { tipo: "clabe", numero: clabe } })
  })

  it.each(["PAGO_BANCO", "PAGO_TITULAR"] as const)("requiere %s con cualquier tipo de cuenta", (campo) => {
    for (const cuenta of [{ PAGO_CLABE: clabe }, { PAGO_TARJETA: tarjeta }]) {
      expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined, ...cuenta, [campo]: undefined })).toBeNull()
      expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined, ...cuenta, [campo]: "   " })).toBeNull()
    }
  })

  it("requiere al menos una cuenta", () => {
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined })).toBeNull()
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: "   ", PAGO_TARJETA: "   " })).toBeNull()
  })

  it("expone los datos completos con tarjeta sola", () => {
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined, PAGO_TARJETA: tarjeta })).toEqual({
      banco: entorno.PAGO_BANCO, titular: entorno.PAGO_TITULAR, cuenta: { tipo: "tarjeta", numero: tarjeta },
    })
  })

  it("prefiere la CLABE cuando ambas cuentas son válidas", () => {
    expect(obtenerDatosPago({ ...entorno, PAGO_TARJETA: tarjeta })?.cuenta).toEqual({ tipo: "clabe", numero: clabe })
  })

  it("normaliza todos los espacios de la tarjeta antes de validarla", () => {
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined, PAGO_TARJETA: " 4111\t1111\n1111 1111 " })?.cuenta).toEqual({
      tipo: "tarjeta", numero: tarjeta,
    })
  })

  it("acepta configuración vacía", () => {
    expect(obtenerDatosPago({})).toBeNull()
  })

  it("recorta espacios exteriores", () => {
    expect(obtenerDatosPago({ ...entorno, PAGO_BANCO: " Banco de prueba ", PAGO_TITULAR: " Titular de prueba ", PAGO_CLABE: ` ${clabe} ` })).toEqual({
      banco: "Banco de prueba", titular: entorno.PAGO_TITULAR, cuenta: { tipo: "clabe", numero: clabe },
    })
  })

  it("oculta la configuración inválida y registra el error sin datos bancarios", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    const incorrecta = clabe.slice(0, 17) + ((Number(clabe[17]) + 1) % 10)
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: incorrecta })).toBeNull()
    expect(error).toHaveBeenCalledOnce()
    const mensaje = error.mock.calls.flat().join(" ")
    expect(mensaje).toContain("CLABE")
    for (const valor of [incorrecta, entorno.PAGO_BANCO, entorno.PAGO_TITULAR]) {
      expect(mensaje).not.toContain(valor)
    }
  })

  it("usa la tarjeta válida si la CLABE es inválida y registra el error", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: "incorrecta", PAGO_TARJETA: tarjeta })?.cuenta).toEqual({
      tipo: "tarjeta", numero: tarjeta,
    })
    expect(error).toHaveBeenCalledOnce()
    expect(error.mock.calls.flat().join(" ")).toContain("CLABE")
  })

  it("oculta la tarjeta inválida y registra el error sin datos bancarios", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    const incorrecta = "4111111111111112"
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: undefined, PAGO_TARJETA: incorrecta })).toBeNull()
    expect(error).toHaveBeenCalledOnce()
    const mensaje = error.mock.calls.flat().join(" ")
    expect(mensaje).toContain("tarjeta")
    for (const valor of [incorrecta, entorno.PAGO_BANCO, entorno.PAGO_TITULAR]) {
      expect(mensaje).not.toContain(valor)
    }
  })

  it("conserva la CLABE válida si la tarjeta es inválida y registra el error", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    const incorrecta = "4111111111111112"
    expect(obtenerDatosPago({ ...entorno, PAGO_TARJETA: incorrecta })?.cuenta).toEqual({ tipo: "clabe", numero: clabe })
    expect(error).toHaveBeenCalledOnce()
    expect(error.mock.calls.flat().join(" ")).not.toContain(incorrecta)
  })

  it("ignora ambas cuentas inválidas y registra ambos errores", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(obtenerDatosPago({ ...entorno, PAGO_CLABE: "incorrecta", PAGO_TARJETA: "4111111111111112" })).toBeNull()
    expect(error).toHaveBeenCalledTimes(2)
  })
})
